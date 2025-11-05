import Realm from 'realm';
import { Product, Sale } from '@pos/core/models';

// ✅ Product Schema aligned with your Product model
class ProductSchema extends Realm.Object<ProductSchema> {
  id!: string;
  barcode!: string;
  name!: string;
  description?: string;
  category!: string;
  price!: number;
  cost!: number;
  stock!: number;
  minStock!: number;
  maxStock?: number;
  supplier!: string;
  location!: string;
  image?: string;
  sku?: string;
  unit!: 'piece' | 'box' | 'kg' | 'liter' | 'meter' | 'set';
  taxRate!: number;
  isActive!: boolean;
  createdAt!: Date;
  updatedAt!: Date;

  static schema: Realm.ObjectSchema = {
    name: 'Product',
    primaryKey: 'id',
    properties: {
      id: 'string',
      barcode: 'string',
      name: 'string',
      description: 'string?',
      category: 'string',
      price: 'double',
      cost: 'double',
      stock: 'int',
      minStock: 'int',
      maxStock: 'int?',
      supplier: 'string',
      location: 'string',
      image: 'string?',
      sku: 'string?',
      unit: 'string',
      taxRate: 'double',
      isActive: 'bool',
      createdAt: 'date',
      updatedAt: 'date',
    },
  };
}

// ✅ Sale Schema aligned with your Sale model
class SaleSchema extends Realm.Object<SaleSchema> {
  id!: string;
  transactionId!: string;
  subtotal!: number;
  tax!: number;
  discount!: number;
  total!: number;
  cashier!: string;
  status!: string;
  createdAt!: Date;

  static schema: Realm.ObjectSchema = {
    name: 'Sale',
    primaryKey: 'id',
    properties: {
      id: 'string',
      transactionId: 'string',
      subtotal: 'double',
      tax: 'double',
      discount: 'double',
      total: 'double',
      cashier: 'string',
      status: 'string',
      createdAt: 'date',
    },
  };
}

// ✅ Singleton Realm instance
let realmInstance: Realm | null = null;

// ✅ Initialize Database
export const initDatabase = async (): Promise<Realm> => {
  if (!realmInstance) {
    realmInstance = await Realm.open({
      schema: [ProductSchema, SaleSchema],
      schemaVersion: 2, // increment when schema changes
    });
  }
  return realmInstance;
};

// ✅ Get Database Instance
export const getDatabase = (): Realm => {
  if (!realmInstance) {
    throw new Error('Database not initialized. Call initDatabase() first.');
  }
  return realmInstance;
};

// ✅ Product CRUD
export const getAllProducts = (): Product[] => {
  const realm = getDatabase();
  const products = realm.objects<ProductSchema>('Product');
  return products.map((p) => ({ ...p })) as unknown as Product[];
};

export const getProductById = (id: string): Product | undefined => {
  const realm = getDatabase();
  const product = realm.objectForPrimaryKey<ProductSchema>('Product', id);
  return product ? ({ ...product } as unknown as Product) : undefined;
};

export const getProductByBarcode = (barcode: string): Product | undefined => {
  const realm = getDatabase();
  const product = realm
    .objects<ProductSchema>('Product')
    .filtered('barcode == $0', barcode)[0];
  return product ? ({ ...product } as unknown as Product) : undefined;
};

export const addProduct = (product: Product): void => {
  const realm = getDatabase();
  realm.write(() => {
    realm.create('Product', product, Realm.UpdateMode.Modified);
  });
};

export const updateProduct = (id: string, updates: Partial<Product>): void => {
  const realm = getDatabase();
  realm.write(() => {
    const product = realm.objectForPrimaryKey<ProductSchema>('Product', id);
    if (product) Object.assign(product, updates);
  });
};

export const deleteProduct = (id: string): void => {
  const realm = getDatabase();
  realm.write(() => {
    const product = realm.objectForPrimaryKey<ProductSchema>('Product', id);
    if (product) realm.delete(product);
  });
};

// ✅ Sales
export const addSale = (sale: Sale): void => {
  const realm = getDatabase();
  realm.write(() => {
    realm.create('Sale', sale);
  });
};

export const getAllSales = (): Sale[] => {
  const realm = getDatabase();
  const sales = realm.objects<SaleSchema>('Sale');
  return sales.map((s) => ({ ...s })) as unknown as Sale[];
};
