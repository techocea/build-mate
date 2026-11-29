import {useAuth, useSignUp} from '@clerk/expo';
import {useState} from 'react';
import {KeyboardAvoidingView, Platform, Pressable, View} from "react-native";
import {colors, spacing, typography} from "@/theme";
import {AppButton, AppCard, AppInput, AppText} from "@/shared/components";
import {useLocalSearchParams, useRouter} from "expo-router";
import {AuthHeader, FormError} from "@/features/auth/components";

export default function VerifyEmailScreen() {
    const router = useRouter();
    const {email} = useLocalSearchParams<{ email: string }>();
    const {isLoaded} = useAuth()
    const {signUp} = useSignUp()

    const [code, setCode] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);



    const handleVerify = async () => {
        if (!isLoaded) return;

        if (code.trim().length !== 6) {
            setError("Enter the 6-digit verification code.");
            return;
        }

        setIsSubmitting(true);

        try {
            await signUp.verifications.verifyEmailCode({code});

            if (signUp.status === "complete") {
                await signUp.finalize();
                router.replace("/(tabs)");
                return;
            }

            console.log("Sign-up not complete:", signUp.status);

            setError("Verification could not be completed. Please try again.");
        } catch (err: any) {
            console.log("Clerk verification error:", JSON.stringify(err, null, 2));

            setError(
                err?.errors?.[0]?.longMessage ??
                err?.errors?.[0]?.message ??
                "Invalid verification code. Please try again."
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
                    title="Verify your email"
                    subtitle={`We sent a 6-digit code to ${email ?? "your email"}.`}
                />

                <AppCard>
                    <AppInput
                        label="Verification code"
                        placeholder="123456"
                        value={code}
                        onChangeText={setCode}
                        keyboardType="numeric"
                        maxLength={6}
                    />

                    {error ? <FormError message={error}/> : null}

                    <AppButton
                        title={isSubmitting ? "Verifying..." : "Verify Email"}
                        onPress={handleVerify}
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