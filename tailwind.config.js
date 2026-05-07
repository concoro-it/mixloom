/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#0f0f0f',
        elevated: '#161616',
        chip: '#222222',
        primary: '#ffffff',
        secondary: '#888888',
        tertiary: '#4a4a4a',
        gold: '#d1b17a',
        success: '#4ade80',
        info: '#3b82f6',
      },
      borderRadius: {
        sm: '2px',
      },
      fontFamily: {
        inter: ['Inter'],
        mono: ['JetBrainsMono'],
      },
    },
  },
  plugins: [],
};
