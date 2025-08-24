/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B6B', // A vibrant coral for energy and fashion
        secondary: '#4ECDC4', // A refreshing teal for comfort and style
        accent: '#45B7D1', // A calming sky blue for trust and quality
        dark: '#2C3E50', // Deep navy for professionalism and grounding
        light: '#F8F9FA', // Off-white for cleanliness and space
        gray: {
          100: '#E9ECEF',
          200: '#DEE2E6',
          300: '#CED4DA',
          400: '#ADB5BD',
          500: '#6C757D',
          600: '#495057',
          700: '#343A40',
          800: '#212529',
          900: '#000000',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Modern, clean sans-serif font
        serif: ['Merriweather', 'serif'], // For a touch of elegance in specific sections
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(50px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulse: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.05)', opacity: '0.7' },
        }
      },
      animation: {
        fadeIn: 'fadeIn 0.8s ease-out forwards',
        slideUp: 'slideUp 0.8s ease-out forwards',
        pulse: 'pulse 1.5s infinite',
      },
      boxShadow: {
        'custom-card': '0 4px 12px rgba(0, 0, 0, 0.1)',
        'custom-hover': '0 8px 24px rgba(0, 0, 0, 0.15)',
      },
    },
  },
  plugins: [],
};