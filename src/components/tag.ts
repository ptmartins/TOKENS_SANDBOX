import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('iw-input')
export class MyInput extends LitElement {
  @property({ type: String }) placeholder = '';

  static styles = css`
    input {
      border: 2px solid var(--color-brand-secondary);
      padding: var(--spacing-sm);
      border-radius: 4px;
      color: var(--color-text-body);
      font-size: 1rem;
    }
    input:focus {
      outline: none;
      border-color: var(--color-brand-primary);
    }
  `;

  render() {
    return html`<input type="text" placeholder="${this.placeholder}" />`;
  }
}
