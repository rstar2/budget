import { aurora } from "./aurora";
import { classic } from "./classic";
import { light } from "./light";
import { material } from "./material";
import { midnight } from "./midnight";
import { Theme, ThemeVariant } from "./types";

export const themes: Record<ThemeVariant, Theme> = {
    classic,
    midnight,
    material,
    light,
    aurora,
};

export const themeVariantLabels: Record<ThemeVariant, string> = {
    classic: "Classic",
    midnight: "Midnight",
    material: "Material",
    light: "Light",
    aurora: "Aurora",
};

export const themeVariants = Object.keys(themes) as ThemeVariant[];
