import { create } from 'zustand';
import { Product, ProductFilter } from '../models';
import { ProductService, InventoryService } from '../services';

interface InventoryStore {
  products: Product[];
  filteredProducts: Product[];
  filter: ProductFilter;
  setProducts: (products: Product[]) => void;
  addProduct: (product: Product) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  setFilter: (filter: ProductFilter) => void;
  clearFilter: () => void;
  searchProducts: (query: string) => void;
  getLowStockProducts: () => Product[];
  getProductById: (id: string) => Product | undefined;
  getProductByBarcode: (barcode: string) => Product | undefined;
}

export const useInventoryStore = create<InventoryStore>((set, get) => ({
  products: [],
  filteredProducts: [],
  filter: {},

  setProducts: products =>
    set(() => ({
      products,
      filteredProducts: products,
    })),

  addProduct: product =>
    set(state => {
      const newProducts = [...state.products, product];
      return {
        products: newProducts,
        filteredProducts: ProductService.filterProducts(newProducts, state.filter),
      };
    }),

  updateProduct: (id, updates) =>
    set(state => {
      const newProducts = state.products.map(p =>
        p.id === id ? ProductService.updateProduct(p, updates) : p
      );
      return {
        products: newProducts,
        filteredProducts: ProductService.filterProducts(newProducts, state.filter),
      };
    }),

  deleteProduct: id =>
    set(state => {
      const newProducts = state.products.filter(p => p.id !== id);
      return {
        products: newProducts,
        filteredProducts: ProductService.filterProducts(newProducts, state.filter),
      };
    }),

  setFilter: filter =>
    set(state => ({
      filter,
      filteredProducts: ProductService.filterProducts(state.products, filter),
    })),

  clearFilter: () =>
    set(state => ({
      filter: {},
      filteredProducts: state.products,
    })),

  searchProducts: query =>
    set(state => ({
      filteredProducts: ProductService.searchProducts(state.products, query),
    })),

  getLowStockProducts: () => {
    return InventoryService.getLowStockAlerts(get().products).map(alert =>
      get().products.find(p => p.id === alert.productId)!
    );
  },

  getProductById: id => {
    return get().products.find(p => p.id === id);
  },

  getProductByBarcode: barcode => {
    return get().products.find(p => p.barcode === barcode);
  },
}));