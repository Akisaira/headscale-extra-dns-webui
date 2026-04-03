## Why

The planned Headscale node discovery integration has been canceled to maintain application simplicity and focus. Currently, the Headscale-specific configuration fields and API testing logic are unused and add unnecessary complexity to the user interface and codebase.

## What Changes

- **REMOVAL**: Remove the "Headscale Endpoint" and "Headscale API Key" input fields from the `ConfigModal` component.
- **REMOVAL**: Remove the Headscale connection testing button and logic from `ConfigModal`.
- **REMOVAL**: Remove the `testHeadscale` function and related logic from `src/utils/api.ts`.
- **REMOVAL**: Remove Headscale-related getters, setters, and types from `src/utils/config.ts` and clear existing Headscale values from `localStorage`.
- **DOCS**: Update `README.md` and project specifications to remove any mention of Headscale API integration or node discovery.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `config-management`: Requirements for Headscale configuration and masking are removed.
- `api-client`: Requirements for authenticated Headscale API requests are removed.
- `base`: Update the base specification to exclude Headscale node discovery goals.

## Impact

- `src/components/config-modal.ts`: UI and logic cleanup.
- `src/utils/api.ts`: Removal of `testHeadscale`.
- `src/utils/config.ts`: Removal of Headscale config keys.
- `README.md`: Functional description update.
- `openspec/specs/`: Requirements updates.
