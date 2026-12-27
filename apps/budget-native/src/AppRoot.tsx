import { useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from 'expo-splash-screen';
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

// Keep the splash screen visible while auth is known
SplashScreen.preventAutoHideAsync();

function AppRootInner() {
    const { theme } = useTheme();
    const styles = makeStyles(theme);

    const authUser = useAuthUser();

    useEffect(() => {
		if (authUser != AuthUser.Unknown)
		    SplashScreen.hide();
	}, [authUser]);


     switch (authUser) {
         case AuthUser.Unknown:
             // let the splash is still visible
             return null;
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
