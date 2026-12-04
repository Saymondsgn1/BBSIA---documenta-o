/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bbsia: {
          blue: {
            header: '#1351b4',
            cta: '#155bcb',
            text: '#1351b4',
            navy: '#071d41',
            light: '#edf5ff',
            tag: '#155bcb',
            bg: '#edf5ff',
            border: '#C5D4EB',
          },
          yellow: {
            vivid: '#FFCD07',
          },
          gray: {
            '01': '#FCFCFC',
            '05': '#f0f0f0',
            '20': '#c6cace',
            '40': '#8d9297',
            border: '#c6cace',
          },
          footer: '#071d41'
        }
      },
      fontFamily: {
        rawline: ['Rawline', 'Inter', 'sans-serif'],
        sans: ['Rawline', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'bbsia-card': '0 1px 6px rgba(51, 51, 51, 0.16)',
        'bbsia-elevated': '0 5px 20px rgba(43, 64, 108, 0.08)',
      }
    },
  },
  plugins: [],
}
