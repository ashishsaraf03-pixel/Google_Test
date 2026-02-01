/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#00205B", // Deep Navy (Screen 1)
        "primary-dark": "#001540",
        "accent": "#00A3E0", // Vibrant Marsh Blue Accent (Screen 1)
        "accent-dark": "#008CC1",

        "background-light": "#F8FAFC",
        "background-dark": "#0F172A",
        "surface-light": "#FFFFFF",
        "surface-dark": "#1E293B",
        "border-light": "#E2E8F0",
        "border-dark": "#334155",

        // Screen 3 specific
        "marsh-blue": "#00205B",
        "marsh-accent": "#00A3E0",

        // Screen 2 specific
        // Note: Screen 2 defines primary as #004B87, which conflicts with Screen 1.
        // I will use a specific name for Screen 2's primary if it looks different,
        // or just let it be overridden if I use the same class.
        // However, looking at the design, Screen 2 is a modal.
        // Let's check Screen 2 config again.
        // Screen 2: primary: "#004B87"
        // Screen 1: primary: "#00205B"
        // The HTML uses "text-primary". If I use "primary" for both, one will win.
        // #00205B is the "Marsh" brand color usually. #004B87 is lighter.
        // I will define #004B87 as "primary-light" or similar, but the HTML uses "primary".
        // To support the provided HTML "as is", I might have an issue.
        // But since I am rewriting in React, I can change the class names.
        // I will stick to #00205B as "primary" (Deep Navy) and define #004B87 as "blue-brand" or similar.

        "card-light": "#FFFFFF",
        "card-dark": "#1E293B",

        // Screen 4 specific
        "brand-navy": "#002060",
        "success": "#10b981",
        "warning": "#f59e0b",
      },
      fontFamily: {
        "display": ["Manrope", "sans-serif"],
        "sans": ["Inter", "sans-serif"],
      },
      borderRadius: {
        "lg": "0.5rem",
        "xl": "0.75rem",
        "2xl": "1rem",
      },
      boxShadow: {
        "marsh": "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
        "card": "0 2px 5px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.1)",
        "card-hover": "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
        "floating": "0 10px 30px -5px rgba(0, 0, 0, 0.1)",
      }
    },
  },
  plugins: [],
}
