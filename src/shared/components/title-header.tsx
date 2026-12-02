import { View, Text } from "react-native";

import { colors, spacing, typography } from "@/theme";

type Props = {
    title: string;
    subtitle: string;
};

export function TitleHeader({ title, subtitle }: Props) {
    return (
        <View style={{ marginBottom: spacing.xl }}>
            <Text style={[typography.h1, { color: colors.textPrimary }]}>
                {title}
            </Text>

            <Text
                style={[
                    typography.body,
                    {
                        color: colors.textSecondary,
                        marginTop: spacing.sm,
                    },
                ]}
            >
                {subtitle}
            </Text>
        </View>
    );
}