import React, { useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { SegmentedButtons, Text } from 'react-native-paper';
import { format, subDays } from 'date-fns';
import { SaleCard } from '../components/SaleCard';
import { Sale } from '../../../core/src/models/Sale'; // ✅ adjust import path as needed

export const SalesScreen = () => {
  const [period, setPeriod] = useState<'today' | 'week' | 'month'>('today');
  const [sales, setSales] = useState<Sale[]>([]); // ✅ typed properly

  const filterSales = (): Sale[] => {
    // Filter sales based on period
    return sales;
  };

  return (
    <View style={styles.container}>
      <SegmentedButtons
        value={period}
        onValueChange={setPeriod}
        buttons={[
          { value: 'today', label: 'Today' },
          { value: 'week', label: 'Week' },
          { value: 'month', label: 'Month' },
        ]}
        style={styles.segmentedButtons}
      />

      <FlatList
        data={filterSales()}
        renderItem={({ item }) => <SaleCard sale={item} />}
        keyExtractor={item => item.id} // ✅ now works
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text>No sales found</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  segmentedButtons: {
    margin: 16,
  },
  list: {
    padding: 16,
  },
  empty: {
    padding: 32,
    alignItems: 'center',
  },
});
