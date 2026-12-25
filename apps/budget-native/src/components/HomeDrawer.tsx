import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Feather } from "@expo/vector-icons";

import { HomeDrawerMode } from "../types";
import { colors, fontSize, spacing } from "../theme";
import Screen from "../ui/Screen";
import Text from "../ui/Text";
import ViewListMonth from "./ViewListMonth";
import ViewChartMonth from "./ViewChartMonth";
import ViewChartMonths from "./ViewChartMonths";
import ViewSettings from "./ViewSettings";

export const HomeDrawerStrings = {
    list_month: "Month's list",
    chart_month: "Month's chart",
    chart_months: "Months chart",
    settings: "Settings",
};

type HomeDrawerProps = {
    mode: HomeDrawerMode;
    onClose: () => void;
};

export default function HomeDrawer({ mode, onClose }: HomeDrawerProps) {
    let view: React.ReactNode;
    switch (mode) {
        case HomeDrawerMode.list_month:
            view = <ViewListMonth />;
            break;
        case HomeDrawerMode.chart_month:
            view = <ViewChartMonth />;
            break;
        case HomeDrawerMode.chart_months:
            view = <ViewChartMonths />;
            break;
        case HomeDrawerMode.settings:
            view = <ViewSettings />;
            break;
    }

    return (
        <Screen>
            <View style={styles.header}>
                <Text style={styles.title}>{HomeDrawerStrings[mode]}</Text>
                <Pressable
                    accessibilityLabel="Close"
                    hitSlop={8}
                    onPress={onClose}
                    style={styles.close}
                >
                    <Feather name="x" size={28} color={colors.text} />
                </Pressable>
            </View>
            <View style={styles.body}>{view}</View>
        </Screen>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: spacing.sm,
        marginBottom: spacing.sm,
    },
    title: {
        fontSize: fontSize.xl,
        fontWeight: "700",
    },
    close: {
        padding: spacing.xs,
    },
    body: {
        flex: 1,
    },
});
