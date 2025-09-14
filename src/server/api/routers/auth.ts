import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { createClient } from "@/lib/supabase/server";

import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const authRouter = createTRPCRouter({
	login: publicProcedure
		.input(
			z.object({
				email: z.string().email("Please provide a valid email address"),
			}),
		)
		.mutation(async ({ input }) => {
			try {
				const supabase = await createClient();
				const { error } = await supabase.auth.signInWithOtp({
					email: input.email,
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
