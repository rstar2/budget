# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

pnpm monorepo (pnpm@12.14.0, node v24 per .nvmrc) driven by Turborepo. From repo root:

- `pnpm dev` — dev servers (runs web-pwa vite, bound to 0.0.0.0)
- `pnpm build` — turbo build (web-pwa is `tsc && vite build`, so type errors fail the build)
- `pnpm format` — prettier across the repo (4-space indent, double quotes, trailing commas, 100 width)
- `pnpm --filter web-pwa lint` — lint one workspace (`pnpm -r lint` for all)
- `pnpm --filter backend demo` — run the expense calculator over `apps/backend/data`
- `pnpm --filter budget-native start` — Expo dev server for the native app
- Deploy (from web-pwa): `deploy` = build + `firebase deploy`; `deploy:hosting`; `deploy:db` (firestore rules/indexes). Firebase project: "budgetcalendar"

No tests exist.

## Environment

`apps/web-pwa/vite.config.ts` loads `.env` and `.env.local` from the repo root — **both files must exist or dev/build throws**. Every `FIREBASE_*` var is re-defined as `import.meta.env.VITE_FIREBASE_*`. Vars: `FIREBASE_API_KEY/AUTH_DOMAIN/PROJECT_ID/SENDER_ID/APP_ID` plus `FIREBASE_COLL_TYPES` and `FIREBASE_COLL_EXPENSES` (Firestore collection names).

## Architecture

Budget Calendar — expense tracking per day/month, PWA-first.

- `apps/web-pwa` — the app: React 18 + Vite PWA (vite-plugin-pwa), Chakra UI, TanStack Router + Query, Firebase Auth/Firestore (via `firebase-utils`), i18next (en, inline resources), recharts, date-fns, zod.
- `apps/backend` — standalone ts-node CLI that parses `data/YYYY.MM.txt` files (`### YYYY.MM ###` header, then `day -> amount + amount` lines) and prints monthly totals.
- `packages/firebase-utils` — `Firebase` class wrapping Auth (Google/Facebook popup, email credential) and Firestore (add/update/delete, `onSnapshot`); `parseDocs` converts Firestore `Timestamp`s to `Date`s.
- `packages/utils` — shared domain types (`Expense`, `DayExpenses`/`MonthExpenses`/`YearExpenses`) and small helpers.
- `packages/tsconfig`, `packages/eslint-config-custom` — shared tsconfigs and eslint config (root `.eslintrc.js` extends "custom").
- `apps/budget-native` — React Native app (Expo SDK 58, blank template): native port of web-pwa. Plain RN components with small primitives in `src/ui`; no router (state-based nav in `src/AppRoot.tsx`); Firebase JS SDK adapted for native in `src/firebase.ts` (AsyncStorage auth persistence, memory Firestore cache — RN has no IndexedDB so `persistentLocalCache` is not usable). Env: `apps/budget-native/.env` + `.env.local` (gitignored; holds `EXPO_PUBLIC_FIREBASE_API_KEY`/`SENDER_ID`/`APP_ID`) with `EXPO_PUBLIC_FIREBASE_*` vars. UI mirrors the web: dark Chakra-style theme (token hexes inlined in `src/theme.ts`), home with big "+" add button + colored month total, footer icon strip (`HomeFooter`, kept above the Android gesture pill via a bottom-edge SafeAreaView) opening full-screen drawer views (`HomeDrawer`: Month's list with type filter, Month's pie + Months line via `react-native-chart-kit/v2` 7.x modern API — the root export is the legacy API, Settings/Logout). Deferred vs web: Google/Facebook auth (popups don't work on native), i18n, chart tooltips (hover-only on web).

Both `firebase-utils` and `utils` are consumed as raw TypeScript source (`main: ./index.ts`) — no build step, imports resolve at compile time. Sibling packages MUST be declared as `"workspace:*"` — a bare `"*"` can resolve to an unrelated npm package of the same name (this silently broke `firebase-utils` once). web-pwa's tsconfig pins `react`/`react-dom` types via `paths` because pnpm's hoist exposes `@types/react` v19 (budget-native's) to web-only libs.

Data flow in web-pwa: on auth state change, `src/cache/expenses.ts` subscribes to Firestore with `onSnapshot`, parses docs, and writes them into the TanStack Query cache via `queryClient.setQueryData` (one query key per month; expense types are Firestore doc ids in the "types" collection). Components consume via `useQuery`. Query/mutation `networkMode: "always"` throughout for offline PWA use. Auth state is an enum (`AuthUser.Unknown/NotAuth/Auth`) in `src/types.ts`; `firebase-utils` forces a token refresh on auth state change and emits `false` when unauthorized.

PWA updates use `registerType: "prompt"` — the new-version prompt is handled in `src/registerSW.ts`. PWA icons are generated with `generate-pwa-assets` from `public/logo.svg`.

`README.md` is stale turborepo starter boilerplate (references removed `budget-native`/`ui` packages) — don't trust it.
