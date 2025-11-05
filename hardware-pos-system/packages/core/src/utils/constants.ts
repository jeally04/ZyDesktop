export const APP_NAME = 'Hardware POS System';
export const APP_VERSION = '1.0.0';

export const TAX_RATE = 0.08; // 8%

export const CURRENCY = {
  code: 'PHP',
  symbol: '₱',
  locale: 'en-PH',
};

export const DATE_FORMATS = {
  short: 'MM/dd/yyyy',
  long: 'MMMM dd, yyyy',
  time: 'hh:mm a',
  dateTime: 'MM/dd/yyyy hh:mm a',
  transaction: 'yyyyMMddHHmmss',
};

export const PRODUCT_UNITS = [
  'piece',
  'box',
  'kg',
  'liter',
  'meter',
  'set',
] as const;

export const PAYMENT_TYPES = ['cash', 'card', 'digital', 'check'] as const;

export const SALE_STATUS = [
  'completed',
  'refunded',
  'partial-refund',
  'void',
] as const;

export const MOVEMENT_TYPES = [
  'stock-in',
  'stock-out',
  'adjustment',
  'sale',
  'return',
  'damage',
  'transfer',
] as const;

export const USER_ROLES = ['admin', 'manager', 'cashier', 'stock-keeper'] as const;

export const CATEGORIES = [
  'Hand Tools',
  'Power Tools',
  'Painting',
  'Plumbing',
  'Electrical',
  'Fasteners',
  'Building Materials',
  'Safety Equipment',
  'Garden Tools',
  'Hardware',
];

export const PAGINATION = {
  defaultPageSize: 20,
  pageSizeOptions: [10, 20, 50, 100],
};

export const BARCODE_FORMATS = [
  'EAN13',
  'EAN8',
  'UPC',
  'CODE128',
  'CODE39',
] as const;

export const RECEIPT_WIDTH = 80; // mm

export const LOW_STOCK_THRESHOLD = 10;