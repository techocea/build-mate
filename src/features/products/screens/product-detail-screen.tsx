import {useLocalSearchParams} from "expo-router";
import {useProduct} from "@/features/products/hooks/use-product";
import {AppCard, AppLoading, AppText, ScreenWrapper, StockBadge} from "@/shared/components";
import {View} from "react-native";
import {colors, spacing, typography} from "@/theme";

export default function ProductDetailScreen() {
    const {id} = useLocalSearchParams<{ id: string }>();

    const {data: product, isLoading} = useProduct(id ?? "");

    if(isLoading) return <AppLoading />;

    if (!product) {
        return (
            <View
                style={{
                    flex: 1,
                    alignItems: "center",
                    justifyContent: "center",
                    padding: spacing.lg,
                }}
            >
                <AppText>Product not found.</AppText>
            </View>
        );
    }

    return (
        <ScreenWrapper>
            <AppCard>
                <AppText
                    style={[
                        typography.heading,
                        {
                            color: colors.textPrimary,
                            marginBottom: spacing.sm,
                        },
                    ]}
                >
                    {product.name}
                </AppText>

                <AppText
                    style={[
                        typography.body,
                        {
                            color: colors.textSecondary,
                            marginBottom: spacing.md,
                        },
                    ]}
                >
                    {product.sku}
                    {product.brand ? ` • ${product.brand}` : ""}
                </AppText>

                <AppText
                    style={[
                        typography.bodyStrong,
                        {
                            color: colors.primary,
                            marginBottom: spacing.md,
                        },
                    ]}
                >
                    Rs. {product.sellingPrice.toLocaleString()}
                </AppText>

                <StockBadge
                    stockQuantity={0}
                    lowStockThreshold={5}
                />
            </AppCard>

            <AppCard>
                <AppText
                    style={[
                        typography.bodyStrong,
                        {
                            color: colors.textPrimary,
                            marginBottom: spacing.sm,
                        },
                    ]}
                >
                    Product details
                </AppText>

                <AppText
                    style={[
                        typography.body,
                        {
                            color: colors.textSecondary,
                        },
                    ]}
                >
                    Unit: {product.unit}
                </AppText>

                <AppText
                    style={[
                        typography.body,
                        {
                            color: colors.textSecondary,
                        },
                    ]}
                >
                    Cost price:{" "}
                    {product.costPrice
                        ? `Rs. ${product.costPrice.toLocaleString()}`
                        : "Not set"}
                </AppText>

                <AppText
                    style={[
                        typography.body,
                        {
                            color: colors.textSecondary,
                        },
                    ]}
                >
                    Tax rate: {product.taxRate}%
                </AppText>

                {product.description ? (
                    <AppText
                        style={[
                            typography.body,
                            {
                                color: colors.textSecondary,
                                marginTop: spacing.md,
                            },
                        ]}
                    >
                        {product.description}
                    </AppText>
                ) : null}
            </AppCard>
        </ScreenWrapper>
    )
}