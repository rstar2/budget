import React, { useMemo, useState } from "react";
import { StatusBar } from "expo-status-bar";
import { Pressable, StyleSheet, View } from "react-native";
// SafeAreaProvider + the bottom SafeAreaView keep content clear of the
// status bar, the notch and the Android gesture-navigation pill
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Feather } from "@expo/vector-icons";

import { useAuthUser } from "./cache/auth";
import { useExpenses, useExpenseTypes } from "./cache/expenses";
import { CacheProvider } from "./cache/queryClient";
import { AddExpense } from "./components/AddExpense";
import HomeDrawer from "./components/HomeDrawer";
import HomeFooter from "./components/HomeFooter";
import LoginScreen from "./screens/LoginScreen";
import { colors, fontSize, getExpensesThemeColor, spacing } from "./theme";
import BottomSheet from "./ui/BottomSheet";
import Screen from "./ui/Screen";
import Spinner from "./ui/Spinner";
import Text from "./ui/Text";
import { AuthUser, HomeDrawerMode } from "./types";

export const AppRootStrings = {
    splash: "Loading…",
    addExpense: "Add expense",
};

function HomeShell() {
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
                 * like the web home: a big "+" (opens the add expense card)
                 * and the month total at the bottom, colored by amount
                 */}
                {types && expenses ? (
                    <View style={styles.homeContent}>
                        <Pressable
                            accessibilityLabel={AppRootStrings.addExpense}
                            hitSlop={12}
                            onPress={() => setAddOpen(true)}
                            style={styles.addButton}
                        >
                            <Feather name="plus" size={170} color={colors.text} />
                        </Pressable>
                        <View style={styles.totalContainer}>
                            {monthExpenses >= 0 && (
                                <Text
                                    style={[
                                        styles.total,
                                        { color: getExpensesThemeColor(monthExpenses) },
                                    ]}
                                >
                                    {monthExpenses.toFixed(2)}
                                </Text>
                            )}
                        </View>
                    </View>
                ) : (
                    <Spinner style={styles.homeSpinner} />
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

function AppRootInner() {
    const authUser = useAuthUser();

    let content: React.ReactNode;
    if (authUser === AuthUser.Auth) {
        content = <HomeShell />;
    } else if (authUser === AuthUser.NotAuth) {
        content = <LoginScreen />;
    } else {
        content = (
            <Screen>
                <Spinner style={styles.splashSpinner} />
                <Text style={styles.splashText}>{AppRootStrings.splash}</Text>
            </Screen>
        );
    }

    return (
        <>
            {content}
            <StatusBar style="light" />
        </>
    );
}

export default function AppRoot() {
    return (
        <GestureHandlerRootView style={styles.root}>
            <CacheProvider>
                <SafeAreaProvider>
                    <AppRootInner />
                </SafeAreaProvider>
            </CacheProvider>
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    home: {
        flex: 1,
        backgroundColor: colors.background,
    },
    homeContent: {
        flex: 1,
        justifyContent: "space-around",
        alignItems: "center",
    },
    addButton: {
        marginTop: spacing.lg,
        padding: spacing.md,
    },
    totalContainer: {
        justifyContent: "flex-end",
    },
    total: {
        fontSize: fontSize.xl,
        fontWeight: "700",
    },
    homeSpinner: {
        marginTop: spacing.xl,
    },
    footerContainer: {
        backgroundColor: colors.background,
    },
    root: {
        flex: 1,
    },
    splashSpinner: {
        marginTop: spacing.xl,
    },
    splashText: {
        textAlign: "center",
        marginTop: spacing.md,
        color: colors.textMuted,
    },
});
