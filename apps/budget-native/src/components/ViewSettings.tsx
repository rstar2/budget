import React from "react";
import { StyleSheet } from "react-native";

import { useAuthLogout } from "../cache/auth";
import Button from "../ui/Button";

export const ViewSettingsStrings = {
    logoutAction: "Logout",
};

export default function ViewSettings() {
    const logout = useAuthLogout();

    return (
        <Button
            title={ViewSettingsStrings.logoutAction}
            onPress={() => logout()}
            style={styles.logout}
        />
    );
}

const styles = StyleSheet.create({
    logout: {
        alignSelf: "flex-start",
    },
});
