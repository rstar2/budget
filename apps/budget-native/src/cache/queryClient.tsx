/* eslint-disable no-console */
import React from "react";
import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            networkMode: "always",
        },
        mutations: {
            networkMode: "always",
        },
    },
    queryCache: new QueryCache({
        // one combined callback
        onSettled(_data, error) {
            if (error) console.error("Failed query: ", error);
        },
    }),

    mutationCache: new MutationCache({
        // one combined callback
        onSettled(_data, error, _variables, _context, mutation) {
            if (error) console.error("Failed mutation: ", error);

            // meta is reserved for a later UI pass to render success/failed notifications
            const { meta } = mutation;
            if (meta) console.log("Mutation action: ", (meta as CacheMeta).action);
        },
    }),
});

type CacheMeta = { action: string | string[] };

/**
 * The cache react-query provider component.
 * Any component that will use any of the cache hooks must be wrapped in such a provider component.
 */
export const CacheProvider: React.FC<React.PropsWithChildren> = ({ children }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);
