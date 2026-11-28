import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(120),
  email: z.string().trim().email("Enter a valid work email.").max(200),
  projectType: z.string().trim().min(1, "Select a project type.").max(80),
  brief: z
    .string()
    .trim()
    .min(20, "Share at least 20 characters about your project.")
    .max(4000),
  referenceUrl: z
    .string()
    .trim()
    .url("Enter a valid URL.")
    .refine(
      (val) => val.startsWith("http://") || val.startsWith("https://"),
      "Use an http:// or https:// reference link."
    )
    .optional()
    .or(z.literal("")),
  timeline: z.string().trim().max(120).optional(),
  budget: z.string().trim().max(120).optional(),
});

/**
 * Pass 2 review endpoint: demo-only validation.
 * Does not send email, does not persist submissions, and does not log PII.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted fields.",
        errors: fieldErrors,
      },
      { status: 400 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      mode: "demo",
      message:
        "Your inquiry fields passed validation in demo mode. No email was sent and no submission was stored.",
    },
    { status: 200 }
  );
}
