import React, { useMemo } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { format, parse } from "date-fns";

import { useExpenses } from "../cache/expenses";
import { colors, fontSize, spacing } from "../theme";
import Screen from "../ui/Screen";
import Spinner from "../ui/Spinner";
import Text from "../ui/Text";

export const MonthScreenStrings = {
    prev: "‹ prev",
    next: "next ›",
    loading: "Loading…",
    empty: "No expenses this month",
    total: "Total",
};

type MonthScreenProps = {
    /** "yyyy-MM"; defaults to the current month */
    month?: string;
    onPrevMonth?: () => void;
    onNextMonth?: () => void;
    onOpenDay: (date: Date) => void;
};

type DayGroup = {
    date: Date;
    total: number;
    types: string[];
};

export default function MonthScreen({
    month,
    onPrevMonth,
    onNextMonth,
    onOpenDay,
}: MonthScreenProps) {
    const monthDate = useMemo(
        () => parse(month ?? format(new Date(), "yyyy-MM"), "yyyy-MM", new Date()),
        [month],
    );

    const expenses = useExpenses(format(monthDate, "yyyy-MM"));

    const dayGroups = useMemo<DayGroup[]>(() => {
        if (!expenses) return [];
        const byDay = new Map<number, { date: Date; total: number; types: Set<string> }>();
        for (const expense of expenses) {
            const day = expense.date.getDate();
            const group = byDay.get(day);
            if (group) {
                group.total += expense.amount;
                group.types.add(expense.type);
            } else {
                byDay.set(day, {
                    date: new Date(monthDate.getFullYear(), monthDate.getMonth(), day),
                    total: expense.amount,
                    types: new Set([expense.type]),
                });
            }
        }
        return [...byDay.entries()]
            .sort(([a], [b]) => a - b)
            .map(([_, { date, total, types }]) => ({ date, total, types: [...types] }));
    }, [expenses, monthDate]);

    const monthTotal = useMemo(
        () => (expenses ?? []).reduce((sum, { amount }) => sum + amount, 0),
        [expenses],
    );

    return (
        <Screen scroll>
            <View style={styles.header}>
                <Pressable onPress={onPrevMonth} hitSlop={spacing.sm}>
                    <Text style={styles.nav}>{MonthScreenStrings.prev}</Text>
                </Pressable>
                <Text style={styles.title}>{format(monthDate, "MMMM yyyy")}</Text>
                <Pressable onPress={onNextMonth} hitSlop={spacing.sm}>
                    <Text style={styles.nav}>{MonthScreenStrings.next}</Text>
                </Pressable>
            </View>
            {expenses === undefined ? (
                <Spinner style={styles.center} />
            ) : dayGroups.length === 0 ? (
                <Text style={styles.empty}>{MonthScreenStrings.empty}</Text>
            ) : (
                dayGroups.map((group) => (
                    <Pressable
                        key={format(group.date, "yyyy-MM-dd")}
                        style={styles.dayRow}
                        onPress={() => onOpenDay(group.date)}
                    >
                        <View style={styles.dayLabel}>
                            <Text style={styles.dayNumber}>{group.date.getDate()}</Text>
                            <Text style={styles.dayWeekday}>{format(group.date, "EEE")}</Text>
                        </View>
                        <Text style={styles.dayTypes} numberOfLines={1}>
                            {group.types.join(", ")}
                        </Text>
                        <Text style={styles.dayTotal}>{group.total.toFixed(2)}</Text>
                    </Pressable>
                ))
            )}
            <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>{MonthScreenStrings.total}</Text>
                <Text style={styles.totalValue}>{monthTotal.toFixed(2)}</Text>
            </View>
        </Screen>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: spacing.md,
    },
    nav: {
        color: colors.primary,
        fontSize: fontSize.md,
        paddingHorizontal: spacing.sm,
    },
    title: {
        fontSize: fontSize.lg,
        fontWeight: "600",
    },
    center: {
        marginTop: spacing.xl,
    },
    empty: {
        color: colors.textMuted,
        textAlign: "center",
        marginTop: spacing.xl,
    },
    dayRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: spacing.sm,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: colors.border,
    },
    dayLabel: {
        width: 48,
    },
    dayNumber: {
        fontSize: fontSize.lg,
        fontWeight: "600",
    },
    dayWeekday: {
        fontSize: fontSize.sm,
        color: colors.textMuted,
    },
    dayTypes: {
        flex: 1,
        marginHorizontal: spacing.sm,
        color: colors.textMuted,
    },
    dayTotal: {
        fontSize: fontSize.md,
        fontWeight: "600",
    },
    totalRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: spacing.md,
        paddingTop: spacing.sm,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: colors.border,
    },
    totalLabel: {
        fontWeight: "600",
    },
    totalValue: {
        fontWeight: "600",
        color: colors.primary,
    },
});
