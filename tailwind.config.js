module.exports = {
  content: [
    "./pages/*.{html,js}",
    "./index.html",
    "./src/**/*.{html,js,jsx,ts,tsx}",
    "./components/**/*.{html,js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        primary: {
          DEFAULT: "#4A90E2", // blue-500
          50: "#EBF4FD", // blue-50
          100: "#D1E7FA", // blue-100
          200: "#A3CEF5", // blue-200
          300: "#75B5F0", // blue-300
          400: "#5FA2E9", // blue-400
          500: "#4A90E2", // blue-500
          600: "#3A73B8", // blue-600
          700: "#2A568E", // blue-700
          800: "#1A3964", // blue-800
          900: "#0A1C3A", // blue-900
        },
        // Secondary Colors
        secondary: {
          DEFAULT: "#7ED321", // green-500
          50: "#F0FCE8", // green-50
          100: "#E1F9D1", // green-100
          200: "#C3F3A3", // green-200
          300: "#A5ED75", // green-300
          400: "#92E84B", // green-400
          500: "#7ED321", // green-500
          600: "#65A91A", // green-600
          700: "#4C7F13", // green-700
          800: "#33550C", // green-800
          900: "#1A2B06", // green-900
        },
        // Accent Colors
        accent: {
          DEFAULT: "#F5A623", // orange-500
          50: "#FEF7E8", // orange-50
          100: "#FDEFD1", // orange-100
          200: "#FBDFA3", // orange-200
          300: "#F9CF75", // orange-300
          400: "#F7BA4C", // orange-400
          500: "#F5A623", // orange-500
          600: "#C4851C", // orange-600
          700: "#936415", // orange-700
          800: "#62420E", // orange-800
          900: "#312107", // orange-900
        },
        // Background Colors
        background: "#FAFBFC", // gray-50
        surface: "#FFFFFF", // white
        // Text Colors
        text: {
          primary: "#2C3E50", // slate-700
          secondary: "#7F8C8D", // gray-500
        },
        // Status Colors
        success: {
          DEFAULT: "#27AE60", // emerald-600
          50: "#ECFDF5", // emerald-50
          100: "#D1FAE5", // emerald-100
          200: "#A7F3D0", // emerald-200
          300: "#6EE7B7", // emerald-300
          400: "#34D399", // emerald-400
          500: "#10B981", // emerald-500
          600: "#27AE60", // emerald-600
          700: "#047857", // emerald-700
          800: "#065F46", // emerald-800
          900: "#064E3B", // emerald-900
        },
        warning: {
          DEFAULT: "#E67E22", // amber-600
          50: "#FFFBEB", // amber-50
          100: "#FEF3C7", // amber-100
          200: "#FDE68A", // amber-200
          300: "#FCD34D", // amber-300
          400: "#FBBF24", // amber-400
          500: "#F59E0B", // amber-500
          600: "#E67E22", // amber-600
          700: "#B45309", // amber-700
          800: "#92400E", // amber-800
          900: "#78350F", // amber-900
        },
        error: {
          DEFAULT: "#E74C3C", // red-600
          50: "#FEF2F2", // red-50
          100: "#FEE2E2", // red-100
          200: "#FECACA", // red-200
          300: "#FCA5A5", // red-300
          400: "#F87171", // red-400
          500: "#EF4444", // red-500
          600: "#E74C3C", // red-600
          700: "#B91C1C", // red-700
          800: "#991B1B", // red-800
          900: "#7F1D1D", // red-900
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Nunito', 'sans-serif'],
        caption: ['Source Sans Pro', 'sans-serif'],
        data: ['JetBrains Mono', 'monospace'],
      },
      fontWeight: {
        'heading-semibold': '600',
        'heading-bold': '700',
        'body-normal': '400',
        'body-medium': '500',
        'caption-normal': '400',
        'data-medium': '500',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.12)',
        'elevated': '0 4px 12px rgba(0,0,0,0.12), 0 2px 4px rgba(0,0,0,0.08)',
        'focus': '0 0 0 3px rgba(74, 144, 226, 0.3)',
      },
      borderRadius: {
        'educational': '8px',
        'container': '12px',
      },
      scale: {
        '102': '1.02',
        '98': '0.98',
      },
      transitionDuration: {
        '150': '150ms',
        '200': '200ms',
        '300': '300ms',
      },
      transitionTimingFunction: {
        'educational': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'bounce': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
      animation: {
        'snap': 'snapFeedback 300ms cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'fade-in': 'fadeIn 300ms ease-out',
        'celebrate': 'celebrate 600ms ease-out',
      },
      keyframes: {
        snapFeedback: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1)' },
        },
        fadeIn: {
          'from': { opacity: '0', transform: 'translateY(10px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        celebrate: {
          '0%': { transform: 'scale(1) rotate(0deg)' },
          '25%': { transform: 'scale(1.1) rotate(5deg)' },
          '50%': { transform: 'scale(1.05) rotate(-3deg)' },
          '75%': { transform: 'scale(1.08) rotate(2deg)' },
          '100%': { transform: 'scale(1) rotate(0deg)' },
        },
      },
      spacing: {
        '44': '44px', // Minimum touch target size
        '48': '48px', // Mobile touch target size
      },
      perspective: {
        '1000': '1000px',
      },
    },
  },
  plugins: [
    function({ addUtilities }) {
      const newUtilities = {
        '.transform-3d': {
          'transform-style': 'preserve-3d',
        },
        '.perspective-1000': {
          'perspective': '1000px',
        },
        '.min-touch-target': {
          'min-height': '44px',
          'min-width': '44px',
        },
        '.ring-3': {
          'box-shadow': '0 0 0 3px var(--tw-ring-color)',
        },
      }
      addUtilities(newUtilities)
    }
  ],
}