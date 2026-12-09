"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { siteConfig } from "../../site-config";

const links = [
  ["Blog", "/blog"],
  ["About", "/about"],
  ["Residential Solar Storage", "/residential-solar-storage"],
  ["Commercial Microgrids", "/commercial-microgrids"],
  ["Projects", "/projects"],
  ["Site Assessment", "/site-assessment"],
  ["Contact", "/contact"],
] as const;
const brand = "Solstice Grid Systems";
const ctaLabel = "Book a Site Assessment";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]";

type Props = { theme?: string; variant?: string; className?: string };

export default function SiteHeader({ theme, variant, className = "" }: Props = {}) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  return (
    <header data-theme={theme} data-variant={variant} className={`sticky top-0 z-50 isolate [transform:translateZ(0)] border-b border-[var(--color-border,#2e3238)] bg-[var(--color-background,#101317)] text-[var(--color-neutral-dark,#edf1f5)] [font-family:var(--font-body,'Work_Sans'),sans-serif] ${className}`} onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className="mx-auto flex min-h-20 max-w-[1440px] items-center justify-between gap-4 px-6 lg:px-10 2xl:px-14">
        <Link href="/" aria-label={brand} onClick={() => setOpen(false)} className={`shrink-0 ${focus}`}>
          <img src={siteConfig.header.logoImageSrc || "/assets/brand/logo.png"} alt={brand} loading="eager" decoding="sync" className="h-9 sm:h-10 w-auto max-w-[200px] object-contain max-[480px]:max-w-[120px]" />
          <span className="sr-only">{brand}</span>
        </Link>
        <nav aria-label="Primary" className="min-w-0">
          <div className="flex items-center gap-1.5 sm:gap-3">
            <button ref={toggle} type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="site-primary-navigation" onClick={() => setOpen(!open)} className={`grid size-11 place-items-center rounded min-[1100px]:hidden ${focus}`}>
              {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
          <div id="site-primary-navigation" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] flex-col items-center justify-center gap-y-1.5 overflow-y-auto border-b border-[var(--color-border,#2e3238)] bg-[var(--color-background,#101317)] px-6 py-4 min-[1100px]:static min-[1100px]:flex min-[1100px]:flex-row min-[1100px]:flex-wrap min-[1100px]:items-center min-[1100px]:gap-x-5 min-[1100px]:overflow-visible min-[1100px]:border-0 min-[1100px]:bg-transparent min-[1100px]:p-0`}>
            {links.map(([label, href]) => (
              <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)} className={`w-full whitespace-nowrap rounded px-2 py-2.5 text-sm hover:text-[var(--primary)] aria-[current=page]:text-[var(--primary)] min-[1100px]:w-auto min-[1100px]:p-0 ${focus}`}>
                {label}
              </Link>
            ))}
          </div>
        </nav>
        <button type="button" onClick={() => {
          setOpen(false);
          window.dispatchEvent(new CustomEvent("wlr:open-quote", { detail: { mode: "book", ctaLabel } }));
        }} className={`min-h-11 rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] shrink-0 whitespace-nowrap px-2.5 text-xs font-semibold hover:brightness-95 sm:px-5 sm:text-sm ${focus}`}>
          {ctaLabel}
        </button>
      </div>
    </header>
  );
}
