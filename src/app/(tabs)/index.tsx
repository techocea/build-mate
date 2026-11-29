import React, {useState} from 'react';
import {Alert, StyleSheet, View} from 'react-native';
import {
    AppButton,
    AppCard,
    AppInput,
    AppText,
    ScreenWrapper,
    StatusBadge,
} from '@/shared/components';
import {colors, spacing, typography} from '@/theme';

export default function HomeScreen() {
     return (
        <ScreenWrapper scrollable={false}>
            <AppText style={[typography.bodySmall, {color: colors.textSecondary}]}>
               Home SCreen
            </AppText>
        </ScreenWrapper>
    );
}
