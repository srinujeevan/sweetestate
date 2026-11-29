import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, PLATFORM_ID, inject, signal } from '@angular/core';
import { NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router } from '@angular/router';
import { BrandLogoComponent } from './brand-logo.component';

/** Only show the loader when a page takes longer than this to load (avoids flashing on fast navigations). */
export const ROUTE_LOADER_DELAY_MS = 250;

/**
 * Branded loading overlay shown while a lazy-loaded page downloads.
 * Browser-only, and never rendered during prerendering.
 */
@Component({
  selector: 'app-route-loader',
  imports: [BrandLogoComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (visible()) {
      <div class="route-loader" role="status" aria-live="polite">
        <app-brand-logo class="route-loader__logo" [size]="88" />
        <span class="visually-hidden">Loading page…</span>
      </div>
    }
  `,
  styles: `
    .route-loader { position: fixed; inset: 0; z-index: 90; display: grid; place-items: center; background: rgb(253 245 234 / .72); backdrop-filter: blur(2px); animation: fade-in .2s ease both; }
    .route-loader__logo { border-radius: 50%; box-shadow: 0 0 0 6px #fff, 0 10px 30px rgb(138 62 0 / .2); animation: pulse 1.2s ease-in-out infinite; }
    @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.06); } }
    @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
  `,
})
export class RouteLoaderComponent {
  protected readonly visible = signal(false);
  private timer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    const sub = inject(Router).events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        this.clear();
        this.timer = setTimeout(() => this.visible.set(true), ROUTE_LOADER_DELAY_MS);
      } else if (event instanceof NavigationEnd || event instanceof NavigationCancel || event instanceof NavigationError) {
        this.clear();
        this.visible.set(false);
      }
    });
    inject(DestroyRef).onDestroy(() => {
      sub.unsubscribe();
      this.clear();
    });
  }

  private clear(): void {
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
  }
}
