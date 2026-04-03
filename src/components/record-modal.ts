import type { TemplateResult } from 'lit'
import { LitElement, css, html } from 'lit'
import { customElement, property, state } from 'lit/decorators.js'

import type { DNSRecordObject } from '../types'
import './modal-element'

@customElement('record-modal')
export class RecordModal extends LitElement {
  @property({ type: Boolean }) open = false
  @property({ type: Object }) record: DNSRecordObject | null = null

  @state() private _name = ''
  @state() private _type = 'A'
  @state() private _value = ''

  static styles = css`
    .form-group {
      margin-bottom: 1rem;
    }

    label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
    }

    input, select {
      width: 100%;
      padding: 0.5rem;
      border: 1px solid #ccc;
      border-radius: 4px;
      box-sizing: border-box;
      font-size: 1rem;
    }

    .footer-actions {
      display: flex;
      justify-content: flex-end;
      gap: 0.5rem;
    }

    button {
      padding: 0.5rem 1rem;
      border: 1px solid #ccc;
      border-radius: 4px;
      background: #f5f5f5;
      cursor: pointer;
    }

    button.primary {
      background: #007bff;
      color: white;
      border-color: #007bff;
    }

    button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  `

  willUpdate (changedProperties: Map<string, any>): void {
    if (changedProperties.has('record') && this.record !== null) {
      this._name = this.record.name
      this._type = this.record.type
      this._value = this.record.value
    } else if (changedProperties.has('open') && this.open && this.record === null) {
      this._name = ''
      this._type = 'A'
      this._value = ''
    }
  }

  private _close (): void {
    this.dispatchEvent(new CustomEvent('close'))
  }

  private _save (): void {
    const record: DNSRecordObject = {
      name: this._name,
      type: this._type,
      value: this._value
    }
    this.dispatchEvent(new CustomEvent('save-record', {
      detail: { record, original: this.record },
      bubbles: true,
      composed: true
    }))
    this._close()
  }

  private _onNameInput (e: Event): void {
    this._name = (e.target as HTMLInputElement).value
  }

  private _onTypeChange (e: Event): void {
    this._type = (e.target as HTMLSelectElement).value
  }

  private _onValueInput (e: Event): void {
    this._value = (e.target as HTMLInputElement).value
  }

  render (): TemplateResult {
    const title = this.record !== null ? 'Edit Record' : 'Add Record'
    const isValid = this._name.trim() !== '' && this._value.trim() !== ''

    return html`
      <modal-element .open=${this.open} @close=${this._close}>
        <div slot="title">${title}</div>
        <div class="form">
          <div class="form-group">
            <label>Name</label>
            <input 
              type="text" 
              .value=${this._name} 
              @input=${this._onNameInput}
              placeholder="e.g. git.internal"
            >
          </div>

          <div class="form-group">
            <label>Type</label>
            <select .value=${this._type} @change=${this._onTypeChange}>
              <option value="A">A</option>
              <option value="AAAA">AAAA</option>
              <option value="CNAME">CNAME</option>
              <option value="TXT">TXT</option>
              <option value="MX">MX</option>
            </select>
          </div>

          <div class="form-group">
            <label>Value</label>
            <input 
              type="text" 
              .value=${this._value} 
              @input=${this._onValueInput}
              placeholder="e.g. 100.64.0.1"
            >
          </div>
        </div>

        <div slot="footer">
          <button @click=${this._close}>Cancel</button>
          <button class="primary" ?disabled=${!isValid} @click=${this._save}>
            ${this.record !== null ? 'Save Changes' : 'Add Record'}
          </button>
        </div>
      </modal-element>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'record-modal': RecordModal
  }
}
