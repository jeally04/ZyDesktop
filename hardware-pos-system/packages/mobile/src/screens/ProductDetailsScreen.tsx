import React from 'react';
import { View, StyleSheet, ScrollView, Image } from 'react-native';
import { Text, Title, Button, Chip, Divider } from 'react-native-paper';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useProducts, formatCurrency, formatQuantity } from '@pos/core';

type ProductDetailsRouteProp = RouteProp<RootStackParamList, 'ProductDetails'>;

export const ProductDetailsScreen = () => {
  const route = useRoute<ProductDetailsRouteProp>();
  const { getProductById } = useProducts();
  const product = getProductById(route.params.productId);

  if (!product) {
    return (
      <View style={styles.container}>
        <Text>Product not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {product.image && (
        <Image source={{ uri: product.image }} style={styles.image} />
      )}

      <View style={styles.content}>
        <Title style={styles.title}>{product.name}</Title>

        <View style={styles.chips}>
          <Chip mode="outlined" style={styles.chip}>
            {product.category}
          </Chip>
          <Chip
            mode="outlined"
            style={[
              styles.chip,
              product.stock <= product.minStock && styles.chipLowStock,
            ]}
          >
            {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
          </Chip>
        </View>

        <View style={styles.section}>
          <Text variant="headlineMedium">{formatCurrency(product.price)}</Text>
          <Text variant="bodyMedium" style={styles.stock}>
            {formatQuantity(product.stock, product.unit)} available
          </Text>
        </View>

        <Divider style={styles.divider} />

        {product.description && (
          <View style={styles.section}>
            <Text variant="titleMedium">Description</Text>
            <Text variant="bodyMedium" style={styles.description}>
              {product.description}
            </Text>
          </View>
        )}

        <Divider style={styles.divider} />

        <View style={styles.section}>
          <Text variant="titleMedium">Details</Text>
          <View style={styles.detailRow}>
            <Text>Barcode:</Text>
            <Text>{product.barcode}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text>SKU:</Text>
            <Text>{product.sku || 'N/A'}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text>Location:</Text>
            <Text>{product.location}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text>Supplier:</Text>
            <Text>{product.supplier}</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },
  content: {
    padding: 16,
  },
  title: {
    marginBottom: 8,
  },
  chips: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  chip: {
    marginRight: 8,
  },
  chipLowStock: {
    backgroundColor: '#fee2e2',
  },
  section: {
    marginBottom: 16,
  },
  stock: {
    color: '#64748b',
    marginTop: 4,
  },
  divider: {
    marginVertical: 16,
  },
  description: {
    marginTop: 8,
    lineHeight: 20,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
});