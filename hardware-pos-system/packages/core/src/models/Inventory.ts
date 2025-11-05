export type MovementType = 'stock-in' | 'stock-out' | 'adjustment' | 'sale' | 'return' | 'damage' | 'transfer';

export interface InventoryMovement {
  id: string;
  productId: string;
  productName: string;
  movementType: MovementType;
  quantity: number;
  previousStock: number;
  newStock: number;
  reason?: string;
  reference?: string;
  userId: string;
  userName: string;
  createdAt: Date;
}

export interface StockAdjustment {
  productId: string;
  quantity: number;
  reason: string;
  type: 'add' | 'remove';
}

export interface LowStockAlert {
  productId: string;
  productName: string;
  currentStock: number;
  minStock: number;
  daysUntilOut: number;
  suggestedOrder: number;
}