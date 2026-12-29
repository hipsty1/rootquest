/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        rq: {
          skyTop: '#0B1519',
          skyBottom: '#122329',
          topsoil: '#2A1D17',
          topsoilSpeck: '#3A2820',
          subsoil: '#1F1614',
          subsoilRock: '#2D2220',
          cavern: '#110E14',
          panel: '#141B24',
          panelDark: '#0D1219',
          border: '#334155',
          highlight: '#E2E8F0',
          barkDark: '#4A3728',
          barkWarm: '#8C6239',
          hub: '#38BDF8',
          high: '#22C55E',
          gold: '#FACC15',
          evolving: '#F59E0B',
          declining: '#EF4444',
        },
      },
    },
  },
  plugins: [],
};
