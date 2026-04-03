## 1. Core Utilities and API Client

- [x] 1.1 Implement placeholder `src/utils/api.ts` with `getDNSRecords`, `putDNSRecords`, `testWebDAV`, and `testHeadscale`.
- [x] 1.2 Update `src/utils/config.ts` to ensure all getters/setters for localStorage are robust.

## 2. Shared Components

- [x] 2.1 Implement `src/components/modal-element.ts` as a generic, reusable modal wrapper with backdrop.

## 3. Configuration Management

- [x] 3.1 Implement `src/components/config-modal.ts` with a form for all settings (WebDAV, Headscale, etc.).
- [x] 3.2 Add password masking for the API Key field.
- [x] 3.3 Implement "Test Connection" buttons for WebDAV and Headscale with visual feedback.
- [x] 3.4 Dispatch `config-saved` custom event and persist data to `localStorage` on save.

## 4. DNS Management and Main View

- [x] 4.1 Implement `src/components/dns-table.ts` to render the records in a table with Edit/Delete placeholders.
- [x] 4.2 Update `src/components/main-view.ts` to include the Header with search input, "Add Record", and "Settings" buttons.
- [x] 4.3 Implement real-time filtering logic in `MainView` for the DNS records list.
- [x] 4.4 Listen for `config-saved` in `MainView` to trigger data re-fetch.

## 5. Final Integration and Polish

- [x] 5.1 Apply basic styling to match the proposed design (clean, functional UI).
- [x] 5.2 Verify that search, configuration persistence, and connection testing work as specified.
- [x] 5.3 Run `pnpm lint` and ensure all TypeScript types are correct.
