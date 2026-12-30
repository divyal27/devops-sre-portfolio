/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          canvas: '#F4F3EE',
          surface: '#FAF9F5',
          inset: '#ECEAE2',
          grid: '#D6D3C9',
        },
        ink: {
          primary: '#141413',
          secondary: '#57554E',
          muted: '#7A776E',
        },
        signal: {
          orange: '#E84A1A',
          orangeHover: '#CF3D11',
          healthy: '#1D6F42',
          gate: '#B91C1C',
          warn: '#B45309',
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
