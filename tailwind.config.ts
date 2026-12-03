import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        'airpark-red': '#ef1100',
        'dark-charcoal': '#000000',
      },
      fontFamily: {
        serif: ['Barlow Condensed', 'Arial', 'sans-serif'],
        sans: ['Source Sans 3', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config