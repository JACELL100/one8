/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'patina-black': '#0a0a0a',
        'patina-gold': '#c9a84c',
        'patina-gold-soft': '#e4d2a0',
        'patina-gold-deep': '#8c6a2b',
        'patina-cream': '#f5f0e8',
        'patina-ivory': '#faf6ef',
        'patina-charcoal': '#1a1a1a',
        'patina-grey': '#2a2a2a',
        'surface-1': '#111111',
        'surface-2': '#171717',
        'surface-3': '#1d1d1d',
        'surface-elevated': '#222222',
        'border-soft': 'rgba(255, 248, 235, 0.08)',
        'border-accent': 'rgba(201, 168, 76, 0.22)',
        'leather-tan': '#d2b48c',
        'leather-cognac': '#9f4a23',
        'leather-brown': '#654321',
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'body': ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'leather-texture': "url('/textures/leather-grain.png')",
        'gold-gradient': 'linear-gradient(135deg, #c9a84c 0%, #f4e4b8 100%)',
        'hero-radial': 'radial-gradient(circle at top, rgba(201, 168, 76, 0.14), transparent 42%)',
        'section-fade': 'linear-gradient(180deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0) 100%)',
      },
      boxShadow: {
        soft: '0 18px 50px rgba(0, 0, 0, 0.24)',
        premium: '0 24px 80px rgba(0, 0, 0, 0.38)',
        inset: 'inset 0 1px 0 rgba(255,255,255,0.05)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-in',
        'slide-up': 'slideUp 0.6s ease-out',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
    },
  },
  plugins: [],
}
