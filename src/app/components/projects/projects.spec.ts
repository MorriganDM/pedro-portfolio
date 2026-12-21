import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Projects } from './projects';
import { LanguageService } from '../../i18n/language.service';

describe('Projects', () => {
  let component: Projects;
  let fixture: ComponentFixture<Projects>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Projects],
    }).compileComponents();

    fixture = TestBed.createComponent(Projects);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('links to the public sites without exposing private repositories', () => {
    const cards = fixture.nativeElement.querySelectorAll('.project-card') as NodeListOf<HTMLElement>;
    for (const [title, url] of [
      ['Ponto Cego 2.0', 'https://ponto-cego-v2-production.up.railway.app/'],
      ['CarolinaCordeiro.Art', 'https://carolinacordeiro-art.up.railway.app/']
    ]) {
      const card = Array.from(cards).find(item => item.querySelector('h3')?.textContent === title);
      const links = card!.querySelectorAll<HTMLAnchorElement>('.project-actions a');
      expect(Array.from(links, link => link.href)).toEqual([url]);
      const click = new MouseEvent('click', { bubbles: true, cancelable: true });
      links[0].dispatchEvent(click);
      expect(click.defaultPrevented).toBe(false);
    }
  });

  it('prioritizes .NET projects and preserves their order across languages', async () => {
    const language = TestBed.inject(LanguageService);
    const titles = () => Array.from(
      fixture.nativeElement.querySelectorAll('.project-title') as NodeListOf<HTMLElement>,
      title => title.textContent?.trim()
    );

    language.select(new MouseEvent('click', { cancelable: true }), 'pt');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(titles()).toEqual([
      'Employee Manager System',
      'Ponto Cego 2.0',
      'CarolinaCordeiro.Art',
      'Service Orders App',
      'Sistema de Combate com Cartas',
      'Currency Converter WPF',
      'Portfolio Website'
    ]);

    language.select(new MouseEvent('click', { cancelable: true }), 'en');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(titles()).toEqual([
      'Employee Manager System',
      'Ponto Cego 2.0',
      'CarolinaCordeiro.Art',
      'Service Orders App',
      'Card Combat System',
      'Currency Converter WPF',
      'Portfolio Website'
    ]);
    language.select(new MouseEvent('click', { cancelable: true }), 'pt');
  });
});
