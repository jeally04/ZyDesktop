import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, Alert } from 'react-native';
import { Searchbar, FAB, Portal, Modal } from 'react-native-paper';
import { useCart, useProducts, Product } from '@pos/core';
import { ProductCard } from '../components/ProductCard';
import { CartSummary } from '../components/CartSummary';
import { BarcodeScannerModal } from '../components/BarcodeScannerModal';

export const POSScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showScanner, setShowScanner] = useState(false);
  const { cart, addToCart } = useCart();
  const { filteredProducts, search } = useProducts();

  useEffect(() => {
    if (searchQuery) {
      search(searchQuery);
    }
  }, [searchQuery]);

  const handleBarcodeScanned = (barcode: string) => {
    // Find product by barcode
    const product = filteredProducts.find(p => p.barcode === barcode);
    if (product) {
      const result = addToCart(product, 1);
      if (!result.success) {
        Alert.alert('Error', result.error);
      }
    } else {
      Alert.alert('Not Found', 'Product not found');
    }
    setShowScanner(false);
  };

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Search products..."
        value={searchQuery}
        onChangeText={setSearchQuery}
        style={styles.searchBar}
      />

      <FlatList
        data={filteredProducts}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => {
              const result = addToCart(item, 1);
              if (!result.success) {
                Alert.alert('Error', result.error);
              }
            }}
          />
        )}
        keyExtractor={item => item.id}
        numColumns={2}
        contentContainerStyle={styles.productList}
      />

      <CartSummary cart={cart} />

      <FAB
        icon="barcode-scan"
        style={styles.fab}
        onPress={() => setShowScanner(true)}
      />

      <Portal>
        <BarcodeScannerModal
          visible={showScanner}
          onClose={() => setShowScanner(false)}
          onBarcodeScanned={handleBarcodeScanned}
        />
      </Portal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  searchBar: {
    margin: 16,
  },
  productList: {
    padding: 8,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 80,
    backgroundColor: '#2563eb',
  },
});