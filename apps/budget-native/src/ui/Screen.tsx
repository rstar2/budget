import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, View, ViewProps } from "react-native";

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
