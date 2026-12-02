import {getProductById} from "@/features/products/api/product-api";
import {useQuery} from "@tanstack/react-query";

export function useProduct(productId: string) {
    return useQuery({
        queryKey: ["product", productId],
        queryFn: () => getProductById(productId),
        enabled: Boolean(productId),
    });
}