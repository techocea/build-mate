import {useQuery} from "@tanstack/react-query";
import {getProducts} from "@/features/products/api/product-api";
import {ProductFilters} from "@/features/products/types";

export function useProducts(filters: ProductFilters = {}) {
    return useQuery({
        queryKey: [
            "products",
            filters.search ?? "",
            filters.categoryId ?? "",
            filters.isActive ?? "",],
        queryFn: () => getProducts(filters)
    })
}