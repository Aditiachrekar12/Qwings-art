/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Beige Tones
        'beige-50': '#f9f7f4',
        'beige-100': '#f0ece5',
        'beige-200': '#e6dfd3',

        // Blue Tones
        'blue-50': '#eef6fb',
        'blue-100': '#d7eaf6',
        'blue-200': '#b0d6ed',
        'blue-300': '#89c2e4',
        'blue-400': '#62aeda',

        // Neutral Colors
        'white': '#ffffff',
        'gray-50': '#f9fafb',
        'gray-100': '#f3f4f6',
        'gray-200': '#e5e7eb',
        'gray-300': '#d1d5db',
        'gray-600': '#4b5563',
        'gray-700': '#374151',
        'gray-800': '#1f2937',

        // Accent Colors
        'green-100': '#dcfce7',
        'green-800': '#166534',
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
    },
  },
  plugins: [],
}
