import type { Theme } from "./types";

/**
 * Minimal light: off-white paper, ink text, hairlines, no shadows.
 */
export const light: Theme = {
    colors: {
        background: "#FAFAF7",
        surface: "#FFFFFF",
        text: "#1A1A1A",
        textMuted: "#6B6B6B",
        primary: "#1A1A1A", // ink buttons with white text
        primaryText: "#FFFFFF",
        border: "#E2E2DC",
        danger: "#C53030",
        gray: "#6B6B6B",
    },
    radius: { sm: 6, md: 10, lg: 16, round: 999 },
    spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
    fontSize: { sm: 12, md: 16, lg: 20, xl: 30 },
    button: { borderRadius: 10 },
    home: {
        layout: "minimal",
        totalFontSize: 64,
        totalFontWeight: "300",
        totalLetterSpacing: -1,
    },
    footer: { style: "nav" },
    // dark-enough reds/greens so they read on a WHITE background
    expenseScale: [
        ["#7F1D1D", 6000],
        ["#DC2626", 5000],
        ["#F97316", 4000],
        ["#166534", 3000],
        ["#16A34A", 2000],
        ["#1A1A1A", 0],
    ],
    // darker versions of the web palette so they read on white
    typeColors: {
        food: "#2C7A7B",
        others: "#2F855A",
        Rumen: "#C53030",
        Maya: "#2F855A",
    },
};
