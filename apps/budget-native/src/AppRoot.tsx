import { StatusBar } from "expo-status-bar";
import { StyleSheet } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
// SafeAreaProvider keeps content clear of the status bar, the notch and the
// Android gesture-navigation pill
import { SafeAreaProvider } from "react-native-safe-area-context";

import { useAuthUser } from "./cache/auth";
import { CacheProvider } from "./cache/queryClient";
import HomeScreen from "./screens/HomeScreen";
import LoginScreen from "./screens/LoginScreen";
import { colors, spacing } from "./theme";
import { AuthUser } from "./types";
import Screen from "./ui/Screen";
import Spinner from "./ui/Spinner";
import Text from "./ui/Text";

export const AppRootStrings = {
    splash: "Loading…",
};

function AppRootInner() {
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
        <GestureHandlerRootView style={styles.root}>
            <CacheProvider>
                <SafeAreaProvider>
                    <AppRootInner />
                    <StatusBar style="dark" hidden/>
                </SafeAreaProvider>
            </CacheProvider>
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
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
