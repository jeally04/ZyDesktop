import React from 'react';
import { StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Card, Text } from 'react-native-paper';
import { Product, formatCurrency } from '@pos/core';

interface ProductCardProps {
  product: Product;
  onPress: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onPress }) => {
  const isLowStock = product.stock <= product.minStock;
  const isOutOfStock = product.stock === 0;

  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <Card style={styles.card}>
        {product.image ? (
          <Card.Cover source={{ uri: product.image }} style={styles.image} />
        ) : (
          <Card.Cover source={require('../assets/placeholder.png')} style={styles.image} />
        )}
        <Card.Content style={styles.content}>
          <Text variant="titleSmall" numberOfLines={2} style={styles.name}>
            {product.name}
          </Text>
          <Text variant="bodySmall" style={styles.category}>
            {product.category}
          </Text>
          <Text variant="titleMedium" style={styles.price}>
            {formatCurrency(product.price)}
          </Text>
          <Text
            variant="bodySmall"
            style={[
              styles.stock,
              isOutOfStock && styles.outOfStock,
              isLowStock && styles.lowStock,
            ]}
          >
            {isOutOfStock ? 'Out of Stock' : `${product.stock} in stock`}
          </Text>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '50%',
    padding: 8,
  },
  card: {
    elevation: 2,
  },
  image: {
    height: 120,
  },
  content: {
    paddingVertical: 12,
  },
  name: {
    marginBottom: 4,
    minHeight: 40,
  },
  category: {
    color: '#64748b',
    marginBottom: 8,
  },
  price: {
    color: '#2563eb',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  stock: {
    color: '#22c55e',
  },
  lowStock: {
    color: '#f59e0b',
  },
  outOfStock: {
    color: '#ef4444',
  },
});