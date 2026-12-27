import { ActivityIndicator, ActivityIndicatorProps } from "react-native";

import { useTheme } from "../themes/store";

export default function Spinner({ style, color, ...props }: ActivityIndicatorProps) {
    const { theme } = useTheme();
    return <ActivityIndicator style={style} color={color ?? theme.colors.primary} {...props} />;
}
