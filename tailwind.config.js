/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Aapka bataya hua Luxury Theme
        luxuryGreen: '#064E3B', 
        luxuryBlack: '#020617',
      },
      backgroundImage: {
        // Blue aur Purple ka premium gradient
        'premium-gradient': 'linear-gradient(to right, #3b82f6, #a855f7)',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        montserrat: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}