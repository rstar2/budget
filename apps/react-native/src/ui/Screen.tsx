import { useMemo } from "react";
import { ScrollView, StyleSheet, View, ViewProps } from "react-native";
// RN's built-in SafeAreaView is deprecated (and inset-blind on Android);
// react-native-safe-area-context is the supported replacement.
import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "../themes/store";
import { Theme } from "../themes/types";

type ScreenProps = ViewProps & {
    scroll?: boolean;
};

export default function Screen({ scroll, style, children, ...props }: ScreenProps) {
    const { theme } = useTheme();
    const styles = useMemo(() => makeStyles(theme), [theme]);
    return (
        <SafeAreaView style={[styles.screen, style]} {...props}>
            {scroll ? (
                <ScrollView contentContainerStyle={styles.content}>{children}</ScrollView>
            ) : (
                <View style={styles.content}>{children}</View>
            )}
        </SafeAreaView>
    );
}

const makeStyles = (theme: Theme) =>
    StyleSheet.create({
        screen: {
            flex: 1,
            backgroundColor: theme.colors.background,
        },
        content: {
            flex: 1,
            padding: theme.spacing.md,
        },
    });
