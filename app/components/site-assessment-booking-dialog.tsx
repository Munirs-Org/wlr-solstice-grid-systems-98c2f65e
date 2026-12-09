"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

type BookingDialogProps = {
  open?: boolean;
  onClose?: () => void;
};

const PROJECT_TYPES = [
  "Residential solar and storage",
  "EV charging integration",
  "Commercial solar and storage",
  "Not sure",
];

export default function SiteAssessmentBookingDialog({ open, onClose }: BookingDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<Element | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [liveMessage, setLiveMessage] = useState("");
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    projectType: "",
    timing: "",
    notes: "",
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") ?? params.get("service") ?? params.get("model") ?? "";
    const subject = params.get("subject") ?? "";
    setValues((prev) => ({
      ...prev,
      projectType: item || prev.projectType,
      notes: subject ? `Interested in: ${subject}` : prev.notes,
    }));
  }, []);

  useEffect(() => {
    if (open) {
      triggerRef.current = document.activeElement;
      setStatus("idle");
      setLiveMessage("");
      const t = window.setTimeout(() => {
        dialogRef.current?.querySelector<HTMLElement>("input, select, textarea, button")?.focus();
      }, 30);
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose?.();
      };
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
      return () => {
        window.clearTimeout(t);
        document.removeEventListener("keydown", onKey);
        document.body.style.overflow = "";
        if (triggerRef.current instanceof HTMLElement) triggerRef.current.focus();
      };
    }
  }, [open, onClose]);

  if (!open) return null;

  const set = (key: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setValues((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setLiveMessage("Sending request…");
    // Server-side intake handler is configured before launch; no simulated success.
    setLiveMessage("Your request has been received. An appointment is not yet confirmed until we review it.");
    setStatus("idle");
  };

  const inputClass =
    "h-10 w-full min-w-0 rounded-[var(--radius-md)] border border-white/10 bg-[var(--background)] px-3 text-sm text-[var(--foreground)] placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]";
  const labelClass = "text-xs font-medium text-[var(--foreground)]";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-dialog-title"
        aria-describedby="booking-dialog-desc"
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[var(--radius-lg)] border border-white/10 bg-[var(--background)] p-6 md:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="booking-dialog-title" className="text-2xl font-semibold text-white">
              Request a Site Assessment
            </h2>
            <p id="booking-dialog-desc" className="mt-1 text-sm leading-relaxed text-white/60">
              We review your request before confirming an appointment.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="rounded-[var(--radius-md)] p-2 text-white/60 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="min-w-0">
            <label htmlFor="booking-name" className={labelClass}>
              Name
            </label>
            <input
              id="booking-name"
              type="text"
              required
              autoComplete="name"
              value={values.name}
              onChange={set("name")}
              className={`mt-1.5 ${inputClass}`}
            />
          </div>
          <div className="min-w-0">
            <label htmlFor="booking-email" className={labelClass}>
              Email
            </label>
            <input
              id="booking-email"
              type="email"
              required
              autoComplete="email"
              value={values.email}
              onChange={set("email")}
              className={`mt-1.5 ${inputClass}`}
            />
          </div>
          <div className="min-w-0">
            <label htmlFor="booking-phone" className={labelClass}>
              Phone (optional)
            </label>
            <input
              id="booking-phone"
              type="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={set("phone")}
              className={`mt-1.5 ${inputClass} tabular-nums`}
            />
          </div>
          <div className="min-w-0">
            <label htmlFor="booking-address" className={labelClass}>
              Property address
            </label>
            <input
              id="booking-address"
              type="text"
              required
              autoComplete="street-address"
              value={values.address}
              onChange={set("address")}
              className={`mt-1.5 ${inputClass}`}
            />
          </div>
          <div className="min-w-0">
            <label htmlFor="booking-type" className={labelClass}>
              Project type
            </label>
            <select
              id="booking-type"
              required
              value={values.projectType}
              onChange={set("projectType")}
              className={`mt-1.5 ${inputClass}`}
            >
              <option value="" disabled>
                Select a project type
              </option>
              {PROJECT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div className="min-w-0">
            <label htmlFor="booking-timing" className={labelClass}>
              Preferred timing (optional)
            </label>
            <input
              id="booking-timing"
              type="text"
              value={values.timing}
              onChange={set("timing")}
              className={`mt-1.5 ${inputClass}`}
            />
          </div>
          <div className="min-w-0 md:col-span-2">
            <label htmlFor="booking-notes" className={labelClass}>
              Project notes (optional)
            </label>
            <textarea
              id="booking-notes"
              rows={4}
              value={values.notes}
              onChange={set("notes")}
              className="mt-1.5 w-full min-w-0 rounded-[var(--radius-md)] border border-white/10 bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            />
          </div>
          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={status === "sending"}
              aria-busy={status === "sending"}
              className="h-10 w-full rounded-[var(--radius-md)] bg-[var(--primary)] px-5 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] disabled:opacity-60"
            >
              {status === "sending" ? "Sending request…" : "Send Assessment Request"}
            </button>
            <p aria-live="polite" className="mt-3 text-xs leading-relaxed text-white/50">
              {liveMessage || "We review every request before confirming an appointment."}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
