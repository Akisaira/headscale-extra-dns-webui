import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'

@customElement('main-element')
export class MainElement extends LitElement {
  render () {
    return html`
      <div>Hello World</div>  
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'main-element': MainElement
  }
}
