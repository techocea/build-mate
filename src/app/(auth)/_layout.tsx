import {useAuth} from "@clerk/expo";
import {Redirect, Stack} from "expo-router";
import {AppLoading} from "@/shared/components";

export default function AuthLayout(){
    const {isSignedIn, isLoaded} = useAuth();

    if (!isLoaded) {
        return <AppLoading />;
    }

    if (isSignedIn) {
        return <Redirect href="/(tabs)" />;
    }

    return(
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="sign-in" />
            <Stack.Screen name="sign-up" />
            <Stack.Screen name="verify-email" />
        </Stack>
    )
}