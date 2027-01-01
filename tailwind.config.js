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
          recessed: '#EAE7DF',
          rule: 'rgba(17, 17, 16, 0.12)',
        },
        ink: {
          primary: '#111110',
          secondary: '#5A5852',
          muted: '#7B7870',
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
