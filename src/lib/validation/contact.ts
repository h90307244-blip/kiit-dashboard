import { z } from "zod";

import { INQUIRY_TYPE_VALUES } from "@/lib/types";

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Enter a valid email address.")
    .max(160, "Email must be 160 characters or fewer."),
  inquiryType: z.enum(INQUIRY_TYPE_VALUES),
  message: z
    .string()
    .trim()
    .min(20, "Tell me a little more — at least 20 characters.")
    .max(2_000, "Message must be 2,000 characters or fewer."),
  // Honeypot. Real users never see or fill this field.
  website: z.string().max(200).optional().default(""),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export function toFieldErrors(error: z.ZodError): Record<string, string> {
  const fields: Record<string, string> = {};

  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !fields[key]) {
      fields[key] = issue.message;
    }
  }

  return fields;
}
