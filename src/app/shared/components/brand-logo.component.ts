import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SITE_CONFIG } from '../../core/config/site.config';

/**
 * The official SweetEstate logo. One component so every placement (header,
 * footer, loader) uses the same file and keeps its aspect ratio.
 * Decorative by default: pass `alt` when the logo is not inside a labelled link.
 */
@Component({
  selector: 'app-brand-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'brand-logo', '[style.--logo-size.px]': 'size()' },
  template: `
    <img
      [src]="logo.badge"
      [attr.alt]="alt()"
      [attr.width]="logo.width"
      [attr.height]="logo.height"
      [attr.fetchpriority]="priority() ? 'high' : null"
      decoding="async"
    />
  `,
  styles: `
    :host { display: inline-flex; flex: none; width: var(--logo-size); height: var(--logo-size); }
    img { width: 100%; height: 100%; object-fit: contain; border-radius: 50%; }
  `,
})
export class BrandLogoComponent {
  protected readonly logo = SITE_CONFIG.logo;
  /** Rendered size in CSS pixels (the logo is square). */
  readonly size = input(48);
  readonly alt = input('');
  /** Load early (use for the header logo, which appears on every page). */
  readonly priority = input(false);
}
