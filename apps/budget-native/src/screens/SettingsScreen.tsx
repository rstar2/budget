import React, { useState } from "react";
import { setDoc } from "firebase/firestore";
import { FlatList, KeyboardAvoidingView, Platform, StyleSheet, View } from "react-native";

import { useAuthLogout } from "../cache/auth";
import { useExpenseTypes } from "../cache/expenses";
import { env } from "../env";
import firebase from "../firebase";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Screen from "../ui/Screen";
import Spinner from "../ui/Spinner";
import Text from "../ui/Text";
import { colors, fontSize, spacing } from "../theme";

export const strings = {
    title: "Settings",
    backAction: "Back",
    logoutAction: "Logout",
    typesHeader: "Expense types",
    newTypeLabel: "New expense type",
    addAction: "Add",
    deleteAction: "Delete",
    emptyTypes: "No expense types yet",
};

const collectionTypes = firebase.collection(env.collTypes);

function capitalize(type: string): string {
    return type.charAt(0).toUpperCase() + type.slice(1);
}

export default function SettingsScreen({ onBack }: { onBack: () => void }) {
    const logout = useAuthLogout();
    const types = useExpenseTypes();

    const [newType, setNewType] = useState("");
    const [adding, setAdding] = useState(false);

    const handleAdd = async () => {
        const value = newType.trim().toLowerCase();
        if (!value) return;
        setAdding(true);
        try {
            // expense types are the Firestore doc ids of the "types" collection,
            // so the type name must become the doc id (setDoc, not addDoc)
            await setDoc(firebase.doc(collectionTypes, value), {});
            setNewType("");
        } finally {
            setAdding(false);
        }
    };

    const handleDelete = async (type: string) => {
        await firebase.deleteDoc(firebase.doc(collectionTypes, type));
    };

    return (
        <KeyboardAvoidingView
            style={styles.flex}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <Screen>
                <View style={styles.header}>
                    <Button
                        title={strings.backAction}
                        onPress={onBack}
                        style={styles.headerButton}
                    />
                    <Text style={styles.title}>{strings.title}</Text>
                    <Button
                        title={strings.logoutAction}
                        onPress={() => logout()}
                        style={styles.headerButton}
                    />
                </View>

                <Text style={styles.sectionTitle}>{strings.typesHeader}</Text>
                {types === undefined ? (
                    <Spinner style={styles.spinner} />
                ) : (
                    <FlatList
                        data={types}
                        keyExtractor={(type) => type}
                        ListEmptyComponent={<Text>{strings.emptyTypes}</Text>}
                        renderItem={({ item }) => (
                            <View style={styles.typeRow}>
                                <Text style={styles.typeName}>{capitalize(item)}</Text>
                                <Button
                                    title={strings.deleteAction}
                                    onPress={() => handleDelete(item)}
                                    style={styles.deleteButton}
                                />
                            </View>
                        )}
                    />
                )}

                <Input
                    label={strings.newTypeLabel}
                    value={newType}
                    onChangeText={setNewType}
                    autoCapitalize="none"
                />
                <Button
                    title={strings.addAction}
                    loading={adding}
                    disabled={!newType.trim()}
                    onPress={handleAdd}
                />
            </Screen>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    flex: {
        flex: 1,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: spacing.lg,
    },
    headerButton: {
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        minHeight: 40,
    },
    title: {
        fontSize: fontSize.lg,
        fontWeight: "700",
    },
    sectionTitle: {
        fontSize: fontSize.md,
        fontWeight: "600",
        marginBottom: spacing.sm,
    },
    spinner: {
        marginTop: spacing.lg,
    },
    typeRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: spacing.sm,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: colors.border,
    },
    typeName: {
        flex: 1,
    },
    deleteButton: {
        backgroundColor: colors.danger,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xs,
        minHeight: 32,
    },
});
