import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { WorkComponent } from './work';

describe('Public work page', () => {
  it('leads with client work, then products, then other work, with a free quote', async () => {
    TestBed.configureTestingModule({
      imports: [WorkComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const fixture = TestBed.createComponent(WorkComponent);
    fixture.detectChanges();
    const http = TestBed.inject(HttpTestingController);
    http.expectOne((req) => req.url.includes('/projects')).flush([
      {
        _id: '1',
        title: 'OvieraCore — Attendance and Payroll',
        client: 'OvieraCore',
        shortDescription: 'Attendance, payroll and invoices.',
        fullDescription: 'A company workspace.',
        features: ['Payroll'],
        tags: ['React'],
        link: 'https://ovieracore.com/',
        category: 'Web',
        status: { phase: 'Production' },
      },
      {
        _id: '2',
        title: 'Cairn — Run Your Apps on Your Own Servers',
        product: true,
        shortDescription: 'Self-hosted platform.',
        fullDescription: 'A platform.',
        features: ['GitOps'],
        tags: ['Kubernetes'],
        category: 'DevOps',
        status: { phase: 'Production' },
      },
      {
        _id: '3',
        title: 'ClassStream — Live Education Platform',
        shortDescription: 'Live classes and DRM video.',
        fullDescription: 'A school platform.',
        features: ['Live classes'],
        tags: ['Angular'],
        category: 'Web',
        status: { phase: 'Production' },
      },
    ]);
    await fixture.whenStable();
    fixture.detectChanges();
    const text = fixture.nativeElement.textContent as string;
    const el = fixture.nativeElement as HTMLElement;
    expect(text).toContain('Recent client work');
    expect(text).toContain('Built for OvieraCore');
    expect(text).toContain('Products I build and run');
    expect(text).toContain('More work');
    expect(text).toContain('ClassStream');
    expect(text).toContain('Get a free quote');
    expect(text).toContain('How it works');
    expect(text).toContain('Free written quote');
    expect(text).not.toMatch(/pricing analysis/i);
    expect(text).not.toContain('base service fee');
    expect(el.querySelector('h1')?.textContent).toContain('Web apps for businesses');
    expect(el.querySelector('a[href="/book"]')).toBeTruthy();
    expect(el.querySelector('app-site-footer')).toBeTruthy();
    expect(el.querySelector('a[href="/contact"]')).toBeTruthy();
    expect(el.querySelector('a[href="/work/1"]')).toBeTruthy();
    expect(el.querySelector('a.live-link[href="https://ovieracore.com/"]')?.textContent).toContain('ovieracore.com');
    expect(el.querySelector('img[src*="ovieracore-live"]')).toBeTruthy();
    expect(el.querySelector('img[src*="cairn-live"]')).toBeTruthy();
    expect(el.querySelector('img[src*="github"]')).toBeFalsy();
    http.verify();
  });
});
