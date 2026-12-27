import type { Theme } from "./types";

/**
 * Aurora: glass dark — violet-black with cyan/violet glows.
 */
export const aurora: Theme = {
    colors: {
        background: "#0B0713",
        surface: "#241A38",
        text: "#F2EDFF",
        textMuted: "#9C93B8",
        primary: "#A78BFA", // violet
        primaryText: "#1E0F38", // dark text on the light violet
        border: "#3A2C5A",
        danger: "#FB7185",
        gray: "#9C93B8",
    },
    radius: { sm: 8, md: 14, lg: 22, round: 999 },
    spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
    fontSize: { sm: 12, md: 16, lg: 20, xl: 30 },
    button: { borderRadius: 14 },
    home: {
        layout: "heroCard",
        totalFontSize: 40,
        totalFontWeight: "700",
        totalGlowColor: "#7AF1E8", // cyan glow via text shadow
    },
    footer: { style: "pill" },
    // decorative translucent circles behind home content
    backgroundBlobs: [
        { color: "#7AF1E8", size: 260, opacity: 0.13 },
        { color: "#A78BFA", size: 300, opacity: 0.15 },
        { color: "#F472B6", size: 200, opacity: 0.1 },
    ],
    // rose/cyan aurora palette
    expenseScale: [
        ["#FB7185", 6000],
        ["#FDA4AF", 5000],
        ["#F0ABFC", 4000],
        ["#34D399", 3000],
        ["#7AF1E8", 2000],
        ["#EDE9FE", 0],
    ],
    typeColors: {
        food: "#7AF1E8",
        others: "#A78BFA",
        Rumen: "#FB7185",
        Maya: "#A78BFA",
    },
};
