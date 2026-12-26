import { StatusBar } from "expo-status-bar";
import { StyleSheet } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
// SafeAreaProvider keeps content clear of the status bar, the notch and the
// Android gesture-navigation pill
import { SafeAreaProvider } from "react-native-safe-area-context";

import { useAuthUser } from "./cache/auth";
import { CacheProvider } from "./cache/queryClient";
import { ThemeProvider, useTheme } from "./themes/store";
import { Theme } from "./themes/types";
import { AuthUser } from "./types";
import HomeScreen from "./screens/HomeScreen";
import LoginScreen from "./screens/LoginScreen";
import Screen from "./ui/Screen";
import Spinner from "./ui/Spinner";
import Text from "./ui/Text";

export const AppRootStrings = {
    splash: "Loading…",
};

function AppRootInner() {
    const { theme } = useTheme();
    const styles = makeStyles(theme);

    const authUser = useAuthUser();

    switch (authUser) {
        case AuthUser.Unknown:
            return (
                <Screen>
                    <Spinner style={styles.splashSpinner} />
                    <Text style={styles.splashText}>{AppRootStrings.splash}</Text>
                </Screen>
            );
        case AuthUser.NotAuth:
            return <LoginScreen />;
        case AuthUser.Auth:
            return <HomeScreen />;
    }
}

export default function AppRoot() {
    return (
        <ThemeProvider>
            <AppRootThemed />
        </ThemeProvider>
    );
}

function AppRootThemed() {
    const { theme } = useTheme();
    const styles = makeStyles(theme);

    return (
        <GestureHandlerRootView style={styles.root}>
            <CacheProvider>
                <SafeAreaProvider>
                    <AppRootInner />
                    <StatusBar style="dark" hidden />
                </SafeAreaProvider>
            </CacheProvider>
        </GestureHandlerRootView>
    );
}

const makeStyles = (theme: Theme) =>
    StyleSheet.create({
        root: {
            flex: 1,
        },
        splashSpinner: {
            marginTop: theme.spacing.xl,
        },
        splashText: {
            textAlign: "center",
            marginTop: theme.spacing.md,
            color: theme.colors.textMuted,
        },
    });
