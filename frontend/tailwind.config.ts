import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0f766e',
        secondary: '#1f2937',
        danger: '#b91c1c'
      }
    }
  },
  plugins: []
};

export default config;
