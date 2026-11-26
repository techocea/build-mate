import React, { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
    AppButton,
    AppCard,
    AppInput,
    AppText,
    ScreenWrapper,
    StatusBadge,
} from '@/src/shared/components';
import { colors, spacing } from '@/src/theme';

export default function ComponentShowcaseScreen() {
    const [qty, setQty] = useState('12.5');
    const [search, setSearch] = useState('');

    return (
        <ScreenWrapper scrollable>
            {/* Header */}
            <View style={styles.header}>
                <AppText variant="h1">Build-Mate UI Kit</AppText>
                <AppText variant="caption" color="textSecondary">
                    Phase 0 Mobile Verification
                </AppText>
            </View>

            {/* Typography & Badges Preview */}
            <AppCard>
                <View style={styles.rowBetween}>
                    <AppText variant="skuBadge" color="textSecondary">
                        SKU-CEM-050
                    </AppText>
                    <StatusBadge label="Low Stock (4 Bags)" variant="warning" />
                </View>

                <AppText variant="h3" style={styles.itemTitle}>
                    50kg Portland Cement (Tokyo Super)
                </AppText>

                <View style={[styles.rowBetween, styles.priceRow]}>
                    <View>
                        <AppText variant="caption" color="textSecondary">
                            Retail Price
                        </AppText>
                        <AppText variant="priceLarge" color="primary">
                            Rs. 2,450.00
                        </AppText>
                    </View>
                    <StatusBadge label="In Stock" variant="success" />
                </View>
            </AppCard>

            {/* Inputs Preview */}
            <AppCard>
                <AppText variant="h3" style={styles.sectionTitle}>
                    Inputs & Fractional Units
                </AppText>
                <AppInput
                    label="Quick Item Search"
                    placeholder="Scan barcode or type PVC pipe..."
                    value={search}
                    onChangeText={setSearch}
                    rightAdornment={
                        <Ionicons name="barcode-outline" size={22} color={colors.primary} />
                    }
                />
                <AppInput
                    label="Quantity (Supports Decimals)"
                    keyboardType="decimal-pad"
                    value={qty}
                    onChangeText={setQty}
                    rightAdornment={
                        <AppText variant="bodyBold" color="textSecondary">
                            kg
                        </AppText>
                    }
                />
                <AppInput
                    label="Error State Check"
                    value="0"
                    error="Quantity must be greater than 0"
                />
            </AppCard>

            {/* Buttons Preview */}
            <AppCard>
                <AppText variant="h3" style={styles.sectionTitle}>
                    Touch Targets (50px Height)
                </AppText>
                <AppButton
                    title="Complete Sale • Rs. 14,850"
                    onPress={() => Alert.alert('Tapped Primary')}
                    icon={<Ionicons name="checkmark-circle" size={20} color="#FFF" />}
                    style={styles.btnGap}
                />
                <AppButton
                    title="Add to Credit Ledger (Khata)"
                    variant="secondary"
                    onPress={() => Alert.alert('Tapped Secondary')}
                    style={styles.btnGap}
                />
                <AppButton
                    title="Print Receipt"
                    variant="outline"
                    onPress={() => Alert.alert('Tapped Outline')}
                    style={styles.btnGap}
                />
                <AppButton
                    title="Void Invoice"
                    variant="danger"
                    onPress={() => Alert.alert('Tapped Danger')}
                />
            </AppCard>
        </ScreenWrapper>
    );
}

const styles = StyleSheet.create({
    header: {
        marginBottom: spacing.lg,
    },
    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    itemTitle: {
        marginTop: spacing.xs,
    },
    priceRow: {
        marginTop: spacing.md,
        paddingTop: spacing.sm,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    sectionTitle: {
        marginBottom: spacing.md,
    },
    btnGap: {
        marginBottom: spacing.sm,
    },
});
