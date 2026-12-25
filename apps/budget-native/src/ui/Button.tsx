import React from "react";
import { ActivityIndicator, Pressable, PressableProps, StyleSheet, ViewStyle } from "react-native";

import { colors, fontSize, spacing } from "../theme";
import Text from "./Text";

type ButtonProps = PressableProps & {
    title: string;
    loading?: boolean;
    disabled?: boolean;
};

export default function Button({ title, loading, disabled, style, ...props }: ButtonProps) {
    const isDisabled = disabled || loading;
    return (
        <Pressable
            style={[styles.button, isDisabled && styles.disabled, style as ViewStyle]}
            disabled={isDisabled}
            {...props}
        >
            {loading ? (
                <ActivityIndicator color={colors.primaryText} />
            ) : (
                <Text style={styles.title}>{title}</Text>
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.primary,
        borderRadius: 6,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.md,
        minHeight: 48,
    },
    disabled: {
        opacity: 0.5,
    },
    title: {
        color: colors.primaryText,
        fontSize: fontSize.md,
        fontWeight: "600",
    },
});
