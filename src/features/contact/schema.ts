import { z } from "zod";

export const topics = {
  booking: "A booking or package",
  partner: "Becoming a catering partner",
  payment: "A payment",
  other: "Something else",
} as const;
export type Topic = keyof typeof topics;

export const isTopic = (value: unknown): value is Topic =>
  typeof value === "string" && Object.hasOwn(topics, value);

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(60, "That name is too long."),
  email: z.email("Enter a valid email address."),
  topic: z.enum(Object.keys(topics) as [Topic, ...Topic[]], "Choose a topic."),
  message: z
    .string()
    .trim()
    .min(20, "Write at least 20 characters so we can help.")
    .max(1500, "Keep the message under 1500 characters."),
});
export type ContactValues = z.infer<typeof contactSchema>;
