"use client";

import { useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle, Loader2, Send, Sparkles, RotateCcw } from "lucide-react";
import {
  submitContactInquiry,
  type ContactActionResult,
} from "@/app/actions/contact";
import { contactSchema } from "@/lib/validations/contact";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const quickTopics = [
  "SaaS Architecture",
  "Monitoring / DevOps",
  "Desktop / Rust Tool",
  "General Inquiry",
];

const MAX_MESSAGE_LENGTH = 3000;
const DRAFT_STORAGE_KEY = "aljaffarsyah_contact_draft_v1";

type ContactDraft = {
  name: string;
  email: string;
  message: string;
};

const EMPTY_DRAFT: ContactDraft = { name: "", email: "", message: "" };
let cachedRawDraft: string | null = null;
let cachedDraft: ContactDraft = EMPTY_DRAFT;
const draftListeners = new Set<() => void>();

function subscribeDraft(listener: () => void) {
  draftListeners.add(listener);
  return () => {
    draftListeners.delete(listener);
  };
}

function getDraftSnapshot(): ContactDraft {
  if (typeof window === "undefined") return EMPTY_DRAFT;
  try {
    const raw = window.sessionStorage.getItem(DRAFT_STORAGE_KEY);
    if (raw === cachedRawDraft) return cachedDraft;
    cachedRawDraft = raw;
    if (!raw) {
      cachedDraft = EMPTY_DRAFT;
      return cachedDraft;
    }
    const parsed = JSON.parse(raw) as Partial<ContactDraft>;
    cachedDraft = {
      name: typeof parsed.name === "string" ? parsed.name : "",
      email: typeof parsed.email === "string" ? parsed.email : "",
      message: typeof parsed.message === "string" ? parsed.message : "",
    };
    return cachedDraft;
  } catch {
    return EMPTY_DRAFT;
  }
}

function getServerDraftSnapshot(): ContactDraft {
  return EMPTY_DRAFT;
}

function writeDraft(next: ContactDraft) {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(next);
    window.sessionStorage.setItem(DRAFT_STORAGE_KEY, serialized);
    cachedRawDraft = serialized;
    cachedDraft = next;
    draftListeners.forEach((listener) => listener());
  } catch {
    // Ignore storage errors in restricted environments
  }
}

function clearDraft() {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(DRAFT_STORAGE_KEY);
    cachedRawDraft = null;
    cachedDraft = EMPTY_DRAFT;
    draftListeners.forEach((listener) => listener());
  } catch {
    // Ignore storage errors
  }
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const projectParam = searchParams.get("project")?.trim() || "";
  const [isPending, setIsPending] = useState(false);
  const [result, setResult] = useState<ContactActionResult | null>(null);
  const draft = useSyncExternalStore(
    subscribeDraft,
    getDraftSnapshot,
    getServerDraftSnapshot
  );
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const defaultProjectMessage = projectParam
    ? `Hi, I'm interested in discussing a project similar to ${projectParam}.\n\n`
    : "";
  const message = draft.message || defaultProjectMessage;

  const updateDraftField = (field: keyof ContactDraft, value: string) => {
    writeDraft({
      name: field === "name" ? value : draft.name,
      email: field === "email" ? value : draft.email,
      message: field === "message" ? value : message,
    });
  };

  const handleSelectTopic = (topic: string) => {
    setSelectedTopic(topic);
    const prefix = `[${topic}] `;
    const existingPrefixMatch = message.match(/^\[[^\]]+\]\s*/);
    const nextMessage = existingPrefixMatch
      ? prefix + message.slice(existingPrefixMatch[0].length)
      : prefix + message;
    updateDraftField("message", nextMessage);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setResult(null);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const clientPayload = {
      name: formData.get("name")?.toString() || "",
      email: formData.get("email")?.toString() || "",
      message: formData.get("message")?.toString() || "",
      website_url: formData.get("website_url")?.toString() || "",
    };

    const clientCheck = contactSchema.safeParse(clientPayload);
    if (!clientCheck.success) {
      const fieldErrors: Record<string, string[]> = {};
      for (const issue of clientCheck.error.issues) {
        const field = issue.path[0]?.toString() || "form";
        if (!fieldErrors[field]) {
          fieldErrors[field] = [];
        }
        fieldErrors[field].push(issue.message);
      }

      setResult({
        success: false,
        error: "Please review the highlighted fields before submitting.",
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
        clearDraft();
        setSelectedTopic(null);
      }
    } catch {
      setResult({
        success: false,
        error: "An unexpected error occurred. Please try again.",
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
        className="glass-card rounded-3xl border border-emerald-500/35 bg-emerald-500/10 p-8 sm:p-12 text-center space-y-6"
      >
        <div className="mx-auto inline-flex p-4 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <div className="space-y-2 max-w-md mx-auto">
          <h2 className="text-2xl font-bold text-foreground">Inquiry Sent</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {result.message}
          </p>
        </div>
        <div className="pt-2">
          <Button
            type="button"
            onClick={() => setResult(null)}
            className="gradient-cta rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-wider shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Send Another Message
          </Button>
        </div>
      </div>
    );
  }

  const nameError = result?.fieldErrors?.name?.[0];
  const emailError = result?.fieldErrors?.email?.[0];
  const messageError = result?.fieldErrors?.message?.[0];
  const hasDraftContent = Boolean(draft.name || draft.email || draft.message);

  return (
    <div className="glass-card rounded-3xl border border-border p-8 sm:p-10 space-y-6">
      <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
        <div>
          <h2 className="text-xl font-semibold text-foreground">
            Project Inquiry
          </h2>
          <p className="text-xs text-muted-foreground mt-1">
            Share your project scope or questions below.
          </p>
        </div>
        {hasDraftContent && (
          <button
            type="button"
            disabled={isPending}
            onClick={() => {
              clearDraft();
              setSelectedTopic(null);
              setResult(null);
            }}
            aria-label="Clear saved form draft"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-card/80 px-3 py-1 font-mono text-[11px] text-muted-foreground transition hover:text-foreground hover:border-rose-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Clear Draft</span>
          </button>
        )}
      </div>

      {projectParam && (
        <div className="flex items-center gap-2.5 rounded-2xl border border-indigo-500/25 dark:border-sky-400/25 bg-indigo-500/10 dark:bg-sky-400/10 px-4 py-3 text-xs text-indigo-700 dark:text-sky-200">
          <Sparkles className="h-4 w-4 shrink-0" />
          <span>
            Inquiring about: <strong className="font-semibold">{projectParam}</strong>
          </span>
        </div>
      )}

      {result?.error && (
        <div
          role="alert"
          aria-live="assertive"
          className="flex items-start gap-3 rounded-2xl border border-rose-500/35 bg-rose-500/10 p-4 text-rose-700 dark:text-rose-200 text-xs leading-relaxed"
        >
          <AlertCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400 mt-0.5" />
          <div className="space-y-1.5">
            <span className="font-semibold block">Unable to Send Inquiry:</span>
            <p>{result.error}</p>
            <p className="text-rose-600 dark:text-rose-300">
              Direct email fallback:{" "}
              <a
                href="mailto:contact@aljaffarsyah.com"
                className="font-mono underline underline-offset-4 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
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
            className="block font-mono text-xs uppercase tracking-wider text-foreground"
          >
            Full Name <span className="text-rose-500">*</span>
          </label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            value={draft.name}
            onChange={(e) => updateDraftField("name", e.target.value)}
            placeholder="e.g. Alex Smith"
            required
            disabled={isPending}
            aria-invalid={Boolean(nameError)}
            aria-describedby={nameError ? "name-error" : undefined}
            className="h-10 bg-background/80 border-border text-foreground placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50"
          />
          {nameError && (
            <p id="name-error" role="alert" className="text-xs text-rose-600 dark:text-rose-400">
              {nameError}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="email"
            className="block font-mono text-xs uppercase tracking-wider text-foreground"
          >
            Email Address <span className="text-rose-500">*</span>
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={draft.email}
            onChange={(e) => updateDraftField("email", e.target.value)}
            placeholder="alex@company.com"
            required
            disabled={isPending}
            aria-invalid={Boolean(emailError)}
            aria-describedby={emailError ? "email-error" : undefined}
            className="h-10 bg-background/80 border-border text-foreground placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50"
          />
          {emailError && (
            <p id="email-error" role="alert" className="text-xs text-rose-600 dark:text-rose-400">
              {emailError}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <span className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            Quick Topic
          </span>
          <div
            role="group"
            aria-label="Quick inquiry topics"
            className="flex flex-wrap gap-2"
          >
            {quickTopics.map((topic) => {
              const isSelected = selectedTopic === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  disabled={isPending}
                  aria-pressed={isSelected}
                  onClick={() => handleSelectTopic(topic)}
                  className={`rounded-full px-3 py-1 font-mono text-[11px] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isSelected
                      ? "bg-indigo-600 text-white dark:bg-sky-400 dark:text-slate-950 font-semibold"
                      : "border border-border bg-background/70 text-muted-foreground hover:text-foreground hover:border-indigo-500/40 dark:hover:border-sky-400/40"
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="message"
              className="block font-mono text-xs uppercase tracking-wider text-foreground"
            >
              Project Details / Message <span className="text-rose-500">*</span>
            </label>
            <span
              className={`font-mono text-[11px] ${
                message.length >= MAX_MESSAGE_LENGTH
                  ? "text-rose-600 dark:text-rose-400 font-semibold"
                  : message.length > 2700
                    ? "text-amber-600 dark:text-amber-400"
                    : "text-muted-foreground"
              }`}
            >
              {message.length} / {MAX_MESSAGE_LENGTH}
            </span>
          </div>
          <Textarea
            id="message"
            name="message"
            value={message}
            onChange={(e) => updateDraftField("message", e.target.value)}
            maxLength={MAX_MESSAGE_LENGTH}
            placeholder="Describe your product requirements, scope, timeline, or questions..."
            rows={5}
            required
            disabled={isPending}
            aria-invalid={Boolean(messageError)}
            aria-describedby={messageError ? "message-error" : undefined}
            className="bg-background/80 border-border text-foreground placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 resize-none"
          />
          {messageError && (
            <p
              id="message-error"
              role="alert"
              className="text-xs text-rose-600 dark:text-rose-400"
            >
              {messageError}
            </p>
          )}
        </div>

        <div className="pt-2">
          <Button
            type="submit"
            disabled={isPending}
            className="gradient-cta w-full rounded-full py-3 h-11 text-xs font-semibold uppercase tracking-wider shadow-md shadow-indigo-500/20 active:scale-[0.99] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {isPending ? (
              <span className="inline-flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending Inquiry...
              </span>
            ) : (
              <span className="inline-flex items-center gap-2">
                <Send className="h-4 w-4" />
                Send Inquiry
              </span>
            )}
          </Button>
        </div>

        <p className="text-[11px] text-center text-muted-foreground">
          Protected by anti-spam honeypot and server-side validation.
        </p>
      </form>
    </div>
  );
}
