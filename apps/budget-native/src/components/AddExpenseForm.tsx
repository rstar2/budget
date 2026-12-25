import React, { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { format, isValid, parse } from "date-fns";

import { useExpenseAdd, useExpenseTypes } from "../cache/expenses";
import { DefaultExpenseType } from "../types";
import { colors, fontSize, spacing } from "../theme";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Text from "../ui/Text";

export const AddExpenseFormStrings = {
    typeLabel: "Type",
    amountLabel: "Amount",
    amountPlaceholder: "0.00",
    dateLabel: "Date (yyyy-MM-dd)",
    save: "Save",
    errorAmount: "Enter a valid amount",
    errorDate: "Invalid date, use yyyy-MM-dd",
    errorSave: "Failed to save expense",
};

type AddExpenseFormProps = {
    /** defaults to today */
    date?: Date;
    onSaved?: () => void;
};

export default function AddExpenseForm({ date, onSaved }: AddExpenseFormProps) {
    const types = useExpenseTypes() ?? [];
    const expenseAdd = useExpenseAdd();

    const [type, setType] = useState(DefaultExpenseType);
    const [amount, setAmount] = useState("");
    const [dateText, setDateText] = useState(format(date ?? new Date(), "yyyy-MM-dd"));
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    const handleSave = async () => {
        const parsedAmount = Number.parseFloat(amount);
        if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
            setError(AddExpenseFormStrings.errorAmount);
            return;
        }
        const parsedDate = parse(dateText, "yyyy-MM-dd", new Date());
        if (!isValid(parsedDate)) {
            setError(AddExpenseFormStrings.errorDate);
            return;
        }
        setError("");
        setSaving(true);
        try {
            await expenseAdd({ type, date: parsedDate, amount: parsedAmount });
            setAmount("");
            onSaved?.();
        } catch {
            setError(AddExpenseFormStrings.errorSave);
        } finally {
            setSaving(false);
        }
    };

    return (
        <View>
            <Text style={styles.typeLabel}>{AddExpenseFormStrings.typeLabel}</Text>
            <View style={styles.chips}>
                {types.map((expenseType) => (
                    <Pressable
                        key={expenseType}
                        style={[styles.chip, expenseType === type && styles.chipSelected]}
                        onPress={() => setType(expenseType)}
                    >
                        <Text
                            style={[
                                styles.chipText,
                                expenseType === type && styles.chipTextSelected,
                            ]}
                        >
                            {expenseType}
                        </Text>
                    </Pressable>
                ))}
            </View>
            <Input
                label={AddExpenseFormStrings.amountLabel}
                value={amount}
                onChangeText={setAmount}
                placeholder={AddExpenseFormStrings.amountPlaceholder}
                keyboardType="numeric"
                inputMode="decimal"
            />
            <Input
                label={AddExpenseFormStrings.dateLabel}
                value={dateText}
                onChangeText={setDateText}
                autoCapitalize="none"
                inputMode="numeric"
            />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <Button
                title={AddExpenseFormStrings.save}
                loading={saving}
                disabled={saving}
                onPress={handleSave}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    typeLabel: {
        marginBottom: spacing.xs,
        fontSize: fontSize.sm,
        color: colors.textMuted,
    },
    chips: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: spacing.sm,
        marginBottom: spacing.md,
    },
    chip: {
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: colors.border,
        borderRadius: 16,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xs,
    },
    chipSelected: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    chipText: {
        fontSize: fontSize.sm,
        color: colors.text,
    },
    chipTextSelected: {
        color: colors.primaryText,
        fontWeight: "600",
    },
    error: {
        color: colors.danger,
        marginBottom: spacing.md,
    },
});
