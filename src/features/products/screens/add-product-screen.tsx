import {useState} from "react";
import {useCreateProduct} from "@/features/products/hooks/use-create-product";
import {router} from "expo-router";
import {colors, spacing, typography} from "@/theme";
import {AppButton, AppInput, AppText, FormError, ScreenWrapper, TitleHeader} from "@/shared/components";

export default function AddProductScreen() {
    const [name, setName] = useState("");
    const [sku, setSku] = useState("");
    const [brand, setBrand] = useState("");
    const [unit, setUnit] = useState("unit");
    const [costPrice, setCostPrice] = useState("");
    const [sellingPrice, setSellingPrice] = useState("");
    const [taxRate, setTaxRate] = useState("18");
    const [description, setDescription] = useState("");

    const [error, setError] = useState<string | null>(null);

    const createProduct = useCreateProduct();
    const isSubmitting = createProduct.isPending;

    const handleCreateProduct = async () =>{
        setError(null);

        if (!name.trim()) {
            setError("Enter the product name.");
            return;
        }

        if (!sku.trim()) {
            setError("Enter the product SKU.");
            return;
        }

        if (!sellingPrice.trim()) {
            setError("Enter the selling price.");
            return;
        }

        const sellingPriceNumber = Number(sellingPrice);
        const costPriceNumber = costPrice ? Number(costPrice) : null;
        const taxRateNumber = taxRate ? Number(taxRate) : 0;

        if (Number.isNaN(sellingPriceNumber)) {
            setError("Selling price must be a number.");
            return;
        }

        if (
            costPriceNumber !== null &&
            Number.isNaN(costPriceNumber)
        ) {
            setError("Cost price must be a number.");
            return;
        }

        if (Number.isNaN(taxRateNumber)) {
            setError("Tax rate must be a number.");
            return;
        }

        createProduct.mutate(
            {
                ownerId: "test-owner-id",
                storeId: "test-store-id",
                name: name.trim(),
                sku: sku.trim(),
                brand: brand.trim() || undefined,
                unit: unit.trim() || "unit",
                costPrice: costPriceNumber,
                sellingPrice: sellingPriceNumber,
                taxRate: taxRateNumber,
                description: description.trim() || undefined,
            },
            {
                onSuccess: () => {
                    router.back();
                },
                onError: (mutationError: any) => {
                    console.log(
                        "CREATE PRODUCT ERROR:",
                        JSON.stringify(mutationError, null, 2)
                    );

                    setError(
                        mutationError?.message ??
                        "We couldn't create the product. Please try again."
                    );
                },
            }
        );
    };

    return (
        <ScreenWrapper scrollable={true}>
                <TitleHeader
                    title="Add product"
                    subtitle="Create a new product for your catalogue."
                />

                <AppInput
                    label="Product name"
                    placeholder="Cement 50kg"
                    value={name}
                    onChangeText={setName}
                />

                <AppInput
                    label="SKU"
                    placeholder="CEM-50KG"
                    value={sku}
                    onChangeText={setSku}
                    autoCapitalize="characters"
                />

                <AppInput
                    label="Brand"
                    placeholder="Tokyo Cement"
                    value={brand}
                    onChangeText={setBrand}
                />

                <AppInput
                    label="Unit"
                    placeholder="bag, piece, litre"
                    value={unit}
                    onChangeText={setUnit}
                />

                <AppInput
                    label="Cost price"
                    placeholder="1850"
                    value={costPrice}
                    onChangeText={setCostPrice}
                    keyboardType="decimal-pad"
                />

                <AppInput
                    label="Selling price"
                    placeholder="2250"
                    value={sellingPrice}
                    onChangeText={setSellingPrice}
                    keyboardType="decimal-pad"
                />

                <AppInput
                    label="Tax rate"
                    placeholder="18"
                    value={taxRate}
                    onChangeText={setTaxRate}
                    keyboardType="decimal-pad"
                />

                <AppInput
                    label="Description"
                    placeholder="Optional product description"
                    value={description}
                    onChangeText={setDescription}
                    multiline
                />

                {error ? <FormError message={error} /> : null}

                <AppButton
                    title={isSubmitting ? "Creating product..." : "Create Product"}
                    onPress={handleCreateProduct}
                    disabled={isSubmitting}
                />

                <AppText
                    style={[
                        typography.caption,
                        {
                            color: colors.textSecondary,
                            marginTop: spacing.md,
                            textAlign: "center",
                        },
                    ]}
                >
                    This product will be saved offline and synced later.
                </AppText>
        </ScreenWrapper>
    );
}