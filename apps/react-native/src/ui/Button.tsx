import { useMemo } from "react";
import { ActivityIndicator, Pressable, PressableProps, StyleSheet, ViewStyle } from "react-native";

import { useTheme } from "../themes/store";
import { Theme } from "../themes/types";
import Text from "./Text";

type ButtonProps = PressableProps & {
    title: string;
    loading?: boolean;
    disabled?: boolean;
};

export default function Button({ title, loading, disabled, style, ...props }: ButtonProps) {
    const { theme } = useTheme();
    const styles = useMemo(() => makeStyles(theme), [theme]);
    const isDisabled = disabled || loading;
    return (
        <Pressable
            style={[styles.button, isDisabled && styles.disabled, style as ViewStyle]}
            disabled={isDisabled}
            {...props}
        >
            {loading ? (
                <ActivityIndicator color={theme.colors.primaryText} />
            ) : (
                <Text style={styles.title}>{title}</Text>
            )}
        </Pressable>
    );
}

const makeStyles = (theme: Theme) =>
    StyleSheet.create({
        button: {
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: theme.colors.primary,
            borderRadius: theme.radius.md,
            paddingHorizontal: theme.spacing.lg,
            paddingVertical: theme.spacing.md,
            minHeight: 48,
        },
        disabled: {
            opacity: 0.5,
        },
        title: {
            color: theme.colors.primaryText,
            fontSize: theme.fontSize.md,
            fontWeight: "600",
        },
    });
