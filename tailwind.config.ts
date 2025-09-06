import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'header-bg': '#FAFAFA',
        'register-btn-bg': '#E3F2FD',
        'register-btn-text': '#FF001A',
        'nav-link-text': '#686963',
        'nav-link-hover': '#8AA29E',
      },
    },
  },
  plugins: [],
}
export default config
