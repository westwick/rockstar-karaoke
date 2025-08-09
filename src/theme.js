export const THEME = {
  bg: 'from-slate-950 via-neutral-900 to-black',
  text: 'text-zinc-100',
  accent: '#22d3ee',
  accentAlt: '#a78bfa',
};

export function applyThemeVars(theme = THEME) {
  document.documentElement.style.setProperty('--accent', theme.accent);
  document.documentElement.style.setProperty('--accent-alt', theme.accentAlt);
}
