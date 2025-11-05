import { Sale, CartItem, PaymentMethod, SalesReport, DailySummary } from '../models';
import { v4 as uuidv4 } from 'uuid';
import { startOfDay, endOfDay, isWithinInterval, format } from 'date-fns';

export class SalesService {
  static createSale(
    items: CartItem[],
    payments: PaymentMethod[],
    cashier: string,
    customerId?: string,
    customerName?: string
  ): Sale {
    const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0);
    const tax = items.reduce(
      (sum, item) => sum + item.product.price * item.quantity * item.product.taxRate,
      0
    );
    const discount = items.reduce((sum, item) => sum + item.discount, 0);
    const total = subtotal + tax;

    const totalPaid = payments.reduce((sum, p) => sum + p.amount, 0);
    const change = Math.max(0, totalPaid - total);

    const transactionId = `TXN-${format(new Date(), 'yyyyMMddHHmmss')}-${Math.random()
      .toString(36)
      .substr(2, 4)
      .toUpperCase()}`;

    return {
      id: uuidv4(),
      transactionId,
      items,
      subtotal,
      tax,
      discount,
      total,
      payments,
      change,
      cashier,
      customerId,
      customerName,
      status: 'completed',
      createdAt: new Date(),
    };
  }

  static refundSale(
    sale: Sale,
    reason: string,
    refundedBy: string
  ): Sale {
    if (sale.status === 'refunded') {
      throw new Error('Sale is already refunded');
    }

    return {
      ...sale,
      status: 'refunded',
      refundedAt: new Date(),
      refundReason: reason,
      refundedBy,
    };
  }

  static generateReport(sales: Sale[], startDate: Date, endDate: Date): SalesReport {
    const filteredSales = sales.filter(sale =>
      isWithinInterval(sale.createdAt, { start: startDate, end: endDate })
    );

    const completedSales = filteredSales.filter(s => s.status === 'completed');

    const totalRevenue = completedSales.reduce((sum, sale) => sum + sale.total, 0);
    const totalProfit = completedSales.reduce((sum, sale) => {
      const profit = sale.items.reduce(
        (itemSum, item) =>
          itemSum + (item.product.price - item.product.cost) * item.quantity,
        0
      );
      return sum + profit;
    }, 0);

    const totalTransactions = completedSales.length;
    const averageTransaction = totalTransactions > 0 ? totalRevenue / totalTransactions : 0;

    // Top products
    const productMap = new Map<string, {
      name: string;
      quantity: number;
      revenue: number;
      profit: number;
    }>();

    completedSales.forEach(sale => {
      sale.items.forEach(item => {
        const existing = productMap.get(item.product.id);
        const itemRevenue = item.product.price * item.quantity;
        const itemProfit = (item.product.price - item.product.cost) * item.quantity;

        if (existing) {
          existing.quantity += item.quantity;
          existing.revenue += itemRevenue;
          existing.profit += itemProfit;
        } else {
          productMap.set(item.product.id, {
            name: item.product.name,
            quantity: item.quantity,
            revenue: itemRevenue,
            profit: itemProfit,
          });
        }
      });
    });

    const topProducts = Array.from(productMap.entries())
      .map(([productId, data]) => ({ productId, ...data }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 10);

    // Sales by category
    const categoryMap = new Map<string, { quantity: number; revenue: number }>();

    completedSales.forEach(sale => {
      sale.items.forEach(item => {
        const existing = categoryMap.get(item.product.category);
        const itemRevenue = item.product.price * item.quantity;

        if (existing) {
          existing.quantity += item.quantity;
          existing.revenue += itemRevenue;
        } else {
          categoryMap.set(item.product.category, {
            quantity: item.quantity,
            revenue: itemRevenue,
          });
        }
      });
    });

    const salesByCategory = Array.from(categoryMap.entries())
      .map(([category, data]) => ({ category, ...data }))
      .sort((a, b) => b.revenue - a.revenue);

    // Sales by hour
    const hourMap = new Map<number, { transactions: number; revenue: number }>();

    completedSales.forEach(sale => {
      const hour = sale.createdAt.getHours();
      const existing = hourMap.get(hour);

      if (existing) {
        existing.transactions += 1;
        existing.revenue += sale.total;
      } else {
        hourMap.set(hour, { transactions: 1, revenue: sale.total });
      }
    });

    const salesByHour = Array.from(hourMap.entries())
      .map(([hour, data]) => ({ hour, ...data }))
      .sort((a, b) => a.hour - b.hour);

    // Payment methods
    const paymentMap = new Map<string, { count: number; total: number }>();

    completedSales.forEach(sale => {
      sale.payments.forEach(payment => {
        const existing = paymentMap.get(payment.type);

        if (existing) {
          existing.count += 1;
          existing.total += payment.amount;
        } else {
          paymentMap.set(payment.type, { count: 1, total: payment.amount });
        }
      });
    });

    const paymentMethods = Array.from(paymentMap.entries()).map(
      ([type, data]) => ({ type, ...data })
    );

    return {
      period: { start: startDate, end: endDate },
      totalSales: totalTransactions,
      totalRevenue,
      totalProfit,
      totalTransactions,
      averageTransaction,
      topProducts,
      salesByCategory,
      salesByHour,
      paymentMethods,
    };
  }

  static getDailySummary(sales: Sale[], date: Date): DailySummary {
    const start = startOfDay(date);
    const end = endOfDay(date);

    const daySales = sales.filter(sale =>
      isWithinInterval(sale.createdAt, { start, end })
    );

    const completed = daySales.filter(s => s.status === 'completed');
    const refunded = daySales.filter(s => s.status === 'refunded');

    const revenue = completed.reduce((sum, sale) => sum + sale.total, 0);
    const profit = completed.reduce((sum, sale) => {
      const saleProfit = sale.items.reduce(
        (itemSum, item) =>
          itemSum + (item.product.price - item.product.cost) * item.quantity,
        0
      );
      return sum + saleProfit;
    }, 0);

    return {
      date,
      sales: completed.length,
      revenue,
      profit,
      transactions: completed.length,
      refunds: refunded.length,
    };
  }
}