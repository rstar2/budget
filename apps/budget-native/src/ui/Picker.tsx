import React from "react";
import { StyleSheet, StyleProp, TextStyle, ViewStyle } from "react-native";
import { Picker as RNPicker, PickerItemProps, PickerProps } from "@react-native-picker/picker";
import { SelectPicker } from "@elik56a/react-native-pickers";
import type { PickerTheme } from "@elik56a/react-native-pickers";

import { useTheme } from "../themes/store";
import { Theme } from "../themes/types";

const makeStyles = (theme: Theme) =>
    StyleSheet.create({
        trigger: {
            borderWidth: 3,
            borderColor: theme.colors.border,
            // Library material design forces minHeight 56; drop it so height
            // matches Input (border + paddingVertical around same-size text).
            minHeight: 0,
            paddingVertical: theme.spacing.sm,
        },
        picker: {
            backgroundColor: theme.colors.surface,
        },
    });

/** Map our app theme onto the pickers library theme. */
function toLibraryTheme(theme: Theme, dark: boolean): PickerTheme {
    return {
        dark,
        design: "material",
        colors: {
            background: theme.colors.surface,
            surface: theme.colors.surface,
            sheet: theme.colors.surface,
            text: theme.colors.text,
            textSecondary: theme.colors.textMuted,
            textDisabled: theme.colors.gray,
            primary: theme.colors.primary,
            onPrimary: theme.colors.primaryText,
            primaryMuted: theme.colors.primary,
            border: theme.colors.border,
            backdrop: "rgba(0,0,0,0.5)",
            indicator: theme.colors.primary,
            handle: theme.colors.border,
            hover: "transparent",
            ripple: theme.colors.border,
            danger: theme.colors.danger,
        },
        radius: {
            sm: theme.radius.sm,
            md: theme.radius.md,
            lg: theme.radius.lg,
            full: theme.radius.round,
            sheet: theme.radius.lg,
        },
        spacing: {
            xs: theme.spacing.xs,
            sm: theme.spacing.sm,
            md: theme.spacing.md,
            lg: theme.spacing.lg,
            xl: theme.spacing.xl,
        },
        typography: {
            sizes: {
                xs: theme.fontSize.sm,
                sm: theme.fontSize.sm,
                md: theme.fontSize.md,
                lg: theme.fontSize.lg,
                xl: theme.fontSize.xl,
            },
            weights: { regular: "400", medium: "500", bold: "700" },
        },
        animation: { duration: 200 },
    };
}

/**
 * Themed select built on @elik56a/react-native-pickers' SelectPicker (fully
 * JS — no native chrome, so the popup matches every theme variant). Keeps
 * the @react-native-picker/picker call-shape: `selectedValue`, `onValueChange`
 * and `<Picker.Item label value />` children, which are converted into the
 * library's options. Item values must be strings.
 */
function ThemedPicker<T = string>({
    selectedValue,
    onValueChange,
    style,
    children,
    ..._props
}: PickerProps<T>) {
    const { theme, variant } = useTheme();
    const styles = makeStyles(theme);

    // `<Picker.Item>` children are plain data holders — flatten them into
    // options. Undefined values (e.g. the list filter's "All") map to ""
    // so Object.is matching works; call sites treat "" as falsy anyway.
    const options = React.Children.toArray(children)
        .filter((child): child is React.ReactElement<PickerItemProps> =>
            React.isValidElement(child),
        )
        .map((child) => ({
            label: String(child.props.label ?? ""),
            value: (child.props.value ?? "") as T,
            disabled: child.props.enabled === false,
        }));

    return (
        <SelectPicker<T>
            options={options}
            value={(selectedValue ?? "") as T}
            searchable={false}
            presentation="modal"
            styles={styles}
            style={style as StyleProp<ViewStyle>}
            theme={toLibraryTheme(theme, variant !== "light")}
            onChange={(value) => onValueChange?.(value, 0)}
        />
    );
}

export const Picker = ThemedPicker as typeof ThemedPicker & { Item: typeof RNPicker.Item };

Picker.Item = RNPicker.Item;

export type { PickerProps, StyleProp, TextStyle };
