import type { TemplateResult } from 'lit'
import { LitElement, css, html } from 'lit'
import { customElement, property, state } from 'lit/decorators.js'

import { testHeadscale, testWebDAV } from '../utils/api'
import { getConfig, setConfig } from '../utils/config'
import './modal-element'

@customElement('config-modal')
export class ConfigModal extends LitElement {
  @property({ type: Boolean }) open = false

  @state() private _webDavEndpoint = ''
  @state() private _headscaleEndpoint = ''
  @state() private _headscaleApiKey = ''
  @state() private _username = ''

  @state() private _webDavStatus: 'idle' | 'testing' | 'success' | 'error' = 'idle'
  @state() private _headscaleStatus: 'idle' | 'testing' | 'success' | 'error' = 'idle'

  static styles = css`
    .form {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    label {
      display: block;
      font-weight: 500;
    }

    .input-row {
      display: flex;
      flex-grow: 1;
      gap: 0.5rem;
      align-items: center;
    }

    input {
      flex-grow: 1;
      padding: 0.5rem;
      border: 1px solid #ccc;
      border-radius: 4px;
      box-sizing: border-box;
    }

    button {
      padding: 0.5rem 1rem;
      border: 1px solid #ccc;
      border-radius: 4px;
      background: #f5f5f5;
      cursor: pointer;
      white-space: nowrap;
    }

    button.primary {
      background: #007bff;
      color: white;
      border-color: #007bff;
    }

    .status {
      font-size: 0.875rem;
      min-width: 80px;
    }

    .status.success { color: green; }
    .status.error { color: red; }
    
    /* Placeholder for status in rows without test buttons to align widths */
    .status-placeholder {
      min-width: 80px;
    }
    
    .button-placeholder {
      width: 58px; /* Approximate width of "Test" button */
    }
  `

  connectedCallback (): void {
    super.connectedCallback()
    this._loadConfig()
  }

  private _loadConfig (): void {
    const config = getConfig()
    this._webDavEndpoint = config.webDavEndpoint
    this._headscaleEndpoint = config.headscaleEndpoint
    this._headscaleApiKey = config.headscaleApiKey
    this._username = config.username
  }

  private async _testWebDAV (): Promise<void> {
    this._webDavStatus = 'testing'
    const ok = await testWebDAV(this._webDavEndpoint)
    this._webDavStatus = ok ? 'success' : 'error'
  }

  private async _testHeadscale (): Promise<void> {
    this._headscaleStatus = 'testing'
    const ok = await testHeadscale(this._headscaleEndpoint, this._headscaleApiKey)
    this._headscaleStatus = ok ? 'success' : 'error'
  }

  private _save (): void {
    setConfig({
      webDavEndpoint: this._webDavEndpoint,
      headscaleEndpoint: this._headscaleEndpoint,
      headscaleApiKey: this._headscaleApiKey,
      username: this._username
    })
    this.dispatchEvent(new CustomEvent('config-saved', { bubbles: true, composed: true }))
    this._close()
  }

  private _close (): void {
    this.dispatchEvent(new CustomEvent('close'))
  }

  private _onWebDavInput (e: Event): void {
    this._webDavEndpoint = (e.target as HTMLInputElement).value
    this._webDavStatus = 'idle'
  }

  private _onHeadscaleInput (e: Event): void {
    this._headscaleEndpoint = (e.target as HTMLInputElement).value
    this._headscaleStatus = 'idle'
  }

  private _onApiKeyInput (e: Event): void {
    this._headscaleApiKey = (e.target as HTMLInputElement).value
    this._headscaleStatus = 'idle'
  }

  private _onUsernameInput (e: Event): void {
    this._username = (e.target as HTMLInputElement).value
  }

  render (): TemplateResult {
    return html`
      <modal-element .open=${this.open} @close=${this._close}>
        <div slot="title">Configuration</div>
        <div class="form">
          <div class="form-group">
            <label>WebDAV Endpoint</label>
            <div class="input-row">
              <input type="text" .value=${this._webDavEndpoint} @input=${this._onWebDavInput}>
              <button @click=${this._testWebDAV} ?disabled=${this._webDavStatus === 'testing'}>
                ${this._webDavStatus === 'testing' ? 'Testing...' : 'Test'}
              </button>
              <span class="status ${this._webDavStatus}">
                ${this._webDavStatus === 'success' ? 'Connected' : this._webDavStatus === 'error' ? 'Failed' : ''}
              </span>
            </div>
          </div>

          <div class="form-group">
            <label>Headscale Endpoint</label>
            <div class="input-row">
              <input type="text" .value=${this._headscaleEndpoint} @input=${this._onHeadscaleInput}>
              <div class="button-placeholder"></div>
              <div class="status-placeholder"></div>
            </div>
          </div>

          <div class="form-group">
            <label>Headscale API Key</label>
            <div class="input-row">
              <input type="password" .value=${this._headscaleApiKey} @input=${this._onApiKeyInput}>
              <button @click=${this._testHeadscale} ?disabled=${this._headscaleStatus === 'testing'}>
                ${this._headscaleStatus === 'testing' ? 'Testing...' : 'Test'}
              </button>
              <span class="status ${this._headscaleStatus}">
                ${this._headscaleStatus === 'success' ? 'Valid' : this._headscaleStatus === 'error' ? 'Invalid' : ''}
              </span>
            </div>
          </div>

          <div class="form-group">
            <label>Username</label>
            <div class="input-row">
              <input type="text" .value=${this._username} @input=${this._onUsernameInput}>
              <div class="button-placeholder"></div>
              <div class="status-placeholder"></div>
            </div>
          </div>
        </div>

        <div slot="footer">
          <button @click=${this._close}>Cancel</button>
          <button class="primary" @click=${this._save}>Save Configuration</button>
        </div>
      </modal-element>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'config-modal': ConfigModal
  }
}
