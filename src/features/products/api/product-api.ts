import {Product, ProductFilters} from "@/features/products/types";
import {getDatabase} from "@/database/db";
import {mapProduct} from "@/features/products/mapper";

const db = getDatabase();

export async function getProducts( filters: ProductFilters = {}): Promise<Product[]> {
    const conditions: string[] = [
        "deleted_at IS NULL",
    ];

    const params: (string | number)[] = [];

    if (filters.search) {
        const search = `%${filters.search.trim().toLowerCase()}%`;

        conditions.push(
            `
      (
        LOWER(name) LIKE ?
        OR LOWER(sku) LIKE ?
        OR LOWER(COALESCE(brand, '')) LIKE ?
      )
      `
        );

        params.push(search, search, search);
    }

    if (filters.categoryId) {
        conditions.push("category_id = ?");
        params.push(filters.categoryId);
    }

    if (filters.isActive !== undefined) {
        conditions.push("is_active = ?");
        params.push(filters.isActive ? 1 : 0);
    }

    const whereClause =
        conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const rows = await db.getAllAsync<any>(
        `
      SELECT *
      FROM products
      ${whereClause}
      ORDER BY name ASC
    `,
        params
    );

    return rows.map(mapProduct);
}

export async function getProductById(id: string): Promise<Product | null> {
    const row = await db.getFirstSync<Product>(
        `
        SELECT * 
        FROM products
        WHERE id = ?
            AND deleted_at IS NULL
        `
        , [id]
    );

    return row ? mapProduct(row) : null;
}

export async function createProduct(product: Product): Promise<void> {
    await db.runAsync(
        `
      INSERT INTO products (
        id,
        owner_id,
        store_id,
        name,
        sku,
        brand,
        category_id,
        unit,
        cost_price,
        selling_price,
        tax_rate,
        barcode,
        description,
        image_url,
        is_active,
        created_at,
        updated_at,
        deleted_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,?)
    `,
        [
            product.id,
            product.ownerId,
            product.storeId,
            product.name,
            product.sku,
            product.brand,
            product.categoryId,
            product.unit,
            product.costPrice,
            product.sellingPrice,
            product.taxRate,
            product.barcode,
            product.description,
            product.imageUrl,
            product.isActive ? 1 : 0,
            product.createdAt,
            product.updatedAt,
            product.deletedAt,
        ]
    );
}

export async function updateProduct(
    id: string,
    updates: Partial<Product>
): Promise<void> {

    const fields: string[] = [];
    const params: (string | number | null)[] = [];

    if (updates.name !== undefined) {
        fields.push("name = ?");
        params.push(updates.name);
    }

    if (updates.sku !== undefined) {
        fields.push("sku = ?");
        params.push(updates.sku);
    }

    if (updates.brand !== undefined) {
        fields.push("brand = ?");
        params.push(updates.brand);
    }

    if (updates.categoryId !== undefined) {
        fields.push("category_id = ?");
        params.push(updates.categoryId);
    }

    if (updates.unit !== undefined) {
        fields.push("unit = ?");
        params.push(updates.unit);
    }

    if (updates.costPrice !== undefined) {
        fields.push("cost_price = ?");
        params.push(updates.costPrice);
    }

    if (updates.sellingPrice !== undefined) {
        fields.push("selling_price = ?");
        params.push(updates.sellingPrice);
    }

    if (updates.taxRate !== undefined) {
        fields.push("tax_rate = ?");
        params.push(updates.taxRate);
    }

    if (updates.barcode !== undefined) {
        fields.push("barcode = ?");
        params.push(updates.barcode);
    }

    if (updates.description !== undefined) {
        fields.push("description = ?");
        params.push(updates.description);
    }

    if (updates.imageUrl !== undefined) {
        fields.push("image_url = ?");
        params.push(updates.imageUrl);
    }

    if (updates.isActive !== undefined) {
        fields.push("is_active = ?");
        params.push(updates.isActive ? 1 : 0);
    }

    fields.push("updated_at = ?");
    params.push(new Date().toISOString());

    params.push(id);

    await db.runAsync(
        `
      UPDATE products
      SET ${fields.join(", ")}
      WHERE id = ?
    `,
        params
    );
}

export async function deleteProduct(id: string): Promise<void> {
    await db.runAsync(
        `
      UPDATE products
      SET deleted_at = ?
      WHERE id = ?
    `,
        [new Date().toISOString(), id]
    );
}