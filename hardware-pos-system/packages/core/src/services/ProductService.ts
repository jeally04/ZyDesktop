import { Product, ProductCreateInput, ProductFilter } from '../models/Product';
import { v4 as uuidv4 } from 'uuid';

export class ProductService {
  static createProduct(input: ProductCreateInput): Product {
    return {
      id: uuidv4(),
      barcode: input.barcode,
      name: input.name,
      description: input.description,
      category: input.category,
      price: input.price,
      cost: input.cost,
      stock: input.stock,
      minStock: input.minStock,
      maxStock: input.maxStock,
      supplier: input.supplier,
      location: input.location,
      image: input.image,
      sku: input.sku,
      unit: input.unit,
      taxRate: input.taxRate || 0.08,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  static updateProduct(product: Product, updates: Partial<Product>): Product {
    return {
      ...product,
      ...updates,
      updatedAt: new Date(),
    };
  }

  static calculateProfitMargin(product: Product): number {
    return ((product.price - product.cost) / product.price) * 100;
  }

  static calculateMarkup(product: Product): number {
    return ((product.price - product.cost) / product.cost) * 100;
  }

  static isLowStock(product: Product): boolean {
    return product.stock <= product.minStock;
  }

  static getStockStatus(product: Product): 'in-stock' | 'low-stock' | 'out-of-stock' {
    if (product.stock === 0) return 'out-of-stock';
    if (product.stock <= product.minStock) return 'low-stock';
    return 'in-stock';
  }

  static searchProducts(products: Product[], query: string): Product[] {
    const lowerQuery = query.toLowerCase();
    return products.filter(
      p =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.barcode.includes(query) ||
        p.sku?.toLowerCase().includes(lowerQuery) ||
        p.description?.toLowerCase().includes(lowerQuery)
    );
  }

  static filterProducts(products: Product[], filter: ProductFilter): Product[] {
    return products.filter(product => {
      if (filter.category && product.category !== filter.category) return false;
      if (filter.supplier && product.supplier !== filter.supplier) return false;
      if (filter.lowStock && !this.isLowStock(product)) return false;
      if (filter.minPrice && product.price < filter.minPrice) return false;
      if (filter.maxPrice && product.price > filter.maxPrice) return false;
      if (filter.search && !this.searchProducts([product], filter.search).length) return false;
      return true;
    });
  }

  static sortProducts(
    products: Product[],
    by: 'name' | 'price' | 'stock' | 'category',
    order: 'asc' | 'desc' = 'asc'
  ): Product[] {
    const sorted = [...products].sort((a, b) => {
      let compareValue = 0;
      switch (by) {
        case 'name':
          compareValue = a.name.localeCompare(b.name);
          break;
        case 'price':
          compareValue = a.price - b.price;
          break;
        case 'stock':
          compareValue = a.stock - b.stock;
          break;
        case 'category':
          compareValue = a.category.localeCompare(b.category);
          break;
      }
      return order === 'asc' ? compareValue : -compareValue;
    });
    return sorted;
  }
}