"use client";

import { useEffect, useRef, useState } from "react";

const projectTypes = [
  "Architectural solar array",
  "Whole-home battery storage",
  "EV charger integration",
  "Commercial solar and storage",
  "Maintenance and monitoring",
];

const propertyTypes = [
  "Single-family home",
  "Multi-family property",
  "Commercial building",
  "Other",
];

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") || params.get("service") || params.get("model");
    const subject = params.get("subject");
    if (item) {
      const match = projectTypes.find(
        (t) => t.toLowerCase() === item.toLowerCase()
      );
      if (match) setProjectType(match);
      else if (!subject) setMessage(`I'm interested in ${item}.`);
    }
    if (subject) {
      setMessage((m) => m || subject);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError("");
    try {
      await new Promise((resolve) => setTimeout(resolve, 600));
      setStatus("sent");
      setName("");
      setEmail("");
      setProjectType("");
      setPropertyType("");
      setMessage("");
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again.");
    }
  }

  return (
    <section
      id="direct-inquiry"
      aria-labelledby="direct-inquiry-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <h2
            id="direct-inquiry-heading"
            className="text-2xl font-semibold text-white md:text-3xl"
          >
            Contact Solstice Grid Systems Directly
          </h2>
          <p className="mt-3 text-base text-[#a7b0ba]">
            Send a question about a residential or commercial project.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            aria-busy={status === "sending"}
            noValidate={false}
            className="min-w-0 rounded-[var(--radius-lg,14px)] border border-[#2e3238] bg-[#171b20] p-6 md:p-8"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="min-w-0">
                <label
                  htmlFor="cf-name"
                  className="mb-1.5 block text-xs font-medium text-[#edf1f5]"
                >
                  Name
                </label>
                <input
                  id="cf-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="h-10 w-full min-w-0 rounded-[var(--radius-md,10px)] border border-white/10 bg-[#101317] px-3 text-sm text-[#edf1f5] placeholder:text-[#6b7480] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2a33c]"
                />
              </div>
              <div className="min-w-0">
                <label
                  htmlFor="cf-email"
                  className="mb-1.5 block text-xs font-medium text-[#edf1f5]"
                >
                  Email
                </label>
                <input
                  id="cf-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="h-10 w-full min-w-0 rounded-[var(--radius-md,10px)] border border-white/10 bg-[#101317] px-3 text-sm text-[#edf1f5] placeholder:text-[#6b7480] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2a33c]"
                />
              </div>
              <div className="min-w-0">
                <label
                  htmlFor="cf-project-type"
                  className="mb-1.5 block text-xs font-medium text-[#edf1f5]"
                >
                  Project type <span className="text-neutral-200">(optional)</span>
                </label>
                <select
                  id="cf-project-type"
                  name="projectType"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="h-10 w-full min-w-0 rounded-[var(--radius-md,10px)] border border-white/10 bg-[#101317] px-3 text-sm text-[#edf1f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2a33c]"
                >
                  <option value="">Select a project type</option>
                  {projectTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div className="min-w-0">
                <label
                  htmlFor="cf-property-type"
                  className="mb-1.5 block text-xs font-medium text-[#edf1f5]"
                >
                  Property type <span className="text-neutral-200">(optional)</span>
                </label>
                <select
                  id="cf-property-type"
                  name="propertyType"
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="h-10 w-full min-w-0 rounded-[var(--radius-md,10px)] border border-white/10 bg-[#101317] px-3 text-sm text-[#edf1f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2a33c]"
                >
                  <option value="">Select a property type</option>
                  {propertyTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div className="min-w-0 md:col-span-2">
                <label
                  htmlFor="cf-message"
                  className="mb-1.5 block text-xs font-medium text-[#edf1f5]"
                >
                  Message
                </label>
                <textarea
                  id="cf-message"
                  name="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your property and what you're planning."
                  className="w-full min-w-0 rounded-[var(--radius-md,10px)] border border-white/10 bg-[#101317] px-3 py-2.5 text-sm text-[#edf1f5] placeholder:text-[#6b7480] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2a33c]"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md,10px)] bg-[#f2a33c] px-5 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[#f2a33c]/90 disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send Message"}
              </button>
              <p aria-live="polite" className="min-w-0 text-sm text-[#a7b0ba]">
                {status === "sent" && "Thanks. Your message has been received."}
                {status === "error" && error}
              </p>
            </div>
          </form>

          <aside className="min-w-0 rounded-[var(--radius-lg,14px)] border border-[#2e3238] bg-[#171b20] p-6 md:p-8">
            <h3 className="text-lg font-semibold text-white">
              Useful details to include
            </h3>
            <ul className="mt-5 space-y-4">
              {[
                "Your city and property type",
                "Whether you're exploring options or planning an installation",
                "Any equipment or spaces that need backup power",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f2a33c]"
                  />
                  <span className="text-sm leading-relaxed text-[#a7b0ba]">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
