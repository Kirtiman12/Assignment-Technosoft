import tailwindcssAnimate from "tailwindcss-animate";
import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx,js,jsx}",
    "./src/**/*.css",
  ],
  safelist: [
    "[--border-radius:45px]",
    "sm:[--border-radius:30px]",
    "md:[--border-radius:35px]",
    "lg:[--border-radius:40px]",
    "xl:[--border-radius:45px]",
  ],
  theme: {
        container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '2rem',
        lg: '4rem',
        xl: '5rem',
        '2xl': '6rem',
      },
    },
    screens: {
      smaller: '320px',
      small: '375px',
      xs: '480px',
      sm: '640px',
      md: '768px',
      textbp:"850px",
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
      '3xl': '1920px',
      '4xl': '2560px',
      'below-600': { 'raw': '(max-height: 600px)' },
      'below-768': { 'raw': '(max-height: 768px)' },
      'below-800': { 'raw': '(max-height: 800px)' },
      'below-900': { 'raw': '(max-height: 900px)' },
      'below-900w': { 'raw': '(max-width: 900px)' },
      'above-1080': { 'raw': '(min-height: 1081px)' },
    },
    extend: {
      colors: {
        'secondary-green': '#016B5E',
        'main-green': '#BFDAD6',
      },
      backgroundImage: {
        'radial-gradient': 'radial-gradient(circle, rgba(6, 6, 6, 1) 0%, rgba(24, 24, 24, 1) 100%)',
      },
      fontFamily: {
        mariposa: ['"Mariposa"', 'sans-serif'],
        generalSans: ['"General Sans"', 'sans-serif'],
      },
      keyframes: {
        'scale-up-down': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(0.8)' },
        },
        slideUp: {
          "0%": {
            transform: "translateY(0)",
            opacity: "0",
          },
          "100%": {
            transform: "translateY(-100vh)",
            opacity: "1",
          },
        },
        fadeInScale1: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        scroll: {
          to: { transform: 'translate(calc(-50% - 0.5rem))' },
        },
        "vertical-scroll": {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
      animation: {
        'scale-up-down': 'scale-up-down 0.3s ease-in-out',
        slideUp: "slideUp 0.8s ease forwards",
        fadeInScale1: "fadeInScale1 3s ease forwards",
        scroll: 'scroll var(--animation-duration, 40s) var(--animation-direction, forwards) linear infinite',
        'vertical-scroll': 'vertical-scroll 70s linear infinite',
      },
    },
  },
  plugins: [
    tailwindcssAnimate,
    plugin(function ({ addUtilities }) {
      addUtilities({
        ".full-center": {
          display: "flex",
          "justify-content": "center",
          "align-items": "center",
          "flex-direction": "column",
          "position": "relative",
        },
      });
    }),
  ],
} satisfies Config;