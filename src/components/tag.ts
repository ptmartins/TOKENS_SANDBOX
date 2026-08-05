import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('iw-tag')
export class MyTag extends LitElement {
  @property({ type: String }) label = '';

  static styles = css`
    :host {
      display: inline-block;
      background: var(--color-brand-success);
      color: white;
      border-radius: 4px;
      padding: calc(var(--spacing-sm) / 2) var(--spacing-sm);
      font-size: 0.875rem;
      font-weight: 600;
      line-height: 1;
    }
  `;

  render() {
    const value = this.label || html`<slot></slot>`;
    return html`${value}`;
  }
}
