import { useCartStore } from '../store/cartStore';
import { Product } from '../models';

export const useCart = () => {
  const {
    cart,
    addItem,
    updateQuantity,
    removeItem,
    applyItemDiscount,
    applyCartDiscount,
    clearCart,
    getItemCount,
    validateCart,
  } = useCartStore();

  const addToCart = (product: Product, quantity: number = 1) => {
    try {
      addItem(product, quantity);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  };

  const updateItemQuantity = (productId: string, quantity: number) => {
    try {
      updateQuantity(productId, quantity);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  };

  const removeFromCart = (productId: string) => {
    removeItem(productId);
  };

  const applyDiscount = (productId: string, discount: number) => {
    try {
      applyItemDiscount(productId, discount);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  };

  const applyOverallDiscount = (discount: number) => {
    try {
      applyCartDiscount(discount);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  };

  const resetCart = () => {
    clearCart();
  };

  const itemCount = getItemCount();
  const validation = validateCart();

  return {
    cart,
    addToCart,
    updateItemQuantity,
    removeFromCart,
    applyDiscount,
    applyOverallDiscount,
    resetCart,
    itemCount,
    isValid: validation.isValid,
    validationErrors: validation.errors,
  };
};