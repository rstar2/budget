import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { addMonths, format, parse } from "date-fns";
import { StyleSheet, View } from "react-native";

import { useAuthUser } from "./cache/auth";
import { CacheProvider } from "./cache/queryClient";
import Button from "./ui/Button";
import Screen from "./ui/Screen";
import Spinner from "./ui/Spinner";
import Text from "./ui/Text";
import DayScreen from "./screens/DayScreen";
import LoginScreen from "./screens/LoginScreen";
import MonthScreen from "./screens/MonthScreen";
import SettingsScreen from "./screens/SettingsScreen";
import { colors, spacing } from "./theme";
import { AuthUser } from "./types";

export const AppRootStrings = {
    splash: "Loading…",
    settings: "Settings",
};

type HomeView =
    | { name: "month" }
    | { name: "day"; date: Date }
    | { name: "settings" };

function HomeShell() {
    const [month, setMonth] = useState(() => format(new Date(), "yyyy-MM"));
    const [view, setView] = useState<HomeView>({ name: "month" });

    const shiftMonth = (delta: number) => {
        const monthDate = parse(month, "yyyy-MM", new Date());
        setMonth(format(addMonths(monthDate, delta), "yyyy-MM"));
    };

    if (view.name === "day") {
        return (
            <DayScreen date={view.date} onBack={() => setView({ name: "month" })} />
        );
    }
    if (view.name === "settings") {
        return <SettingsScreen onBack={() => setView({ name: "month" })} />;
    }
    return (
        <View style={styles.home}>
            <View style={styles.chrome}>
                <Button
                    title={AppRootStrings.settings}
                    onPress={() => setView({ name: "settings" })}
                    style={styles.settingsButton}
                />
            </View>
            <MonthScreen
                month={month}
                onPrevMonth={() => shiftMonth(-1)}
                onNextMonth={() => shiftMonth(1)}
                onOpenDay={(date) => setView({ name: "day", date })}
            />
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
            <StatusBar style="auto" />
        </>
    );
}

export default function AppRoot() {
    return (
        <CacheProvider>
            <AppRootInner />
        </CacheProvider>
    );
}

const styles = StyleSheet.create({
    home: {
        flex: 1,
        backgroundColor: colors.background,
    },
    chrome: {
        flexDirection: "row",
        justifyContent: "flex-end",
        paddingHorizontal: spacing.md,
        paddingTop: spacing.sm,
    },
    settingsButton: {
        minHeight: 32,
        paddingVertical: spacing.xs,
        paddingHorizontal: spacing.md,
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
