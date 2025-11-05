import BluetoothManager from 'react-native-thermal-printer';
import { Sale, formatCurrency, formatDateTime } from '@pos/core';

export const connectPrinter = async (): Promise<boolean> => {
  try {
    await BluetoothManager.enableBluetooth();
    const devices = await BluetoothManager.list();
    
    if (devices.length > 0) {
      await BluetoothManager.connect(devices[0].address);
      return true;
    }
    return false;
  } catch (error) {
    console.error('Printer connection failed:', error);
    return false;
  }
};

export const printReceipt = async (sale: Sale): Promise<void> => {
  try {
    const storeName = 'Hardware Store';
    const address = '123 Main St, City';
    
    // Print header
    await BluetoothManager.printText(`\n${storeName}\n`, {
      align: 'CENTER',
      fontSize: 24,
    });
    await BluetoothManager.printText(`${address}\n`, {
      align: 'CENTER',
    });
    await BluetoothManager.printText('--------------------------------\n');
    
    // Print transaction info
    await BluetoothManager.printText(`Transaction: ${sale.transactionId}\n`);
    await BluetoothManager.printText(`Date: ${formatDateTime(sale.createdAt)}\n`);
    await BluetoothManager.printText(`Cashier: ${sale.cashier}\n`);
    await BluetoothManager.printText('--------------------------------\n');
    
    // Print items
    for (const item of sale.items) {
      await BluetoothManager.printText(
        `${item.product.name}\n` +
        `  ${item.quantity} x ${formatCurrency(item.product.price)}\n` +
        `  ${formatCurrency(item.product.price * item.quantity)}\n`
      );
    }
    
    await BluetoothManager.printText('--------------------------------\n');
    
    // Print totals
    await BluetoothManager.printText(
      `Subtotal: ${formatCurrency(sale.subtotal)}\n` +
      `Tax: ${formatCurrency(sale.tax)}\n` +
      `Discount: ${formatCurrency(sale.discount)}\n`
    );
    await BluetoothManager.printText('--------------------------------\n');
    await BluetoothManager.printText(`TOTAL: ${formatCurrency(sale.total)}\n`, {
      fontSize: 24,
    });
    
    // Print payment info
    for (const payment of sale.payments) {
      await BluetoothManager.printText(
        `${payment.type.toUpperCase()}: ${formatCurrency(payment.amount)}\n`
      );
    }
    
    if (sale.change > 0) {
      await BluetoothManager.printText(`Change: ${formatCurrency(sale.change)}\n`);
    }
    
    await BluetoothManager.printText('\n\nThank you!\n\n\n', {
      align: 'CENTER',
    });
  } catch (error) {
    console.error('Print failed:', error);
    throw error;
  }
};