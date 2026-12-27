export type SpringIntensity = "no" | "mild" | "aggressive";

// "no" means no spring at all — callers fall back to a timing animation
export const springConfigs: Record<
    Exclude<SpringIntensity, "no">,
    { damping: number; stiffness: number }
> = {
    mild: { damping: 30, stiffness: 180 },
    aggressive: { damping: 14, stiffness: 300 },
};
