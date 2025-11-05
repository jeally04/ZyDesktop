import { Product, InventoryMovement, LowStockAlert, StockAdjustment } from '../models';
import { v4 as uuidv4 } from 'uuid';

export class InventoryService {
  static adjustStock(
    product: Product,
    adjustment: StockAdjustment,
    userId: string,
    userName: string
  ): { product: Product; movement: InventoryMovement } {
    const quantity = adjustment.type === 'add' ? adjustment.quantity : -adjustment.quantity;
    const newStock = product.stock + quantity;

    if (newStock < 0) {
      throw new Error('Insufficient stock for adjustment');
    }

    const updatedProduct: Product = {
      ...product,
      stock: newStock,
      updatedAt: new Date(),
    };

    const movement: InventoryMovement = {
      id: uuidv4(),
      productId: product.id,
      productName: product.name,
      movementType: 'adjustment',
      quantity: Math.abs(quantity),
      previousStock: product.stock,
      newStock,
      reason: adjustment.reason,
      userId,
      userName,
      createdAt: new Date(),
    };

    return { product: updatedProduct, movement };
  }

  static recordSale(
    product: Product,
    quantity: number,
    saleId: string,
    userId: string,
    userName: string
  ): { product: Product; movement: InventoryMovement } {
    if (product.stock < quantity) {
      throw new Error('Insufficient stock for sale');
    }

    const newStock = product.stock - quantity;
    const updatedProduct: Product = {
      ...product,
      stock: newStock,
      updatedAt: new Date(),
    };

    const movement: InventoryMovement = {
      id: uuidv4(),
      productId: product.id,
      productName: product.name,
      movementType: 'sale',
      quantity,
      previousStock: product.stock,
      newStock,
      reference: saleId,
      userId,
      userName,
      createdAt: new Date(),
    };

    return { product: updatedProduct, movement };
  }

  static recordReturn(
    product: Product,
    quantity: number,
    saleId: string,
    userId: string,
    userName: string
  ): { product: Product; movement: InventoryMovement } {
    const newStock = product.stock + quantity;
    const updatedProduct: Product = {
      ...product,
      stock: newStock,
      updatedAt: new Date(),
    };

    const movement: InventoryMovement = {
      id: uuidv4(),
      productId: product.id,
      productName: product.name,
      movementType: 'return',
      quantity,
      previousStock: product.stock,
      newStock,
      reference: saleId,
      userId,
      userName,
      createdAt: new Date(),
    };

    return { product: updatedProduct, movement };
  }

  static getLowStockAlerts(products: Product[]): LowStockAlert[] {
    return products
      .filter(p => p.stock <= p.minStock && p.isActive)
      .map(p => {
        // Simple calculation: assume average daily sales
        const daysUntilOut = p.stock > 0 ? Math.floor(p.stock / 5) : 0; // Assuming 5 units sold per day
        const suggestedOrder = Math.max(
          p.maxStock ? p.maxStock - p.stock : p.minStock * 3,
          p.minStock * 2
        );

        return {
          productId: p.id,
          productName: p.name,
          currentStock: p.stock,
          minStock: p.minStock,
          daysUntilOut,
          suggestedOrder,
        };
      })
      .sort((a, b) => a.daysUntilOut - b.daysUntilOut);
  }

  static calculateInventoryValue(products: Product[]): {
    totalCost: number;
    totalRetail: number;
    potentialProfit: number;
    itemCount: number;
  } {
    const totalCost = products.reduce((sum, p) => sum + p.cost * p.stock, 0);
    const totalRetail = products.reduce((sum, p) => sum + p.price * p.stock, 0);
    const potentialProfit = totalRetail - totalCost;
    const itemCount = products.reduce((sum, p) => sum + p.stock, 0);

    return { totalCost, totalRetail, potentialProfit, itemCount };
  }

  static getInventoryTurnover(
    product: Product,
    soldQuantity: number,
    days: number
  ): number {
    const avgInventory = product.stock + soldQuantity / 2;
    if (avgInventory === 0) return 0;
    return soldQuantity / avgInventory;
  }
}