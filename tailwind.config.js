/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#2b2136',
        muted: '#5a5063',
        plum: '#3a2350',
        mist: '#f6f1f6',
        // The rays around the heart
        marigold: '#eba93a',
        rose: '#cf5570',
        lapis: '#4f7fc4',
        leaf: '#6f9f63',
      },
      // Each font only holds some scripts; the browser takes the first one that has the letter
      fontFamily: {
        serif: ['Alegreya Variable', 'Frank Ruhl Libre Variable', 'Noto Naskh Arabic Variable', 'Songti SC', 'Noto Serif CJK SC', 'serif'],
        sans: ['Alegreya Sans', 'Assistant Variable', 'Noto Naskh Arabic Variable', 'PingFang SC', 'Microsoft YaHei', 'Noto Sans CJK SC', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
