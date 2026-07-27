// Single source of truth for the site's brand palette. Referenced by
// tailwind.config.ts (as theme.extend.colors) and by anything that needs
// the raw hex outside of a Tailwind class (e.g. SVG fill attributes).
export const colors = {
  ink: "#1a2438",
  "ink-soft": "#4a5b78",
  stone: "#ede6d8",
  signal: "#d9a441",
  "signal-dim": "#8a6e2d",
  "text-secondary-on-dark": "#9aa7bd",
} as const;

export type ColorToken = keyof typeof colors;
