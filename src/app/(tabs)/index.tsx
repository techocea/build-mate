import { useEffect } from "react";
import { getDatabase } from "@/database/db";
import { initializeDatabase } from "@/database";
import {AppButton, AppCard, AppText, ScreenWrapper} from "@/shared/components";
import {colors, spacing, typography} from "@/theme";
import {router} from "expo-router";

export default function HomeScreen() {
    useEffect(() => {
        const testDatabase = async () => {
            await initializeDatabase();

            const db = getDatabase();

            const result = await db.getAllAsync<{ name: string }>(
                `
          SELECT name
          FROM sqlite_master
          WHERE type = 'table'
          ORDER BY name ASC
        `
            );

            console.log(
                "LOCAL TABLES:",
                result.map((table) => table.name)
            );
        };

        testDatabase();
    }, []);

    return(
        <ScreenWrapper>
            <AppText
                style={[
                    typography.heading,
                    {
                        color: colors.textPrimary,
                        marginBottom: spacing.sm,
                    },
                ]}
            >
                BuildMate Lite
            </AppText>

            <AppText
                style={[
                    typography.body,
                    {
                        color: colors.textSecondary,
                        marginBottom: spacing.lg,
                    },
                ]}
            >
                Manage products, quotations, stock, and deliveries.
            </AppText>

            <AppCard>
                <AppText
                    style={[
                        typography.bodyStrong,
                        {
                            color: colors.textPrimary,
                            marginBottom: spacing.sm,
                        },
                    ]}
                >
                    Products
                </AppText>

                <AppText
                    style={[
                        typography.body,
                        {
                            color: colors.textSecondary,
                            marginBottom: spacing.md,
                        },
                    ]}
                >
                    Add products and manage your catalogue.
                </AppText>

                <AppButton
                    title="Go to Products"
                    onPress={() => router.push("/products")}
                />
            </AppCard>
        </ScreenWrapper>
    );
}