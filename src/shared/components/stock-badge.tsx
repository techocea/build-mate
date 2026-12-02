import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, radius, spacing } from '@/theme';
import { AppText } from './app-text';

type BadgeVariant = 'success' | 'warning' | 'danger' | 'neutral';

type StockBadgeProps = {
    stockQuantity: number;
    lowStockThreshold?: number;
};

export function StockBadge({
                               stockQuantity,
                               lowStockThreshold = 5,
                           }: StockBadgeProps) {
    const palette: Record<
        BadgeVariant,
        { bg: string; text: keyof typeof colors }
    > = {
        success: { bg: colors.successBg, text: 'success' },
        warning: { bg: colors.warningBg, text: 'warning' },
        danger: { bg: colors.dangerBg, text: 'danger' },
        neutral: { bg: colors.surfaceAlt, text: 'textSecondary' },
    };

    const isOutOfStock = stockQuantity <= 0;

    const isLowStock =
        !isOutOfStock && stockQuantity <= lowStockThreshold;

    const backgroundColor = isOutOfStock
        ? colors.danger
        : isLowStock
            ? colors.warning
            : colors.success;

    const label = isOutOfStock
        ? "Out of stock"
        : isLowStock
            ? "Low stock"
            : "In stock";

    return (
        <View style={[styles.badge, { backgroundColor: backgroundColor }]}>
            <AppText variant="caption" color={"textPrimary"} style={styles.text}>
                {label}
            </AppText>
        </View>
    );
}

const styles = StyleSheet.create({
    badge: {
        paddingHorizontal: spacing.sm,
        paddingVertical: 3,
        borderRadius: radius.sm,
        alignSelf: 'flex-start',
    },
    text: {
        fontSize: 12,
    },
});