# Base Specification

This project aims to provide a simple WebUI to manage the extra DNS records file used by Headscale. The project is built mainly with the following technologies:

- Typescript
- Lit
- Vite
- ESLint
- WebComponents
- pnpm

## Features

- Add, edit and delete extra DNS records
- If applicable (headscale api key, endpoint and user is configured), show nodes in the tailnet, with their default domain and IP addresses.
- Contents mentioned above are shown in a table, with pagination and search capabilities.
- The UI is responsive and should work well on mobile devices.
