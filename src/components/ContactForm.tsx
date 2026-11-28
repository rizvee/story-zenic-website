"use client";

import { type FormEvent, useState } from "react";

const PROJECT_TYPES = [
  "Long-form editing",
  "Short-form edits",
  "Motion graphics",
  "Thumbnails",
  "Multiple services",
];

interface FieldErrors {
  name?: string;
  email?: string;
  projectType?: string;
  brief?: string;
  referenceUrl?: string;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("");
  const [brief, setBrief] = useState("");
  const [referenceUrl, setReferenceUrl] = useState("");
  const [timeline, setTimeline] = useState("");
  const [budget, setBudget] = useState("");

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "validated" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerMessage("");

    const nextErrors: FieldErrors = {};
    if (!name.trim()) nextErrors.name = "Enter your name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Enter a valid work email.";
    }
    if (!projectType) nextErrors.projectType = "Select a project type.";
    if (brief.trim().length < 20) {
      nextErrors.brief = "Share at least 20 characters about your project.";
    }
    if (referenceUrl.trim()) {
      try {
        const parsed = new URL(referenceUrl.trim());
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
          nextErrors.referenceUrl = "Use an http:// or https:// reference link.";
        }
      } catch {
        nextErrors.referenceUrl = "Enter a valid URL (for example, https://example.com).";
      }
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("error");
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          projectType,
          brief: brief.trim(),
          referenceUrl: referenceUrl.trim() || undefined,
          timeline: timeline.trim() || undefined,
          budget: budget.trim() || undefined,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        errors?: FieldErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setServerMessage(data.message || "Please review the highlighted fields.");
        setStatus("error");
        return;
      }

      setServerMessage(
        data.message ||
          "Form fields passed validation in demo mode. No email was sent and no submission was stored."
      );
      setStatus("validated");
    } catch {
      setServerMessage("Unable to validate the form right now. Please try again.");
      setStatus("error");
    }
  }

  const inputClass =
    "mt-2 block w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--brand-yellow)]";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="sz-panel space-y-6 rounded-xl p-6 sm:p-8"
    >
      <div className="rounded-lg border border-[var(--brand-yellow)]/25 bg-[var(--brand-yellow-soft)]/50 px-4 py-3 text-xs leading-relaxed text-[var(--text-primary)]">
        <p className="font-semibold tracking-[0.06em] text-[var(--brand-yellow)] uppercase">
          Review preview — validation only
        </p>
        <p className="mt-1 text-[var(--text-secondary)]">
          This brief form checks your inputs only. No email is sent and no submission is stored yet. For a real reply today, message Story Zenic directly on Facebook.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-[var(--text-primary)]">
            Name <span className="text-[var(--brand-yellow)]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={inputClass}
          />
          {errors.name && (
            <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-red-400">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-[var(--text-primary)]">
            Work email <span className="text-[var(--brand-yellow)]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={inputClass}
          />
          {errors.email && (
            <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-red-400">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-project-type" className="block text-sm font-medium text-[var(--text-primary)]">
          Project type <span className="text-[var(--brand-yellow)]">*</span>
        </label>
        <select
          id="contact-project-type"
          name="projectType"
          required
          value={projectType}
          onChange={(e) => setProjectType(e.target.value)}
          aria-invalid={Boolean(errors.projectType)}
          aria-describedby={errors.projectType ? "contact-type-error" : undefined}
          className={inputClass}
        >
          <option value="">Select a project type</option>
          {PROJECT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {errors.projectType && (
          <p id="contact-type-error" role="alert" className="mt-1.5 text-xs text-red-400">
            {errors.projectType}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-brief" className="block text-sm font-medium text-[var(--text-primary)]">
          Short brief <span className="text-[var(--brand-yellow)]">*</span>
        </label>
        <textarea
          id="contact-brief"
          name="brief"
          rows={4}
          required
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          placeholder="Tell us the format, approximate runtime, and what you want the edit to achieve."
          aria-invalid={Boolean(errors.brief)}
          aria-describedby={errors.brief ? "contact-brief-error" : undefined}
          className={inputClass}
        />
        {errors.brief && (
          <p id="contact-brief-error" role="alert" className="mt-1.5 text-xs text-red-400">
            {errors.brief}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div>
          <label htmlFor="contact-reference" className="block text-sm font-medium text-[var(--text-primary)]">
            Reference link <span className="text-xs font-normal text-[var(--text-muted)]">(optional)</span>
          </label>
          <input
            id="contact-reference"
            name="referenceUrl"
            type="url"
            placeholder="https://"
            value={referenceUrl}
            onChange={(e) => setReferenceUrl(e.target.value)}
            aria-invalid={Boolean(errors.referenceUrl)}
            aria-describedby={errors.referenceUrl ? "contact-reference-error" : undefined}
            className={inputClass}
          />
          {errors.referenceUrl && (
            <p id="contact-reference-error" role="alert" className="mt-1.5 text-xs text-red-400">
              {errors.referenceUrl}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-timeline" className="block text-sm font-medium text-[var(--text-primary)]">
            Timeline <span className="text-xs font-normal text-[var(--text-muted)]">(optional)</span>
          </label>
          <input
            id="contact-timeline"
            name="timeline"
            type="text"
            placeholder="e.g. Next month"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="contact-budget" className="block text-sm font-medium text-[var(--text-primary)]">
            Budget range <span className="text-xs font-normal text-[var(--text-muted)]">(optional)</span>
          </label>
          <input
            id="contact-budget"
            name="budget"
            type="text"
            placeholder="Optional estimate"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#F5F6F8] px-7 py-3 text-sm font-semibold text-[#040507] transition-colors hover:bg-white disabled:opacity-60 sm:w-auto"
        >
          {status === "submitting" ? "Checking brief..." : "Check brief"}
        </button>
      </div>

      <div aria-live="polite" className="min-h-5">
        {status === "validated" && serverMessage && (
          <p className="rounded-md border border-[var(--brand-yellow)]/40 bg-[var(--brand-yellow-soft)] px-4 py-3 text-sm text-[var(--text-primary)]">
            {serverMessage}
          </p>
        )}
        {status === "error" && serverMessage && (
          <p role="alert" className="rounded-md border border-red-500/40 bg-red-950/40 px-4 py-3 text-sm text-red-200">
            {serverMessage}
          </p>
        )}
      </div>
    </form>
  );
}
