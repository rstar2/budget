import React, { useEffect, useMemo, useState } from "react";
import { KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, View } from "react-native";
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

import { useTheme } from "../themes/store";
import { Theme } from "../themes/types";
import { SpringIntensity, springConfigs } from "./animation";

type DialogProps = {
    visible: boolean;
    onClose: () => void;
    children: React.ReactNode;
    maxWidth?: number;
    spring?: SpringIntensity;
};

export default function Dialog({
    visible,
    onClose,
    children,
    maxWidth = 400,
    spring = "mild",
}: DialogProps) {
    const { theme } = useTheme();
    const styles = useMemo(() => makeStyles(theme), [theme]);
    const [mounted, setMounted] = useState(visible);
    const scale = useSharedValue(0);
    const opacity = useSharedValue(0);

    useEffect(() => {
        if (spring === "no") {
            if (visible) {
                setMounted(true);
                scale.value = withTiming(1, { duration: 200, easing: Easing.out(Easing.cubic) });
                opacity.value = withTiming(1, { duration: 200, easing: Easing.out(Easing.cubic) });
            } else {
                scale.value = withTiming(0, { duration: 150, easing: Easing.in(Easing.cubic) });
                opacity.value = withTiming(
                    0,
                    { duration: 150, easing: Easing.in(Easing.cubic) },
                    (finished) => {
                        if (finished) scheduleOnRN(setMounted, false);
                    },
                );
            }
            return;
        }
        const config = springConfigs[spring];
        if (visible) {
            setMounted(true);
            scale.value = withSpring(1, config);
            opacity.value = withTiming(1, { duration: 200, easing: Easing.out(Easing.cubic) });
        } else {
            scale.value = withSpring(0, config);
            opacity.value = withTiming(
                0,
                { duration: 150, easing: Easing.in(Easing.cubic) },
                (finished) => {
                    if (finished) scheduleOnRN(setMounted, false);
                },
            );
        }
    }, [visible, scale, opacity, spring]);

    const backdropStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
    }));

    const cardStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
        transform: [{ scale: scale.value }],
    }));

    return (
        <Modal visible={mounted} transparent onRequestClose={onClose}>
            <View style={styles.container}>
                <Animated.View style={[styles.backdrop, backdropStyle]} />
                <Pressable style={styles.overlay} onPress={onClose}>
                    <Animated.View style={[styles.card, cardStyle, { maxWidth }]}>
                        <Pressable>
                            <KeyboardAvoidingView
                                behavior={Platform.OS === "ios" ? "padding" : undefined}
                            >
                                {children}
                            </KeyboardAvoidingView>
                        </Pressable>
                    </Animated.View>
                </Pressable>
            </View>
        </Modal>
    );
}

const makeStyles = (theme: Theme) =>
    StyleSheet.create({
        container: {
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            padding: theme.spacing.lg,
        },
        backdrop: {
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.6)",
        },
        overlay: {
            flex: 1,
            alignSelf: "stretch",
            alignItems: "center",
            justifyContent: "center",
        },
        card: {
            width: "100%",
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radius.lg,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.border,
            padding: theme.spacing.lg,
        },
    });
