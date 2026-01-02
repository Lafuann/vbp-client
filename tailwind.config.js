/** @type {import('tailwindcss').Config} */
module.exports = {
  mode: ['jit'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './assets/**/*.{png,svg,jpg,webp,jpeg}',
  ],
  theme: {
    extend: {
      screens: {
        xs: '450px',
        '2xl': '1500px',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      textColor: {
        'primary-gray': '#4E4E4E',
        'primary-purple': '#5F3C90',
        'primary-purple-2': '#603D91',
        'primary-orange': '#D37643',
        'primary-light-gray': '#7C7C7C',
        'primary-light-gray-2': '#D9D9D9',
        'primary-light-gray-3': '#ABB2C2',
        'green-whatsapp': '#2AB318',
      },
      backgroundColor: {
        'primary-purple': '#5F3C90',
        'primary-purple-2': '#603D91',
        'green-whatsapp': '#2AB318',
        'primary-orange': '#D37643',
        'primary-light-gray': '#7C7C7C',
        'primary-light-gray-2': '#D9D9D9',
        'primary-light-gray-3': '#ABB2C2',
      },
      borderColor: {
        'primary-orange': '#D37643',
        'primary-light-gray': '#7C7C7C',
        'primary-light-gray-2': '#D9D9D9',
        'primary-light-gray-3': '#ABB2C2',
      },
      backgroundImage: {
        contact: "url('/images/bg-contact-us.webp')",
        dummy: "url('/images/dummy-image.webp')",
        'home-hero': "url('/images/home-hero.webp')",
        form: "url('/asset/Cover-Formulir.webp')",
        priv: "url('/asset/Privacy-cover.webp')",
        about: "url('/asset/About-cover.webp')",
        tour: "url('/asset/Tour-cover.webp')",
        'about-cover': "url('/asset/About-cover-jd.webp')",
        faq: "url('/asset/FAQ-cover.webp')",
        bgbawah: "url('/asset/bgbawah-about.webp')",
        'bg-enhanced': "url('/images/bg-enhanced.webp')",
        'blog-cover': "url('/images/blog/cover-blog.webp')",
        term: "url('/images/bg-terms.webp')",
      },
    },
  },
  plugins: [require('tailwind-scrollbar-hide', '@tailwindcss/line-clamp')],
}
