import React, { useState } from "react";
import { KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, View } from "react-native";
import { Picker } from "@react-native-picker/picker";

import { useExpenseAdd, useExpenseTypes } from "../cache/expenses";
import { DefaultExpenseType } from "../types";
import { colors, fontSize, spacing } from "../theme";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Text from "../ui/Text";

export const AddExpenseStrings = {
    amountLabel: "Money",
    typeLabel: "Type",
    addAction: "Add",
    errorAmountRequired: "Required",
    errorAmountMin: "Must be at least 1 levs",
    errorAmountMax: "Must be less than 5000 levs",
};

const MIN_AMOUNT = 1;
const MAX_AMOUNT = 5000;

function validateAmount(amount: number): string {
    if (!Number.isFinite(amount)) return AddExpenseStrings.errorAmountRequired;
    if (amount < MIN_AMOUNT) return AddExpenseStrings.errorAmountMin;
    if (amount >= MAX_AMOUNT) return AddExpenseStrings.errorAmountMax;
    return "";
}

function capitalize(type: string): string {
    return type.charAt(0).toUpperCase() + type.slice(1);
}

type AddExpenseProps = {
    visible: boolean;
    onClose: () => void;
};

export function AddExpense({ visible, onClose }: AddExpenseProps) {
    const types = useExpenseTypes() ?? [];
    const expenseAdd = useExpenseAdd();

    const [amount, setAmount] = useState("");
    const [amountError, setAmountError] = useState("");
    const [type, setType] = useState(DefaultExpenseType);
    const [saving, setSaving] = useState(false);

    const handleAmountChange = (text: string) => {
        setAmount(text);
        const parsed = Number.parseFloat(text);
        setAmountError(text === "" ? "" : validateAmount(parsed));
    };

    const handleAdd = async () => {
        const parsed = Number.parseFloat(amount);
        const error = validateAmount(parsed);
        if (error) {
            setAmountError(error);
            return;
        }
        setSaving(true);
        try {
            await expenseAdd({ amount: parsed, type, date: new Date() });
            setAmount("");
            setAmountError("");
            onClose();
        } finally {
            setSaving(false);
        }
    };

    return (
        <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
            <Pressable style={styles.overlay} onPress={onClose}>
                <Pressable style={styles.card}>
                    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined}>
                        <Input
                            label={AddExpenseStrings.amountLabel}
                            value={amount}
                            onChangeText={handleAmountChange}
                            keyboardType="numeric"
                            inputMode="decimal"
                            autoFocus
                        />
                        {amountError ? <Text style={styles.error}>{amountError}</Text> : null}
                        <Text style={styles.label}>{AddExpenseStrings.typeLabel}</Text>
                        <Picker
                            selectedValue={type}
                            onValueChange={(value) => setType(value)}
                            style={styles.picker}
                            dropdownIconColor="gray"
                        >
                            {types.map((expenseType) => (
                                <Picker.Item
                                    key={expenseType}
                                    label={capitalize(expenseType)}
                                    value={expenseType}
                                />
                            ))}
                        </Picker>
                        <Button
                            title={AddExpenseStrings.addAction}
                            loading={saving}
                            disabled={!!amountError || saving}
                            onPress={handleAdd}
                        />
                    </KeyboardAvoidingView>
                </Pressable>
            </Pressable>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.6)",
        alignItems: "center",
        justifyContent: "center",
        padding: spacing.lg,
    },
    card: {
        width: "100%",
        maxWidth: 400,
        backgroundColor: colors.background,
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: colors.border,
        padding: spacing.lg,
    },
    label: {
        marginBottom: spacing.xs,
        fontSize: fontSize.sm,
        color: colors.textMuted,
    },
    picker: {
        color: colors.text,
        marginBottom: spacing.md,
    },
    error: {
        color: colors.danger,
        marginBottom: spacing.sm,
    },
});
