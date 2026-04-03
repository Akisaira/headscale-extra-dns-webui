## Context

The application was originally planned to include Headscale node discovery features. However, the decision was made to drop this requirement to keep the WebUI focused strictly on DNS record management via WebDAV. Currently, the codebase contains UI elements and utility functions for Headscale integration that are no longer intended for use.

## Goals / Non-Goals

**Goals:**
- Simplify the `ConfigModal` by removing all Headscale-specific fields and testing buttons.
- Cleanup the `api-client` utility by removing the unused `testHeadscale` function.
- Simplify the `config` utility by removing Headscale types and storage keys.
- Update project documentation to reflect the removal of Headscale integration features.

**Non-Goals:**
- Changing the WebDAV interaction logic.
- Modifying the DNS record management (CRUD) logic.

## Decisions

### 1. UI Cleanup in `ConfigModal`
We will remove the "Headscale Endpoint" and "Headscale API Key" input fields, along with their associated test buttons and status indicators.
- **Rationale**: Keeps the configuration focused solely on what is required for the app to function (WebDAV).

### 2. Removal of `testHeadscale` from `api.ts`
The function `testHeadscale` will be deleted from `src/utils/api.ts`.
- **Rationale**: Removes dead code and reduces bundle size.

### 3. Streamlining `config.ts`
We will remove `headscaleEndpoint` and `headscaleApiKey` from the `Config` interface and all associated getter/setter functions in `src/utils/config.ts`.
- **Rationale**: Ensures the configuration internal state matches the UI and requirements.

### 4. LocalStorage Migration
Upon the first run of the updated code, we should ideally clear the legacy Headscale keys from `localStorage` if they exist.
- **Implementation**: The `setConfig` or an initialization block could explicitly `removeItem` for the legacy prefixed keys.

## Risks / Trade-offs

- **[Risk] State Mismatch** → **Mitigation**: Ensure that removing the keys from the `Config` interface doesn't cause runtime errors in `MainView` (it shouldn't, as they aren't actively used for rendering records).
- **[Risk] Documentation Lag** → **Mitigation**: Update `README.md` and all OpenSpec `specs/` files in the same change.
