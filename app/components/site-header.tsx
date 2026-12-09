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
const ctaLabel = "Book a Site Assessment";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]";

type Props = { theme?: string; variant?: string; className?: string };

export default function SiteHeader({ theme, variant, className = "" }: Props = {}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header data-theme={theme} data-variant={variant} className={`sticky top-0 z-50 isolate [transform:translateZ(0)] border-b border-[var(--color-border)] bg-[var(--color-background)] text-[var(--foreground)] [font-family:var(--font-body),sans-serif] ${className}`} onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className="mx-auto flex min-h-20 max-w-[1440px] items-center justify-between gap-4 px-6 xl:px-10">
        <Link href="/" aria-label="Solstice Grid Systems" onClick={() => setOpen(false)} className={`shrink-0 ${focus}`}>
          <img src={siteConfig.header.logoImageSrc || "/assets/brand/logo.png"} alt="Solstice Grid Systems" loading="eager" decoding="sync" className="h-9 sm:h-10 w-auto max-w-[200px] object-contain" />
          <span className="sr-only">Solstice Grid Systems</span>
        </Link>
        <nav id="site-primary-nav" aria-label="Primary navigation" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] flex-col items-stretch gap-1 overflow-y-auto border-b border-[var(--color-border)] bg-[var(--color-background)] px-6 py-4 min-[1100px]:static min-[1100px]:flex min-[1100px]:max-h-none min-[1100px]:min-w-0 min-[1100px]:flex-1 min-[1100px]:flex-row min-[1100px]:flex-wrap min-[1100px]:items-center min-[1100px]:justify-center min-[1100px]:gap-x-5 min-[1100px]:gap-y-1.5 min-[1100px]:overflow-visible min-[1100px]:border-0 min-[1100px]:bg-transparent min-[1100px]:p-0`}>
          {links.map(([label, href]) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)} className={`whitespace-nowrap rounded-sm py-2.5 text-base hover:text-[var(--primary)] min-[1100px]:py-1 min-[1100px]:text-sm ${pathname === href ? "text-[var(--primary)]" : ""} ${focus}`}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" className={`bg-[var(--primary)] text-[var(--primary-foreground)] shrink-0 whitespace-nowrap rounded-full px-3 py-3 text-xs font-semibold hover:brightness-110 md:px-5 md:text-sm ${focus}`} onClick={() => {
            setOpen(false);
            window.dispatchEvent(new CustomEvent("wlr:open-quote", { detail: { mode: "book", ctaLabel } }));
          }}>{ctaLabel}</button>
          <nav aria-label="Mobile navigation" className="min-[1100px]:hidden">
            <button ref={toggle} type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="site-primary-nav" onClick={() => setOpen(!open)} className={`inline-flex size-11 items-center justify-center rounded-md ${focus}`}>
              {open ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
