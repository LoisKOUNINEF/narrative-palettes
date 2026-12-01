import { ThemeShowcaseComponent } from '#root/dist/src/app/components/theme-showcase/theme-showcase.component.js';
import { ThemesService } from '#root/dist/src/app/services/themes/themes.service.js';

describe('ThemeShowcaseComponent optional parts', () => {
  let app;
  let showcase;
  let warnSpy;
  let previousTheme;

  const base = ThemesService.defaultTheme;
  const fullTheme = {
    ...base,
    subtitle: 'A subtitle',
    pitch: 'A pitch',
    fonts: {
      primary: { ...base.fonts.primary, pitch: 'Primary pitch' },
      secondary: { ...base.fonts.secondary, pitch: 'Secondary pitch' },
    },
  };
  const bareTheme = {
    ...base,
    subtitle: undefined,
    pitch: '   ',
    fonts: {
      primary: { ...base.fonts.primary, pitch: undefined },
      secondary: { ...base.fonts.secondary, pitch: '' },
    },
  };

  beforeEach(() => {
    app = document.getElementById('app');
    previousTheme = ThemesService.currentTheme;
    warnSpy = spyOn(console, 'warn');
  });

  afterEach(() => {
    warnSpy.restore();
    showcase.destroy();
    app.innerHTML = '';
    ThemesService.changeCurrentTheme(previousTheme);
  });

  function renderWith(theme) {
    ThemesService.changeCurrentTheme(theme);
    showcase = new ThemeShowcaseComponent(document.createElement('div'));
    app.appendChild(showcase.render());
  }

  function nutinIfWarnings() {
    return warnSpy.calls.filter((args) => String(args[0]).includes('nutinIf'));
  }

  it('renders the subtitle, narration and font pitches when the theme has them', () => {
    renderWith(fullTheme);
    expect($('.theme-showcase__subtitle').textContent).toBe('A subtitle');
    expect($('.theme-showcase__pitch').textContent).toBe('A pitch');
    expect($('.theme-showcase__fonts-primary p').textContent).toBe('Primary pitch');
    expect($('.theme-showcase__fonts-secondary p').textContent).toBe('Secondary pitch');
    expect(nutinIfWarnings().length).toBe(0);
  });

  it('leaves them out when they are missing or blank', () => {
    renderWith(bareTheme);
    expect($('.theme-showcase__subtitle')).toBe(null);
    expect($('.theme-showcase__narration')).toBe(null);
    expect($('.theme-showcase__fonts-primary p')).toBe(null);
    expect($('.theme-showcase__fonts-secondary p')).toBe(null);
    expect(nutinIfWarnings().length).toBe(0);
  });
});
