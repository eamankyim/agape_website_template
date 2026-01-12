/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'stroke': '#F4F4F4',
        'brand-dark-blue': '#1a2e4a', // Primary dark blue
        'brand-teal': '#20b2aa', // Primary teal/turquoise
        'brand-light-blue': '#5f9ea0', // Light blue accent
        'brand-light-grey': '#d3d3d3', // Light grey accent
      },
    },
  },
  plugins: [],
}

