import React from "react";
import { ActivityIndicator, ActivityIndicatorProps, StyleSheet } from "react-native";

import { colors } from "../theme";

export default function Spinner({ style, color, ...props }: ActivityIndicatorProps) {
    return (
        <ActivityIndicator
            style={[styles.spinner, style]}
            color={color ?? colors.primary}
            {...props}
        />
    );
}

const styles = StyleSheet.create({
    spinner: {},
});
