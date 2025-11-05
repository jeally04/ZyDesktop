import { CartItem, PaymentMethod } from './Cart';

export type SaleStatus = 'completed' | 'refunded' | 'partial-refund' | 'void';

export interface Sale {
  id: string;
  transactionId: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  payments: PaymentMethod[];
  change: number;
  cashier: string;
  customerId?: string;
  customerName?: string;
  status: SaleStatus;
  notes?: string;
  createdAt: Date;
  refundedAt?: Date;
  refundReason?: string;
  refundedBy?: string;
}

export interface SalesReport {
  period: {
    start: Date;
    end: Date;
  };
  totalSales: number;
  totalRevenue: number;
  totalProfit: number;
  totalTransactions: number;
  averageTransaction: number;
  topProducts: Array<{
    productId: string;
    productName: string;
    quantity: number;
    revenue: number;
    profit: number;
  }>;
  salesByCategory: Array<{
    category: string;
    quantity: number;
    revenue: number;
  }>;
  salesByHour: Array<{
    hour: number;
    transactions: number;
    revenue: number;
  }>;
  paymentMethods: Array<{
    type: string;
    count: number;
    total: number;
  }>;
}

export interface DailySummary {
  date: Date;
  sales: number;
  revenue: number;
  profit: number;
  transactions: number;
  refunds: number;
}