import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Enter a valid email address."),
  password: z.string().min(1, "Enter your password."),
});
export type LoginValues = z.infer<typeof loginSchema>;

/** Used by the form in the browser and again on the server before sign-up. */
export const registerSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(60, "That name is too long."),
  email: z.email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s-]{7,18}$/, "Enter a valid phone number."),
  image: z
    .union([
      z.literal(""),
      z.url({ protocol: /^https$/, error: "Use a link that starts with https://" }),
    ])
    .optional(),
  password: z
    .string()
    .min(8, "Use at least 8 characters.")
    .max(128, "That password is too long.")
    .regex(/[a-z]/, "Add a lowercase letter.")
    .regex(/[A-Z]/, "Add an uppercase letter.")
    .regex(/\d/, "Add a number."),
});
export type RegisterValues = z.infer<typeof registerSchema>;
