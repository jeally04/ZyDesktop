import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Button, SegmentedButtons, TextInput, Divider } from 'react-native-paper';
import { useCart, formatCurrency, PaymentType } from '@pos/core';
import { useNavigation } from '@react-navigation/native';

export const CheckoutScreen = () => {
  const { cart, resetCart } = useCart();
  const navigation = useNavigation();
  const [paymentType, setPaymentType] = useState<PaymentType>('cash');
  const [amountReceived, setAmountReceived] = useState('');
  const [processing, setProcessing] = useState(false);

  const amount = parseFloat(amountReceived) || 0;
  const change = Math.max(0, amount - cart.total);

  const handleCheckout = async () => {
    if (paymentType === 'cash' && amount < cart.total) {
      Alert.alert('Error', 'Insufficient payment amount');
      return;
    }

    setProcessing(true);
    try {
      // Process sale
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      
      Alert.alert('Success', 'Sale completed successfully', [
        {
          text: 'OK',
          onPress: () => {
            resetCart();
            navigation.goBack();
          },
        },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to process sale');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text variant="headlineSmall">Payment Method</Text>
        <SegmentedButtons
          value={paymentType}
          onValueChange={value => setPaymentType(value as PaymentType)}
          buttons={[
            { value: 'cash', label: 'Cash' },
            { value: 'card', label: 'Card' },
            { value: 'digital', label: 'Digital' },
          ]}
          style={styles.paymentButtons}
        />

        <Divider style={styles.divider} />

        <Text variant="headlineSmall">Summary</Text>
        <View style={styles.row}>
          <Text>Subtotal:</Text>
          <Text>{formatCurrency(cart.subtotal)}</Text>
        </View>
        <View style={styles.row}>
          <Text>Tax:</Text>
          <Text>{formatCurrency(cart.tax)}</Text>
        </View>
        <View style={styles.row}>
          <Text>Discount:</Text>
          <Text>-{formatCurrency(cart.discount)}</Text>
        </View>
        <Divider style={styles.divider} />
        <View style={styles.row}>
          <Text variant="titleLarge">Total:</Text>
          <Text variant="titleLarge">{formatCurrency(cart.total)}</Text>
        </View>

        {paymentType === 'cash' && (
          <>
            <Divider style={styles.divider} />
            <TextInput
              label="Amount Received"
              value={amountReceived}
              onChangeText={setAmountReceived}
              keyboardType="numeric"
              mode="outlined"
              style={styles.input}
            />
            {amount > 0 && (
              <View style={styles.row}>
                <Text variant="titleMedium">Change:</Text>
                <Text variant="titleMedium">{formatCurrency(change)}</Text>
              </View>
            )}
          </>
        )}

        <Button
          mode="contained"
          onPress={handleCheckout}
          loading={processing}
          disabled={processing || (paymentType === 'cash' && amount < cart.total)}
          style={styles.button}
        >
          Complete Sale
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 16,
  },
  paymentButtons: {
    marginTop: 16,
  },
  divider: {
    marginVertical: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 8,
  },
  input: {
    marginBottom: 16,
  },
  button: {
    marginTop: 24,
    paddingVertical: 8,
  },
});