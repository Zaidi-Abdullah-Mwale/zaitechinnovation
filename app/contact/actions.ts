"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { budgetOptions } from "../lib/inquiry";
import { formServiceOptions } from "../lib/services";
import { contact } from "../lib/site";

const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100, "That name is too long."),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  phone: z
    .string()
    .trim()
    .max(25, "That phone number is too long.")
    .refine((v) => v === "" || /^\+?[\d\s()-]{7,24}$/.test(v), "Please enter a valid phone number, or leave it blank."),
  service: z.string().refine((v) => formServiceOptions.includes(v), "Please choose the service you need."),
  message: z
    .string()
    .trim()
    .min(20, "Please tell us a little more — at least a sentence or two.")
    .max(5000, "Please keep your message under 5,000 characters."),
  budget: z.string().refine((v) => v === "" || budgetOptions.includes(v), "Please choose a budget range."),
});

export type InquiryField = keyof z.infer<typeof inquirySchema>;

export type InquiryState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<InquiryField, string>>;
  values?: Partial<Record<InquiryField, string>>;
  /** Changes on every submission so the client can re-sync the form. */
  submissionId?: number;
};

// Simple per-instance rate limit. On serverless hosting each instance keeps
// its own map, which is enough to blunt repeated bot submissions.
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const recentSubmissions = new Map<string, number[]>();

function isRateLimited(key: string) {
  const now = Date.now();
  const hits = (recentSubmissions.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  hits.push(now);
  recentSubmissions.set(key, hits);
  return hits.length > RATE_LIMIT;
}

const MIN_FILL_TIME_MS = 3000;

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function submitInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  const submissionId = Date.now();
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    service: String(formData.get("service") ?? ""),
    message: String(formData.get("message") ?? ""),
    budget: String(formData.get("budget") ?? ""),
  };

  const parsed = inquirySchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: InquiryState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as InquiryField;
      fieldErrors[field] ??= issue.message;
    }
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors,
      values: raw,
      submissionId,
    };
  }

  // Spam checks run after validation so people always see their own field
  // errors. A valid form that fills the hidden field or arrives within seconds
  // of loading gets a generic success response, leaving bots nothing to learn.
  const honeypot = String(formData.get("website") ?? "");
  const startedAt = Number(formData.get("started_at") ?? 0);
  if (honeypot || (startedAt && Date.now() - startedAt < MIN_FILL_TIME_MS)) {
    return { status: "success", submissionId };
  }

  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return {
      status: "error",
      message: "You've sent several messages in a short time. Please wait a few minutes, or reach us on WhatsApp.",
      values: raw,
      submissionId,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set — inquiry was not delivered.");
    return {
      status: "error",
      message: `We couldn't send your message just now. Please email us at ${contact.email} or message us on WhatsApp.`,
      values: raw,
      submissionId,
    };
  }

  const data = parsed.data;
  const rows: [string, string][] = [
    ["Name", data.name],
    ["Email", data.email],
    ["Phone", data.phone || "—"],
    ["Service", data.service],
    ["Budget", data.budget || "—"],
  ];

  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nProject description:\n${data.message}`;
  const html = `
    <table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">
      ${rows.map(([k, v]) => `<tr><td style="color:#737373">${k}</td><td><strong>${escapeHtml(v)}</strong></td></tr>`).join("")}
    </table>
    <p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${escapeHtml(data.message)}</p>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Zaitech Website <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL || contact.email],
        reply_to: data.email,
        subject: `New project inquiry: ${data.service} — ${data.name}`,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      console.error("[contact] Resend responded with", res.status, await res.text());
      throw new Error("Email provider rejected the request");
    }
  } catch (error) {
    console.error("[contact] Failed to deliver inquiry", error);
    return {
      status: "error",
      message: `Something went wrong while sending. Please try again, or email us at ${contact.email}.`,
      values: raw,
      submissionId,
    };
  }

  return {
    status: "success",
    message: `Thanks, ${data.name.split(" ")[0]}. Your message is in our inbox and we'll reply to ${data.email}.`,
    submissionId,
  };
}
