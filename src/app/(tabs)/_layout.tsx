import { Redirect, Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "@clerk/expo";
import {colors} from "@/theme";
import {Platform} from "react-native";
import {AppLoading} from "@/shared/components";

const TAB_ICONS = {
    index: {
        focused: "home",
        unfocused: "home-outline",
    },
    products: {
        focused: "cube",
        unfocused: "cube-outline",
    },
    quotations: {
        focused: "document-text",
        unfocused: "document-text-outline",
    },
    deliveries: {
        focused: "bicycle",
        unfocused: "bicycle-outline",
    },
    more: {
        focused: "ellipsis-horizontal",
        unfocused: "ellipsis-horizontal-outline",
    },
} as const;

export default function TabsLayout() {
    const { isSignedIn, isLoaded } = useAuth();

    if (!isLoaded) {
        return <AppLoading />;
    }

    if (!isSignedIn) {
        return <Redirect href="/(auth)/sign-in" />;
    }

    return (
        <Tabs
            screenOptions={{
                headerShown: false,

                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textSecondary,

                tabBarLabelStyle: {
                    fontSize: 11,
                    fontWeight: "600",
                },

                tabBarStyle: {
                    backgroundColor: colors.surface,
                    borderTopColor: colors.border,
                    borderTopWidth: 1,

                    height:
                    Platform.OS === "ios" ? 84 : 64,
                    paddingTop: 8,
                    paddingBottom: Platform.OS === "ios" ? 24 : 8,
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: "Home",

                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons
                            name={
                                focused
                                    ? TAB_ICONS.index.focused
                                    : TAB_ICONS.index.unfocused
                            }
                            size={24}
                            color={color as string}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="products"
                options={{
                    title: "Products",

                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons
                            name={
                                focused
                                    ? TAB_ICONS.products.focused
                                    : TAB_ICONS.products.unfocused
                            }
                            size={24}
                            color={color as string}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="quotations"
                options={{
                    title: "Quotes",

                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons
                            name={
                                focused
                                    ? TAB_ICONS.quotations.focused
                                    : TAB_ICONS.quotations.unfocused
                            }
                            size={24}
                            color={color as string}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="deliveries"
                options={{
                    title: "Deliveries",

                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons
                            name={
                                focused
                                    ? TAB_ICONS.deliveries.focused
                                    : TAB_ICONS.deliveries.unfocused
                            }
                            size={24}
                            color={color as string}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="more"
                options={{
                    title: "More",

                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons
                            name={
                                focused
                                    ? TAB_ICONS.more.focused
                                    : TAB_ICONS.more.unfocused
                            }
                            size={24}
                            color={color as string}
                        />
                    ),
                }}
            />
        </Tabs>
    );
}