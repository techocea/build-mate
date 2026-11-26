import { TextStyle } from 'react-native';

export const fontFamilies = {
    regular: 'Inter_400Regular',
    medium: 'Inter_500Medium',
    semiBold: 'Inter_600SemiBold',
    bold: 'Inter_700Bold',
    mono: 'JetBrainsMono_600SemiBold', // Ideal for SKU codes & receipts
};

export const typography: Record<string, TextStyle> = {
    // Screen Headers
    h1: {
        fontFamily: fontFamilies.bold,
        fontSize: 26,
        lineHeight: 32,
        letterSpacing: -0.5,
    },
    h2: {
        fontFamily: fontFamilies.bold,
        fontSize: 20,
        lineHeight: 26,
        letterSpacing: -0.3,
    },
    h3: {
        fontFamily: fontFamilies.semiBold,
        fontSize: 17,
        lineHeight: 22,
    },

    // Body & Lists
    body: {
        fontFamily: fontFamilies.regular,
        fontSize: 15,
        lineHeight: 21,
    },
    bodyBold: {
        fontFamily: fontFamilies.semiBold,
        fontSize: 15,
        lineHeight: 21,
    },
    caption: {
        fontFamily: fontFamilies.medium,
        fontSize: 13,
        lineHeight: 18,
    },

    // POS & Inventory Numbers (Aligned vertically)
    priceLarge: {
        fontFamily: fontFamilies.bold,
        fontSize: 24,
        lineHeight: 30,
        fontVariant: ['tabular-nums'],
    },
    priceMedium: {
        fontFamily: fontFamilies.semiBold,
        fontSize: 16,
        lineHeight: 22,
        fontVariant: ['tabular-nums'],
    },
    skuBadge: {
        fontFamily: fontFamilies.mono,
        fontSize: 12,
        lineHeight: 16,
    },
};
