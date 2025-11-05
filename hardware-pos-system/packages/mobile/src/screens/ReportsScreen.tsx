import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Title, Text } from 'react-native-paper';
import { formatCurrency } from '@pos/core';

export const ReportsScreen = () => {
  // Mock data - replace with actual data from database
  const stats = {
    todaySales: 45000,
    todayTransactions: 32,
    weekSales: 315000,
    monthSales: 1250000,
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.grid}>
        <Card style={styles.card}>
          <Card.Content>
            <Title>{formatCurrency(stats.todaySales)}</Title>
            <Text>Today's Sales</Text>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Title>{stats.todayTransactions}</Title>
            <Text>Transactions</Text>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Title>{formatCurrency(stats.weekSales)}</Title>
            <Text>This Week</Text>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Title>{formatCurrency(stats.monthSales)}</Title>
            <Text>This Month</Text>
          </Card.Content>
        </Card>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 8,
  },
  card: {
    width: '48%',
    margin: '1%',
    elevation: 2,
  },
});