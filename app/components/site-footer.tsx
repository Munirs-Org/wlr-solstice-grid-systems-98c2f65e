import Link from 'next/link';
import { siteConfig } from '../../site-config';

const columns = [
  { title: 'Service Areas', links: [
    ['All Service Areas', '/service-areas'],
    ['Austin, TX', '/contact?area=austin'],
    ['West Lake Hills', '/contact?area=west-lake-hills'],
    ['Round Rock', '/contact?area=round-rock'],
    ['Cedar Park', '/contact?area=cedar-park'],
  ] },
  { title: 'Company', links: [
    ['Home', '/'], ['About', '/about'], ['Blog', '/blog'], ['Contact', '/contact'],
  ] },
  { title: 'Explore', links: [
    ['Residential Solar Storage', '/residential-solar-storage'],
    ['Commercial Microgrids', '/commercial-microgrids'],
    ['Projects', '/projects'], ['Site Assessment', '/site-assessment'],
  ] },
] as const;

const linkClass = 'text-inherit hover:text-[var(--color-primary)] hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]';

type SiteFooterProps = { theme?: string; variant?: string; className?: string };

export default function SiteFooter({ className = '' }: SiteFooterProps = {}) {
  const contact = siteConfig.footer.contact;
  const areas = contact?.serviceAreas;
  const coverage = (Array.isArray(areas) ? areas.join(', ') : areas) || 'Austin, TX, West Lake Hills, Round Rock, Cedar Park';

  return (
    <footer className={`w-full border-t border-[var(--color-border,#2e3238)] bg-[var(--color-surface,#171b20)] text-[#edf1f5] [font-family:var(--font-body)] ${className}`}>
      <div className="mx-auto w-full max-w-7xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:flex lg:items-start lg:justify-between lg:gap-8">
          <div className="min-w-0 max-w-[15rem]">
            <Link href="/" aria-label="Solstice Grid Systems" className={`inline-flex ${linkClass}`}>
              <img src="/assets/brand/logo.png" alt="Solstice Grid Systems" loading="eager" decoding="sync" className="h-9 sm:h-10 w-auto max-w-[200px] object-contain" />
              <span className="sr-only">Solstice Grid Systems</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-inherit">Architectural solar and battery storage designed around your property.</p>
          </div>
          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={title} className="min-w-0">
              <h2 className="mb-4 font-semibold text-inherit [font-family:var(--font-display)]">{title}</h2>
              <ul className="space-y-3 text-sm">
                {links.map(([label, href]) => <li key={href}><Link href={href} className={linkClass}>{label}</Link></li>)}
              </ul>
            </nav>
          ))}
          <div className="min-w-0 lg:max-w-[13rem]">
            <h2 className="mb-4 font-semibold text-inherit [font-family:var(--font-display)]">Contact</h2>
            <ul className="space-y-3 break-words text-sm leading-relaxed">
              {contact?.phone && <li><a href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`} className={`${linkClass} whitespace-nowrap`}>{contact.phone}</a></li>}
              {contact?.email && <li><a href={`mailto:${contact.email}`} className={linkClass}>{contact.email}</a></li>}
              {contact?.address && <li>{contact.address}</li>}
              {contact?.hours && <li>{contact.hours}</li>}
              <li><Link href="/contact" className={linkClass}>Contact form</Link></li>
              <li>{coverage}</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-[var(--color-border,#2e3238)] pt-6 text-sm">
          <p className="text-inherit">© 2026 Solstice Grid Systems. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
