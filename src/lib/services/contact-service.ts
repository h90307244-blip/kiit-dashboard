import { createId, hashIp } from "@/lib/request";
import { checkRateLimit, type RateLimitResult } from "@/lib/rate-limit";
import { getContactRepository } from "@/lib/repositories/contact-repository";
import type { ContactInput, ContactRecord } from "@/lib/types";

const CONTACT_RATE_LIMIT = {
  limit: 5,
  windowMs: 10 * 60 * 1_000,
};

export interface ContactRequestContext {
  ip: string;
  userAgent: string | null;
}

export interface ContactSubmissionResult {
  record: ContactRecord;
  rateLimit: RateLimitResult;
}

export class ContactRateLimitError extends Error {
  constructor(public readonly rateLimit: RateLimitResult) {
    super("Too many contact requests.");
    this.name = "ContactRateLimitError";
  }
}

export async function submitContact(
  input: ContactInput,
  context: ContactRequestContext,
): Promise<ContactSubmissionResult> {
  const rateLimit = checkRateLimit(
    `contact:${hashIp(context.ip)}`,
    CONTACT_RATE_LIMIT,
  );

  if (!rateLimit.allowed) {
    throw new ContactRateLimitError(rateLimit);
  }

  const record: ContactRecord = {
    id: createId(),
    name: input.name,
    email: input.email,
    inquiryType: input.inquiryType,
    message: input.message,
    ipHash: hashIp(context.ip),
    userAgent: context.userAgent?.slice(0, 300) ?? null,
    createdAt: new Date().toISOString(),
  };

  const repository = await getContactRepository();
  const saved = await repository.create(record);

  return { record: saved, rateLimit };
}
