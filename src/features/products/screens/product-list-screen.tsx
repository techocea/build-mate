import {useState} from "react";
import {useProducts} from "@/features/products/hooks/use-products";
import {AppButton, AppText, ScreenWrapper} from "@/shared/components";
import {FlatList} from "react-native";
import {ProductCard} from "@/features/products/components/product-card";
import {ProductSearchBar} from "@/features/products/components/product-search-bar";
import {useRouter} from "expo-router";

export default function ProductListScreen() {
    const router = useRouter();
    const [search, setSearch] = useState('');

    const {
        data: products,
        isLoading,
        isRefetching,
        refetch,
    } = useProducts({search})

    return (
        <ScreenWrapper>
            <ProductSearchBar
                value={search}
                onChangeText={setSearch}
            />

            <AppButton
                title="Add Product"
                onPress={() => {
                    console.log("ADD PRODUCT BUTTON PRESSED");
                    router.push("/products/new")
                }}
            />

            <FlatList
                data={products ?? []}
                keyExtractor={(item) => item.id}
                renderItem={({item}) => (
                    <ProductCard product={item}
                                 onPress={(product) => {
                                     router.push({
                                         pathname: "/(tabs)/products/[id]",
                                         params: {
                                             id: product.id,
                                         },
                                     });
                                 }}/>
                )}
                refreshing={isRefetching}
                onRefresh={refetch}
                ListEmptyComponent={
                    isLoading ? (
                        <AppText>Loading products...</AppText>
                    ) : (
                        <AppText>No products found.</AppText>
                    )
                }
            />
        </ScreenWrapper>
    )
}