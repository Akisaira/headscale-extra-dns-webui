import type { TemplateResult } from 'lit'
import { LitElement, css, html } from 'lit'
import { customElement, property, state } from 'lit/decorators.js'

import { testWebDAV } from '../utils/api'
import { getConfig, setConfig } from '../utils/config'
import './modal-element'

@customElement('config-modal')
export class ConfigModal extends LitElement {
  @property({ type: Boolean }) open = false

  @state() private _webDavEndpoint = ''
  @state() private _webDavStatus: 'idle' | 'testing' | 'success' | 'error' = 'idle'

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
  `

  connectedCallback (): void {
    super.connectedCallback()
    this._loadConfig()
  }

  private _loadConfig (): void {
    const config = getConfig()
    this._webDavEndpoint = config.webDavEndpoint
  }

  private async _testWebDAV (): Promise<void> {
    this._webDavStatus = 'testing'
    const ok = await testWebDAV(this._webDavEndpoint)
    this._webDavStatus = ok ? 'success' : 'error'
  }

  private _save (): void {
    setConfig({
      webDavEndpoint: this._webDavEndpoint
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
