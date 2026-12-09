"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

const PROJECT_TYPES = [
  "Residential solar and storage",
  "EV charging integration",
  "Commercial solar and storage",
  "Not sure",
];

export default function SiteAssessmentBookingDialog() {
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const firstFieldRef = useRef<HTMLInputElement | null>(null);

  const openDialog = useCallback(() => {
    triggerRef.current = document.activeElement as HTMLButtonElement;
    setOpen(true);
  }, []);

  const closeDialog = useCallback(() => {
    setOpen(false);
    setStatus("");
    setErrors({});
    if (triggerRef.current) triggerRef.current.focus();
  }, []);

  useEffect(() => {
    const handler = () => openDialog();
    window.addEventListener("wlr:open-quote", handler);
    return () => window.removeEventListener("wlr:open-quote", handler);
  }, [openDialog]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDialog();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    firstFieldRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, closeDialog]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const subject = params.get("subject") || params.get("service") || params.get("item") || params.get("model");
    if (subject) {
      const notes = document.getElementById("booking-notes") as HTMLTextAreaElement | null;
      if (notes && !notes.value) notes.value = `Interested in: ${subject}`;
    }
  }, [open]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const nextErrors: Record<string, string> = {};
    if (!String(data.get("name") || "").trim()) nextErrors.name = "Please enter your name.";
    if (!String(data.get("email") || "").trim()) nextErrors.email = "Please enter your email address.";
    if (!String(data.get("address") || "").trim()) nextErrors.address = "Please enter the property address.";
    if (!String(data.get("projectType") || "").trim()) nextErrors.projectType = "Please choose a project type.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = form.querySelector<HTMLElement>("[aria-invalid='true']");
      firstInvalid?.focus();
      return;
    }
    setSending(true);
    setStatus("");
    window.setTimeout(() => {
      setSending(false);
      setStatus("Request received. Your appointment is not yet confirmed; we will follow up to schedule.");
      form.reset();
    }, 600);
  }

  return (
    <section
      id="assessment-booking-dialog"
      aria-labelledby="assessment-booking-dialog-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-6 md:py-8"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-widest text-[var(--primary)]">Booking</p>
          <h2 id="assessment-booking-dialog-heading" className="mt-2 text-2xl font-semibold text-white">
            Request a Site Assessment
          </h2>
          <p className="mt-2 text-sm font-normal leading-relaxed text-[var(--muted-foreground)]">
            We review your request before confirming an appointment.
          </p>
          <button
            type="button"
            onClick={openDialog}
            className="mt-5 inline-flex h-10 items-center rounded-[var(--radius-md)] bg-[var(--primary)] px-5 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            Request a Site Assessment
          </button>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-4 md:p-8"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeDialog();
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-dialog-title"
            aria-describedby="booking-dialog-description"
            className="relative my-8 w-full max-w-3xl rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8"
          >
            <button
              type="button"
              onClick={closeDialog}
              aria-label="Close booking dialog"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)] text-[var(--foreground)] transition-colors hover:bg-[var(--surface-alt)] focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <h3 id="booking-dialog-title" className="text-2xl font-semibold text-white">
              Request a Site Assessment
            </h3>
            <p id="booking-dialog-description" className="mt-2 text-sm font-normal leading-relaxed text-[var(--muted-foreground)]">
              We review your request before confirming an appointment.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="min-w-0">
                  <label htmlFor="booking-name" className="text-xs font-medium text-[var(--foreground)]">
                    Full name
                  </label>
                  <input
                    id="booking-name"
                    name="name"
                    ref={firstFieldRef}
                    type="text"
                    autoComplete="name"
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "booking-name-error" : undefined}
                    className="mt-1.5 h-10 w-full rounded-[var(--radius-md)] border border-white/10 bg-[var(--background)] px-3 text-sm text-[var(--foreground)] focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  />
                  {errors.name && (
                    <p id="booking-name-error" className="mt-1 text-xs text-[var(--primary)]">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div className="min-w-0">
                  <label htmlFor="booking-email" className="text-xs font-medium text-[var(--foreground)]">
                    Email
                  </label>
                  <input
                    id="booking-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "booking-email-error" : undefined}
                    className="mt-1.5 h-10 w-full rounded-[var(--radius-md)] border border-white/10 bg-[var(--background)] px-3 text-sm text-[var(--foreground)] focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  />
                  {errors.email && (
                    <p id="booking-email-error" className="mt-1 text-xs text-[var(--primary)]">
                      {errors.email}
                    </p>
                  )}
                </div>
                <div className="min-w-0">
                  <label htmlFor="booking-phone" className="text-xs font-medium text-[var(--foreground)]">
                    Phone (optional)
                  </label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    className="mt-1.5 h-10 w-full rounded-[var(--radius-md)] border border-white/10 bg-[var(--background)] px-3 text-sm tabular-nums text-[var(--foreground)] focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  />
                </div>
                <div className="min-w-0">
                  <label htmlFor="booking-timing" className="text-xs font-medium text-[var(--foreground)]">
                    Preferred timing (optional)
                  </label>
                  <input
                    id="booking-timing"
                    name="timing"
                    type="text"
                    className="mt-1.5 h-10 w-full rounded-[var(--radius-md)] border border-white/10 bg-[var(--background)] px-3 text-sm text-[var(--foreground)] focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  />
                </div>
                <div className="min-w-0 md:col-span-2">
                  <label htmlFor="booking-address" className="text-xs font-medium text-[var(--foreground)]">
                    Property address
                  </label>
                  <input
                    id="booking-address"
                    name="address"
                    type="text"
                    autoComplete="street-address"
                    required
                    aria-invalid={Boolean(errors.address)}
                    aria-describedby={errors.address ? "booking-address-error" : undefined}
                    className="mt-1.5 h-10 w-full rounded-[var(--radius-md)] border border-white/10 bg-[var(--background)] px-3 text-sm text-[var(--foreground)] focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  />
                  {errors.address && (
                    <p id="booking-address-error" className="mt-1 text-xs text-[var(--primary)]">
                      {errors.address}
                    </p>
                  )}
                </div>
                <div className="min-w-0 md:col-span-2">
                  <label htmlFor="booking-project-type" className="text-xs font-medium text-[var(--foreground)]">
                    Project type
                  </label>
                  <select
                    id="booking-project-type"
                    name="projectType"
                    required
                    defaultValue=""
                    aria-invalid={Boolean(errors.projectType)}
                    aria-describedby={errors.projectType ? "booking-project-type-error" : undefined}
                    className="mt-1.5 h-10 w-full rounded-[var(--radius-md)] border border-white/10 bg-[var(--background)] px-3 text-sm text-[var(--foreground)] focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  >
                    <option value="" disabled>
                      Select a project type
                    </option>
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.projectType && (
                    <p id="booking-project-type-error" className="mt-1 text-xs text-[var(--primary)]">
                      {errors.projectType}
                    </p>
                  )}
                </div>
                <div className="min-w-0 md:col-span-2">
                  <label htmlFor="booking-notes" className="text-xs font-medium text-[var(--foreground)]">
                    Project notes (optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    name="notes"
                    rows={4}
                    className="mt-1.5 w-full rounded-[var(--radius-md)] border border-white/10 bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={sending}
                aria-busy={sending}
                className="h-10 w-full rounded-[var(--radius-md)] bg-[var(--primary)] px-5 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)] disabled:opacity-70"
              >
                {sending ? "Sending request…" : "Send Assessment Request"}
              </button>

              <p aria-live="polite" className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                {status || "We review every request before confirming an appointment."}
              </p>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
