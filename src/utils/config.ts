const PREFIX = 'headscale_dns_'

export interface Config {
  webDavEndpoint: string
  headscaleEndpoint: string
  headscaleApiKey: string
  username: string
}

export function getConfig (): Config {
  return {
    webDavEndpoint: localStorage.getItem(`${PREFIX}webDavEndpoint`) ?? '',
    headscaleEndpoint: localStorage.getItem(`${PREFIX}headscaleEndpoint`) ?? '',
    headscaleApiKey: localStorage.getItem(`${PREFIX}headscaleApiKey`) ?? '',
    username: localStorage.getItem(`${PREFIX}username`) ?? ''
  }
}

export function setConfig (config: Partial<Config>): void {
  if (config.webDavEndpoint !== undefined) localStorage.setItem(`${PREFIX}webDavEndpoint`, config.webDavEndpoint)
  if (config.headscaleEndpoint !== undefined) localStorage.setItem(`${PREFIX}headscaleEndpoint`, config.headscaleEndpoint)
  if (config.headscaleApiKey !== undefined) localStorage.setItem(`${PREFIX}headscaleApiKey`, config.headscaleApiKey)
  if (config.username !== undefined) localStorage.setItem(`${PREFIX}username`, config.username)
}

export function getWebDavEndpoint (): string {
  return localStorage.getItem(`${PREFIX}webDavEndpoint`) ?? ''
}

export function setWebDavEndpoint (value: string): void {
  localStorage.setItem(`${PREFIX}webDavEndpoint`, value)
}

export function getHeadscaleEndpoint (): string {
  return localStorage.getItem(`${PREFIX}headscaleEndpoint`) ?? ''
}

export function setHeadscaleEndpoint (value: string): void {
  localStorage.setItem(`${PREFIX}headscaleEndpoint`, value)
}

export function getHeadscaleApiKey (): string {
  return localStorage.getItem(`${PREFIX}headscaleApiKey`) ?? ''
}

export function setHeadscaleApiKey (value: string): void {
  localStorage.setItem(`${PREFIX}headscaleApiKey`, value)
}

export function getUsername (): string {
  return localStorage.getItem(`${PREFIX}username`) ?? ''
}

export function setUsername (value: string): void {
  localStorage.setItem(`${PREFIX}username`, value)
}
