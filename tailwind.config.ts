import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          base: "#00d5be",
          dark: "#009b8a",
          light: "#33deca",
        },
        secondary: {
          base: "#64768f",
          dark: "#4a5a6f",
          light: "#8694ab",
        },
        fill: {
          primary: "#0e2032",
          secondary: "#1a3a52",
          tertiary: "#2d5a7b",
          quarternary: "#4a7ba7",
        },
        separator: {
          primary: "#e5e7eb",
          secondary: "#d1d5db",
          tertiary: "#d2d2c9",
          quarternary: "#6b7280",
        },
        card: {
          primary: "#f0f3f5",
          secondary: "#dee3e7",
          tertiary: "#cfd6dd",
        },
        success: {
          base: "#10B981",
          dark: "#059669",
          light: "#6EE7B7",
        },
        warning: {
          base: "#F59E0B",
          dark: "#D97706",
          light: "#FBBF24",
        },
        danger: {
          base: "#EF4444",
          dark: "#DC2626",
          light: "#F87171",
        },
        title: "#1f2937",
        content: "#374151",
        placeholder: "#6b7280",
        disabled: "#6b7280",
      },
    },
  },
} satisfies Config;