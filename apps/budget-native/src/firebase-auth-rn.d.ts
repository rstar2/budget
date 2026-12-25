import "firebase/auth";

declare module "firebase/auth" {
    /**
     * `getReactNativePersistence` exists only in the react-native build of the
     * firebase JS SDK (re-exported through `export * from "@firebase/auth"`),
     * but is missing from the web-facing type definitions.
     */
    export function getReactNativePersistence(
        storage: import("@react-native-async-storage/async-storage").AsyncStorage,
    ): Persistence;
}
