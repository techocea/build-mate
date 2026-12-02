import {Product} from "@/features/products/types";

export function mapProduct(row: any): Product {
    return {
        id: row.id,
        ownerId: row.owner_id,
        storeId: row.store_id,
        name: row.name,
        sku: row.sku,
        brand: row.brand,
        categoryId: row.category_id,
        unit: row.unit,
        costPrice: row.cost_price,
        sellingPrice: row.selling_price,
        taxRate: row.tax_rate,
        barcode: row.barcode,
        description: row.description,
        imageUrl: row.image_url,
        isActive: row.is_active === 1,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
        deletedAt: row.deleted_at,
    };
}