import {useEffect} from 'react';
import {Stack} from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import {
    useFonts,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
} from '@expo-google-fonts/inter';
import {JetBrainsMono_600SemiBold} from '@expo-google-fonts/jetbrains-mono';
import {ClerkProvider} from '@clerk/expo'
import {tokenCache} from '@clerk/expo/token-cache'
import {initializeDatabase} from "@/database";
import {QueryClientProvider, QueryClient} from "@tanstack/react-query";
import {SafeAreaProvider} from "react-native-safe-area-context";
import {StatusBar} from "expo-status-bar";

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!

if (!publishableKey) {
    throw new Error('Add your Clerk Publishable Key to the .env.local file')
}

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
    const [fontsLoaded, fontError] = useFonts({
        Inter_400Regular,
        Inter_500Medium,
        Inter_600SemiBold,
        Inter_700Bold,
        JetBrainsMono_600SemiBold,
    });

    useEffect(() => {
        initializeDatabase();
    }, []);

    useEffect(() => {
        if (fontsLoaded || fontError) {
            SplashScreen.hideAsync();
        }
    }, [fontsLoaded, fontError]);

    if (!fontsLoaded && !fontError) {
        return null;
    }

    const queryClient = new QueryClient();

    return (
        <QueryClientProvider client={queryClient}>
            <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
                <SafeAreaProvider>
                    <StatusBar style="dark"/>
                    <Stack screenOptions={{headerShown: false}}>
                        <Stack.Screen name="(auth)"/>
                        <Stack.Screen name="(tabs)"/>
                    </Stack>
                </SafeAreaProvider>
            </ClerkProvider>
        </QueryClientProvider>
    );
}