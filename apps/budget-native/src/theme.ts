/**
 * Minimal theme ported from the web app (apps/web-pwa/src/colors.ts and
 * apps/web-pwa/src/theme.ts). The web theme is Chakra-based, so only the
 * concrete color/spacing constants are ported here for plain RN styling.
 */

export const colors = {
    background: "#ffffff",
    text: "#1a202c",
    textMuted: "#718096",
    primary: "#3182ce",
    primaryText: "#ffffff",
    border: "#e2e8f0",
    danger: "#e53e3e",
    gray: "#1a202c",
} as const;

export const spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
} as const;

export const fontSize = {
    sm: 12,
    md: 16,
    lg: 20,
    xl: 24,
} as const;

// ported from apps/web-pwa/src/colors.ts (expense type colors)
const typesColorMap = {
    food: "#6BABAA",
    car: "#fecdf",
    others: "#00FF00",
    Rumen: "#FF0000",
    Maya: "#00FF00",
    Kasia: "0000FF",
} as Record<string, string>;

export function getTypeColor(type: string): string {
    return typesColorMap[type] ?? colors.gray;
}
