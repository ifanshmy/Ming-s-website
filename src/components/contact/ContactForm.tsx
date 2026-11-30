"use client";
import { useState } from "react";
import { site } from "@/content/site";

type Status = { kind: "idle" | "sending" | "sent" | "error"; message?: string };
type Errors = Partial<Record<"name" | "email" | "message", string>>;

const validate = (data: FormData): Errors => {
  const e: Errors = {};
  if (!String(data.get("name") ?? "").trim()) e.name = "Please add your name.";
  if (!/^\S+@\S+\.\S+$/.test(String(data.get("email") ?? "").trim())) e.email = "Please add a valid email address.";
  if (String(data.get("message") ?? "").trim().length < 10) e.message = "A message of at least 10 characters, please.";
  return e;
};

/**
 * Netlify Forms: the static form definition lives in public/__forms.html so
 * Netlify detects it at deploy time; this component posts to it with fetch.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) {
      (form.querySelector(`[name="${Object.keys(found)[0]}"]`) as HTMLElement | null)?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus({ kind: "sent", message: "Thank you! Your message is on its way. I'll reply soon." });
    } catch {
      setStatus({ kind: "error", message: "Sorry, that didn't send. Please email me directly instead." });
    }
  }

  const field =
    "mt-2 w-full rounded-2xl border border-on-dark/15 bg-on-dark/5 px-4 py-3.5 text-on-dark placeholder:text-on-dark-muted/60 transition-colors duration-150 ease-entrance focus-visible:border-accent-soft focus-visible:outline-none aria-[invalid=true]:border-accent-soft";
  const err = (k: keyof Errors) =>
    errors[k] ? (
      <span id={`${k}-error`} className="mt-2 block text-sm text-accent-soft">
        {errors[k]}
      </span>
    ) : null;

  return (
    <form name="contact" onSubmit={onSubmit} noValidate className="grid gap-5">
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden">
        <label>
          Don&apos;t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          Name
          <input name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
          {err("name")}
        </label>
        <label className="block text-sm font-semibold">
          Email
          <input name="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
          {err("email")}
        </label>
      </div>
      <label className="block text-sm font-semibold">
        Message
        <textarea name="message" rows={5} className={field} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} />
        {err("message")}
      </label>
      <div className="flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-accent-soft px-7 py-4 text-sm font-semibold text-foreground disabled:opacity-60"
        >
          <span className="absolute inset-0 origin-left scale-x-0 bg-on-dark transition-transform duration-[250ms] ease-plate group-hover:scale-x-100" aria-hidden />
          <span className="relative">{status.kind === "sending" ? "Sending…" : "Send message"}</span>
        </button>
        <p className="text-sm text-on-dark-muted">
          or email <a href={`mailto:${site.email}`} className="text-on-dark underline decoration-accent-soft underline-offset-4">{site.email}</a>
        </p>
      </div>
      <p role="status" aria-live="polite" className={status.kind === "error" ? "text-accent-soft" : "text-on-dark"}>
        {status.message}
      </p>
    </form>
  );
}
