import { Product } from './Product';

export interface CartItem {
  product: Product;
  quantity: number;
  discount: number;
  note?: string;
  subtotal: number;
}

export interface Cart {
  id: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  createdAt: Date;
}

export type PaymentType = 'cash' | 'card' | 'digital' | 'check';

export interface PaymentMethod {
  type: PaymentType;
  amount: number;
  reference?: string;
  cardLast4?: string;
  digitalWallet?: string;
}

export interface DiscountRule {
  type: 'percentage' | 'fixed';
  value: number;
  minPurchase?: number;
}