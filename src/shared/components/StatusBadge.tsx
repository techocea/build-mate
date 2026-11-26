import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, radius, spacing } from '@/src/theme';
import { AppText } from './AppText';

type BadgeVariant = 'success' | 'warning' | 'danger' | 'neutral';

interface StatusBadgeProps {
    label: string;
    variant?: BadgeVariant;
}

export function StatusBadge({ label, variant = 'neutral' }: StatusBadgeProps) {
    const palette: Record<
        BadgeVariant,
        { bg: string; text: keyof typeof colors }
    > = {
        success: { bg: colors.successBg, text: 'success' },
        warning: { bg: colors.warningBg, text: 'warning' },
        danger: { bg: colors.dangerBg, text: 'danger' },
        neutral: { bg: colors.surfaceAlt, text: 'textSecondary' },
    };

    const active = palette[variant];

    return (
        <View style={[styles.badge, { backgroundColor: active.bg }]}>
            <AppText variant="caption" color={active.text} style={styles.text}>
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