import { LitElement, html, css } from 'lit'
import type { TemplateResult } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import type { DNSRecordObject } from '../types'

@customElement('dns-table')
export class DNSTable extends LitElement {
  @property({ type: Array }) records: DNSRecordObject[] = []

  static styles = css`
    :host {
      display: block;
      width: 100%;
      overflow-x: auto;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 1rem;
      background: white;
    }

    th, td {
      text-align: left;
      padding: 0.75rem 1rem;
      border-bottom: 1px solid #eee;
    }

    th {
      background: #f8f9fa;
      font-weight: 600;
      color: #444;
    }

    tr:hover {
      background: #fcfcfc;
    }

    .actions {
      display: flex;
      gap: 0.5rem;
    }

    .btn {
      padding: 0.25rem 0.5rem;
      border: 1px solid #ccc;
      border-radius: 4px;
      background: white;
      cursor: pointer;
      font-size: 0.875rem;
    }

    .btn:hover {
      background: #f0f0f0;
    }

    .btn-delete {
      color: #c00;
      border-color: #fcc;
    }

    .btn-delete:hover {
      background: #fee;
    }

    .empty {
      padding: 2rem;
      text-align: center;
      color: #888;
    }
  `

  private _edit (record: DNSRecordObject): void {
    this.dispatchEvent(new CustomEvent('edit-record', { detail: record, bubbles: true, composed: true }))
  }

  private _delete (record: DNSRecordObject): void {
    this.dispatchEvent(new CustomEvent('delete-record', { detail: record, bubbles: true, composed: true }))
  }

  render (): TemplateResult {
    if (this.records.length === 0) {
      return html`<div class="empty">No records found.</div>`
    }

    return html`
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Value</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${this.records.map((record) => html`
            <tr>
              <td>${record.name}</td>
              <td>${record.type}</td>
              <td>${record.value}</td>
              <td class="actions">
                <button class="btn" @click=${(): void => { this._edit(record) }}>Edit</button>
                <button class="btn btn-delete" @click=${(): void => { this._delete(record) }}>Delete</button>
              </td>
            </tr>
          `)}
        </tbody>
      </table>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'dns-table': DNSTable
  }
}
