import { Component } from '@angular/core';
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { ROUTE_LOADER_DELAY_MS, RouteLoaderComponent } from './route-loader.component';

@Component({ template: '' })
class BlankPage {}

describe('RouteLoaderComponent', () => {
  let fixture: ComponentFixture<RouteLoaderComponent>;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouteLoaderComponent],
      providers: [
        provideRouter([
          { path: '', component: BlankPage },
          // Simulates a slow lazy-loaded page.
          { path: 'slow', loadComponent: () => new Promise((r) => setTimeout(() => r(BlankPage), 1000)) },
        ]),
      ],
    });
    fixture = TestBed.createComponent(RouteLoaderComponent);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  const loader = () => fixture.nativeElement.querySelector('.route-loader') as HTMLElement | null;

  it('shows the logo while a slow page loads, then hides it', fakeAsync(() => {
    router.navigateByUrl('/slow');
    tick(ROUTE_LOADER_DELAY_MS + 10);
    fixture.detectChanges();
    expect(loader()).toBeTruthy();
    expect(loader()!.querySelector('img')!.getAttribute('src')).toContain('sweetestate-logo-badge.png');
    tick(1000);
    fixture.detectChanges();
    expect(loader()).toBeNull();
  }));

  it('does not flash for fast navigations', fakeAsync(() => {
    router.navigateByUrl('/');
    tick(ROUTE_LOADER_DELAY_MS + 10);
    fixture.detectChanges();
    expect(loader()).toBeNull();
  }));
});
