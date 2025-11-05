import React, { useState } from 'react';
import { StyleSheet, ScrollView, View } from 'react-native';
import { Modal, Portal, TextInput, Button, Text } from 'react-native-paper';
import { useProducts, ProductService } from '@pos/core';

interface AddProductModalProps {
  visible: boolean;
  onClose: () => void;
}

export const AddProductModal: React.FC<AddProductModalProps> = ({ visible, onClose }) => {
  const { addProduct } = useProducts();
  const [formData, setFormData] = useState({
    barcode: '',
    name: '',
    category: '',
    price: '',
    cost: '',
    stock: '',
    minStock: '',
    supplier: '',
    location: '',
  });

  const handleSubmit = () => {
    try {
      const product = ProductService.createProduct({
        barcode: formData.barcode,
        name: formData.name,
        category: formData.category,
        price: parseFloat(formData.price),
        cost: parseFloat(formData.cost),
        stock: parseInt(formData.stock),
        minStock: parseInt(formData.minStock),
        supplier: formData.supplier,
        location: formData.location,
        unit: 'piece',
      });

      addProduct(product);
      onClose();
      
      // Reset form
      setFormData({
        barcode: '',
        name: '',
        category: '',
        price: '',
        cost: '',
        stock: '',
        minStock: '',
        supplier: '',
        location: '',
      });
    } catch (error) {
      console.error('Failed to add product:', error);
    }
  };

  return (
    <Portal>
      <Modal visible={visible} onDismiss={onClose} contentContainerStyle={styles.modal}>
        <ScrollView>
          <Text variant="titleLarge" style={styles.title}>
            Add New Product
          </Text>

          <TextInput
            label="Barcode"
            value={formData.barcode}
            onChangeText={text => setFormData({ ...formData, barcode: text })}
            mode="outlined"
            style={styles.input}
          />

          <TextInput
            label="Product Name"
            value={formData.name}
            onChangeText={text => setFormData({ ...formData, name: text })}
            mode="outlined"
            style={styles.input}
          />

          <TextInput
            label="Category"
            value={formData.category}
            onChangeText={text => setFormData({ ...formData, category: text })}
            mode="outlined"
            style={styles.input}
          />

          <View style={styles.row}>
            <TextInput
              label="Price"
              value={formData.price}
              onChangeText={text => setFormData({ ...formData, price: text })}
              keyboardType="numeric"
              mode="outlined"
              style={[styles.input, styles.halfInput]}
            />

            <TextInput
              label="Cost"
              value={formData.cost}
              onChangeText={text => setFormData({ ...formData, cost: text })}
              keyboardType="numeric"
              mode="outlined"
              style={[styles.input, styles.halfInput]}
            />
          </View>

          <View style={styles.row}>
            <TextInput
              label="Stock"
              value={formData.stock}
              onChangeText={text => setFormData({ ...formData, stock: text })}
              keyboardType="numeric"
              mode="outlined"
              style={[styles.input, styles.halfInput]}
            />

            <TextInput
              label="Min Stock"
              value={formData.minStock}
              onChangeText={text => setFormData({ ...formData, minStock: text })}
              keyboardType="numeric"
              mode="outlined"
              style={[styles.input, styles.halfInput]}
            />
          </View>

          <TextInput
            label="Supplier"
            value={formData.supplier}
            onChangeText={text => setFormData({ ...formData, supplier: text })}
            mode="outlined"
            style={styles.input}
          />

          <TextInput
            label="Location"
            value={formData.location}
            onChangeText={text => setFormData({ ...formData, location: text })}
            mode="outlined"
            style={styles.input}
          />

          <View style={styles.buttons}>
            <Button mode="outlined" onPress={onClose} style={styles.button}>
              Cancel
            </Button>
            <Button mode="contained" onPress={handleSubmit} style={styles.button}>
              Add Product
            </Button>
          </View>
        </ScrollView>
      </Modal>
    </Portal>
  );
};

const styles = StyleSheet.create({
  modal: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 20,
    borderRadius: 8,
    maxHeight: '80%',
  },
  title: {
    marginBottom: 16,
  },
  input: {
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    width: '48%',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 16,
  },
  button: {
    marginLeft: 8,
  },
});