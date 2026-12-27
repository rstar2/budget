import type { Theme } from "./types";

/**
 * Baseline: the current look ported from the web app (Chakra dark mode).
 */
export const classic: Theme = {
    colors: {
        background: "#1A202C", // gray.800 — Chakra dark body background
        surface: "#2D3748", // gray.700
        text: "#F7FAFC", // gray.50
        textMuted: "#A0AEC0", // gray.400
        primary: "#3182CE", // blue.500 (web "brand" color scheme)
        primaryText: "#ffffff",
        border: "#4A5568", // gray.600
        danger: "#E53E3E", // red.500
        gray: "#A0AEC0",
    },
    radius: { sm: 4, md: 6, lg: 12, round: 999 },
    spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
    fontSize: { sm: 12, md: 16, lg: 20, xl: 30 },
    button: { borderRadius: 6 },
    home: {
        layout: "classic",
        totalFontSize: 30,
        totalFontWeight: "700",
    },
    footer: { style: "plain" },
    // web colors.ts getExpensesThemeColor(): Chakra token names resolved to hex
    expenseScale: [
        ["#63171B", 6000], // red.900
        ["#C53030", 5000], // red.600
        ["#FC8181", 4000], // red.300
        ["#22543D", 3000], // green.800
        ["#48BB78", 2000], // green.400
        ["#000000", 0], // web's "white.900" resolves to the default text fill
    ],
    typeColors: {
        food: "#6BABAA",
        others: "#00FF00",
        Rumen: "#FF0000",
        Maya: "#00FF00",
    },
};
