import React, { useMemo, useState } from "react";
import { Platform, Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

import { useExpenses, useExpenseTypes } from "../cache/expenses";
import { AddExpense } from "../components/AddExpense";
import HomeDrawer from "../components/HomeDrawer";
import HomeFooter from "../components/HomeFooter";
import { getExpensesThemeColor } from "../themes/helpers";
import { useTheme } from "../themes/store";
import { Theme } from "../themes/types";
import BottomSheet from "../ui/BottomSheet";
import Screen from "../ui/Screen";
import Spinner from "../ui/Spinner";
import Text from "../ui/Text";
import { HomeDrawerMode } from "../types";

export const strings = {
    addExpense: "Add expense",
};

function TotalText({ monthExpenses, centered }: { monthExpenses: number; centered?: boolean }) {
    const { theme } = useTheme();
    if (monthExpenses < 0) return null;
    return (
        <Text
            style={[
                {
                    color: getExpensesThemeColor(theme, monthExpenses),
                    fontSize: theme.home.totalFontSize,
                    fontWeight: theme.home.totalFontWeight,
                    textAlign: centered ? "center" : undefined,
                },
                theme.home.totalLetterSpacing !== undefined && {
                    letterSpacing: theme.home.totalLetterSpacing,
                },
                theme.home.totalGlowColor && {
                    textShadowColor: theme.home.totalGlowColor,
                    textShadowRadius: 24,
                },
            ]}
        >
            {monthExpenses.toFixed(2)}
        </Text>
    );
}

export default function HomeScreen() {
    const { theme } = useTheme();
    const styles = useMemo(() => makeStyles(theme), [theme]);

    const [drawerMode, setDrawerMode] = useState<HomeDrawerMode>();
    const [addOpen, setAddOpen] = useState(false);

    const types = useExpenseTypes();
    const expenses = useExpenses(new Date());

    // like the web home: total of the current month's expenses
    const monthExpenses = useMemo(() => {
        if (!expenses) return -1;
        return expenses.reduce((res, expense) => res + expense.amount, 0);
    }, [expenses]);

    return (
        <View style={styles.home}>
            <Screen>
                {/*
                 * the layout (big "+", hero card, FAB, ...) is picked by the
                 * active theme variant's home.layout descriptor
                 */}
                {types && expenses ? (
                    <View style={styles.homeContent}>
                        {theme.backgroundBlobs && (
                            <View pointerEvents="none" style={StyleSheet.absoluteFill}>
                                {theme.backgroundBlobs.map((blob, index) => (
                                    <View
                                        key={index}
                                        style={[
                                            styles.blob,
                                            BLOB_POSITIONS[index % BLOB_POSITIONS.length],
                                            {
                                                width: blob.size,
                                                height: blob.size,
                                                borderRadius: blob.size / 2,
                                                backgroundColor: blob.color,
                                                opacity: blob.opacity,
                                            },
                                        ]}
                                    />
                                ))}
                            </View>
                        )}

                        {theme.home.layout === "classic" && (
                            <View style={styles.homeContent}>
                                <Pressable
                                    accessibilityLabel={strings.addExpense}
                                    hitSlop={12}
                                    onPress={() => setAddOpen(true)}
                                    style={styles.addButton}
                                >
                                    <Feather name="plus" size={170} color={theme.colors.text} />
                                </Pressable>
                                <View style={styles.totalContainer}>
                                    <TotalText monthExpenses={monthExpenses} />
                                </View>
                            </View>
                        )}

                        {theme.home.layout === "heroCard" && (
                            <View style={styles.fabContainer}>
                                <View style={styles.heroCard}>
                                    <Text style={styles.heroCardLabel}>This month</Text>
                                    <TotalText monthExpenses={monthExpenses} />
                                </View>
                                <Pressable
                                    accessibilityLabel={strings.addExpense}
                                    hitSlop={12}
                                    onPress={() => setAddOpen(true)}
                                    style={styles.fab}
                                >
                                    <Feather
                                        name="plus"
                                        size={30}
                                        color={theme.colors.primaryText}
                                    />
                                </Pressable>
                            </View>
                        )}

                        {theme.home.layout === "minimal" && (
                            <View style={styles.minimalContainer}>
                                <TotalText monthExpenses={monthExpenses} centered />
                                <Pressable
                                    accessibilityLabel={strings.addExpense}
                                    hitSlop={12}
                                    onPress={() => setAddOpen(true)}
                                    style={styles.minimalAdd}
                                >
                                    <Feather name="plus" size={24} color={theme.colors.primary} />
                                </Pressable>
                            </View>
                        )}

                        {theme.home.layout === "extendedFab" && (
                            <View style={styles.fabContainer}>
                                <View style={styles.extendedFabTotal}>
                                    <TotalText monthExpenses={monthExpenses} centered />
                                </View>
                                <Pressable
                                    accessibilityLabel={strings.addExpense}
                                    hitSlop={12}
                                    onPress={() => setAddOpen(true)}
                                    style={styles.extendedFab}
                                >
                                    <Feather
                                        name="plus"
                                        size={24}
                                        color={theme.colors.primaryText}
                                    />
                                    <Text style={styles.extendedFabLabel}>Add</Text>
                                </Pressable>
                            </View>
                        )}
                    </View>
                ) : (
                    <Spinner style={styles.homeSpinner} size={Platform.OS === 'ios' ? "large" : 150}/>
                )}
            </Screen>

            <SafeAreaView style={styles.footerContainer} edges={["bottom"]}>
                <HomeFooter onOpen={setDrawerMode} />
            </SafeAreaView>

            <BottomSheet
                visible={drawerMode !== undefined}
                onClose={() => setDrawerMode(undefined)}
                snapPoints={[0.5, 0.9]}
                initialSnapIndex={0}
            >
                {drawerMode && (
                    <HomeDrawer mode={drawerMode} onClose={() => setDrawerMode(undefined)} />
                )}
            </BottomSheet>

            <AddExpense visible={addOpen} onClose={() => setAddOpen(false)} />
        </View>
    );
}

// scattered, partially off-screen corners so blobs read as ambient glow
const BLOB_POSITIONS = [
    { top: -80, right: -80 },
    { bottom: 60, right: -120 },
    { bottom: -100, left: -80 },
];

const makeStyles = (theme: Theme) =>
    StyleSheet.create({
        blob: {
            position: "absolute",
        },
        home: {
            flex: 1,
            backgroundColor: theme.colors.background,
        },
        homeContent: {
            flex: 1,
            justifyContent: "space-around",
            alignItems: "center",
        },
        addButton: {
            marginTop: theme.spacing.lg,
            padding: theme.spacing.md,
        },
        totalContainer: {
            justifyContent: "flex-end",
        },
        homeSpinner: {
            marginTop: theme.spacing.xl,
        },
        fabContainer: {
            flex: 1,
            alignSelf: "stretch",
        },
        heroCard: {
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radius.lg,
            padding: theme.spacing.lg,
            elevation: 6,
            shadowColor: "#000000",
            shadowOpacity: 0.3,
            shadowRadius: 12,
            alignSelf: "stretch",
            marginTop: theme.spacing.md,
        },
        heroCardLabel: {
            color: theme.colors.textMuted,
            fontSize: theme.fontSize.sm,
            marginBottom: theme.spacing.xs,
            textTransform: "uppercase",
            letterSpacing: 1,
        },
        fab: {
            position: "absolute",
            right: theme.spacing.md,
            bottom: theme.spacing.lg,
            width: 64,
            height: 64,
            borderRadius: theme.radius.round,
            backgroundColor: theme.colors.primary,
            alignItems: "center",
            justifyContent: "center",
            elevation: 8,
            shadowColor: "#000000",
            shadowOpacity: 0.35,
            shadowRadius: 12,
        },
        extendedFabTotal: {
            flex: 1,
            justifyContent: "center",
        },
        extendedFab: {
            position: "absolute",
            right: theme.spacing.md,
            bottom: theme.spacing.lg,
            flexDirection: "row",
            alignItems: "center",
            gap: theme.spacing.sm,
            borderRadius: theme.radius.round,
            backgroundColor: theme.colors.primary,
            paddingHorizontal: theme.spacing.lg,
            paddingVertical: 14,
            elevation: 8,
            shadowColor: "#000000",
            shadowOpacity: 0.35,
            shadowRadius: 12,
        },
        extendedFabLabel: {
            color: theme.colors.primaryText,
            fontSize: theme.fontSize.md,
            fontWeight: "600",
        },
        minimalContainer: {
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            gap: theme.spacing.lg,
        },
        minimalAdd: {
            width: 48,
            height: 48,
            borderRadius: theme.radius.round,
            borderWidth: 1.5,
            borderColor: theme.colors.primary,
            alignItems: "center",
            justifyContent: "center",
        },
        footerContainer: {
            backgroundColor: theme.colors.background,
        },
    });
