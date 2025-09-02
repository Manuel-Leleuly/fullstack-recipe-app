import { z } from "zod";

export const SignInReqBodySchema = z.object({
  email: z.email(),
  password: z.string().nonempty({ error: "Password is required" }),
});

export type SignInReqBody = z.infer<typeof SignInReqBodySchema>;

export const SignUpReqBodySchema = z.object({
  email: z.email(),
  password: z
    .string()
    .nonempty({ error: "Password is required" })
    .min(6, { error: "Password must be at least 6 characters" }),
});

export type SignUpReqBody = z.infer<typeof SignUpReqBodySchema>;
