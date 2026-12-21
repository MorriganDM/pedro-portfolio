import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectCarousel } from './project-carousel';

describe('ProjectCarousel', () => {
  let component: ProjectCarousel;
  let fixture: ComponentFixture<ProjectCarousel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectCarousel],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectCarousel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('allows the full-size link to open the current slide', () => {
    fixture.componentRef.setInput('images', [
      { src: 'first.webp', alt: 'First' },
      { src: 'second.webp', alt: 'Second' }
    ]);
    component.isZoomOpen = true;
    fixture.detectChanges();
    fixture.nativeElement.querySelector('.zoom-controls button:last-child').click();
    fixture.detectChanges();

    const link = fixture.nativeElement.querySelector('.zoom-header a') as HTMLAnchorElement;
    expect(link.getAttribute('href')).toBe('second.webp');
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    link.dispatchEvent(click);
    expect(click.defaultPrevented).toBe(false);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
