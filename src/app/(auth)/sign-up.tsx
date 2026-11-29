import {useAuth, useSignUp} from '@clerk/expo';
import {useState} from 'react';
import {KeyboardAvoidingView, Platform, Pressable, View} from "react-native";
import {colors, spacing, typography} from "@/theme";
import {AppButton, AppCard, AppInput, AppText} from "@/shared/components";
import {router} from "expo-router";
import {AuthHeader, FormError} from "@/features/auth/components";


export default function SignUpScreen() {
    const {isLoaded} = useAuth()
    const { signUp, errors } = useSignUp();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);


    const handleSignUp = async () => {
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

        setIsSubmitting(true);

        try {
            const {error} = await signUp.password({
                emailAddress: email.trim(),
                password,
            });

            if (error) {
                console.log(
                    "CLERK SIGN-UP ERROR:",
                    JSON.stringify(error, null, 2)
                );

                setError("We couldn't create your account. Please try again.");

                return;
            }

            await signUp.verifications.sendEmailCode();

            router.push({
                pathname: "/(auth)/verify-email",
                params: {
                    email: email.trim(),
                },
            });
        } catch (err: any) {
            console.log(
                "CLERK SIGN-UP EXCEPTION:",
                JSON.stringify(err, null, 2)
            );

            setError(
                err?.errors?.[0]?.longMessage ??
                err?.errors?.[0]?.message ??
                "We couldn't create your account. Please try again."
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
                    title="Create account"
                    subtitle="Start managing your hardware-store operations."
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
                        placeholder="At least 8 characters"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                        autoComplete="new-password"
                    />

                    {errors.global?.map((error, index) => (
                        <FormError
                            key={index}
                            message={error.longMessage ?? error.message ?? "Something went wrong."}
                        />
                    ))}

                    <AppButton
                        title={isSubmitting ? "Creating account..." : "Create Account"}
                        onPress={handleSignUp}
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
                            Already have an account?
                        </AppText>

                        <Pressable onPress={() => router.replace("/(auth)/sign-in")}>
                            <AppText style={[typography.bodySmall, {color: colors.primary}]}>
                                Sign In
                            </AppText>
                        </Pressable>
                    </View>
                </AppCard>
            </View>
        </KeyboardAvoidingView>
    )
}