import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      colors: {
        terracota: {
          DEFAULT: '#D4735E',
          dark: '#C26550',
          darker: '#B85E48',
        },
        beige: {
          DEFAULT: '#F5E6D3',
          light: '#FAFAF8',
          dark: '#E8D4BE',
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
