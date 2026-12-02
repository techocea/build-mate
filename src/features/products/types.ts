export type Product = {
    id: string;
    ownerId: string;
    storeId: string;
    name: string;
    sku: string;
    brand: string | null;
    categoryId: string | null;
    unit: string;
    costPrice: number | null;
    sellingPrice: number;
    taxRate: number;
    barcode: string | null;
    description: string | null;
    imageUrl: string | null;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;
};

export type ProductWithStock = Product & {
    stockQuantity: number;
    isLowStock: boolean;
};

export type CreateProductInput = {
    ownerId: string;
    storeId: string;
    name: string;
    sku: string;
    brand?: string;
    categoryId?: string;
    unit: string;
    costPrice?: number | null;
    sellingPrice: number;
    taxRate?: number;
    barcode?: string;
    description?: string;
};

export type ProductFilters = {
    search?: string;
    categoryId?: string;
    isActive?: boolean;
    lowStockOnly?: boolean;
};