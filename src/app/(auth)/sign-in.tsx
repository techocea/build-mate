import {useAuth, useSignIn} from '@clerk/expo';
import {useState} from 'react';
import {KeyboardAvoidingView, Platform, Pressable, View} from "react-native";
import {colors, spacing, typography} from "@/theme";
import {AppButton, AppCard, AppInput, AppText} from "@/shared/components";
import {router} from "expo-router";
import {AuthHeader, FormError} from "@/features/auth/components";

export default function SignInScreen() {
    const {isLoaded} = useAuth()
    const {signIn} = useSignIn()

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSignIn = async () => {
        if (!isLoaded) {
            return;
        }

        setError(null);

        if (!email.trim()) {
            setError("Enter your email address.");
            return;
        }

        if (password.length < 8) {
            setError("Password must be at least 8 characters.");
            return;
        }

        try {
            await signIn.password({
                emailAddress: email.trim(),
                password,
            });

            if (signIn.status === "complete") {
                await signIn.finalize();
                router.replace("/(tabs)");
                return;
            }

            setError("Sign-in could not be completed. Please try again.");
        } catch (err: any) {
            console.log("Clerk sign-in error:", JSON.stringify(err, null, 2));

            setError(
                err?.errors?.[0]?.longMessage ??
                err?.errors?.[0]?.message ??
                "Invalid email or password. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <KeyboardAvoidingView
            style={{flex: 1, backgroundColor: colors.background}}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <View style={{flex: 1, justifyContent: "center", padding: spacing.lg}}>
                <AuthHeader
                    title="Welcome back"
                    subtitle="Sign in to manage quotations, stock, and deliveries."
                />

                <AppCard>
                    <AppInput
                        label="Email address"
                        placeholder="you@example.com"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoComplete="email"
                    />

                    <AppInput
                        label="Password"
                        placeholder="Enter your password"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry={!showPassword}
                        autoComplete="password"
                        rightAction={
                            <Pressable onPress={() => setShowPassword((value) => !value)}>
                                <AppText style={[typography.caption, {color: colors.primary}]}>
                                    {showPassword ? "Hide" : "Show"}
                                </AppText>
                            </Pressable>
                        }
                    />


                    {error ? <FormError message={error}/> : null}

                    <AppButton
                        title={isSubmitting ? "Signing in..." : "Sign In"}
                        onPress={handleSignIn}
                        disabled={isSubmitting}
                    />

                    <View
                        style={{
                            flexDirection: "row",
                            justifyContent: "center",
                            marginTop: spacing.lg,
                            gap: spacing.xs,
                        }}
                    >
                        <AppText style={[typography.bodySmall, {color: colors.textSecondary}]}>
                            Don’t have an account?
                        </AppText>

                        <Pressable onPress={() => router.replace("/(auth)/sign-up")}>
                            <AppText style={[typography.bodySmall, {color: colors.primary}]}>
                                Create one
                            </AppText>
                        </Pressable>
                    </View>
                </AppCard>
            </View>
        </KeyboardAvoidingView>
    )
}