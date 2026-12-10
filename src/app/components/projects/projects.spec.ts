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
      'Ponto Cego',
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
      'Ponto Cego',
      'Service Orders App',
      'Card Combat System',
      'Currency Converter WPF',
      'Portfolio Website'
    ]);
    language.select(new MouseEvent('click', { cancelable: true }), 'pt');
  });
});
