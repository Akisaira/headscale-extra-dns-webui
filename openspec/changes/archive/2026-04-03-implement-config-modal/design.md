## Context

The Headscale Extra DNS WebUI is a client-side only application. It interacts with a remote JSON file via WebDAV and optionally with the Headscale API for node discovery (future scope). Currently, the UI is a placeholder, and there is no structured way to manage connection settings or display DNS records.

## Goals / Non-Goals

**Goals:**
- Implement a centralized API utility for WebDAV and Headscale interactions.
- Create a modular UI with a Header (search/actions), a Data Table, and a Configuration Modal.
- Provide a "Test Connection" feature to reduce setup friction.
- Persist all user settings in `localStorage`.

**Non-Goals:**
- Real-time synchronization (multi-user conflict resolution).
- Complex responsive layouts (desktop-first for now).
- Built-in authentication (deferred to the Web Server/Proxy).
- Full Headscale Node integration (only connection testing for now).

## Decisions

### 1. Centralized API Client (`src/utils/api.ts`)
We will implement a stateless API utility using the native `fetch` API.
- **Rationale**: Keeps components focused on UI logic while centralizing error handling and request headers.
- **Methods**:
  - `getDNSRecords(url: string): Promise<DNSRecordObject[]>`
  - `putDNSRecords(url: string, data: DNSRecordObject[]): Promise<Response>`
  - `testWebDAV(url: string): Promise<boolean>` (Uses `GET` as per user hint)
  - `testHeadscale(url: string, key: string): Promise<boolean>` (Fetches `/api/v1/node`)

### 2. Component Communication via Custom Events
- **Rationale**: Standard Web Component pattern that avoids complex state management libraries for this simple app.
- **Flow**: 
  - `ConfigModal` dispatches `config-saved` upon successful persistence.
  - `MainView` listens for `config-saved` and triggers a re-fetch of the DNS records.
  - `DNSTable` dispatches `edit-record` and `delete-record` with the record payload.

### 3. WebDAV Interaction Strategy
- **Decision**: Use `PUT` with the full JSON payload for updates.
- **Rationale**: Simple to implement on both client and server (standard Nginx `dav_methods PUT`). 
- **Constraint**: Requires CORS configuration on the server side to allow `PUT` and custom headers.

### 4. Search Filtering (Client-side)
- **Decision**: Filter the records array in memory within `MainView`.
- **Rationale**: Since the total record count is expected to be small (< 1000), client-side filtering provides an instantaneous "as-you-type" experience without network overhead.

## Risks / Trade-offs

- **[Risk] CORS Issues** → **Mitigation**: Document required Nginx/Caddy headers in `README.md` and provide a clear error message in the "Test Connection" UI if a fetch fails due to CORS.
- **[Risk] Overwriting Changes** → **Mitigation**: Since there is no locking mechanism, the UI will always `GET` the latest data before any `PUT` (to be implemented in the next phase), though for now, simple overwrites are acceptable for a single-admin tool.
- **[Risk] Sensitive Data in localStorage** → **Mitigation**: Clearly state in the UI and README that the API Key is stored in the browser's local storage and the site should only be accessed over HTTPS.
