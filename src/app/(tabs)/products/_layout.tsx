import { Stack } from "expo-router";

import { colors } from "@/theme";

export default function ProductsLayout() {
    return (
        <Stack
            screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: colors.background },
            }}
        >
            <Stack.Screen name="index" />
            <Stack.Screen name="new" />
            <Stack.Screen name="[id]/index" />
        </Stack>
    );
}