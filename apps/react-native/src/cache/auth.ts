import { useMutation, UseMutationResult, useQuery } from "@tanstack/react-query";

import firebase from "../firebase";
import { AuthUser } from "../types";
import { queryClient } from "./queryClient";

firebase.onAuthStateChanged((user) => {
    queryClient.setQueryData<AuthUser>(["authUser"], user ? AuthUser.Auth : AuthUser.NotAuth);
});

/**
 * Query for the auth state.
 */
export function useAuthUser(): AuthUser {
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
export function useAuthLoginWithEmailAndPassword(): Pick<
    UseMutationResult<
        void,
        Error,
        {
            email: string;
            password: string;
        }
    >,
    "mutate" | "isPending" | "error"
> {
    const mutation = useMutation({
        mutationFn: async (credential: { email: string; password: string }) =>
            firebase.signIn(credential.email, credential.password),
        // meta is used for success/failed notification on mutation result
        meta: {
            action: "Login",
        },
    });

    return mutation;
}

/**
 * Mutation to logout.
 * Could use directly the firebase.signOut(), but thus all is wrapped in one place,
 * and can reuse the mutations API
 */
export function useAuthLogout(): () => void {
    const mutation = useMutation({
        mutationFn: async () => firebase.signOut(),
        // meta is used for success/failed notification on mutation result
        meta: {
            action: "Logout",
        },
    });

    return mutation.mutate;
}
