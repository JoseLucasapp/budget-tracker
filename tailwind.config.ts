import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#15346B',
        inkSoft: '#35507E',
        panel: '#FFFFFF',
        panelSoft: '#F4F8FC',
        line: '#D6E1F0',
        accent: '#2374D1',
        accentDark: '#1B5CB0',
        accentMuted: '#16B49C',
        success: '#16B49C',
        danger: '#E56B6F',
        fog: '#66758F',
        fogSoft: '#8C99AD',
        canvas: '#EEF4FA',
      },
      boxShadow: {
        ambient: '0 14px 36px rgba(18, 52, 107, 0.08)',
        card: '0 8px 24px rgba(18, 52, 107, 0.06)',
      },
      backgroundImage: {
        glow: 'radial-gradient(circle at top, rgba(35,116,209,0.10), transparent 35%), linear-gradient(180deg, #F9FBFE 0%, #EEF4FA 100%)',
      },
    },
  },
  plugins: [],
} satisfies Config;