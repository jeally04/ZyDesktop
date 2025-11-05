import Realm from 'realm';
import { Product, Sale } from '@pos/core';

// Define Realm schemas
class ProductSchema extends Realm.Object<ProductSchema> {
  id!: string;
  barcode!: string;
  name!: string;
  category!: string;
  price!: number;
  cost!: number;
  stock!: number;
  minStock!: number;
  supplier!: string;
  location!: string;

  static schema: Realm.ObjectSchema = {
    name: 'Product',
    primaryKey: 'id',
    properties: {
      id: 'string',
      barcode: 'string',
      name: 'string',
      category: 'string',
      price: 'double',
      cost: 'double',
      stock: 'int',
      minStock: 'int',
      supplier: 'string',
      location: 'string',
      createdAt: 'date',
      updatedAt: 'date',
    },
  };
}

class SaleSchema extends Realm.Object<SaleSchema> {
  id!: string;
  transactionId!: string;
  total!: number;
  cashier!: string;
  createdAt!: Date;

  static schema: Realm.ObjectSchema = {
    name: 'Sale',
    primaryKey: 'id',
    properties: {
      id: 'string',
      transactionId: 'string',
      subtotal: 'double',
      tax: 'double',
      total: 'double',
      cashier: 'string',
      status: 'string',
      createdAt: 'date',
    },
  };
}

let realmInstance: Realm;

export const initDatabase = async (): Promise<Realm> => {
  if (!realmInstance) {
    realmInstance = await Realm.open({
      schema: [ProductSchema, SaleSchema],
      schemaVersion: 1,
    });
  }
  return realmInstance;
};

export const getDatabase = (): Realm => {
  if (!realmInstance) {
    throw new Error('Database not initialized');
  }
  return realmInstance;
};

export const getAllProducts = (): Product[] => {
  const realm = getDatabase();
  const products = realm.objects<ProductSchema>('Product');
  return Array.from(products);
};

export const getProductByBarcode = (barcode: string): Product | undefined => {
  const realm = getDatabase();
  return realm.objectForPrimaryKey<ProductSchema>('Product', barcode);
};

export const addProduct = (product: Product): void => {
  const realm = getDatabase();
  realm.write(() => {
    realm.create('Product', product);
  });
};

export const updateProduct = (id: string, updates: Partial<Product>): void => {
  const realm = getDatabase();
  realm.write(() => {
    const product = realm.objectForPrimaryKey<ProductSchema>('Product', id);
    if (product) {
      Object.assign(product, updates);
    }
  });
};

export const addSale = (sale: Sale): void => {
  const realm = getDatabase();
  realm.write(() => {
    realm.create('Sale', sale);
  });
};