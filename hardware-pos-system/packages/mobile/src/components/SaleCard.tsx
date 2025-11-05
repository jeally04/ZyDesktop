import React from 'react';
import { StyleSheet } from 'react-native';
import { Card, Text, Chip } from 'react-native-paper';
import { Sale, formatCurrency, formatDateTime } from '@pos/core';

interface SaleCardProps {
  sale: Sale;
}

export const SaleCard: React.FC<SaleCardProps> = ({ sale }) => {
  const getStatusColor = () => {
    switch (sale.status) {
      case 'completed':
        return '#22c55e';
      case 'refunded':
        return '#ef4444';
      default:
        return '#64748b';
    }
  };

  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="titleMedium">{sale.transactionId}</Text>
        <Text variant="bodySmall" style={styles.date}>
          {formatDateTime(sale.createdAt)}
        </Text>
        <Text variant="bodySmall" style={styles.cashier}>
          Cashier: {sale.cashier}
        </Text>
        <Text variant="headlineSmall" style={styles.total}>
          {formatCurrency(sale.total)}
        </Text>
        <Chip
          mode="outlined"
          textStyle={{ color: getStatusColor() }}
          style={[styles.chip, { borderColor: getStatusColor() }]}
        >
          {sale.status}
        </Chip>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    elevation: 2,
  },
  date: {
    color: '#64748b',
    marginTop: 4,
  },
  cashier: {
    color: '#64748b',
    marginTop: 2,
    marginBottom: 8,
  },
  total: {
    color: '#2563eb',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  chip: {
    alignSelf: 'flex-start',
  },
});