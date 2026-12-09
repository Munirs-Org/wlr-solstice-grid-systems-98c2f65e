import Link from "next/link";
import { siteConfig } from "../../site-config";

const areas = [
  ["Austin, TX", "/contact?area=austin"],
  ["West Lake Hills", "/contact?area=west-lake-hills"],
  ["Round Rock", "/contact?area=round-rock"],
  ["Cedar Park", "/contact?area=cedar-park"],
];

const columns = [
  { title: "Service Areas", links: [["All Service Areas", "/service-areas"], ...areas] },
  { title: "Company", links: [["Home", "/"], ["About", "/about"], ["Blog", "/blog"], ["Contact", "/contact"]] },
  { title: "Explore", links: [["Residential Solar Storage", "/residential-solar-storage"], ["Commercial Microgrids", "/commercial-microgrids"], ["Projects", "/projects"], ["Site Assessment", "/site-assessment"]] },
];

const linkStyle = "rounded-sm underline-offset-4 hover:text-[var(--color-primary)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]";
const headingStyle = "font-[family-name:var(--font-display)] text-base font-semibold";

type FooterProps = { theme?: string; variant?: string; className?: string };

export default function SiteFooter({ className = "" }: FooterProps = {}) {
  const contact = siteConfig.footer.contact;
  const configuredAreas = contact?.serviceAreas;
  const fallbackAreaText = areas.map(([label]) => label).join(" · ");
  const areaText = Array.isArray(configuredAreas) && configuredAreas.length > 0
    ? configuredAreas.join(" · ")
    : fallbackAreaText;
  const legal = siteConfig.footer.legal;
  const copyright = typeof legal === "string" && legal.startsWith("©")
    ? legal
    : "© 2026 Solstice Grid Systems. All rights reserved.";

  return (
    <footer className={`w-full border-t border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--foreground)] ${className}`}>
      <div className="mx-auto w-full max-w-7xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:flex lg:items-start lg:justify-between lg:gap-8">
          <div className="min-w-0 lg:max-w-[13rem]">
            <Link href="/" aria-label="Solstice Grid Systems" className={`inline-flex ${linkStyle}`}>
              <img src="/assets/brand/logo.png" alt="Solstice Grid Systems" loading="eager" decoding="sync" className="h-9 sm:h-10 w-auto max-w-[200px] object-contain" />
              <span className="sr-only">Solstice Grid Systems</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed">Architectural solar and battery storage designed around your property.</p>
          </div>

          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={title} className="min-w-0">
              <h2 className={headingStyle}>{title}</h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed">
                {links.map(([label, href]) => (
                  <li key={href}><Link href={href} className={linkStyle}>{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="min-w-0 lg:max-w-[13rem]">
            <h2 className={headingStyle}>Contact</h2>
            <address className="mt-4 space-y-3 break-words text-sm not-italic leading-relaxed">
              {contact?.phone && <p><a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`} className={`${linkStyle} whitespace-nowrap`}>{contact.phone}</a></p>}
              {contact?.email && <p><a href={`mailto:${contact.email}`} className={linkStyle}>{contact.email}</a></p>}
              {contact?.address && <p>{contact.address}</p>}
              {contact?.hours && <p>{contact.hours}</p>}
              <p>{areaText}</p>
              <p><Link href="/contact" className={linkStyle}>Use the contact form</Link></p>
            </address>
          </div>
        </div>
        <div className="mt-10 border-t border-[var(--color-border)] pt-6 text-sm leading-relaxed">
          <p>{copyright}</p>
        </div>
      </div>
    </footer>
  );
}
