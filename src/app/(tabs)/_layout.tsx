import { Redirect, Tabs } from "expo-router";
import { useAuth } from "@clerk/expo";
import {AuthLoading} from "@/shared/components";

export default function TabsLayout() {
    const { isSignedIn, isLoaded } = useAuth();

    if (!isLoaded) {
        return <AuthLoading />;
    }

    if (!isSignedIn) {
        return <Redirect href="/(auth)/sign-in" />;
    }

    return (
        <Tabs screenOptions={{ headerShown: false }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: "Home",
                }}
            />
        </Tabs>
    );
}