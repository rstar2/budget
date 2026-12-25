import React, { useState } from "react";
import { FirebaseError } from "firebase/app";
import { KeyboardAvoidingView, Platform, StyleSheet, View } from "react-native";

import { useAuthLoginWithEmailAndPassword } from "../cache/auth";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Screen from "../ui/Screen";
import Text from "../ui/Text";
import { colors, fontSize, spacing } from "../theme";

export const strings = {
    title: "Budget Calendar",
    emailLabel: "Email",
    passwordLabel: "Password",
    loginAction: "Login",
    invalidUsername: "Invalid username",
    invalidPassword: "Invalid password",
    loginFailed: "Login failed",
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
    const [error, setError] = useState("");
    const [pending, setPending] = useState(false);

    const handleLogin = async () => {
        setPending(true);
        setError("");
        try {
            await login({ email, password });
        } catch (err) {
            setError(getLoginErrorMessage(err));
        } finally {
            setPending(false);
        }
    };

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
                        secureTextEntry
                    />
                    {error ? <Text style={styles.error}>{error}</Text> : null}
                    <Button
                        title={strings.loginAction}
                        loading={pending}
                        disabled={!email || !password}
                        onPress={handleLogin}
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
});
