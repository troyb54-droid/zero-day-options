/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Map the wireframe tokens (see src/index.css) into Tailwind so layout
      // utilities and the design system share one source of truth.
      colors: {
        ink: "var(--ink)",
        "ink-soft": "var(--ink-soft)",
        "ink-faint": "var(--ink-faint)",
        "ink-ghost": "var(--ink-ghost)",
        paper: "var(--paper)",
        "paper-2": "var(--paper-2)",
        "paper-3": "var(--paper-3)",
        rule: "var(--rule)",
        green: "var(--green)",
        "green-bg": "var(--green-bg)",
        yellow: "var(--yellow)",
        "yellow-bg": "var(--yellow-bg)",
        red: "var(--red)",
        "red-bg": "var(--red-bg)",
      },
      fontFamily: {
        sans: ["var(--wf-font-sans)"],
        mono: ["var(--wf-font-mono)"],
      },
    },
  },
  plugins: [],
};
