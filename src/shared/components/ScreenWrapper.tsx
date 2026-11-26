import React from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    View,
    ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, layout } from '@/src/theme';

interface ScreenWrapperProps {
    children: React.ReactNode;
    scrollable?: boolean;
    style?: ViewStyle;
    noPadding?: boolean;
}

export function ScreenWrapper({
                                  children,
                                  scrollable = false,
                                  style,
                                  noPadding = false,
                              }: ScreenWrapperProps) {
    const containerPadding = noPadding ? 0 : layout.screenPadding;

    return (
        <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
            <KeyboardAvoidingView
                style={styles.flex}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                {scrollable ? (
                    <ScrollView
                        style={styles.flex}
                        contentContainerStyle={[
                            styles.scrollContent,
                            { padding: containerPadding },
                            style,
                        ]}
                        keyboardShouldPersistTaps="handled"
                        showsVerticalScrollIndicator={false}
                    >
                        {children}
                    </ScrollView>
                ) : (
                    <View style={[styles.flex, { padding: containerPadding }, style]}>
                        {children}
                    </View>
                )}
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
    },
    flex: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingBottom: 32,
    },
});