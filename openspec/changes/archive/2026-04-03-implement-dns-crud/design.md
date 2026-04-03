## Context

Following the implementation of the configuration modal and the basic DNS table, the application now needs to support full CRUD (Create, Read, Update, Delete) operations for DNS records. The backend remains a static JSON file accessed via WebDAV, meaning all updates must overwrite the entire file with a new JSON payload.

## Goals / Non-Goals

**Goals:**
- Implement a modal-based UI for adding and editing DNS records.
- Support common DNS record types (A, AAAA, CNAME, TXT, MX).
- Implement deletion with user confirmation.
- Persist all changes back to the WebDAV server.

**Non-Goals:**
- Atomic updates (WebDAV `PUT` is inherently overwrite-only).
- Validation of DNS record values (e.g., IP address formatting) beyond basic required fields for now.
- Advanced conflict resolution (last-write-wins is the current strategy).

## Decisions

### 1. Unified Record Modal (`src/components/record-modal.ts`)
We will create a single `record-modal` component to handle both "Add" and "Edit" modes.
- **Rationale**: The fields (Name, Type, Value) are identical for both operations.
- **Implementation**: It will accept an optional `record` property. If present, it's in "Edit" mode; otherwise, it's in "Add" mode.
- **Fields**:
  - `name`: String (Domain name).
  - `type`: Select (A, AAAA, CNAME, TXT, MX).
  - `value`: String (IP address or target domain).

### 2. State Management in `MainView`
`MainView` will orchestrate the CRUD operations.
- **Flow**:
  1. User triggers an action (Add, Edit, Delete).
  2. For Add/Edit, the `RecordModal` collects data and emits a `save-record` event.
  3. For Delete, `DNSTable` emits a `delete-record` event.
  4. `MainView` updates its local `_records` array.
  5. `MainView` calls `putDNSRecords` from `api.ts` to sync with the server.
- **Rationale**: Keeps the application's data flow unidirectional and easy to debug.

### 3. Record Identification for Updates/Deletions
Since the DNS records do not have unique IDs in the JSON schema, we will identify them by their initial state (or index if necessary).
- **Decision**: Use a combination of Name, Type, and Value to identify the record to be edited or deleted.
- **Alternative**: Assigning UUIDs to records would require modifying the JSON schema used by Headscale, which we want to avoid if possible.

### 4. Simple Deletion Confirmation
- **Decision**: Use `window.confirm()` for the initial implementation.
- **Rationale**: Quick to implement and provides the necessary safety net for destructive actions.

## Risks / Trade-offs

- **[Risk] Concurrent Overwrites** → **Mitigation**: Users are informed (via design context) that this is a single-admin tool. In the future, a "Fetch before Save" check could be implemented.
- **[Risk] Network Failure during PUT** → **Mitigation**: If the API call fails, the UI will display an error banner and the local state will remain out-of-sync with the server until a manual refresh or successful retry.
