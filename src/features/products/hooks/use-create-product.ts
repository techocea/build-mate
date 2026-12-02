import {useMutation, useQueryClient} from "@tanstack/react-query";
import {CreateProductInput} from "@/features/products/types";
import * as Crypto from "expo-crypto";
import {createProduct} from "@/features/products/api/product-api";
import {getDatabase} from "@/database/db";
import {router} from "expo-router";

export function useCreateProduct() {
    const queryClient = useQueryClient();
    const db = getDatabase();

    return useMutation({
        mutationFn: async (input: CreateProductInput  & {
            ownerId: string;
            storeId: string;
        }) => {
            const now = new Date().toISOString();
            const id = Crypto.randomUUID();

            const product = {
                id,
                ownerId: input.ownerId,
                storeId: input.storeId,
                name: input.name,
                sku: input.sku,
                brand: input.brand ?? null,
                categoryId: input.categoryId ?? null,
                unit: input.unit,
                costPrice: input.costPrice ?? null,
                sellingPrice: input.sellingPrice,
                taxRate: input.taxRate ?? 0,
                barcode: input.barcode ?? null,
                description: input.description ?? null,
                imageUrl: null,
                isActive: true,
                createdAt: now,
                updatedAt: now,
                deletedAt: null,
            }

            await createProduct(product);

            await db.runAsync(
                `
          INSERT INTO sync_queue (
            id,
            table_name,
            record_id,
            operation,
            payload,
            created_at,
            retry_count,
            last_error
          )
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `,
                [
                    Crypto.randomUUID(),
                    "products",
                    product.id,
                    "create",
                    JSON.stringify(product),
                    now,
                    0,
                    null,
                ]
            );

            return product;
        },

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["products"],
            });

            router.back();
        }
    })
}