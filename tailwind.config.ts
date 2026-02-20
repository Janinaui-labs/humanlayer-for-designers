import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Swiss Modernism Farbpalette
      colors: {
        'off-white': '#F9F9F9',      // Hintergrund
        'deep-black': '#000000',      // Primärtext
        'hl-blue': '#007AFF',         // Human Layer Akzent
      },
      // Typografie-System
      fontFamily: {
        'headline': ['var(--font-inter-tight)', 'sans-serif'],
        'mono': ['var(--font-geist-mono)', 'monospace'],
      },
      // Für magnetischen Effekt
      transitionTimingFunction: {
        'magnetic': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      // 12-Spalten Grid
      gridTemplateColumns: {
        '12': 'repeat(12, minmax(0, 1fr))',
      },
    },
  },
  plugins: [],
}

export default config
