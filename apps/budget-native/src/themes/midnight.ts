import type { Theme } from "./types";

/**
 * Elevated dark: deep ink navy with floating pill surfaces.
 */
export const midnight: Theme = {
    colors: {
        background: "#0B1020",
        surface: "#161D33",
        text: "#E8EDF7",
        textMuted: "#8B94AD",
        primary: "#6C8CFF",
        primaryText: "#FFFFFF",
        border: "#2A3352",
        danger: "#FF6B6B",
        gray: "#8B94AD",
    },
    radius: { sm: 8, md: 14, lg: 20, round: 999 },
    spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
    fontSize: { sm: 12, md: 16, lg: 20, xl: 30 },
    button: { borderRadius: 14 },
    home: {
        layout: "heroCard",
        totalFontSize: 44,
        totalFontWeight: "700",
    },
    footer: { style: "pill" },
    // bright red/green family tuned for a dark background
    expenseScale: [
        ["#8A1C2B", 6000],
        ["#FF5A5F", 5000],
        ["#FF9BA1", 4000],
        ["#1E5C40", 3000],
        ["#4CD98A", 2000],
        ["#E8EDF7", 0],
    ],
    typeColors: {
        food: "#5FBDBB",
        others: "#57D773",
        Rumen: "#FF6B6B",
        Maya: "#57D773",
    },
};
