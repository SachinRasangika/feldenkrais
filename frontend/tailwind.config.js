
/** @type {import('tailwindcss').Config} */
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        sage: {
          DEFAULT: 'var(--color-sage)',
          light: 'var(--color-sage-light)',
        },
        clay: {
          DEFAULT: 'var(--color-clay)',
          light: 'var(--color-clay-light)',
        },
        offwhite: 'var(--color-offwhite)',
        slate: 'var(--color-slate)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Lora', 'serif'],
      },
      transitionTimingFunction: {
        'fluid': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        '800': '800ms',
      }
    },
  },
  plugins: [],
}
