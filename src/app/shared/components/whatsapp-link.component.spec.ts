import { TestBed } from '@angular/core/testing';
import { ContentStore } from '../../core/state/content.store';
import { WhatsAppLinkComponent } from './whatsapp-link.component';

describe('WhatsAppLinkComponent', () => {
  afterEach(() => TestBed.inject(ContentStore).resetToDefaults());

  it('shows the clickable number with the welcome message by default', () => {
    const fixture = TestBed.createComponent(WhatsAppLinkComponent);
    fixture.componentRef.setInput('prefix', 'WhatsApp:');
    fixture.detectChanges();
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('a');
    expect(link.href).toBe(
      'https://wa.me/917674095588?text=Hi%2C%20I%20visited%20your%20website%20and%20would%20like%20to%20know%20more%20about%20your%20services.',
    );
    expect(link.textContent).toContain('+91 76740 95588');
    expect(link.textContent).toContain('WhatsApp:');
    expect(link.target).toBe('_blank');
    expect(link.querySelector('app-icon')).toBeTruthy();
  });

  it('renders nothing when no number is configured', () => {
    TestBed.inject(ContentStore).saveSettings({
      whatsappNumber: null,
      social: { instagram: null, facebook: null, youtube: null },
    });
    const fixture = TestBed.createComponent(WhatsAppLinkComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('a')).toBeNull();
  });
});
