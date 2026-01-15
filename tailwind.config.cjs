/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Colores AGV definidos directamente
        primary: '#0B274A',   // Navy profundo
        secondary: '#F5F7FA', // Gris claro de fondo
        accent: '#FF7A1A',    // Naranja de acción
        highlight: '#1EAE98', // Turquesa de detalles
      },
    },
  },
  plugins: [],
}