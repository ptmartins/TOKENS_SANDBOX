import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('iw-button')
export class MyButton extends LitElement {
  static styles = css`
    button {
      background-color: var(--color-brand-primary);
      color: white;
      padding: var(--spacing-sm) var(--spacing-md);
      border: none;
      border-radius: 4px;
      font-weight: bold;
      cursor: pointer;
      font-size: 1rem;
    }
    button:hover {
      filter: brightness(0.9);
    }
  `;

  render() {
    return html`<button><slot></slot></button>`;
  }
}
