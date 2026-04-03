## Why

The application currently only supports viewing and searching DNS records. To be a functional management tool, users must be able to create new records, modify existing ones, and delete records they no longer need. These changes will enable full lifecycle management of the extra DNS records via the WebDAV backend.

## What Changes

- **Record Modal**: Implement a new `record-modal` component to handle both adding and editing DNS records (Name, Type, Value).
- **Create Logic**: Enable the "Add Record" button in the header to open the modal and save new entries.
- **Update Logic**: Connect the "Edit" button in the DNS table to the modal, pre-filling it with existing record data for modification.
- **Delete Logic**: Implement a deletion flow (with simple confirmation) for removing records from the list.
- **API Integration**: Ensure every change (add/edit/delete) triggers a `PUT` request to the WebDAV server to persist the updated JSON file.
- **State Management**: Update `MainView` to refresh the local records list and search results immediately after a successful save.

## Capabilities

### New Capabilities
<!-- No entirely new capabilities, focusing on implementing existing ones -->

### Modified Capabilities
- `dns-management`: Detail the specific requirements for creating, updating, and deleting records.
- `api-client`: Refine the requirements for data persistence via WebDAV `PUT` operations.

## Impact

- `src/components/record-modal.ts`: New component for data entry.
- `src/components/main-view.ts`: Updated to handle record state and coordinate CRUD actions.
- `src/components/dns-table.ts`: Updated to trigger edit and delete events with correct payloads.
- `src/utils/api.ts`: Used to persist the full record set after any modification.
