import { LitElement, html, css } from 'lit'
import type { TemplateResult } from 'lit'
import { customElement, state } from 'lit/decorators.js'

import type { DNSRecordObject } from '../types'
import { getDNSRecords, putDNSRecords } from '../utils/api'
import { getWebDavEndpoint } from '../utils/config'
import './config-modal'
import './dns-table'
import './record-modal'

@customElement('main-view')
export class MainView extends LitElement {
  @state() private _records: DNSRecordObject[] = []
  @state() private _searchQuery = ''
  @state() private _configOpen = false
  @state() private _recordModalOpen = false
  @state() private _editingRecord: DNSRecordObject | null = null
  @state() private _loading = false
  @state() private _error = ''

  static styles = css`
    :host {
      display: block;
      font-family: system-ui, -apple-system, sans-serif;
      max-width: 1000px;
      margin: 0 auto;
      padding: 1rem;
    }

    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      gap: 1rem;
    }

    .search-box {
      flex-grow: 1;
      max-width: 400px;
    }

    .search-box input {
      width: 100%;
      padding: 0.6rem 1rem;
      border: 1px solid #ccc;
      border-radius: 20px;
      font-size: 1rem;
      outline: none;
    }

    .search-box input:focus {
      border-color: #007bff;
      box-shadow: 0 0 0 2px rgba(0,123,255,0.25);
    }

    .actions {
      display: flex;
      gap: 0.5rem;
    }

    .btn {
      padding: 0.6rem 1rem;
      border: 1px solid #ccc;
      border-radius: 6px;
      background: white;
      cursor: pointer;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 0.4rem;
    }

    .btn:hover {
      background: #f8f9fa;
    }

    .btn-primary {
      background: #007bff;
      color: white;
      border-color: #007bff;
    }

    .btn-primary:hover {
      background: #0069d9;
    }

    .error-banner {
      background: #fee;
      color: #c00;
      padding: 1rem;
      border-radius: 8px;
      margin-bottom: 1rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .loader {
      text-align: center;
      padding: 3rem;
      color: #666;
    }
  `

  connectedCallback (): void {
    super.connectedCallback()
    void this._fetchData()
  }

  private async _fetchData (): Promise<void> {
    const endpoint = getWebDavEndpoint()
    if (endpoint === '') {
      this._error = 'WebDAV endpoint not configured. Please open Settings.'
      return
    }

    this._loading = true
    this._error = ''
    try {
      this._records = await getDNSRecords(endpoint)
    } catch (e: unknown) {
      if (e instanceof Error) {
        this._error = e.message
      } else {
        this._error = 'Failed to fetch data'
      }
      this._records = []
    } finally {
      this._loading = false
    }
  }

  private async _saveData (newRecords: DNSRecordObject[]): Promise<void> {
    const endpoint = getWebDavEndpoint()
    if (endpoint === '') return

    this._loading = true
    try {
      await putDNSRecords(endpoint, newRecords)
      this._records = newRecords
      this._error = ''
    } catch (e: unknown) {
      if (e instanceof Error) {
        this._error = `Failed to save: ${e.message}`
      } else {
        this._error = 'Failed to save data'
      }
    } finally {
      this._loading = false
    }
  }

  private _onSearch (e: Event): void {
    this._searchQuery = (e.target as HTMLInputElement).value.toLowerCase()
  }

  private _onConfigSaved (): void {
    void this._fetchData()
  }

  private _onAddRecord (): void {
    this._editingRecord = null
    this._recordModalOpen = true
  }

  private _onEditRecord (e: CustomEvent): void {
    this._editingRecord = e.detail
    this._recordModalOpen = true
  }

  private _onDeleteRecord (e: CustomEvent): void {
    const record = e.detail as DNSRecordObject
    if (confirm(`Are you sure you want to delete ${record.name} (${record.type})?`)) {
      const newRecords = this._records.filter((r) => r !== record)
      void this._saveData(newRecords)
    }
  }

  private _onSaveRecord (e: CustomEvent): void {
    const { record, original } = e.detail as { record: DNSRecordObject, original: DNSRecordObject | null }
    let newRecords: DNSRecordObject[]

    if (original !== null) {
      // Edit mode
      newRecords = this._records.map((r) => (r === original ? record : r))
    } else {
      // Add mode
      newRecords = [...this._records, record]
    }

    void this._saveData(newRecords)
  }

  private _openConfig (): void {
    this._configOpen = true
  }

  private _closeConfig (): void {
    this._configOpen = false
  }

  render (): TemplateResult {
    const filteredRecords = this._records.filter((r) => {
      return r.name.toLowerCase().includes(this._searchQuery) ||
             r.value.toLowerCase().includes(this._searchQuery)
    })

    return html`
      <header>
        <div class="search-box">
          <input 
            type="text" 
            placeholder="Search records by name or value..." 
            .value=${this._searchQuery}
            @input=${this._onSearch}
          >
        </div>

        <div class="actions">
          <button class="btn btn-primary" @click=${this._onAddRecord}>
            Add Record
          </button>
          <button class="btn" @click=${this._openConfig}>
            Settings
          </button>
        </div>
      </header>

      ${this._error !== ''
        ? html`
          <div class="error-banner">
            <span>${this._error}</span>
            <button class="btn" @click=${this._fetchData}>Retry</button>
          </div>
        `
        : ''}

      ${this._loading
        ? html`
          <div class="loader">Processing...</div>
        `
        : html`
          <dns-table 
            .records=${filteredRecords}
            @edit-record=${this._onEditRecord}
            @delete-record=${this._onDeleteRecord}
          ></dns-table>
        `}

      <config-modal 
        .open=${this._configOpen} 
        @close=${this._closeConfig}
        @config-saved=${this._onConfigSaved}
      ></config-modal>

      <record-modal
        .open=${this._recordModalOpen}
        .record=${this._editingRecord}
        @close=${() => { this._recordModalOpen = false }}
        @save-record=${this._onSaveRecord}
      ></record-modal>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'main-view': MainView
  }
}
