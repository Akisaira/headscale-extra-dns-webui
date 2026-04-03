## Why

The application currently lacks a functional user interface and a structured way to interact with external services (WebDAV and Headscale). Implementing the core UI components (Header, Table, and Config Modal) along with a foundational API utility is essential to establish the application's basic functionality and data flow.

## What Changes

- **Header**: Implement a header containing a search input for real-time filtering, an "Add Record" button, and a "Settings" button.
- **DNS Table**: Create a responsive table component (`dns-table`) to display DNS records (Name, Type, Value) with actions for editing and deleting.
- **Config Modal**: Implement a `config-modal` component for managing connection settings:
  - Fields for WebDAV Endpoint, Headscale Endpoint, API Key, and Username.
  - A "Test Connection" button to verify both WebDAV (via GET) and Headscale (via node list) connectivity.
- **API Utility**: Create a centralized API client (`src/utils/api.ts`) to handle requests. Initially, this will contain placeholders for WebDAV and Headscale operations.
- **Integration**: Connect these components in `MainView`, ensuring that search filtering, configuration persistence, and API interactions are ready for full implementation.

## Capabilities

### New Capabilities
- `dns-management`: Provides the UI and logic for searching, viewing, and interacting with DNS records.
- `config-management`: Handles the storage, retrieval, and validation of connection settings.
- `api-client`: Centralizes remote interactions with WebDAV and Headscale services.

### Modified Capabilities
- `base`: Updates the core UI specification to include the layout structure and state management for records and configuration.

## Impact

- `src/components/main-view.ts`: Updated to serve as the main layout container.
- `src/components/dns-table.ts`: New component for record display.
- `src/components/config-modal.ts`: New component for settings management.
- `src/utils/config.ts`: Updated with connection testing logic.
- `src/utils/api.ts`: New placeholder utility for API calls.
- `localStorage`: Used for persistent storage of configuration.
