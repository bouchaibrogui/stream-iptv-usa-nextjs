import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Device-grid theme: warm charcoal + orange-red + amber #ffa51f.
        ink: '#ffffff',
        card: '#ffffff',
        card2: '#fff4e5',
        brand: { DEFAULT: '#e8442e', light: '#ff7a3d', dark: '#b3271e' },
        ember: { DEFAULT: '#e8442e', light: '#ff7a3d', dark: '#b3271e' },
        amberx: { DEFAULT: '#ffa51f', dark: '#e08a00' },
        coal: { DEFAULT: '#1c1210', light: '#2b1d19', deep: '#120b09' },
        navy: { DEFAULT: '#1c1210', light: '#2b1d19', deep: '#120b09' },
        electric: { DEFAULT: '#e8442e', light: '#ff7a3d', dark: '#b3271e' },
      },
      fontFamily: {
        display: ['"Sora"', '"Trebuchet MS"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
