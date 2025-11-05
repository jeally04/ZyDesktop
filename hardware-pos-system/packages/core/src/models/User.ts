export type UserRole = 'admin' | 'manager' | 'cashier' | 'stock-keeper';

export interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserPermissions {
  canViewReports: boolean;
  canManageInventory: boolean;
  canProcessRefunds: boolean;
  canManageUsers: boolean;
  canAdjustPrices: boolean;
  canDeleteSales: boolean;
  canAccessSettings: boolean;
}

export const rolePermissions: Record<UserRole, UserPermissions> = {
  admin: {
    canViewReports: true,
    canManageInventory: true,
    canProcessRefunds: true,
    canManageUsers: true,
    canAdjustPrices: true,
    canDeleteSales: true,
    canAccessSettings: true,
  },
  manager: {
    canViewReports: true,
    canManageInventory: true,
    canProcessRefunds: true,
    canManageUsers: false,
    canAdjustPrices: true,
    canDeleteSales: false,
    canAccessSettings: false,
  },
  cashier: {
    canViewReports: false,
    canManageInventory: false,
    canProcessRefunds: false,
    canManageUsers: false,
    canAdjustPrices: false,
    canDeleteSales: false,
    canAccessSettings: false,
  },
  'stock-keeper': {
    canViewReports: false,
    canManageInventory: true,
    canProcessRefunds: false,
    canManageUsers: false,
    canAdjustPrices: false,
    canDeleteSales: false,
    canAccessSettings: false,
  },
};