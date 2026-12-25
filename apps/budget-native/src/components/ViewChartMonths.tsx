import React, { useCallback, useMemo, useState } from "react";
import { LayoutChangeEvent, StyleSheet, View } from "react-native";
import { LineChart } from "react-native-chart-kit/v2";

import { useExpenseMonths, useExpensesPerMonths } from "../cache/expenses";
import Spinner from "../ui/Spinner";

type Size = { width: number; height: number };

export default function ViewChartMonths() {
    const months = useExpenseMonths();
    const expensesPerMonths = useExpensesPerMonths(months ?? []);

    const [size, setSize] = useState<Size>();
    const onLayout = useCallback((event: LayoutChangeEvent) => {
        const { width, height } = event.nativeEvent.layout;
        setSize((prev) =>
            prev?.width === width && prev?.height === height ? prev : { width, height },
        );
    }, []);

    const rows = useMemo(() => {
        return expensesPerMonths.map(({ month, expenses }) => ({
            month,
            amount: Math.round((expenses ?? []).reduce((res, expense) => res + expense.amount, 0)),
        }));
    }, [expensesPerMonths]);

    return (
        <View style={styles.container} onLayout={onLayout}>
            {/* the measuring View must always mount, or onLayout never fires */}
            {!months || !size ? (
                <Spinner style={styles.spinner} />
            ) : (
                <LineChart
                    data={rows}
                    xKey="month"
                    series={[
                        {
                            yKey: "amount",
                            label: "All",
                            curve: "linear",
                            color: "#3182CE",
                            strokeWidth: 2,
                            dot: { radius: 3, fill: "#ffffff", stroke: "#ffffff" },
                        },
                    ]}
                    scrollable
                    visiblePoints={24}
                    initialIndex="end"
                    yAxisLabelWidth="stable"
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
