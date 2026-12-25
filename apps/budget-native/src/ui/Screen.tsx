import React from "react";
import { ScrollView, StyleSheet, View, ViewProps } from "react-native";
// RN's built-in SafeAreaView is deprecated (and inset-blind on Android);
// react-native-safe-area-context is the supported replacement.
import { SafeAreaView } from "react-native-safe-area-context";

import { colors, spacing } from "../theme";

type ScreenProps = ViewProps & {
    scroll?: boolean;
};

export default function Screen({ scroll, style, children, ...props }: ScreenProps) {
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

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        flex: 1,
        padding: spacing.md,
    },
});
