import React from 'react';
import { Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import { colors, layout, radius, spacing } from '@/src/theme';

interface AppCardProps {
    children: React.ReactNode;
    onPress?: () => void;
    style?: ViewStyle;
}

export function AppCard({ children, onPress, style }: AppCardProps) {
    if (onPress) {
        return (
            <Pressable
                onPress={onPress}
                style={({ pressed }) => [
                    styles.card,
                    pressed && styles.pressed,
                    style,
                ]}
            >
                {children}
            </Pressable>
        );
    }

    return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.surface,
        borderRadius: radius.lg,
        padding: layout.cardPadding,
        borderWidth: 1,
        borderColor: colors.border,
        marginBottom: spacing.md,
    },
    pressed: {
        backgroundColor: colors.surfaceAlt,
    },
});