import React from "react";
import { StyleSheet, Text as RNText, TextProps } from "react-native";

import { colors, fontSize } from "../theme";

export default function Text({ style, ...props }: TextProps) {
    return <RNText style={[styles.text, style]} {...props} />;
}

const styles = StyleSheet.create({
    text: {
        color: colors.text,
        fontSize: fontSize.md,
    },
});
