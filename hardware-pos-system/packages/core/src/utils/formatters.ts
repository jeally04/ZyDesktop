import { format } from 'date-fns';
import { CURRENCY, DATE_FORMATS } from './constants';

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat(CURRENCY.locale, {
    style: 'currency',
    currency: CURRENCY.code,
  }).format(amount);
};

export const formatNumber = (num: number, decimals: number = 2): string => {
  return num.toFixed(decimals);
};

export const formatPercentage = (value: number): string => {
  return `${value.toFixed(2)}%`;
};

export const formatDate = (date: Date, formatStr: string = DATE_FORMATS.long): string => {
  return format(date, formatStr);
};

export const formatDateTime = (date: Date): string => {
  return format(date, DATE_FORMATS.dateTime);
};

export const formatTime = (date: Date): string => {
  return format(date, DATE_FORMATS.time);
};

export const formatBarcode = (barcode: string): string => {
  // Format: 1234-5678-90
  return barcode.replace(/(.{4})/g, '$1-').slice(0, -1);
};

export const formatQuantity = (quantity: number, unit: string): string => {
  if (quantity === 1 && unit === 'piece') {
    return '1 piece';
  }
  return `${quantity} ${unit}${quantity !== 1 ? 's' : ''}`;
};

export const formatTransactionId = (id: string): string => {
  // Format: TXN-20231125-ABCD
  return id;
};

export const formatPhoneNumber = (phone: string): string => {
  // Format: +63 912 345 6789
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 11) {
    return `+63 ${cleaned.slice(1, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7)}`;
  }
  return phone;
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + '...';
};