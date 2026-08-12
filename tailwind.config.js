/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A1A1E',
        inkSoft: '#0F2A2F',
        inkSofter: '#123338',
        paper: '#F2ECDF',
        paperDim: '#CFC9BC',
        river: '#4FD1C1',
        riverDim: '#2E8E85',
        amber: '#E7A23A',
        slate: '#7E9793',
        line: 'rgba(242,236,223,0.12)',
        lineStrong: 'rgba(242,236,223,0.22)',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
      maxWidth: {
        page: '1180px',
      },
    },
  },
  plugins: [],
}
