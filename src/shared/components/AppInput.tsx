import React, { useState } from 'react';
import {
    StyleSheet,
    TextInput,
    TextInputProps,
    View,
    ViewStyle,
} from 'react-native';
import { colors, fontFamilies, layout, radius, spacing } from '@/src/theme';
import { AppText } from './AppText';

interface AppInputProps extends TextInputProps {
    label?: string;
    error?: string;
    rightAdornment?: React.ReactNode;
    containerStyle?: ViewStyle;
}

export function AppInput({
                             label,
                             error,
                             rightAdornment,
                             containerStyle,
                             style,
                             ...props
                         }: AppInputProps) {
    const [isFocused, setIsFocused] = useState(false);

    const borderColor = error
        ? colors.danger
        : isFocused
            ? colors.borderFocus
            : colors.border;

    return (
        <View style={[styles.wrapper, containerStyle]}>
            {label && (
                <AppText variant="caption" color="textSecondary" style={styles.label}>
                    {label}
                </AppText>
            )}

            <View
                style={[
                    styles.inputContainer,
                    { borderColor, backgroundColor: colors.surface },
                ]}
            >
                <TextInput
                    placeholderTextColor={colors.textMuted}
                    onFocus={(e) => {
                        setIsFocused(true);
                        props.onFocus?.(e);
                    }}
                    onBlur={(e) => {
                        setIsFocused(false);
                        props.onBlur?.(e);
                    }}
                    style={[styles.input, style]}
                    {...props}
                />
                {rightAdornment && (
                    <View style={styles.adornment}>{rightAdornment}</View>
                )}
            </View>

            {error && (
                <AppText variant="caption" color="danger" style={styles.errorText}>
                    {error}
                </AppText>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        marginBottom: spacing.md,
    },
    label: {
        marginBottom: spacing.xs,
    },
    inputContainer: {
        height: layout.inputHeight,
        borderWidth: 1.5,
        borderRadius: radius.md,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: spacing.md,
    },
    input: {
        flex: 1,
        fontFamily: fontFamilies.medium,
        fontSize: 16,
        color: colors.textPrimary,
        height: '100%',
    },
    adornment: {
        marginLeft: spacing.sm,
    },
    errorText: {
        marginTop: spacing.xs,
    },
});