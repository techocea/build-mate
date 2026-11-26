import React from 'react';
import { Text, TextProps } from 'react-native';
import { colors, typography } from '@/src/theme';

interface AppTextProps extends TextProps {
    variant?: keyof typeof typography;
    color?: keyof typeof colors;
}

export function AppText({
                            variant = 'body',
                            color = 'textPrimary',
                            style,
                            ...props
                        }: AppTextProps) {
    return (
        <Text
            style={[typography[variant], { color: colors[color] }, style]}
            {...props}
        />
    );
}