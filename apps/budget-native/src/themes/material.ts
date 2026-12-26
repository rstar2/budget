import type { Theme } from "./types";

/**
 * Material You dark: tonal sage/olive accent, pills everywhere.
 */
export const material: Theme = {
    colors: {
        background: "#131314",
        surface: "#211F26",
        text: "#E3E2E6",
        textMuted: "#C4C6C0",
        primary: "#A8C987", // sage tonal accent
        primaryText: "#1D3305", // dark green — Material You on-primary for light tonal buttons
        border: "#47464F",
        danger: "#F2B8B5",
        gray: "#C4C6C0",
    },
    radius: { sm: 8, md: 16, lg: 24, round: 999 },
    spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
    fontSize: { sm: 12, md: 16, lg: 20, xl: 30 },
    button: { borderRadius: 999 }, // full pill
    home: {
        layout: "extendedFab",
        totalFontSize: 36,
        totalFontWeight: "600",
    },
    footer: { style: "nav" },
    // red/green, dark-bg readable; amount 0 entry is the text color
    expenseScale: [
        ["#8C1D18", 6000],
        ["#DC362E", 5000],
        ["#F2AFA8", 4000],
        ["#6FBF8B", 3000],
        ["#86D993", 2000],
        ["#E3E2E6", 0],
    ],
    typeColors: {
        food: "#79B9A6",
        others: "#8FBE6B",
        Rumen: "#E46962",
        Maya: "#8FBE6B",
    },
};
