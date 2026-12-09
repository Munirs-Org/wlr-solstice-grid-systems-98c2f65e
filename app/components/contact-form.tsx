"use client";

import { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const projectTypes = [
  "Architectural solar array",
  "Whole-home battery storage",
  "EV charger integration",
  "Commercial solar and storage",
  "Maintenance and monitoring",
];

const propertyTypes = ["Residential", "Commercial"];

const asidePoints = [
  "Your city and property type",
  "Whether you\u2019re exploring options or planning an installation",
  "Any equipment or spaces that need backup power",
];

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [prefill, setPrefill] = useState({ subject: "", message: "" });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const subject =
      params.get("subject") ||
      params.get("item") ||
      params.get("service") ||
      params.get("model") ||
      params.get("order") ||
      "";
    const message = params.get("message") || "";
    setPrefill({ subject, message });
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    // Connect a verified inquiry delivery integration before release.
    await new Promise((resolve) => setTimeout(resolve, 600));
    setStatus("sent");
  }

  const fieldClasses =
    "h-10 w-full rounded-[var(--radius-md)] border border-white/10 bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60";

  return (
    <section
      id="direct-inquiry"
      aria-labelledby="direct-inquiry-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-sm font-medium text-primary">Inquiry</p>
        <h2
          id="direct-inquiry-heading"
          className="mt-2 text-2xl font-semibold text-foreground md:text-3xl"
        >
          Contact Solstice Grid Systems Directly
        </h2>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground">
          Send a question about a residential or commercial project.
        </p>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          <form
            onSubmit={handleSubmit}
            aria-busy={status === "sending"}
            className="min-w-0 rounded-[var(--radius-lg)] border border-border bg-card p-6 md:p-8"
            noValidate={false}
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="min-w-0 space-y-1.5">
                <Label htmlFor="contact-name" className="text-xs font-medium text-foreground">
                  Name
                </Label>
                <Input
                  id="contact-name"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  className="h-10 rounded-[var(--radius-md)] border-white/10 bg-background text-foreground"
                />
              </div>
              <div className="min-w-0 space-y-1.5">
                <Label htmlFor="contact-email" className="text-xs font-medium text-foreground">
                  Email
                </Label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="h-10 rounded-[var(--radius-md)] border-white/10 bg-background text-foreground"
                />
              </div>
              <div className="min-w-0 space-y-1.5">
                <Label htmlFor="contact-project-type" className="text-xs font-medium text-foreground">
                  Project type <span className="text-muted-foreground">(optional)</span>
                </Label>
                <select
                  id="contact-project-type"
                  name="projectType"
                  defaultValue=""
                  className={fieldClasses}
                >
                  <option value="">Select a project type</option>
                  {projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              <div className="min-w-0 space-y-1.5">
                <Label htmlFor="contact-property-type" className="text-xs font-medium text-foreground">
                  Property type <span className="text-muted-foreground">(optional)</span>
                </Label>
                <select
                  id="contact-property-type"
                  name="propertyType"
                  defaultValue=""
                  className={fieldClasses}
                >
                  <option value="">Select a property type</option>
                  {propertyTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              <div className="min-w-0 space-y-1.5 md:col-span-2">
                <Label htmlFor="contact-message" className="text-xs font-medium text-foreground">
                  Message
                </Label>
                <Textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={prefill.message}
                  placeholder="Tell us about your property, your goals, and anything that needs backup power."
                  className="min-h-[120px] w-full rounded-[var(--radius-md)] border-white/10 bg-background text-foreground"
                  onChange={(event: React.ChangeEvent<HTMLTextAreaElement>) =>
                    setPrefill((prev) => ({ ...prev, message: event.target.value }))
                  }
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button
                type="submit"
                variant="default"
                disabled={status === "sending"}
                className="h-10 whitespace-nowrap rounded-[var(--radius-md)] px-5 font-medium"
              >
                {status === "sending" ? "Sending\u2026" : "Send inquiry"}
              </Button>
              {status === "sent" ? (
                <p role="status" aria-live="polite" className="text-sm text-muted-foreground">
                  Thank you. Your inquiry has been received.
                </p>
              ) : null}
            </div>
          </form>

          <aside className="min-w-0 rounded-[var(--radius-lg)] border border-border bg-card p-6 md:p-8">
            <h3 className="text-lg font-semibold text-foreground">Useful details</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Including a few specifics helps us respond with the right next step.
            </p>
            <ul className="mt-5 space-y-3">
              {asidePoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-foreground">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary"
                  />
                  <span className="min-w-0">{point}</span>
                </li>
              ))}
            </ul>
            {prefill.subject ? (
              <p className="mt-6 rounded-[var(--radius-md)] border border-white/10 bg-background p-3 text-sm text-muted-foreground">
                Referencing: <span className="text-foreground">{prefill.subject}</span>
              </p>
            ) : null}
          </aside>
        </div>
      </div>
    </section>
  );
}
