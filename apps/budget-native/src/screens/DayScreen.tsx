import React, { useMemo } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { format, isSameDay } from "date-fns";

import { useExpenses } from "../cache/expenses";
import AddExpenseForm from "../components/AddExpenseForm";
import { colors, fontSize, spacing } from "../theme";
import Screen from "../ui/Screen";
import Spinner from "../ui/Spinner";
import Text from "../ui/Text";

export const DayScreenStrings = {
    back: "‹ Back",
    loading: "Loading…",
    empty: "No expenses this day",
    total: "Total",
};

type DayScreenProps = {
    date: Date;
    onBack: () => void;
};

export default function DayScreen({ date, onBack }: DayScreenProps) {
    const monthExpenses = useExpenses(date);

    const expenses = useMemo(
        () => monthExpenses?.filter((expense) => isSameDay(expense.date, date)),
        [monthExpenses, date],
    );

    const dayTotal = useMemo(
        () => (expenses ?? []).reduce((sum, { amount }) => sum + amount, 0),
        [expenses],
    );

    return (
        <Screen scroll>
            <Pressable onPress={onBack} hitSlop={spacing.sm}>
                <Text style={styles.back}>{DayScreenStrings.back}</Text>
            </Pressable>
            <Text style={styles.title}>{format(date, "EEEE, yyyy-MM-dd")}</Text>
            {expenses === undefined ? (
                <Spinner style={styles.center} />
            ) : expenses.length === 0 ? (
                <Text style={styles.empty}>{DayScreenStrings.empty}</Text>
            ) : (
                <View style={styles.list}>
                    {expenses.map((expense) => (
                        <View key={expense.id} style={styles.expenseRow}>
                            <Text style={styles.expenseType}>{expense.type}</Text>
                            <Text style={styles.expenseAmount}>{expense.amount.toFixed(2)}</Text>
                        </View>
                    ))}
                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>{DayScreenStrings.total}</Text>
                        <Text style={styles.totalValue}>{dayTotal.toFixed(2)}</Text>
                    </View>
                </View>
            )}
            <AddExpenseForm date={date} />
        </Screen>
    );
}

const styles = StyleSheet.create({
    back: {
        color: colors.primary,
        marginBottom: spacing.sm,
    },
    title: {
        fontSize: fontSize.lg,
        fontWeight: "600",
        marginBottom: spacing.md,
    },
    center: {
        marginTop: spacing.xl,
    },
    empty: {
        color: colors.textMuted,
        marginBottom: spacing.md,
    },
    list: {
        marginBottom: spacing.lg,
    },
    expenseRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: spacing.sm,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: colors.border,
    },
    expenseType: {
        textTransform: "capitalize",
    },
    expenseAmount: {
        fontWeight: "600",
    },
    totalRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingTop: spacing.sm,
    },
    totalLabel: {
        fontWeight: "600",
    },
    totalValue: {
        fontWeight: "600",
        color: colors.primary,
    },
});
