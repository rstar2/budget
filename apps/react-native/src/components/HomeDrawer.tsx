import React, { useMemo } from "react";
import { StyleSheet, View } from "react-native";

import { useTheme } from "../themes/store";
import { Theme } from "../themes/types";
import { HomeDrawerMode } from "../types";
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
    const { theme } = useTheme();
    const styles = useMemo(() => makeStyles(theme), [theme]);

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
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>{HomeDrawerStrings[mode]}</Text>
            </View>
            <View style={styles.body}>{view}</View>
        </View>
    );
}

const makeStyles = (theme: Theme) =>
    StyleSheet.create({
        container: {
            flex: 1,
        },
        header: {
            marginBottom: theme.spacing.sm,
        },
        title: {
            fontSize: theme.fontSize.xl,
            fontWeight: "700",
        },
        body: {
            flex: 1,
        },
    });
