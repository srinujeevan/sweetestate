import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ContentStore } from '../../core/state/content.store';
import { WhatsAppCtaComponent } from './whatsapp-cta.component';

const NO_SOCIAL = { instagram: null, facebook: null, youtube: null };

describe('WhatsAppCtaComponent', () => {
  function render() {
    TestBed.configureTestingModule({ imports: [WhatsAppCtaComponent], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(WhatsAppCtaComponent);
    fixture.componentRef.setInput('message', 'Hello Sweet Estate');
    return fixture;
  }

  function clearNumber(): void {
    TestBed.inject(ContentStore).saveSettings({ whatsappNumber: null, social: NO_SOCIAL });
  }

  afterEach(() => TestBed.inject(ContentStore).resetToDefaults());

  it('links to wa.me with the business number and prefilled message', () => {
    const fixture = render();
    fixture.detectChanges();
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('a');
    expect(link.href).toBe('https://wa.me/917674095588?text=Hello%20Sweet%20Estate');
    expect(link.target).toBe('_blank');
    expect(link.rel).toContain('noopener');
  });

  it('falls back to the contact form when no WhatsApp number is configured', () => {
    const fixture = render();
    clearNumber();
    fixture.detectChanges();
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('a');
    expect(link.getAttribute('href')).toBe('/contact');
    expect(fixture.nativeElement.innerHTML).not.toContain('wa.me');
  });

  it('renders nothing when fallback is disabled and no number is configured', () => {
    const fixture = render();
    clearNumber();
    fixture.componentRef.setInput('showFallback', false);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('a')).toBeNull();
  });
});
