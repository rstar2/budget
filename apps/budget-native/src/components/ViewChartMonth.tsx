import React, { useCallback, useMemo, useState } from "react";
import { LayoutChangeEvent, StyleSheet, View } from "react-native";
import { PieChart } from "react-native-chart-kit/v2";

import { useExpenses } from "../cache/expenses";
import { getTypeColor } from "../theme";
import Spinner from "../ui/Spinner";
import { ExpenseType } from "../types";

type Size = { width: number; height: number };

type Slice = { type: ExpenseType; amount: number };

function capitalize(type: string): string {
    return type.charAt(0).toUpperCase() + type.slice(1);
}

export default function ViewChartMonth() {
    const expenses = useExpenses(new Date());

    const [size, setSize] = useState<Size>();
    const onLayout = useCallback((event: LayoutChangeEvent) => {
        const { width, height } = event.nativeEvent.layout;
        setSize((prev) =>
            prev?.width === width && prev?.height === height ? prev : { width, height },
        );
    }, []);

    const slices = useMemo(() => {
        return (expenses ?? []).reduce((aggregated, expense) => {
            const forType = aggregated.find(({ type }) => type === expense.type);
            if (forType) forType.amount += expense.amount;
            else aggregated.push({ type: expense.type, amount: expense.amount });
            return aggregated;
        }, [] as Slice[]);
    }, [expenses]);

    const rows = useMemo(
        () => slices.map(({ type, amount }) => ({ type, amount, color: getTypeColor(type) })),
        [slices],
    );

    const total = slices.reduce((res, { amount }) => res + amount, 0);

    return (
        <View style={styles.container} onLayout={onLayout}>
            {/* the measuring View must always mount, or onLayout never fires */}
            {!expenses || !size ? (
                <Spinner style={styles.spinner} />
            ) : total <= 0 ? null : (
                <PieChart
                    data={rows}
                    valueKey="amount"
                    labelKey="type"
                    colorKey="color"
                    legend={false}
                    arcLabels={{
                        minPercentage: 0.01,
                        formatLabel: ({ label, percentageLabel }) =>
                            `${capitalize(label)} - ${percentageLabel}`,
                    }}
                    width={size.width}
                    height={size.height}
                    theme="dark"
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    spinner: {
        marginTop: 24,
    },
});
