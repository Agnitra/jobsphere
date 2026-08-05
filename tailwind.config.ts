import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: 'rgb(var(--background))',
        foreground: 'rgb(var(--foreground))',
        card: 'rgb(var(--card))',
        border: 'rgb(var(--border))',
        muted: 'rgb(var(--muted))',
        primary: 'rgb(var(--primary))',
      },
    },
  },
  plugins: [],
} satisfies Config
