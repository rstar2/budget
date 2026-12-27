import React from "react";
import { StyleSheet, View } from "react-native";
import { Picker } from "../ui/Picker";

import appJson from "../../app.json";
import { useAuthLogout } from "../cache/auth";
import { themeVariants, themeVariantLabels } from "../themes";
import { useTheme } from "../themes/store";
import { Theme } from "../themes/types";
import Button from "../ui/Button";
import Text from "../ui/Text";

export const ViewSettingsStrings = {
    themeLabel: "Theme",
    logoutAction: "Logout",
    versionLabel: "Version",
};

const makeStyles = (theme: Theme) =>
    StyleSheet.create({
        container: {
            gap: 24,
        },
        label: {
            fontSize: theme.fontSize.sm,
            color: theme.colors.textMuted,
            marginBottom: 4,
        },
        picker: {},
        logout: {
            alignSelf: "flex-start",
        },
        version: {
            fontSize: theme.fontSize.sm,
            color: theme.colors.textMuted,
        },
    });

export default function ViewSettings() {
    const { variant, setVariant, theme } = useTheme();
    const logout = useAuthLogout();
    const styles = makeStyles(theme);

    return (
        <View style={styles.container}>
            <View>
                <Text style={styles.label}>{ViewSettingsStrings.themeLabel}</Text>
                <Picker selectedValue={variant} onValueChange={(value) => setVariant(value)}>
                    {themeVariants.map((value) => (
                        <Picker.Item key={value} label={themeVariantLabels[value]} value={value} />
                    ))}
                </Picker>
            </View>
            <Button
                title={ViewSettingsStrings.logoutAction}
                onPress={() => logout()}
                style={styles.logout}
            />
            <Text style={styles.version}>
                {ViewSettingsStrings.versionLabel} {appJson.expo.version}
            </Text>
        </View>
    );
}
