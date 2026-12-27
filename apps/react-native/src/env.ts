/**
 * Typed access to the EXPO_PUBLIC_FIREBASE_* environment variables.
 * Expo CLI loads the .env file automatically.
 */

export const env = {
    firebase: {
        apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY ?? "",
        authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN ?? "",
        projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID ?? "",
        messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_SENDER_ID ?? "",
        appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID ?? "",
    },
    collTypes: process.env.EXPO_PUBLIC_FIREBASE_COLL_TYPES ?? "types",
    collExpenses: process.env.EXPO_PUBLIC_FIREBASE_COLL_EXPENSES ?? "expenses",
} as const;
