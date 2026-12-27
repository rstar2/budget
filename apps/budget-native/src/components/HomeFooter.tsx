import React, { useMemo } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Feather } from "@expo/vector-icons";

import { useTheme } from "../themes/store";
import { Theme } from "../themes/types";
import { HomeDrawerMode } from "../types";
import Text from "../ui/Text";

const ICON_SIZE = 32;

const actions: Array<{
    mode: HomeDrawerMode;
    label: string;
    shortLabel: string;
    icon: keyof typeof Feather.glyphMap;
}> = [
    {
        mode: HomeDrawerMode.list_month,
        label: "Month Expenses",
        shortLabel: "List",
        icon: "list",
    },
    {
        mode: HomeDrawerMode.chart_month,
        label: "Month Chart",
        shortLabel: "Pie",
        icon: "pie-chart",
    },
    {
        mode: HomeDrawerMode.chart_months,
        label: "Months Chart",
        shortLabel: "Trend",
        icon: "trending-up",
    },
    { mode: HomeDrawerMode.settings, label: "Settings", shortLabel: "Settings", icon: "settings" },
];

type HomeFooterProps = {
    onOpen: (mode: HomeDrawerMode) => void;
};

export default function HomeFooter({ onOpen }: HomeFooterProps) {
    const { theme } = useTheme();
    const styles = useMemo(() => makeStyles(theme), [theme]);

    if (theme.footer.style === "plain") {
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
                        <Feather
                            name={action.icon}
                            size={ICON_SIZE}
                            color={theme.colors.text}
                        />
                    </Pressable>
                ))}
            </View>
        );
    }

    if (theme.footer.style === "pill") {
        return (
            <View style={styles.pillOuter}>
                <View style={styles.pill}>
                    {actions.map((action) => (
                        <Pressable
                            key={action.mode}
                            accessibilityLabel={action.label}
                            hitSlop={8}
                            onPress={() => onOpen(action.mode)}
                            style={styles.pillButton}
                        >
                            <Feather
                                name={action.icon}
                                size={ICON_SIZE}
                                color={theme.colors.text}
                            />
                        </Pressable>
                    ))}
                </View>
            </View>
        );
    }

    // "nav": icons with labels
    return (
        <View style={styles.navBar}>
            {actions.map((action) => (
                <Pressable
                    key={action.mode}
                    accessibilityLabel={action.label}
                    hitSlop={8}
                    onPress={() => onOpen(action.mode)}
                    style={styles.navButton}
                >
                    <Feather name={action.icon} size={24} color={theme.colors.text} />
                    <Text style={styles.navLabel}>{action.shortLabel}</Text>
                </Pressable>
            ))}
        </View>
    );
}

const makeStyles = (theme: Theme) =>
    StyleSheet.create({
        footer: {
            flexDirection: "row",
            justifyContent: "space-around",
            width: "100%",
        },
        button: {
            padding: theme.spacing.xs,
        },
        pillOuter: {
            width: "100%",
            alignItems: "center",
            paddingBottom: theme.spacing.xs,
        },
        pill: {
            flexDirection: "row",
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radius.round,
            paddingHorizontal: theme.spacing.md,
            paddingVertical: theme.spacing.sm,
            gap: theme.spacing.lg,
            elevation: 8,
            shadowColor: "#000000",
            shadowOpacity: 0.35,
            shadowRadius: 12,
        },
        pillButton: {
            padding: theme.spacing.xs,
        },
        navBar: {
            flexDirection: "row",
            width: "100%",
            justifyContent: "space-around",
            backgroundColor: theme.colors.surface,
            borderTopLeftRadius: theme.radius.lg,
            borderTopRightRadius: theme.radius.lg,
            paddingTop: theme.spacing.sm,
            paddingBottom: theme.spacing.xs,
        },
        navButton: {
            alignItems: "center",
            paddingHorizontal: theme.spacing.sm,
            gap: 2,
        },
        navLabel: {
            fontSize: theme.fontSize.sm,
            color: theme.colors.textMuted,
        },
    });
