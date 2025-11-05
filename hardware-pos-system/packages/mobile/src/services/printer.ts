import { BluetoothManager, BluetoothEscposPrinter } from 'react-native-bluetooth-escpos-printer';
import { Sale, formatCurrency, formatDateTime } from '@pos/core';

export const connectPrinter = async (): Promise<boolean> => {
  try {
    const isEnabled = await BluetoothManager.isBluetoothEnabled();
    if (!isEnabled) {
      await BluetoothManager.enableBluetooth();
    }

    const devices = await BluetoothManager.scanDevices(); // Returns paired + available devices
    const available = JSON.parse(devices.found || '[]');

    if (available.length > 0) {
      await BluetoothManager.connect(available[0].address);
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

    await BluetoothEscposPrinter.printerAlign(BluetoothEscposPrinter.ALIGN.CENTER);
    await BluetoothEscposPrinter.printText(`${storeName}\n\r`, { encoding: 'GBK', codepage: 0, widthtimes: 1, heigthtimes: 1, fonttype: 1 });
    await BluetoothEscposPrinter.printText(`${address}\n\r`, {});
    await BluetoothEscposPrinter.printText('--------------------------------\n\r', {});

    await BluetoothEscposPrinter.printText(`Transaction: ${sale.transactionId}\n\r`, {});
    await BluetoothEscposPrinter.printText(`Date: ${formatDateTime(sale.createdAt)}\n\r`, {});
    await BluetoothEscposPrinter.printText(`Cashier: ${sale.cashier}\n\r`, {});
    await BluetoothEscposPrinter.printText('--------------------------------\n\r', {});

    for (const item of sale.items) {
      await BluetoothEscposPrinter.printText(
        `${item.product.name}\n\r  ${item.quantity} x ${formatCurrency(item.product.price)}  ${formatCurrency(item.product.price * item.quantity)}\n\r`,
        {}
      );
    }

    await BluetoothEscposPrinter.printText('--------------------------------\n\r', {});
    await BluetoothEscposPrinter.printText(`Subtotal: ${formatCurrency(sale.subtotal)}\n\r`, {});
    await BluetoothEscposPrinter.printText(`Tax: ${formatCurrency(sale.tax)}\n\r`, {});
    await BluetoothEscposPrinter.printText(`Discount: ${formatCurrency(sale.discount)}\n\r`, {});
    await BluetoothEscposPrinter.printText(`TOTAL: ${formatCurrency(sale.total)}\n\r`, { widthtimes: 2, heigthtimes: 2 });

    for (const payment of sale.payments) {
      await BluetoothEscposPrinter.printText(`${payment.type.toUpperCase()}: ${formatCurrency(payment.amount)}\n\r`, {});
    }

    if (sale.change > 0) {
      await BluetoothEscposPrinter.printText(`Change: ${formatCurrency(sale.change)}\n\r`, {});
    }

    await BluetoothEscposPrinter.printText('\n\rThank you!\n\r\n\r\n\r', { align: BluetoothEscposPrinter.ALIGN.CENTER });
  } catch (error) {
    console.error('Print failed:', error);
    throw error;
  }
};
