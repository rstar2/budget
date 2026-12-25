import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Feather } from "@expo/vector-icons";

import { HomeDrawerMode } from "../types";
import { colors, spacing } from "../theme";

const ICON_SIZE = 32;

const actions: Array<{ mode: HomeDrawerMode; label: string; icon: keyof typeof Feather.glyphMap }> =
    [
        { mode: HomeDrawerMode.list_month, label: "Month Expenses", icon: "list" },
        { mode: HomeDrawerMode.chart_month, label: "Month Chart", icon: "pie-chart" },
        { mode: HomeDrawerMode.chart_months, label: "Months Chart", icon: "trending-up" },
        { mode: HomeDrawerMode.settings, label: "Settings", icon: "settings" },
    ];

type HomeFooterProps = {
    onOpen: (mode: HomeDrawerMode) => void;
};

export default function HomeFooter({ onOpen }: HomeFooterProps) {
    return (
        <View style={styles.footer}>
            {actions.map((action) => (
                <Pressable
                    key={action.mode}
                    accessibilityLabel={action.label}
                    hitSlop={8}
                    onPress={() => onOpen(action.mode)}
                    style={styles.button}
                >
                    <Feather name={action.icon} size={ICON_SIZE} color={colors.text} />
                </Pressable>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    footer: {
        flexDirection: "row",
        justifyContent: "space-around",
        width: "100%",
    },
    button: {
        padding: spacing.xs,
    },
});
