module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js", "./components/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Warm craft confidence, premium earth tone
        primary: {
          DEFAULT: "#8B6F47", // warm-brown-600
          50: "#F8F6F3", // warm-brown-50
          100: "#F0EBE4", // warm-brown-100
          200: "#E1D7C9", // warm-brown-200
          300: "#D2C3AE", // warm-brown-300
          400: "#C3AF93", // warm-brown-400
          500: "#A08B6F", // warm-brown-500
          600: "#8B6F47", // warm-brown-600
          700: "#6B5538", // warm-brown-700
          800: "#4B3B29", // warm-brown-800
          900: "#2B211A", // warm-brown-900
        },
        // Secondary Colors - Soft luxury backdrop, gentle contrast
        secondary: {
          DEFAULT: "#D4C4B0", // soft-beige-400
          50: "#FDFCFA", // soft-beige-50
          100: "#F9F7F3", // soft-beige-100
          200: "#F3F0EA", // soft-beige-200
          300: "#EDE8E1", // soft-beige-300
          400: "#D4C4B0", // soft-beige-400
          500: "#C1B09C", // soft-beige-500
          600: "#A89688", // soft-beige-600
          700: "#8F7C74", // soft-beige-700
          800: "#766260", // soft-beige-800
          900: "#5D484C", // soft-beige-900
        },
        // Accent Colors - Action moments, seasonal warmth
        accent: {
          DEFAULT: "#C17767", // terracotta-500
          50: "#FDF8F7", // terracotta-50
          100: "#FAF0EE", // terracotta-100
          200: "#F5E1DD", // terracotta-200
          300: "#F0D2CC", // terracotta-300
          400: "#EBC3BB", // terracotta-400
          500: "#C17767", // terracotta-500
          600: "#A86553", // terracotta-600
          700: "#8F533F", // terracotta-700
          800: "#76412B", // terracotta-800
          900: "#5D2F17", // terracotta-900
        },
        // Background Colors
        background: "#FDFCFA", // cream-white
        surface: "#F7F5F2", // warm-gray-50
        // Text Colors
        text: {
          primary: "#2D2A26", // charcoal-800
          secondary: "#6B645C", // warm-gray-600
        },
        // Status Colors
        success: {
          DEFAULT: "#7A8471", // sage-green-600
          50: "#F6F7F5", // sage-green-50
          100: "#EDEEE9", // sage-green-100
          200: "#DBDDD3", // sage-green-200
          300: "#C9CCBD", // sage-green-300
          400: "#B7BBA7", // sage-green-400
          500: "#969C8C", // sage-green-500
          600: "#7A8471", // sage-green-600
          700: "#5E6556", // sage-green-700
          800: "#42463B", // sage-green-800
          900: "#262720", // sage-green-900
        },
        warning: {
          DEFAULT: "#D4A574", // golden-sand-400
          50: "#FDF9F5", // golden-sand-50
          100: "#FAF3EB", // golden-sand-100
          200: "#F5E7D7", // golden-sand-200
          300: "#F0DBC3", // golden-sand-300
          400: "#D4A574", // golden-sand-400
          500: "#C19660", // golden-sand-500
          600: "#A8874C", // golden-sand-600
          700: "#8F7838", // golden-sand-700
          800: "#766924", // golden-sand-800
          900: "#5D5A10", // golden-sand-900
        },
        error: {
          DEFAULT: "#B85C50", // rust-red-600
          50: "#FDF6F5", // rust-red-50
          100: "#FAEDEB", // rust-red-100
          200: "#F5DBD7", // rust-red-200
          300: "#F0C9C3", // rust-red-300
          400: "#EBB7AF", // rust-red-400
          500: "#D16E62", // rust-red-500
          600: "#B85C50", // rust-red-600
          700: "#9F4A3E", // rust-red-700
          800: "#86382C", // rust-red-800
          900: "#6D261A", // rust-red-900
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        serif: ['Crimson Text', 'serif'],
        crimson: ['Crimson Text', 'serif'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.6rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1.3' }],
        '6xl': ['3.75rem', { lineHeight: '1.3' }],
      },
      boxShadow: {
        'craft': '0 4px 12px rgba(139, 111, 71, 0.08)',
        'craft-light': '0 2px 8px rgba(139, 111, 71, 0.06)',
        'craft-accent': '0 6px 16px rgba(193, 119, 103, 0.12)',
      },
      transitionDuration: {
        '300': '300ms',
        '400': '400ms',
      },
      transitionTimingFunction: {
        'smooth': 'ease-out',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
      },
      animation: {
        'fade-in': 'fadeIn 400ms ease-out',
        'slide-up': 'slideUp 400ms ease-out',
        'gentle-bounce': 'gentleBounce 300ms ease-out',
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
        gentleBounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-2px)' },
        },
      },
    },
  },
  plugins: [],
}