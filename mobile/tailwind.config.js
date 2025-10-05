/**** Tailwind config for NativeWind (React Native) ****/
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#2FA4FF",
          secondary: "#36C9B0",
        },
        neutral: {
          50: "#F7F9FB",
          100: "#EEF2F6",
          200: "#E2E8F0",
          300: "#CBD5E1",
          400: "#94A3B8",
          500: "#64748B",
          600: "#475569",
          700: "#334155",
          800: "#1E293B",
          900: "#0F172A",
        },
        text: {
          primary: "#1F3042",
          secondary: "#64748B",
          muted: "#94A3B8",
        },
        success: "#3AB795",
        warning: "#FFB259",
        danger: "#EF4444",
        primary: {
          DEFAULT: "#2FA4FF",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#36C9B0",
          foreground: "#FFFFFF",
        },
        muted: {
          DEFAULT: "#F7F9FB",
          foreground: "#64748B",
        },
        accent: {
          DEFAULT: "#F7F9FB",
          foreground: "#1F3042",
        },
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#1F3042",
        },
      },
      borderRadius: {
        lg: 12,
        md: 8,
        sm: 4,
        xl: 16,
        "2xl": 20,
        full: 9999,
      },
    },
  },
};
