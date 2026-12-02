import { View, Text } from "react-native";

import { colors, radius, spacing, typography } from "@/theme";

type Props = {
    message: string;
};

export function FormError({ message }: Props) {
    return (
        <View
            style={{
                backgroundColor: "#FEE2E2",
                borderRadius: radius.md,
                padding: spacing.md,
                marginBottom: spacing.md,
            }}
        >
            <Text style={[typography.bodySmall, { color: colors.danger ?? "#DC2626" }]}>
                {message}
            </Text>
        </View>
    );
}