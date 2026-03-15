import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cockpit: {
          bg: '#ffffff',
          surface: '#fafafa',
          panel: '#f5f5f5',
          border: '#e5e5e5',
          text: '#0a0a0a',
          'text-dim': '#525252',
          'text-muted': '#737373',
          accent: '#171717',
          'accent-hover': '#404040',
          'accent-subtle': '#f5f5f5',
          highlight: '#171717',
          'highlight-subtle': '#f5f5f5',
          error: '#0a0a0a',
          'error-subtle': '#f5f5f5',
          warning: '#525252',
          'warning-subtle': '#fafafa',
          info: '#404040',
          easy: '#404040',
          medium: '#525252',
          hard: '#0a0a0a',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'Consolas', 'monospace'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
