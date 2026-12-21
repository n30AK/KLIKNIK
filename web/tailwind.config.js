/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        kliknik: {
          primary: '#6C5CE7',
          secondary: '#A29BFE',
          accent: '#00CEC9',
          dark: '#2D3436',
          light: '#F8F9FA',
          success: '#00B894',
          warning: '#FDCB6E',
          danger: '#E17055',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
