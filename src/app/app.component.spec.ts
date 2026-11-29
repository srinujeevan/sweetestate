import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app.component';
import { ContentStore } from './core/state/content.store';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter([]), provideHttpClient()],
    }).compileComponents();
  });

  it('renders the shell: skip link, header, main and footer', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.skip-link')?.getAttribute('href')).toBe('#main-content');
    expect(el.querySelector('app-header nav[aria-label="Main"]')).toBeTruthy();
    expect(el.querySelector('main#main-content')).toBeTruthy();
    expect(el.querySelector('app-footer')?.textContent).toContain('Tapeswaram Vaari Sweet Estate');
  });

  afterEach(() => TestBed.inject(ContentStore).resetToDefaults());

  it('links the header, footer and floating button to WhatsApp chat', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const expected = 'https://wa.me/917674095588?text=';
    for (const area of ['app-header', 'app-footer', 'app-contact-fab']) {
      const link = el.querySelector<HTMLAnchorElement>(`${area} a[href^="https://wa.me/"]`);
      expect(link?.href).withContext(area).toContain(expected);
      expect(link?.target).withContext(area).toBe('_blank');
    }
    expect(el.querySelector('app-header')?.textContent).toContain('+91 76740 95588');
    expect(el.querySelector('app-footer')?.textContent).toContain('+91 76740 95588');
  });

  it('shows the call/enquire button instead of a WhatsApp link when no number is configured', () => {
    TestBed.inject(ContentStore).saveSettings({
      whatsappNumber: null,
      social: { instagram: null, facebook: null, youtube: null },
    });
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const fab: HTMLElement = fixture.nativeElement.querySelector('app-contact-fab');
    expect(fab.innerHTML).not.toContain('wa.me');
    expect(fab.querySelector('button[aria-expanded]')).toBeTruthy();
  });
});
