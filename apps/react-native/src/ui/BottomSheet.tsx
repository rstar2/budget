import React, { useEffect, useMemo, useState } from "react";
import { BackHandler, Pressable, StyleSheet, View, useWindowDimensions } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
    Easing,
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

import { useTheme } from "../themes/store";
import { Theme } from "../themes/types";
import { SpringIntensity, springConfigs } from "./animation";

type BottomSheetProps = {
    visible: boolean;
    onClose: () => void;
    // sheet heights as fractions of the window height, e.g. [0.5, 0.9]
    snapPoints: number[];
    initialSnapIndex: number;
    children: React.ReactNode;
    spring?: SpringIntensity;
};

// flick projection factor + how far past the bottom snap closes the sheet
const CLOSE_VELOCITY_FACTOR = 0.2;
const CLOSE_MARGIN = 0.1;

export default function BottomSheet({
    visible,
    onClose,
    snapPoints,
    initialSnapIndex,
    children,
    spring = "mild",
}: BottomSheetProps) {
    const { height: windowHeight } = useWindowDimensions();
    const { theme } = useTheme();
    const styles = useMemo(() => makeStyles(theme), [theme]);
    const [mounted, setMounted] = useState(visible);

    // the card keeps the tallest snap height; smaller snaps slide the card
    // partway off-screen so the visible portion matches the snap height
    const maxOffset = Math.max(...snapPoints) * windowHeight;
    // ascending offsets: index 0 = top snap, last = bottom snap
    const snapOffsets = [...snapPoints]
        .sort((a, b) => b - a)
        .map((point) => maxOffset - point * windowHeight);
    const topOffset = snapOffsets[Math.min(initialSnapIndex, snapOffsets.length - 1)];
    const bottomOffset = snapOffsets[snapOffsets.length - 1];

    const startOffset = useSharedValue(maxOffset);
    const translateY = useSharedValue(maxOffset);

    const slideTo = (target: number) => {
        "worklet";
        if (spring === "no") {
            translateY.value = withTiming(target, {
                duration: 250,
                easing: Easing.out(Easing.cubic),
            });
        } else {
            translateY.value = withSpring(target, springConfigs[spring]);
        }
    };

    const finishClose = () => {
        setMounted(false);
        onClose();
    };

    const closeAnimated = () => {
        "worklet";
        const finish = (finished?: boolean) => {
            if (finished) scheduleOnRN(finishClose);
        };
        if (spring === "no") {
            translateY.value = withTiming(maxOffset, { duration: 220 }, finish);
        } else {
            translateY.value = withSpring(maxOffset, springConfigs[spring], finish);
        }
    };

    useEffect(() => {
        if (visible) {
            setMounted(true);
            translateY.value = maxOffset;
            slideTo(topOffset);
        } else if (mounted) {
            closeAnimated();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [visible]);

    // Android back button closes the sheet while it is open
    useEffect(() => {
        if (!visible) return;
        const subscription = BackHandler.addEventListener("hardwareBackPress", () => {
            const finish = (finished?: boolean) => {
                if (finished) scheduleOnRN(finishClose);
            };
            if (spring === "no") {
                translateY.value = withTiming(maxOffset, { duration: 220 }, finish);
            } else {
                translateY.value = withSpring(maxOffset, springConfigs[spring], finish);
            }
            return true;
        });
        return () => subscription.remove();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [visible]);

    const pan = Gesture.Pan()
        .onStart(() => {
            startOffset.value = translateY.value;
        })
        .onUpdate((event) => {
            translateY.value = Math.min(
                Math.max(startOffset.value + event.translationY, 0),
                maxOffset,
            );
        })
        .onEnd((event) => {
            // a fling past the top snap clamps there (projected < snapOffsets[0])
            const projected = translateY.value + event.velocityY * CLOSE_VELOCITY_FACTOR;
            if (projected > bottomOffset + maxOffset * CLOSE_MARGIN) {
                closeAnimated();
                return;
            }
            let target = snapOffsets[0];
            for (const offset of snapOffsets) {
                if (Math.abs(projected - offset) < Math.abs(projected - target)) {
                    target = offset;
                }
            }
            slideTo(target);
        });

    const cardStyle = useAnimatedStyle(() => ({
        transform: [{ translateY: translateY.value }],
    }));

    const backdropStyle = useAnimatedStyle(() => ({
        opacity: interpolate(translateY.value, [0, maxOffset], [0.5, 0]),
    }));

    if (!mounted) return null;

    return (
        <View style={StyleSheet.absoluteFill}>
            <Animated.View
                pointerEvents={visible ? "auto" : "none"}
                style={[StyleSheet.absoluteFill, styles.backdrop, backdropStyle]}
            >
                <Pressable style={StyleSheet.absoluteFill} onPress={closeAnimated} />
            </Animated.View>
            <Animated.View style={[styles.card, { height: maxOffset }, cardStyle]}>
                <GestureDetector gesture={pan}>
                    <View style={styles.handleArea}>
                        <View style={styles.handleBar} />
                    </View>
                </GestureDetector>
                <View style={styles.content}>{children}</View>
            </Animated.View>
        </View>
    );
}

const makeStyles = (theme: Theme) =>
    StyleSheet.create({
        backdrop: {
            backgroundColor: "rgba(0, 0, 0, 0.5)",
        },
        card: {
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: theme.colors.surface,
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
            borderTopWidth: StyleSheet.hairlineWidth,
            borderTopColor: theme.colors.border,
        },
        handleArea: {
            height: 28,
            alignItems: "center",
            justifyContent: "center",
        },
        handleBar: {
            width: 40,
            height: 5,
            borderRadius: 3,
            backgroundColor: theme.colors.border,
        },
        content: {
            flex: 1,
            padding: theme.spacing.md,
        },
    });
