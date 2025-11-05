import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Badge } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { Cart, formatCurrency } from '@pos/core';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface CartSummaryProps {
  cart: Cart;
}

export const CartSummary: React.FC<CartSummaryProps> = ({ cart }) => {
  const navigation = useNavigation();
  const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  if (itemCount === 0) return null;

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => navigation.navigate('Checkout' as never)}
    >
      <View style={styles.content}>
        <View style={styles.left}>
          <Icon name="cart" size={24} color="#fff" />
          <Badge style={styles.badge}>{itemCount}</Badge>
        </View>
        <View style={styles.center}>
          <Text style={styles.itemCount}>{itemCount} items</Text>
          <Text style={styles.total}>{formatCurrency(cart.total)}</Text>
        </View>
        <Icon name="chevron-right" size={24} color="#fff" />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#2563eb',
    padding: 16,
    elevation: 8,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#ef4444',
  },
  center: {
    flex: 1,
    marginLeft: 16,
  },
  itemCount: {
    color: '#fff',
    fontSize: 14,
  },
  total: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
});