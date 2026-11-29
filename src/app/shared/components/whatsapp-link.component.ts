import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { WhatsAppMessages, WhatsAppService } from '../../core/services/whatsapp.service';
import { TrackClickDirective } from '../directives/track-click.directive';
import { IconComponent } from './icon.component';

/**
 * Inline, clickable WhatsApp number (icon + number) using official Click to Chat
 * (https://wa.me/<number>?text=<message>). Opens the WhatsApp app on phones and
 * WhatsApp Web / desktop on computers. Renders nothing when no number is configured.
 * Styling is inherited from the surrounding text so it fits any location.
 */
@Component({
  selector: 'app-whatsapp-link',
  imports: [IconComponent, TrackClickDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display:contents' },
  template: `
    @if (url(); as href) {
      <a
        class="wa-link"
        [href]="href"
        target="_blank"
        rel="noopener noreferrer"
        appTrack="whatsapp_click"
        [trackParams]="{ location: location() }"
      >
        <app-icon name="whatsapp" [size]="iconSize()" />
        @if (prefix()) {
          <span>{{ prefix() }}</span>
        }
        <span class="wa-link__number">{{ whatsapp.displayNumber() }}</span>
        <span class="visually-hidden">(chat on WhatsApp, opens WhatsApp)</span>
      </a>
    }
  `,
  styles: `
    .wa-link { display: inline-flex; align-items: center; gap: 6px; color: inherit; font-weight: inherit; text-decoration: none; white-space: nowrap; }
    .wa-link:hover .wa-link__number { text-decoration: underline; }
  `,
})
export class WhatsAppLinkComponent {
  protected readonly whatsapp = inject(WhatsAppService);
  /** Pre-filled message; defaults to the site welcome message. */
  readonly message = input<string>(WhatsAppMessages.general());
  /** Optional text before the number, e.g. 'WhatsApp:'. */
  readonly prefix = input<string | null>(null);
  readonly iconSize = input(16);
  /** Analytics location label. */
  readonly location = input('inline');

  protected readonly url = computed(() => this.whatsapp.link(this.message()));
}
