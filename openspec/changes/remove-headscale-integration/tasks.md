## 1. UI and Component Cleanup

- [x] 1.1 Remove Headscale Endpoint and API Key input fields from `src/components/config-modal.ts`.
- [x] 1.2 Remove Headscale test button and status indicators from `src/components/config-modal.ts`.
- [x] 1.3 Adjust CSS in `src/components/config-modal.ts` to reflect the removed fields.

## 2. Utility and Logic Cleanup

- [x] 2.1 Delete the `testHeadscale` function from `src/utils/api.ts`.
- [x] 2.2 Remove `headscaleEndpoint` and `headscaleApiKey` from the `Config` interface in `src/utils/config.ts`.
- [x] 2.3 Remove Headscale-related getter and setter functions from `src/utils/config.ts`.
- [x] 2.4 Add logic to clear legacy Headscale keys from `localStorage` in `src/utils/config.ts`.

## 3. Documentation Update

- [x] 3.1 Remove mentions of Headscale API and node discovery from `README.md`.

## 4. Verification

- [x] 4.1 Run `pnpm lint` to ensure no broken references remain.
- [x] 4.2 Run `npm run build` to verify the production build.
