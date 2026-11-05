import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  template: `
    <p class="stat__label">{{ label() }}</p>
    <p class="stat__value">{{ value() }}</p>
    @if (hint()) {
      <p class="stat__hint">{{ hint() }}</p>
    }
  `,
  styles: `
    :host {
      display: grid;
      align-content: start;
      gap: 8px;
      padding: 20px;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      background: var(--surface);
      box-shadow: var(--shadow-sm);
    }

    .stat__label {
      color: var(--text-muted);
      font-size: 0.8125rem;
    }

    .stat__value {
      font-size: 1.75rem;
      font-weight: 500;
      line-height: 1;
      font-variant-numeric: tabular-nums;
    }

    .stat__hint {
      color: var(--text-subtle);
      font-size: 0.75rem;
    }

    @media (max-width: 479px) {
      :host {
        padding: 16px;
      }

      .stat__value {
        font-size: 1.5rem;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatCardComponent {
  readonly label = input.required<string>();
  readonly value = input.required<string | number>();
  readonly hint = input<string>();
}
