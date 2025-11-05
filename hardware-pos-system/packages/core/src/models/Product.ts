import { z } from 'zod';

export const ProductSchema = z.object({
  id: z.string().uuid(),
  barcode: z.string().min(8),
  name: z.string().min(1),
  description: z.string().optional(),
  category: z.string(),
  price: z.number().positive(),
  cost: z.number().positive(),
  stock: z.number().int().nonnegative(),
  minStock: z.number().int().nonnegative(),
  maxStock: z.number().int().positive().optional(),
  supplier: z.string(),
  location: z.string(),
  image: z.string().url().optional(),
  sku: z.string().optional(),
  unit: z.enum(['piece', 'box', 'kg', 'liter', 'meter', 'set']),
  taxRate: z.number().min(0).max(1),
  isActive: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Product = z.infer<typeof ProductSchema>;

export interface ProductFilter {
  category?: string;
  supplier?: string;
  lowStock?: boolean;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
}

export interface ProductCreateInput {
  barcode: string;
  name: string;
  description?: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  minStock: number;
  maxStock?: number;
  supplier: string;
  location: string;
  image?: string;
  sku?: string;
  unit: 'piece' | 'box' | 'kg' | 'liter' | 'meter' | 'set';
  taxRate?: number;
}