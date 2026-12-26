import React from "react";
import { StyleSheet, TextInput, TextInputProps, View } from "react-native";

import { colors, fontSize, spacing } from "../theme";
import Text from "./Text";

type InputProps = TextInputProps & {
    label: string;
    trailing?: React.ReactNode;
};

export default function Input({ label, trailing, style, ...props }: InputProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>
            <View style={styles.field}>
                <TextInput
                    style={[styles.input, style]}
                    placeholderTextColor={colors.textMuted}
                    {...props}
                />
                {trailing}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing.md,
    },
    label: {
        marginBottom: spacing.xs,
        fontSize: fontSize.sm,
        color: colors.textMuted,
    },
    field: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: colors.border,
        borderRadius: 6,
    },
    input: {
        flex: 1,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        fontSize: fontSize.md,
        color: colors.text,
    },
});
