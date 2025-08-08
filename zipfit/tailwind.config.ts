import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        charcoal: '#1A1A1A',
        lime: '#A4FFB0',
        offwhite: '#F6F6F6',
      },
      fontFamily: {
        inter: ['Inter', 'ui-sans-serif', 'system-ui', 'Arial'],
      },
      borderRadius: {
        xl: '1rem'
      }
    },
  },
  plugins: [],
}
export default config