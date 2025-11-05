export const validateBarcode = (barcode: string): boolean => {
  return /^\d{8,13}$/.test(barcode);
};

export const validatePrice = (price: number): boolean => {
  return price > 0 && Number.isFinite(price) && price < 1000000;
};

export const validateStock = (stock: number): boolean => {
  return Number.isInteger(stock) && stock >= 0 && stock < 1000000;
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^(\+63|0)?9\d{9}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

export const validateUsername = (username: string): boolean => {
  return username.length >= 3 && username.length <= 20 && /^[a-zA-Z0-9_]+$/.test(username);
};

export const validatePassword = (password: string): {
  isValid: boolean;
  errors: string[];
} => {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push('Password must be at least 8 characters');
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const validateQuantity = (quantity: number, maxStock: number): boolean => {
  return Number.isInteger(quantity) && quantity > 0 && quantity <= maxStock;
};

export const validateDiscount = (discount: number, maxDiscount: number): boolean => {
  return discount >= 0 && discount <= maxDiscount;
};

export const validateTaxRate = (taxRate: number): boolean => {
  return taxRate >= 0 && taxRate <= 1;
};