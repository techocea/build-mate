import {useAuth} from "@clerk/expo";
import {Redirect, Stack} from "expo-router";
import {AuthLoading} from "@/shared/components";

export default function AuthLayout(){
    const {isSignedIn, isLoaded} = useAuth();

    if (!isLoaded) {
        return <AuthLoading />;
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