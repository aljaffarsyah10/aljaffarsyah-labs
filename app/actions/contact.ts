"use server";

import { headers } from "next/headers";
import { contactSchema } from "@/lib/validations/contact";
import { checkRateLimit } from "@/lib/rate-limit";

export type ContactActionResult = {
  success: boolean;
  message?: string;
  error?: string;
  fieldErrors?: Record<string, string[]>;
};

export async function submitContactInquiry(
  formData: FormData
): Promise<ContactActionResult> {
  const rawData = {
    name: formData.get("name")?.toString() || "",
    email: formData.get("email")?.toString() || "",
    message: formData.get("message")?.toString() || "",
    website_url: formData.get("website_url")?.toString() || "",
  };

  // 1. Anti-spam honeypot detection
  if (rawData.website_url) {
    return {
      success: false,
      error: "Your request was flagged as automated spam.",
    };
  }

  // 2. Server-side validation with Zod
  const validation = contactSchema.safeParse(rawData);
  if (!validation.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of validation.error.issues) {
      const field = issue.path[0]?.toString() || "form";
      if (!fieldErrors[field]) {
        fieldErrors[field] = [];
      }
      fieldErrors[field].push(issue.message);
    }

    return {
      success: false,
      error: "Please check the highlighted fields and try again.",
      fieldErrors,
    };
  }

  const { name, email, message } = validation.data;

  // 3. Rate limiting check based on client IP
  const headerList = await headers();
  const forwardedFor = headerList.get("x-forwarded-for");
  const realIp = headerList.get("x-real-ip");
  const clientIp =
    (forwardedFor ? forwardedFor.split(",")[0].trim() : realIp) || "127.0.0.1";

  const rateCheck = checkRateLimit(clientIp, 5, 10 * 60 * 1000);
  if (!rateCheck.allowed) {
    return {
      success: false,
      error: `Too many requests from your connection. Please wait ${rateCheck.retryAfterSeconds || 60} seconds before trying again.`,
    };
  }

  // 4. Provider delivery verification (Resend)
  const resendApiKey = process.env.RESEND_API_KEY;
  const receiverEmail =
    process.env.CONTACT_RECEIVER_EMAIL || "contact@aljaffarsyah.com";

  if (!resendApiKey) {
    return {
      success: false,
      error:
        "Email delivery is not configured on this server yet (RESEND_API_KEY missing). Please reach out directly at contact@aljaffarsyah.com.",
    };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Aljaffarsyah Labs <onboarding@resend.dev>",
        to: [receiverEmail],
        reply_to: email,
        subject: `New Inquiry from ${name} via Aljaffarsyah Labs`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      }),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      return {
        success: false,
        error:
          errorData?.message ||
          "Failed to send your inquiry through the email provider. Please try again later.",
      };
    }

    const data = await res.json();
    if (!data.id) {
      return {
        success: false,
        error: "Invalid provider response. Please contact the site administrator.",
      };
    }

    return {
      success: true,
      message:
        "Thank you! Your inquiry has been received and we will respond shortly.",
    };
  } catch {
    return {
      success: false,
      error:
        "A network error occurred while contacting the email provider. Please try again.",
    };
  }
}
