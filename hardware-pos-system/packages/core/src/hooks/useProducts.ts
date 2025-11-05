import { useInventoryStore } from '../store/inventoryStore';
import { ProductFilter } from '../models';

export const useProducts = () => {
  const {
    products,
    filteredProducts,
    filter,
    setProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    setFilter,
    clearFilter,
    searchProducts,
    getLowStockProducts,
    getProductById,
    getProductByBarcode,
  } = useInventoryStore();

  const applyFilter = (newFilter: ProductFilter) => {
    setFilter(newFilter);
  };

  const search = (query: string) => {
    searchProducts(query);
  };

  const lowStockProducts = getLowStockProducts();

  return {
    products,
    filteredProducts,
    filter,
    setProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    applyFilter,
    clearFilter,
    search,
    lowStockProducts,
    getProductById,
    getProductByBarcode,
  };
};