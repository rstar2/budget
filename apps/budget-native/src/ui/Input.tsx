import React, { useMemo } from "react";
import { StyleSheet, TextInput, TextInputProps, View } from "react-native";

import { useTheme } from "../themes/store";
import { Theme } from "../themes/types";
import Text from "./Text";

type InputProps = TextInputProps & {
    label: string;
    trailing?: React.ReactNode;
};

export default function Input({ label, trailing, style, ...props }: InputProps) {
    const { theme } = useTheme();
    const styles = useMemo(() => makeStyles(theme), [theme]);
    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>
            <View style={styles.field}>
                <TextInput
                    style={[styles.input, style]}
                    placeholderTextColor={theme.colors.textMuted}
                    {...props}
                />
                {trailing}
            </View>
        </View>
    );
}

const makeStyles = (theme: Theme) =>
    StyleSheet.create({
        container: {
            marginBottom: theme.spacing.md,
        },
        label: {
            marginBottom: theme.spacing.xs,
            fontSize: theme.fontSize.sm,
            color: theme.colors.textMuted,
        },
        field: {
            flexDirection: "row",
            alignItems: "center",
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.border,
            borderRadius: theme.radius.md,
        },
        input: {
            flex: 1,
            paddingHorizontal: theme.spacing.md,
            paddingVertical: theme.spacing.sm,
            fontSize: theme.fontSize.md,
            color: theme.colors.text,
        },
    });
