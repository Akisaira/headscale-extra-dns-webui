## 1. Record Management Component

- [x] 1.1 Create `src/components/record-modal.ts` using `modal-element`.
- [x] 1.2 Add form fields for record name, type (A, AAAA, CNAME, TXT, MX), and value.
- [x] 1.3 Implement add/edit mode logic based on the presence of an initial record.
- [x] 1.4 Emit `save-record` event with the new/updated record data.

## 2. Integration and State Management

- [x] 2.1 Update `src/components/main-view.ts` to include the `record-modal`.
- [x] 2.2 Wire up the "Add Record" button to open the modal in add mode.
- [x] 2.3 Wire up the `edit-record` event from `DNSTable` to open the modal in edit mode.
- [x] 2.4 Implement the deletion flow in `MainView` with a `window.confirm` check.
- [x] 2.5 Update the local `_records` array in `MainView` for all CRUD operations.

## 3. Persistence and Synchronization

- [x] 3.1 Call `putDNSRecords` in `MainView` after any local record modification.
- [x] 3.2 Implement error handling for failed `PUT` requests (keep error banner visible).
- [x] 3.3 Ensure the table refreshes and search results update after a successful change.

## 4. Final Polish

- [x] 4.1 Verify all CRUD scenarios (Create, Read, Update, Delete) against the specifications.
- [x] 4.2 Run `pnpm lint` and ensure all TypeScript types are correct.
- [x] 4.3 Run `npm run build` to verify production build.
