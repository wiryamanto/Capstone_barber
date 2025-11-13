/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
            colors: {
              'brand-bg': '#150B0B',
              'brand-accent': '#C5A475',
              'brand-danger': '#EA2831',
              'brand-light': '#F3F4F6',
              'brand-dark-gray': '#1F2937',
              'brand-gray': '#4B5563',
            }
          },
  },
  plugins: [],
}

