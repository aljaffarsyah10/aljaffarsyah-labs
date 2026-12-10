"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";
import {
  submitContactInquiry,
  type ContactActionResult,
} from "@/app/actions/contact";
import { contactSchema } from "@/lib/validations/contact";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const [isPending, setIsPending] = useState(false);
  const [result, setResult] = useState<ContactActionResult | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setResult(null);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const rawData = {
      name: formData.get("name")?.toString() || "",
      email: formData.get("email")?.toString() || "",
      message: formData.get("message")?.toString() || "",
      website_url: formData.get("website_url")?.toString() || "",
    };

    // Client-side Zod validation before server action
    const clientValidation = contactSchema.safeParse(rawData);
    if (!clientValidation.success) {
      const fieldErrors: Record<string, string[]> = {};
      for (const issue of clientValidation.error.issues) {
        const field = issue.path[0]?.toString() || "form";
        if (!fieldErrors[field]) {
          fieldErrors[field] = [];
        }
        fieldErrors[field].push(issue.message);
      }

      setResult({
        success: false,
        error:
          "Data yang dimasukkan tidak valid. Mohon periksa kembali formulir.",
        fieldErrors,
      });
      return;
    }

    setIsPending(true);

    try {
      const res = await submitContactInquiry(formData);
      setResult(res);
      if (res.success) {
        form.reset();
      }
    } catch {
      setResult({
        success: false,
        error: "Terjadi kesalahan yang tidak terduga. Silakan coba kembali.",
      });
    } finally {
      setIsPending(false);
    }
  };

  if (result?.success) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="glass-card rounded-3xl border border-emerald-500/30 bg-emerald-500/5 p-8 sm:p-12 text-center space-y-6"
      >
        <div className="mx-auto inline-flex p-4 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <div className="space-y-2 max-w-md mx-auto">
          <h2 className="text-2xl font-bold text-white">Inquiry Terkirim</h2>
          <p className="text-sm leading-6 text-slate-200">{result.message}</p>
        </div>
        <div className="pt-2">
          <Button
            type="button"
            onClick={() => setResult(null)}
            className="rounded-full bg-slate-100 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-black hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Kirim Pesan Lain
          </Button>
        </div>
      </div>
    );
  }

  const nameError = result?.fieldErrors?.name?.[0];
  const emailError = result?.fieldErrors?.email?.[0];
  const messageError = result?.fieldErrors?.message?.[0];

  return (
    <div className="glass-card rounded-3xl border border-white/10 p-8 sm:p-10 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h2 className="text-xl font-semibold text-white">Project Inquiry</h2>
        <p className="text-sm text-slate-300 mt-1">
          Kirimkan gambaran proyek atau pertanyaan Anda di bawah ini.
        </p>
      </div>

      {result?.error && (
        <div
          role="alert"
          aria-live="polite"
          className="flex items-start gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-rose-200 text-xs sm:text-sm leading-5"
        >
          <AlertCircle className="h-5 w-5 shrink-0 text-rose-400 mt-0.5" />
          <div className="space-y-1.5">
            <span className="font-semibold text-rose-100 block">
              Gagal Mengirim Inquiry:
            </span>
            <p>{result.error}</p>
            <p className="text-xs text-rose-200/90">
              Email alternatif:{" "}
              <a
                href="mailto:contact@aljaffarsyah.com"
                className="font-mono underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 rounded-sm"
              >
                contact@aljaffarsyah.com
              </a>
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Anti-spam honeypot field (hidden from legitimate users) */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="website_url">Leave this empty</label>
          <input
            id="website_url"
            name="website_url"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="name"
            className="block font-mono text-xs uppercase tracking-wider text-slate-200"
          >
            Nama Lengkap <span className="text-rose-400">*</span>
          </label>
          <Input
            id="name"
            name="name"
            placeholder="e.g. Alex Smith"
            required
            disabled={isPending}
            aria-invalid={Boolean(nameError)}
            aria-describedby={nameError ? "name-error" : undefined}
            className="h-10 bg-black/50 border-white/15 text-slate-100 placeholder:text-slate-400 focus-visible:border-slate-300 focus-visible:ring-2 focus-visible:ring-slate-300/60"
          />
          {nameError && (
            <p id="name-error" role="alert" className="text-xs text-rose-400">
              {nameError}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="email"
            className="block font-mono text-xs uppercase tracking-wider text-slate-200"
          >
            Alamat Email <span className="text-rose-400">*</span>
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="alex@company.com"
            required
            disabled={isPending}
            aria-invalid={Boolean(emailError)}
            aria-describedby={emailError ? "email-error" : undefined}
            className="h-10 bg-black/50 border-white/15 text-slate-100 placeholder:text-slate-400 focus-visible:border-slate-300 focus-visible:ring-2 focus-visible:ring-slate-300/60"
          />
          {emailError && (
            <p id="email-error" role="alert" className="text-xs text-rose-400">
              {emailError}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="message"
            className="block font-mono text-xs uppercase tracking-wider text-slate-200"
          >
            Detail Proyek / Pesan <span className="text-rose-400">*</span>
          </label>
          <Textarea
            id="message"
            name="message"
            placeholder="Jelaskan kebutuhan produk, ruang lingkup, estimasi timeline, atau pertanyaan Anda..."
            rows={5}
            required
            disabled={isPending}
            aria-invalid={Boolean(messageError)}
            aria-describedby={messageError ? "message-error" : undefined}
            className="bg-black/50 border-white/15 text-slate-100 placeholder:text-slate-400 focus-visible:border-slate-300 focus-visible:ring-2 focus-visible:ring-slate-300/60 resize-none"
          />
          {messageError && (
            <p
              id="message-error"
              role="alert"
              className="text-xs text-rose-400"
            >
              {messageError}
            </p>
          )}
        </div>

        <div className="pt-2">
          <Button
            type="submit"
            disabled={isPending}
            className="w-full h-11 rounded-full bg-slate-100 py-3 text-xs font-semibold uppercase tracking-wider text-black hover:bg-white active:scale-[0.99] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            {isPending ? (
              <span className="inline-flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Mengirimkan Pesan...
              </span>
            ) : (
              <span className="inline-flex items-center gap-2">
                <Send className="h-4 w-4" />
                Kirim Inquiry
              </span>
            )}
          </Button>
        </div>

        <p className="text-xs text-center text-slate-400">
          Form dilindungi oleh honeypot anti-spam, validasi Zod, dan rate
          limiting server.
        </p>
      </form>
    </div>
  );
}
