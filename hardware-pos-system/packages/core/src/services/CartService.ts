import { Cart, CartItem, Product } from '../models';
import { v4 as uuidv4 } from 'uuid';

export class CartService {
  private static TAX_RATE = 0.08;

  static createCart(): Cart {
    return {
      id: uuidv4(),
      items: [],
      subtotal: 0,
      tax: 0,
      discount: 0,
      total: 0,
      createdAt: new Date(),
    };
  }

  static addItem(cart: Cart, product: Product, quantity: number = 1): Cart {
    if (quantity <= 0) {
      throw new Error('Quantity must be greater than 0');
    }

    if (quantity > product.stock) {
      throw new Error(`Insufficient stock. Only ${product.stock} available`);
    }

    const existingItemIndex = cart.items.findIndex(
      item => item.product.id === product.id
    );

    let newItems: CartItem[];

    if (existingItemIndex >= 0) {
      const existingItem = cart.items[existingItemIndex];
      const newQuantity = existingItem.quantity + quantity;

      if (newQuantity > product.stock) {
        throw new Error(`Insufficient stock. Only ${product.stock} available`);
      }

      newItems = cart.items.map((item, index) =>
        index === existingItemIndex
          ? {
              ...item,
              quantity: newQuantity,
              subtotal: product.price * newQuantity - item.discount,
            }
          : item
      );
    } else {
      const newItem: CartItem = {
        product,
        quantity,
        discount: 0,
        subtotal: product.price * quantity,
      };
      newItems = [...cart.items, newItem];
    }

    return this.recalculate({ ...cart, items: newItems });
  }

  static updateQuantity(cart: Cart, productId: string, quantity: number): Cart {
    if (quantity < 0) {
      throw new Error('Quantity cannot be negative');
    }

    if (quantity === 0) {
      return this.removeItem(cart, productId);
    }

    const item = cart.items.find(i => i.product.id === productId);
    if (!item) {
      throw new Error('Item not found in cart');
    }

    if (quantity > item.product.stock) {
      throw new Error(`Insufficient stock. Only ${item.product.stock} available`);
    }

    const newItems = cart.items.map(i =>
      i.product.id === productId
        ? {
            ...i,
            quantity,
            subtotal: i.product.price * quantity - i.discount,
          }
        : i
    );

    return this.recalculate({ ...cart, items: newItems });
  }

  static removeItem(cart: Cart, productId: string): Cart {
    const newItems = cart.items.filter(item => item.product.id !== productId);
    return this.recalculate({ ...cart, items: newItems });
  }

  static applyItemDiscount(
    cart: Cart,
    productId: string,
    discount: number
  ): Cart {
    if (discount < 0) {
      throw new Error('Discount cannot be negative');
    }

    const newItems = cart.items.map(item => {
      if (item.product.id === productId) {
        const maxDiscount = item.product.price * item.quantity;
        const validDiscount = Math.min(discount, maxDiscount);
        return {
          ...item,
          discount: validDiscount,
          subtotal: item.product.price * item.quantity - validDiscount,
        };
      }
      return item;
    });

    return this.recalculate({ ...cart, items: newItems });
  }

  static applyCartDiscount(cart: Cart, discount: number): Cart {
    if (discount < 0) {
      throw new Error('Discount cannot be negative');
    }

    const maxDiscount = cart.subtotal;
    const validDiscount = Math.min(discount, maxDiscount);

    return this.recalculate({ ...cart, discount: validDiscount });
  }

  private static recalculate(cart: Cart): Cart {
    // Calculate subtotal from items
    const itemsSubtotal = cart.items.reduce((sum, item) => sum + item.subtotal, 0);

    // Apply cart-level discount
    const afterDiscount = itemsSubtotal - cart.discount;

    // Calculate tax on discounted amount
    const tax = afterDiscount * this.TAX_RATE;

    // Calculate final total
    const total = afterDiscount + tax;

    return {
      ...cart,
      subtotal: itemsSubtotal,
      tax,
      total,
    };
  }

  static clearCart(cart: Cart): Cart {
    return this.createCart();
  }

  static getItemCount(cart: Cart): number {
    return cart.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  static validateCart(cart: Cart): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (cart.items.length === 0) {
      errors.push('Cart is empty');
    }

    cart.items.forEach(item => {
      if (item.quantity > item.product.stock) {
        errors.push(
          `${item.product.name}: Insufficient stock (${item.product.stock} available)`
        );
      }
      if (item.quantity <= 0) {
        errors.push(`${item.product.name}: Invalid quantity`);
      }
    });

    return {
      isValid: errors.length === 0,
      errors,
    };
  }
}