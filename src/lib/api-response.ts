import { NextResponse } from "next/server";

import type { ApiFailure } from "@/lib/types";

interface SuccessOptions {
  status?: number;
  meta?: Record<string, unknown>;
  headers?: HeadersInit;
}

function mergeHeaders(headers?: HeadersInit, defaults?: HeadersInit) {
  const merged = new Headers(defaults);
  if (!headers) return merged;

  new Headers(headers).forEach((value, key) => {
    merged.set(key, value);
  });

  return merged;
}

export function jsonOk<T>(data: T, options: SuccessOptions = {}) {
  const { status = 200, meta, headers } = options;

  return NextResponse.json(
    {
      ok: true as const,
      data,
      ...(meta ? { meta } : {}),
    },
    {
      status,
      headers: mergeHeaders(headers, { "Cache-Control": "no-store" }),
    },
  );
}

export function jsonError(
  status: number,
  code: string,
  message: string,
  fields?: Record<string, string>,
  headers?: HeadersInit,
) {
  const body: ApiFailure = {
    ok: false,
    error: {
      code,
      message,
      ...(fields && Object.keys(fields).length > 0 ? { fields } : {}),
    },
  };

  return NextResponse.json(body, {
    status,
    headers: mergeHeaders(headers, { "Cache-Control": "no-store" }),
  });
}
