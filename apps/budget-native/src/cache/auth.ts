import { useMutation, useQuery } from "@tanstack/react-query";

import firebase from "../firebase";
import { AuthUser } from "../types";
import { queryClient } from "./queryClient";

firebase.onAuthStateChanged((user) => {
    queryClient.setQueryData<AuthUser>(["authUser"], user ? AuthUser.Auth : AuthUser.NotAuth);
});

/**
 * Query for the auth state.
 */
export function useAuthUser(): AuthUser | undefined {
    const { data } = useQuery({
        queryKey: ["authUser"],
        queryFn: () => Promise.reject(new Error("Not used")),
        enabled: false,
        staleTime: Infinity,
        initialData: AuthUser.Unknown,
    });
    return data;
}

/**
 * Mutation to login with email-&-password.
 * Could use directly the firebase.signIn(), but thus all is wrapped in one place,
 * and can reuse the mutations API to shown notifications and etc...
 */
export function useAuthLoginWithEmailAndPassword(): (credential: {
    email: string;
    password: string;
}) => Promise<void> {
    const mutation = useMutation({
        mutationFn: async (credential: { email: string; password: string }) =>
            firebase.signIn(credential.email, credential.password),
        // meta is used for success/failed notification on mutation result
        meta: {
            action: "Login",
        },
    });

    return mutation.mutateAsync;
}

/**
 * Mutation to logout.
 * Could use directly the firebase.signOut(), but thus all is wrapped in one place,
 * and can reuse the mutations API
 */
export function useAuthLogout(): () => Promise<void> {
    const mutation = useMutation({
        mutationFn: async () => firebase.signOut(),
        // meta is used for success/failed notification on mutation result
        meta: {
            action: "Logout",
        },
    });

    return mutation.mutateAsync;
}
