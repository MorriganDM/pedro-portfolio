import { Location } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { PROJECTS } from './data/projects';
import { translateProject } from './data/projects.en';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    TestBed.inject(Location).go('/');
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('switches both ways in place and retains the project list and current slide', async () => {
    TestBed.inject(Location).go('/#projects');
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const heading = page.querySelector('h1');
    const cards = page.querySelectorAll<HTMLElement>('.project-card');
    const pontoCego = cards[1];
    const image = pontoCego.querySelector<HTMLImageElement>('img');
    const english = page.querySelector<HTMLAnchorElement>('a[hreflang="en"]')!;
    const portuguese = page.querySelector<HTMLAnchorElement>('a[hreflang="pt-BR"]')!;

    expect(heading?.textContent).toContain('Desenvolvedor Full Stack');
    expect(cards).toHaveLength(7);
    expect(cards[0].querySelector('h3')?.textContent).toBe('Employee Manager System');
    expect(pontoCego.querySelector('h3')?.textContent).toBe('Ponto Cego 2.0');
    expect(cards[2].querySelector('h3')?.textContent).toBe('CarolinaCordeiro.Art');
    expect(english.getAttribute('href')).toBe('/en/#projects');

    pontoCego.querySelector<HTMLButtonElement>('button[aria-label="Próxima imagem"]')!.click();
    await fixture.whenStable();
    expect(image?.getAttribute('src')).toContain('ponto-cego/artigos.webp');

    english.click();
    await fixture.whenStable();
    expect(heading?.textContent).toContain('Full Stack Developer');
    expect(page.querySelectorAll('.project-card')).toHaveLength(7);
    expect(pontoCego).toBe(page.querySelectorAll('.project-card')[1]);
    expect(image?.alt).toContain('Article archive');
    expect(image?.getAttribute('src')).toContain('ponto-cego/artigos.webp');
    expect(english.getAttribute('aria-current')).toBe('page');
    expect(cards[4].querySelector('h3')?.textContent).toBe('Card Combat System');

    portuguese.click();
    await fixture.whenStable();
    expect(heading?.textContent).toContain('Desenvolvedor Full Stack');
    expect(portuguese.getAttribute('aria-current')).toBe('page');
    expect(cards[4].querySelector('h3')?.textContent).toBe('Sistema de Combate com Cartas');
    expect(image?.alt).toContain('Arquivo de artigos');
  });

  it('preserves each project’s assets and destinations in the English version', () => {
    for (const project of PROJECTS) {
      const translated = translateProject(project);

      expect(translated.images.map(({ src }) => src)).toEqual(project.images.map(({ src }) => src));
      expect(translated.images.every(({ alt }) => typeof alt === 'string' && alt.trim().length > 0)).toBe(true);
      expect(translated.liveUrl).toBe(project.liveUrl);
      expect(translated.repositoryUrl).toBe(project.repositoryUrl);
      expect(translated.highlights).toHaveLength(project.highlights.length);
      expect(translated.isPrivate).toBe(project.isPrivate);
    }
  });
});
