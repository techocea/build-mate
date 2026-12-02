import {Product} from "@/features/products/types";
import {Pressable, View} from "react-native";
import {colors, spacing, typography} from "@/theme";
import {AppText, StockBadge} from "@/shared/components";

type ProductCardProps = {
    product: Product;
    onPress?: (product: Product) => void;
};

export function ProductCard({ product, onPress }: ProductCardProps){
    return(
        <Pressable
            onPress={() => onPress?.(product)}
            style={({ pressed }) => [
                {
                    backgroundColor: colors.surface,
                    borderRadius: 16,
                    padding: spacing.md,
                    marginBottom: spacing.md,
                },
                pressed && {
                    opacity: 0.8,
                },
            ]}
        >
            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: spacing.md,
                }}
            >
                <View style={{ flex: 1 }}>
                    <AppText
                        style={[
                            typography.bodyStrong,
                            {
                                color: colors.textPrimary,
                                marginBottom: spacing.xs,
                            },
                        ]}
                    >
                        {product.name}
                    </AppText>

                    <AppText
                        style={[
                            typography.caption,
                            {
                                color: colors.textSecondary,
                            },
                        ]}
                    >
                        {product.sku}
                        {product.brand ? ` • ${product.brand}` : ""}
                    </AppText>
                </View>

                <AppText
                    style={[
                        typography.bodyStrong,
                        {
                            color: colors.primary,
                        },
                    ]}
                >
                    Rs. {product.sellingPrice.toLocaleString()}
                </AppText>
            </View>

            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: spacing.md,
                }}
            >
                <AppText
                    style={[
                        typography.caption,
                        {
                            color: colors.textSecondary,
                        },
                    ]}
                >
                    {product.unit}
                </AppText>

                <StockBadge
                    stockQuantity={0}
                    lowStockThreshold={5}
                />
            </View>
        </Pressable>
    )
}