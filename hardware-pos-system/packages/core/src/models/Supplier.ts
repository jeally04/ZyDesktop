export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  taxId?: string;
  paymentTerms?: string;
  notes?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface PurchaseOrder {
  id: string;
  supplierId: string;
  supplierName: string;
  orderNumber: string;
  status: 'pending' | 'approved' | 'received' | 'cancelled';
  items: Array<{
    productId: string;
    productName: string;
    quantity: number;
    unitCost: number;
    total: number;
  }>;
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  orderedBy: string;
  orderedAt: Date;
  expectedDelivery?: Date;
  receivedAt?: Date;
  notes?: string;
}