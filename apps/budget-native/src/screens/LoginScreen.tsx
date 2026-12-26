import React, { useState } from "react";
import { FirebaseError } from "firebase/app";
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, View } from "react-native";
import { Feather } from "@expo/vector-icons";

import { useAuthLoginWithEmailAndPassword } from "../cache/auth";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Screen from "../ui/Screen";
import Text from "../ui/Text";
import { colors, fontSize, spacing } from "../theme";

export const strings = {
    title: "Budget Tracker",
    emailLabel: "Email",
    passwordLabel: "Password",
    loginAction: "Login",
    invalidUsername: "Invalid username",
    invalidPassword: "Invalid password",
    loginFailed: "Login failed",
    showPassword: "Show password",
    hidePassword: "Hide password",
};

function getLoginErrorMessage(error: unknown): string {
    if (error instanceof FirebaseError) {
        switch (error.code) {
            case "auth/user-not-found":
                return strings.invalidUsername;
            case "auth/wrong-password":
                return strings.invalidPassword;
        }
    }
    return strings.loginFailed;
}

export default function LoginScreen() {
    const login = useAuthLoginWithEmailAndPassword();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    return (
        <KeyboardAvoidingView
            style={styles.flex}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <Screen>
                <View style={styles.container}>
                    <Text style={styles.title}>{strings.title}</Text>
                    <Input
                        label={strings.emailLabel}
                        value={email}
                        onChangeText={setEmail}
                        autoCapitalize="none"
                        keyboardType="email-address"
                    />
                    <Input
                        label={strings.passwordLabel}
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry={!showPassword}
                        trailing={
                            <Pressable
                                accessibilityLabel={
                                    showPassword ? strings.hidePassword : strings.showPassword
                                }
                                hitSlop={8}
                                onPress={() => setShowPassword((show) => !show)}
                                style={styles.eye}
                            >
                                <Feather
                                    name={showPassword ? "eye-off" : "eye"}
                                    size={20}
                                    color={colors.textMuted}
                                />
                            </Pressable>
                        }
                    />
                    {login.error ? (
                        <Text style={styles.error}>{getLoginErrorMessage(login.error)}</Text>
                    ) : null}
                    <Button
                        title={strings.loginAction}
                        loading={login.isPending}
                        disabled={!email || !password}
                        onPress={() => login.mutate({ email, password })}
                    />
                </View>
            </Screen>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    flex: {
        flex: 1,
    },
    container: {
        flex: 1,
        justifyContent: "center",
    },
    title: {
        fontSize: fontSize.xl,
        fontWeight: "700",
        color: colors.primary,
        textAlign: "center",
        marginBottom: spacing.xl,
    },
    error: {
        color: colors.danger,
        marginBottom: spacing.md,
    },
    eye: {
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
    },
});
