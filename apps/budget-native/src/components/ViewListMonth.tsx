import React, { useMemo, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { Picker } from "../ui/Picker";
import { compareAsc } from "date-fns";

import { useExpenses, useExpenseTypes } from "../cache/expenses";
import { getTypeColor } from "../themes/helpers";
import { useTheme } from "../themes/store";
import { Theme } from "../themes/types";
import Text from "../ui/Text";

export const ViewListMonthStrings = {
    all: "All",
};

function capitalize(type: string): string {
    return type.charAt(0).toUpperCase() + type.slice(1);
}

const makeStyles = (theme: Theme) =>
    StyleSheet.create({
        container: {
            flex: 1,
        },
        filterRow: {
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 8,
        },
        picker: {
            flex: 1,
            maxWidth: 220,
        },
        total: {
            marginLeft: 8,
        },
        row: {
            paddingVertical: 2,
        },
    });

export default function ViewListMonth() {
    const { theme } = useTheme();
    const styles = useMemo(() => makeStyles(theme), [theme]);

    const [filterType, setFilterType] = useState<string>();

    const types = useExpenseTypes() ?? [];
    const expenses = useExpenses(new Date());

    const [filteredExpenses, filteredAmount] = useMemo(() => {
        let result = expenses ?? [];
        if (filterType) result = result.filter(({ type }) => filterType === type);

        // sort by date (copy first: the cached array must not be mutated)
        result = [...result].sort((a, b) => compareAsc(a.date, b.date));

        return [result, result.reduce((res, { amount }) => res + amount, 0)];
    }, [expenses, filterType]);

    return (
        <View style={styles.container}>
            <View style={styles.filterRow}>
                <Picker
                    selectedValue={filterType}
                    onValueChange={(value) => setFilterType(value || undefined)}
                    style={styles.picker}
                >
                    <Picker.Item label={ViewListMonthStrings.all} value={undefined} />
                    {types.map((type) => (
                        <Picker.Item key={type} label={capitalize(type)} value={type} />
                    ))}
                </Picker>
                <Text style={styles.total}>{filteredAmount.toFixed(2)}</Text>
            </View>
            <FlatList
                data={filteredExpenses}
                keyExtractor={({ id }) => id}
                renderItem={({ item }) => (
                    <Text style={[styles.row, { color: getTypeColor(theme, item.type) }]}>
                        {"\u2022 "}
                        {item.date.toDateString()} - {item.amount.toFixed(2)}
                    </Text>
                )}
            />
        </View>
    );
}
