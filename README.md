# Headscale Extra DNS WebUI

A simple backend-less WebUI for managing extra DNS json file of Headscale

## How?

It reads and writes the json file through a WebDAV server (Nginx, Caddy, etc.), everything else are stored in the browser.

## Security

Notice that the WebUI comes with **NO AUTHENTICATION**, you can do this part with the web server. You should **NEVER** put the WebUI and your WebDAV endpoints outside of your tailnet.

## Deployment

WIP