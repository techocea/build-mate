import { View } from "react-native";
import {colors, spacing, typography} from "@/theme";
import {AppInput, AppText} from "@/shared/components";

type ProductSearchBarProps = {
    value: string;
    onChangeText: (value: string) => void;
    placeholder?: string;
};

export function ProductSearchBar({
                                     value,
                                     onChangeText,
                                     placeholder = "Search products...",
                                 }: ProductSearchBarProps) {
    return (
        <View
            style={{
                marginBottom: spacing.md,
            }}
        >
            <AppText
                style={[
                    typography.caption,
                    {
                        color: colors.textSecondary,
                        marginBottom: spacing.xs,
                    },
                ]}
            >
                Search
            </AppText>

            <AppInput
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor={colors.textSecondary}
                autoCapitalize="none"
                autoCorrect={false}
            />
        </View>
    )
}