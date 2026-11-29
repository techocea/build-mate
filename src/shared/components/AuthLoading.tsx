import { ActivityIndicator, View } from "react-native";

import { AppText } from "@/shared/components";
import { colors, spacing, typography } from "@/theme";

export function AuthLoading() {
    return (
        <View
            style={{
                flex: 1,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: colors.background,
                gap: spacing.md,
            }}
        >
            <ActivityIndicator size="large" color={colors.primary} />

            <AppText style={[typography.body, { color: colors.textSecondary }]}>
                Loading BuildMate Lite...
            </AppText>
        </View>
    );
}