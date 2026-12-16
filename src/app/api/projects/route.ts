import { NextResponse } from "next/server";
import { z } from "zod";

import { jsonError } from "@/lib/api-response";
import { getProjects } from "@/lib/services/project-service";
import { PROJECT_CATEGORIES } from "@/lib/types";
import { toFieldErrors } from "@/lib/validation/contact";

export const runtime = "nodejs";

const querySchema = z.object({
  category: z.enum(PROJECT_CATEGORIES).default("all"),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const parsed = querySchema.safeParse({
    category: searchParams.get("category") ?? undefined,
  });

  if (!parsed.success) {
    return jsonError(
      400,
      "INVALID_CATEGORY",
      `Category must be one of: ${PROJECT_CATEGORIES.join(", ")}.`,
      toFieldErrors(parsed.error),
    );
  }

  try {
    const payload = await getProjects(parsed.data.category);

    return NextResponse.json(
      {
        ok: true,
        data: payload.projects,
        meta: payload.meta,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
        },
      },
    );
  } catch (error) {
    console.error("[api/projects] failed to load projects", error);

    return jsonError(
      500,
      "PROJECTS_UNAVAILABLE",
      "Projects could not be loaded right now. Please try again shortly.",
    );
  }
}
