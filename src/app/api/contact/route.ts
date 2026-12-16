import { jsonError, jsonOk } from "@/lib/api-response";
import { rateLimitHeaders } from "@/lib/rate-limit";
import { getClientIp, isSameOrigin } from "@/lib/request";
import {
  ContactRateLimitError,
  submitContact,
} from "@/lib/services/contact-service";
import { contactFormSchema, toFieldErrors } from "@/lib/validation/contact";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16 * 1_024;

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return jsonError(403, "FORBIDDEN_ORIGIN", "This request origin is not allowed.");
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return jsonError(413, "PAYLOAD_TOO_LARGE", "The request body is too large.");
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonError(415, "UNSUPPORTED_MEDIA_TYPE", "Send the form as JSON.");
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError(400, "INVALID_JSON", "The request body is not valid JSON.");
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(
      422,
      "VALIDATION_ERROR",
      "Please check the highlighted fields and try again.",
      toFieldErrors(parsed.error),
    );
  }

  // Honeypot: return a plausible success without touching the store.
  if (parsed.data.website?.trim()) {
    return jsonOk(
      {
        id: `msg_${crypto.randomUUID()}`,
        receivedAt: new Date().toISOString(),
      },
      { status: 201 },
    );
  }

  const ip = getClientIp(request);
  const userAgent = request.headers.get("user-agent");

  try {
    const { record, rateLimit } = await submitContact(parsed.data, {
      ip,
      userAgent,
    });

    return jsonOk(
      {
        id: record.id,
        receivedAt: record.createdAt,
      },
      {
        status: 201,
        headers: rateLimitHeaders(rateLimit),
      },
    );
  } catch (error) {
    if (error instanceof ContactRateLimitError) {
      return jsonError(
        429,
        "RATE_LIMITED",
        `Too many messages. Please try again in ${error.rateLimit.retryAfterSeconds} seconds.`,
        undefined,
        {
          ...rateLimitHeaders(error.rateLimit),
          "Retry-After": String(error.rateLimit.retryAfterSeconds),
        },
      );
    }

    console.error("[api/contact] failed to store message", error);

    return jsonError(
      500,
      "CONTACT_FAILED",
      "Your message could not be saved. Please email me directly instead.",
    );
  }
}
