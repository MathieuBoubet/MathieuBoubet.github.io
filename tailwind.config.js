/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Courier New', 'monospace'],
      },
      colors: {
        paper: 'rgb(var(--color-paper) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        'surface-alt': 'rgb(var(--color-surface-alt) / <alpha-value>)',
        ink: 'rgb(var(--color-ink) / <alpha-value>)',
        muted: 'rgb(var(--color-muted) / <alpha-value>)',
        /** Texte posé sur un fond vert ou cuivre : blanc en thème clair, presque noir en thème sombre */
        'on-accent': 'rgb(var(--color-on-accent) / <alpha-value>)',
        hairline: 'rgb(var(--color-hairline) / <alpha-value>)',
        pcb: {
          DEFAULT: 'rgb(var(--color-pcb) / <alpha-value>)',
          soft: 'rgb(var(--color-pcb-soft) / <alpha-value>)',
          bright: '#10B981',
        },
        copper: {
          DEFAULT: 'rgb(var(--color-copper) / <alpha-value>)',
          soft: 'rgb(var(--color-copper-soft) / <alpha-value>)',
          bright: '#F59E0B',
        },
        stage: {
          DEFAULT: '#0B0F14',
          elevated: '#121922',
          border: '#1F2A37',
        },
      },
      maxWidth: {
        editorial: '1180px',
      },
    },
  },
  plugins: [],
};
