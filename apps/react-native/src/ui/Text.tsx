import { useMemo } from "react";
import { StyleSheet, Text as RNText, TextProps } from "react-native";

import { useTheme } from "../themes/store";
import { Theme } from "../themes/types";

export default function Text({ style, ...props }: TextProps) {
    const { theme } = useTheme();
    const styles = useMemo(() => makeStyles(theme), [theme]);
    return <RNText style={[styles.text, style]} {...props} />;
}

const makeStyles = (theme: Theme) =>
    StyleSheet.create({
        text: {
            color: theme.colors.text,
            fontSize: theme.fontSize.md,
        },
    });
