import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral/built';

export const pffTheme = defineTheme({
  name: 'pff-couture',
  extends: neutralTheme,
  tokens: {
    '--color-accent': 'var(--pff-wine)',
    '--color-background-surface': 'var(--pff-ivory)',
    '--color-text-primary': 'var(--pff-ink)',
    '--color-text-secondary': 'var(--pff-secondary)',
    '--color-border': 'var(--pff-line)',
    '--color-border-emphasized': 'var(--pff-sand)',
    '--radius-element': '0px',
    '--radius-container': '0px',
  },
});

