/**
 * Theme ported from the web app (apps/web-pwa): Chakra UI dark color mode
 * (the web sets initialColorMode "dark") plus the expense colors from
 * apps/web-pwa/src/colors.ts. Chakra token hex values are inlined since
 * there is no Chakra on native.
 */

// Chakra UI dark-mode surfaces and text (gray scale)
export const colors = {
    background: "#1A202C", // gray.800 — Chakra dark body background
    text: "#F7FAFC", // gray.50
    textMuted: "#A0AEC0", // gray.400
    primary: "#3182CE", // blue.500 (web "brand" color scheme)
    primaryText: "#ffffff",
    border: "#4A5568", // gray.600
    danger: "#E53E3E", // red.500
    gray: "#A0AEC0",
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
    xl: 30, // Chakra Heading "xl"
} as const;

// web colors.ts getExpensesThemeColor(): Chakra token names resolved to hex
const expensesColorMap = Object.entries({
    "#63171B": 6000, // red.900
    "#C53030": 5000, // red.600
    "#FC8181": 4000, // red.300
    "#22543D": 3000, // green.800
    "#48BB78": 2000, // green.400
    "#000000": 0, // web's "white.900" resolves to the default text fill (black)
});

export function getExpensesThemeColor(amount: number): string {
    // for sure the last one will be matched finally
    const found = expensesColorMap.find(([_color, breakpoint]) => amount >= breakpoint)!;
    return found[0];
}

// web colors.ts typesColorMap. "car" and "Kasia" have invalid hex values on
// the web ("#fecdf", "0000FF") and render as the inherited text color, so
// they are omitted here and fall back to gray the same way.
const typesColorMap = {
    food: "#6BABAA",
    others: "#00FF00",
    Rumen: "#FF0000",
    Maya: "#00FF00",
} as Record<string, string>;

export function getTypeColor(type: string): string {
    return typesColorMap[type] ?? colors.gray;
}
