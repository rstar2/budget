import { useMutation, useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { Unsubscribe } from "firebase/firestore";

import firebase, { parseDocs } from "../firebase";
import { env } from "../env";
import { Expense, ExpenseNew, ExpenseType } from "../types";
import { queryClient } from "./queryClient";

const collectionTypes = firebase.collection(env.collTypes);
const collectionExpenses = firebase.collection(env.collExpenses);

let unsubscribeTypes: Unsubscribe | undefined;
let unsubscribeExpenses: Unsubscribe | undefined;
firebase.onAuthStateChanged((user) => {
    if (user) {
        unsubscribeTypes = firebase.onSnapshot(collectionTypes, (snapshot) => {
            const data = parseDocs(snapshot).map(({ id }) => id) as ExpenseType[];
            queryClient.setQueryData<ExpenseType[]>(["types"], data);
        });

        unsubscribeExpenses = firebase.onSnapshot(collectionExpenses, (snapshot) => {
            const expenses = parseDocs(snapshot) as unknown as Expense[];

            const expensesMonthMap = expenses.reduce((res, expense) => {
                const month = getMonth(expense.date);
                let expensesMonth = res[month];
                if (!expensesMonth) {
                    expensesMonth = [];
                    res[month] = expensesMonth;
                }
                expensesMonth.push(expense);
                return res;
            }, {} as Record<string, Expense[]>);

            // if current month still has no expenses then add empty
            const thisMonth = getMonth(new Date());
            if (!expensesMonthMap[thisMonth]) expensesMonthMap[thisMonth] = [];

            const months: string[] = [];
            // cache each month expenses
            Object.entries(expensesMonthMap).forEach(([month, expenses]) => {
                months.push(month);
                queryClient.setQueryData<Expense[]>(["expenses", month], expenses);
            });

            // cache the parsed/found months
            queryClient.setQueryData<string[]>(["expenses", "months"], months.sort());
        });
    } else {
        unsubscribeTypes?.();
        unsubscribeTypes = undefined;
        unsubscribeExpenses?.();
        unsubscribeExpenses = undefined;
    }
});

function getMonth(date: Date): string {
    return format(date, "yyyy-MM");
}

/**
 * Query for the expenses months,
 * e.g. all possible months when an expense has been made.
 */
export function useExpenseMonths(): string[] | undefined {
    const { data } = useQuery<string[]>({
        queryKey: ["expenses", "months"],
        queryFn: () => Promise.reject(new Error("Not used")),
        enabled: false,
        staleTime: Infinity,
        initialData: [],
    });
    return data;
}

/**
 * Query for the all the expenses for given single month.
 * @param dateOrMonth the date for which month will get expenses
 */
export function useExpenses(dateOrMonth: Date | string): Expense[] | undefined {
    const month = dateOrMonth instanceof Date ? getMonth(dateOrMonth) : dateOrMonth;
    const { data } = useQuery<Expense[]>({
        queryKey: ["expenses", month],
        queryFn: () => Promise.reject(new Error("Not used")),
        enabled: false,
        staleTime: Infinity,
    });
    return data;
}

/**
 * Query for the expenses for the given months.
 * @param months the months whose expenses to get
 */
export function useExpensesPerMonths(months: string[]): Array<{
    month: string;
    expenses: Expense[] | undefined;
}> {
    const expensesPerMonth = [];

    for (const month of months) {
        // it is OK here as the usage of the useExpensesPerMonths() is assumed to be in
        // components that are recreated if months change (same as on the web)
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const expenses = useExpenses(month);
        expensesPerMonth.push({ month, expenses });
    }
    return expensesPerMonth;
}

/**
 * Query for the all expenses types (food/car/Rumen/Kasia/...).
 */
export function useExpenseTypes(): ExpenseType[] | undefined {
    const { data } = useQuery<ExpenseType[]>({
        queryKey: ["types"],
        queryFn: () => Promise.reject(new Error("Not used")),
        enabled: false,
        staleTime: Infinity,
    });
    return data;
}

export function useExpenseAdd(): (expenseNew: ExpenseNew) => Promise<void> {
    const mutation = useMutation({
        mutationFn: async (expenseNew: ExpenseNew) => {
            // call Firestore
            await firebase.addDoc(collectionExpenses, expenseNew);
        },
        // meta is used for success/failed notification on mutation result
        meta: {
            action: ["Expense", "Add"],
        },
    });

    return mutation.mutateAsync;
}
