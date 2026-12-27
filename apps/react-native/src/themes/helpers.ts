import type { CartesianChartTheme } from "react-native-chart-kit/v2";

import { Theme } from "./types";

/**
 * Chart palette matching the app theme with transparent backgrounds, so
 * pie/line charts sit directly on the parent surface.
 */
export function getChartTheme(theme: Theme): CartesianChartTheme {
    return {
        background: "transparent",
        plotBackground: "transparent",
        grid: theme.colors.border,
        axis: theme.colors.border,
        text: theme.colors.text,
        mutedText: theme.colors.textMuted,
        series: [theme.colors.primary],
        tooltip: { background: theme.colors.surface, border: theme.colors.border },
    };
}

export function getExpensesThemeColor(theme: Theme, amount: number): string {
    // for sure the last one will be matched finally
    const found = theme.expenseScale.find(([_color, minAmount]) => amount >= minAmount)!;
    return found[0];
}

export function getTypeColor(theme: Theme, type: string): string {
    return theme.typeColors?.[type] ?? theme.colors.gray;
}
