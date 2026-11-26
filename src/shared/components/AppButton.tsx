import React from 'react';
import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    View,
    ViewStyle,
} from 'react-native';
import { colors, layout, radius, spacing } from '@/src/theme';
import { AppText } from './AppText';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger';

interface AppButtonProps {
    title: string;
    onPress: () => void;
    variant?: ButtonVariant;
    loading?: boolean;
    disabled?: boolean;
    icon?: React.ReactNode;
    style?: ViewStyle;
}

export function AppButton({
                              title,
                              onPress,
                              variant = 'primary',
                              loading = false,
                              disabled = false,
                              icon,
                              style,
                          }: AppButtonProps) {
    const isDisabled = disabled || loading;

    const getContainerStyle = (pressed: boolean): ViewStyle => {
        const variantStyles: Record<ButtonVariant, ViewStyle> = {
            primary: { backgroundColor: colors.primary },
            secondary: { backgroundColor: colors.secondary },
            danger: { backgroundColor: colors.danger },
            outline: {
                backgroundColor: colors.surface,
                borderWidth: 1.5,
                borderColor: colors.border,
            },
        };

        return {
            ...variantStyles[variant],
            ...(pressed && !isDisabled && {
                opacity: 0.85,
                transform: [{ scale: 0.99 }],
            }),
            ...(isDisabled && { opacity: 0.5 }),
        };
    };

    const textColor = variant === 'outline' ? 'textPrimary' : 'textInverse';

    return (
        <Pressable
            onPress={onPress}
            disabled={isDisabled}
            style={({ pressed }) => [
                styles.button,
                getContainerStyle(pressed),
                style,
            ]}
        >
            {loading ? (
                <ActivityIndicator
                    color={variant === 'outline' ? colors.primary : colors.textInverse}
                />
            ) : (
                <View style={styles.content}>
                    {icon && <View style={styles.iconWrapper}>{icon}</View>}
                    <AppText variant="bodyBold" color={textColor}>
                        {title}
                    </AppText>
                </View>
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        height: layout.buttonHeight,
        borderRadius: radius.md,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: spacing.lg,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconWrapper: {
        marginRight: spacing.sm,
    },
});