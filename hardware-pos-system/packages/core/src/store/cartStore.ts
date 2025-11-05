import { create } from 'zustand';
import { Cart, Product } from '../models';
import { CartService } from '../services';

interface CartStore {
  cart: Cart;
  addItem: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  applyItemDiscount: (productId: string, discount: number) => void;
  applyCartDiscount: (discount: number) => void;
  clearCart: () => void;
  getItemCount: () => number;
  validateCart: () => { isValid: boolean; errors: string[] };
}

export const useCartStore = create<CartStore>((set, get) => ({
  cart: CartService.createCart(),

  addItem: (product, quantity = 1) => {
    try {
      set(state => ({
        cart: CartService.addItem(state.cart, product, quantity),
      }));
    } catch (error) {
      console.error('Failed to add item:', error);
      throw error;
    }
  },

  updateQuantity: (productId, quantity) => {
    try {
      set(state => ({
        cart: CartService.updateQuantity(state.cart, productId, quantity),
      }));
    } catch (error) {
      console.error('Failed to update quantity:', error);
      throw error;
    }
  },

  removeItem: productId =>
    set(state => ({
      cart: CartService.removeItem(state.cart, productId),
    })),

  applyItemDiscount: (productId, discount) => {
    try {
      set(state => ({
        cart: CartService.applyItemDiscount(state.cart, productId, discount),
      }));
    } catch (error) {
      console.error('Failed to apply discount:', error);
      throw error;
    }
  },

  applyCartDiscount: discount => {
    try {
      set(state => ({
        cart: CartService.applyCartDiscount(state.cart, discount),
      }));
    } catch (error) {
      console.error('Failed to apply cart discount:', error);
      throw error;
    }
  },

  clearCart: () =>
    set(() => ({
      cart: CartService.createCart(),
    })),

  getItemCount: () => {
    return CartService.getItemCount(get().cart);
  },

  validateCart: () => {
    return CartService.validateCart(get().cart);
  },
}));