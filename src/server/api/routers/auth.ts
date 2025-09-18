import { env } from "@/env";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { TRPCError } from "@trpc/server";
import { z } from "zod";

export const authRouter = createTRPCRouter({
	login: publicProcedure
		.input(
			z.object({
				email: z.email("Please provide a valid email address"),
			}),
		)
		.mutation(async ({ input, ctx }) => {
			console.log("Login input:", input);
			try {
				const { error } = await ctx.supabase.auth.signInWithOtp({
					email: input.email,
					options: {
						emailRedirectTo: `${env.NEXT_PUBLIC_SITE_URL}/api/auth/callback`,
						shouldCreateUser: true,
					},
				});

				if (error) {
					throw new TRPCError({
						code: "BAD_REQUEST",
						message: error.message,
					});
				}

				return {
					success: true,
					message: "OTP sent successfully to your email",
				};
			} catch (error) {
				console.error("Error sending OTP:", error);
				if (error instanceof TRPCError) {
					throw error;
				}
				throw new TRPCError({
					code: "INTERNAL_SERVER_ERROR",
					message: "Failed to send OTP. Please try again.",
				});
			}
		}),
});
