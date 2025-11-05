export const calculateTax = (amount: number, taxRate: number): number => {
  return amount * taxRate;
};

export const calculateDiscount = (amount: number, discountPercent: number): number => {
  return amount * (discountPercent / 100);
};

export const calculateDiscountedPrice = (price: number, discountPercent: number): number => {
  return price - calculateDiscount(price, discountPercent);
};

export const calculateProfit = (price: number, cost: number): number => {
  return price - cost;
};

export const calculateProfitMargin = (price: number, cost: number): number => {
  if (price === 0) return 0;
  return ((price - cost) / price) * 100;
};

export const calculateMarkup = (price: number, cost: number): number => {
  if (cost === 0) return 0;
  return ((price - cost) / cost) * 100;
};

export const calculateGrossProfit = (revenue: number, costOfGoods: number): number => {
  return revenue - costOfGoods;
};

export const calculateNetProfit = (
  revenue: number,
  costOfGoods: number,
  expenses: number
): number => {
  return revenue - costOfGoods - expenses;
};

export const calculateROI = (profit: number, investment: number): number => {
  if (investment === 0) return 0;
  return (profit / investment) * 100;
};

export const calculateBreakEvenPoint = (
  fixedCosts: number,
  pricePerUnit: number,
  variableCostPerUnit: number
): number => {
  const contributionMargin = pricePerUnit - variableCostPerUnit;
  if (contributionMargin === 0) return 0;
  return fixedCosts / contributionMargin;
};

export const calculateAverageTransactionValue = (
  totalRevenue: number,
  transactions: number
): number => {
  if (transactions === 0) return 0;
  return totalRevenue / transactions;
};

export const calculateInventoryTurnover = (
  costOfGoodsSold: number,
  averageInventory: number
): number => {
  if (averageInventory === 0) return 0;
  return costOfGoodsSold / averageInventory;
};

export const calculateChange = (amountPaid: number, total: number): number => {
  return Math.max(0, amountPaid - total);
};

export const roundToTwo = (num: number): number => {
  return Math.round(num * 100) / 100;
};

export const roundToNearest = (num: number, nearest: number): number => {
  return Math.round(num / nearest) * nearest;
};