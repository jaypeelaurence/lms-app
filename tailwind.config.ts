import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          base: "#3b9ed9",
          dark: "#2880b9",
          light: "#7ec8e8",
        },
        secondary: {
          base: "#64768f",
          dark: "#4a5a6f",
          light: "#8694ab",
        },
        fill: {
          primary: "#0d1f33",
          secondary: "#001523",
          tertiary: "#1e4060",
          quarternary: "#002c49",
        },
        separator: {
          primary: "#e5e7eb",
          secondary: "#d1d5db",
          tertiary: "#d2d2c9",
          quarternary: "#6b7280",
        },
        card: {
          primary: "#ffffff",
          secondary: "#f0f2f5",
          tertiary: "#e4e8ed",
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
        title: "#0d1f33",
        content: "#374151",
        placeholder: "#9ca3af",
        disabled: "#d1d5db",
      },
    },
  },
} satisfies Config;