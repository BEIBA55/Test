import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
      },
      colors: {
        primary: {
          pink: '#FF3BFF',
          light: '#ECBFBF',
          purple: '#5C24FF',
          magenta: '#D94FD5',
        },
      },
      backgroundImage: {
        'gradient-hero':
          'linear-gradient(90deg, #FF3BFF 0%, #ECBFBF 35%, #5C24FF 65%, #D94FD5 100%)',
        'gradient-button':
          'linear-gradient(135deg, #5C24FF 0%, #D94FD5 50%, #FF3BFF 100%)',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.5s ease-out forwards',
      },
    },
  },
  plugins: [],
};

export default config;
