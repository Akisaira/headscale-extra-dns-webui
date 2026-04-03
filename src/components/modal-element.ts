import { LitElement, html, css } from 'lit'
import type { TemplateResult } from 'lit'
import { customElement, property } from 'lit/decorators.js'

@customElement('modal-element')
export class ModalElement extends LitElement {
  @property({ type: Boolean }) open = false
  @property({ type: String }) title = ''

  static styles = css`
    .backdrop {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s;
    }

    .backdrop.open {
      opacity: 1;
      pointer-events: auto;
    }

    .modal {
      background: white;
      border-radius: 8px;
      width: 90%;
      max-width: 500px;
      max-height: 90vh;
      overflow-y: auto;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      transform: translateY(20px);
      transition: transform 0.2s;
    }

    .backdrop.open .modal {
      transform: translateY(0);
    }

    .header {
      padding: 1rem;
      border-bottom: 1px solid #eee;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .header h2 {
      margin: 0;
      font-size: 1.25rem;
    }

    .close-btn {
      background: none;
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
      color: #666;
    }

    .content {
      padding: 1rem;
    }

    .footer {
      padding: 1rem;
      border-top: 1px solid #eee;
      display: flex;
      justify-content: flex-end;
      gap: 0.5rem;
    }
  `

  private _close (): void {
    this.dispatchEvent(new CustomEvent('close'))
  }

  private _onBackdropClick (e: MouseEvent): void {
    if (e.target === e.currentTarget) {
      this._close()
    }
  }

  render (): TemplateResult {
    return html`
      <div class="backdrop ${this.open ? 'open' : ''}" @click=${this._onBackdropClick}>
        <div class="modal">
          <div class="header">
            <h2>${this.title}</h2>
            <button class="close-btn" @click=${this._close}>&times;</button>
          </div>
          <div class="content">
            <slot></slot>
          </div>
          <div class="footer">
            <slot name="footer"></slot>
          </div>
        </div>
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'modal-element': ModalElement
  }
}
