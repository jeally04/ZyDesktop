import React from 'react';
import { StyleSheet, View } from 'react-native';
import { List, Text, Chip, IconButton } from 'react-native-paper';
import { Product, formatCurrency } from '@pos/core';

interface InventoryItemProps {
  product: Product;
}

export const InventoryItem: React.FC<InventoryItemProps> = ({ product }) => {
  const isLowStock = product.stock <= product.minStock;

  return (
    <List.Item
      title={product.name}
      description={`${product.category} • ${product.barcode}`}
      left={props => <List.Icon {...props} icon="package-variant" />}
      right={() => (
        <View style={styles.right}>
          <View>
            <Text style={styles.price}>{formatCurrency(product.price)}</Text>
            <Chip
              mode="outlined"
              style={[styles.chip, isLowStock && styles.chipLow]}
              textStyle={styles.chipText}
            >
              {product.stock} {product.unit}
            </Chip>
          </View>
          <IconButton icon="chevron-right" />
        </View>
      )}
      style={styles.item}
    />
  );
};

const styles = StyleSheet.create({
  item: {
    backgroundColor: '#fff',
    marginBottom: 8,
    borderRadius: 8,
    elevation: 1,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'right',
    marginBottom: 4,
  },
  chip: {
    alignSelf: 'flex-end',
  },
  chipLow: {
    backgroundColor: '#fee2e2',
    borderColor: '#ef4444',
  },
  chipText: {
    fontSize: 12,
  },
});