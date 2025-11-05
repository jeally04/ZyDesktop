import React, { useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Searchbar, FAB, Chip } from 'react-native-paper';
import { useProducts } from '@pos/core';
import { InventoryItem } from '../components/InventoryItem';
import { AddProductModal } from '../components/AddProductModal';

export const InventoryScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [filterType, setFilterType] = useState<'all' | 'low-stock'>('all');
  const { filteredProducts, lowStockProducts, search } = useProducts();

  const displayProducts =
    filterType === 'low-stock' ? lowStockProducts : filteredProducts;

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Search inventory..."
        value={searchQuery}
        onChangeText={query => {
          setSearchQuery(query);
          search(query);
        }}
        style={styles.searchBar}
      />

      <View style={styles.filters}>
        <Chip
          selected={filterType === 'all'}
          onPress={() => setFilterType('all')}
          style={styles.chip}
        >
          All Products
        </Chip>
        <Chip
          selected={filterType === 'low-stock'}
          onPress={() => setFilterType('low-stock')}
          style={styles.chip}
        >
          Low Stock ({lowStockProducts.length})
        </Chip>
      </View>

      <FlatList
        data={displayProducts}
        renderItem={({ item }) => <InventoryItem product={item} />}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
      />

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => setShowAddModal(true)}
        label="Add Product"
      />

      <AddProductModal
        visible={showAddModal}
        onClose={() => setShowAddModal(false)}
      />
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
  filters: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  chip: {
    marginRight: 8,
  },
  list: {
    padding: 16,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    backgroundColor: '#2563eb',
  },
});