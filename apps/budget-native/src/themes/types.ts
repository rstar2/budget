import type { TextStyle } from "react-native";

/** How the home screen arranges the add button and the month total. */
export type HomeLayout = "classic" | "heroCard" | "minimal" | "extendedFab";

/** Footer chrome style. */
export type FooterStyle = "plain" | "pill" | "nav";

export interface Theme {
    colors: {
        background: string;
        /** Cards, bars, dialogs, footers. */
        surface: string;
        text: string;
        textMuted: string;
        primary: string;
        primaryText: string;
        border: string;
        danger: string;
        gray: string;
    };
    radius: {
        sm: number;
        md: number;
        lg: number;
        /** Fully rounded (pills, FABs). */
        round: number;
    };
    spacing: {
        xs: number;
        sm: number;
        md: number;
        lg: number;
        xl: number;
    };
    fontSize: {
        sm: number;
        md: number;
        lg: number;
        xl: number;
    };
    button: {
        borderRadius: number;
    };
    home: {
        layout: HomeLayout;
        totalFontSize: number;
        totalFontWeight: TextStyle["fontWeight"];
        totalLetterSpacing?: number;
        /** Optional glow color applied to the total text shadow. */
        totalGlowColor?: string;
    };
    footer: {
        style: FooterStyle;
    };
    /**
     * Decorative translucent circles rendered behind the home content
     * (front-to-back order: first = on top).
     */
    backgroundBlobs?: Array<{ color: string; size: number; opacity: number }>;
    /**
     * Month total -> color scale. Checked from the highest threshold down;
     * the last entry must catch any amount (threshold 0).
     */
    expenseScale: Array<[color: string, minAmount: number]>;
    /** Overrides for the per-expense-type palette; falls back to colors.gray. */
    typeColors?: Record<string, string>;
}


/**
 * Default theme variant, used when the user has not picked one in
 * Settings (the choice there is persisted via AsyncStorage).
 */
export type ThemeVariant = "classic" | "midnight" | "material" | "light" | "aurora";

export const THEME_VARIANT: ThemeVariant = "midnight";
