import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { THEME_VARIANT, ThemeVariant } from "../themeFlags";
import { themeVariants, themes } from "./index";
import { Theme } from "./types";

const STORAGE_KEY = "theme.variant";

type ThemeContextValue = {
    variant: ThemeVariant;
    theme: Theme;
    setVariant: (variant: ThemeVariant) => void;
};

const ThemeContext = createContext<ThemeContextValue>({
    variant: "classic",
    theme: themes.classic,
    setVariant: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    // null until the stored choice is loaded, so there is no wrong-theme flash
    const [variant, setVariant] = useState<ThemeVariant | null>(null);

    useEffect(() => {
        let cancelled = false;
        AsyncStorage.getItem(STORAGE_KEY).then((stored) => {
            if (cancelled) return;
            if (stored && (themeVariants as string[]).includes(stored)) {
                setVariant(stored as ThemeVariant);
            } else {
                setVariant(THEME_VARIANT);
            }
        });
        return () => {
            cancelled = true;
        };
    }, []);

    const value = useMemo(
        () => ({
            variant: variant as ThemeVariant,
            theme: themes[variant as ThemeVariant],
            setVariant: (next: ThemeVariant) => {
                setVariant(next);
                AsyncStorage.setItem(STORAGE_KEY, next);
            },
        }),
        [variant],
    );

    if (variant === null) return null;

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
    return useContext(ThemeContext);
}
