import type { DNSRecordObject } from '../types'

export async function getDNSRecords (url: string): Promise<DNSRecordObject[]> {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Failed to fetch DNS records: ${response.statusText}`)
  }
  return await response.json()
}

export async function putDNSRecords (url: string, data: DNSRecordObject[]): Promise<Response> {
  const response = await fetch(url, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  })
  if (!response.ok) {
    throw new Error(`Failed to save DNS records: ${response.statusText}`)
  }
  return response
}

export async function testWebDAV (url: string): Promise<boolean> {
  try {
    const response = await fetch(url, { method: 'GET' })
    return response.ok
  } catch {
    return false
  }
}

export async function testHeadscale (url: string, key: string): Promise<boolean> {
  try {
    const response = await fetch(`${url}/api/v1/node`, {
      headers: {
        Authorization: `Bearer ${key}`
      }
    })
    return response.ok
  } catch {
    return false
  }
}
