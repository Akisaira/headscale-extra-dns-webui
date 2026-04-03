const PREFIX = 'headscale_dns_'

export interface Config {
  webDavEndpoint: string
}

export function getConfig (): Config {
  return {
    webDavEndpoint: localStorage.getItem(`${PREFIX}webDavEndpoint`) ?? ''
  }
}

export function setConfig (config: Partial<Config>): void {
  if (config.webDavEndpoint !== undefined) localStorage.setItem(`${PREFIX}webDavEndpoint`, config.webDavEndpoint)
}

export function getWebDavEndpoint (): string {
  return localStorage.getItem(`${PREFIX}webDavEndpoint`) ?? ''
}

export function setWebDavEndpoint (value: string): void {
  localStorage.setItem(`${PREFIX}webDavEndpoint`, value)
}
