import Link from 'next/link';
import { Globe, Mail, MapPin, MessageCircle, Phone, Share2 } from 'lucide-react';
import { districts, headOffice, HEAD_OFFICE_EMAIL } from '@brd-one/dealer-network';
import { BrdBadge } from '@/components/brand/brd-badge';
import { Container } from '@/components/ui/section';
import { LinkButton } from '@/components/ui/button';
import { CUSTOMER_CARE_NUMBER, TOLL_FREE_NUMBER } from '@/lib/nav';

const quickLinks = [
  { label: 'New Cars — ARENA & NEXA', href: '/new-cars' },
  { label: 'Pre-Owned — True Value & LUXE', href: '/pre-owned' },
  { label: 'Commercial Vehicles', href: '/commercial' },
  { label: 'Book a Service', href: '/book-a-service' },
  { label: 'Finance & Insurance', href: '/finance-insurance' },
  { label: 'About Us', href: '/about' },
];

const serviceLinks = [
  { label: 'Book a Service Appointment', href: '/book-a-service' },
  { label: 'Genuine Accessories', href: '/pre-owned#accessories' },
  { label: 'Car Insurance Renewal', href: '/finance-insurance#insurance' },
  { label: 'Smart Finance / EMI', href: '/finance-insurance#emi' },
  { label: 'Locate a Showroom', href: '/contact' },
];

export function SiteFooter() {
  return (
    <footer className="bg-navy text-white">
      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr_0.9fr_1fr]">
          <div>
            <BrdBadge className="h-14" />
            <p className="mt-5 max-w-xs text-sm leading-6 text-white/60">
              Royal Platinum Dealer of Maruti Suzuki India Limited, serving Thrissur, Ernakulam, and
              Palakkad districts since 2009 across {districts.length} districts.
            </p>
            <div className="mt-5 flex gap-3">
              {[Globe, Share2, MessageCircle].map((Icon, index) => (
                <span
                  key={index}
                  className="grid size-9 place-items-center rounded-full bg-white/10 text-white/80"
                >
                  <Icon className="size-4" />
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-white/50">Quick Links</p>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-white/50">Services & Parts</p>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-white/50">Head Office</p>
            <div className="mt-4 space-y-3 text-sm text-white/75">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-arena-red-light" />
                {headOffice.address}
              </p>
              <a href={`tel:${CUSTOMER_CARE_NUMBER.replace(/\s/g, '')}`} className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-arena-red-light" />
                {CUSTOMER_CARE_NUMBER}
              </a>
              <a href={`mailto:${HEAD_OFFICE_EMAIL}`} className="flex items-center gap-2">
                <Mail className="size-4 shrink-0 text-arena-red-light" />
                {HEAD_OFFICE_EMAIL}
              </a>
              <p className="pt-1 text-xs uppercase tracking-[0.14em] text-white/40">
                Toll-free {TOLL_FREE_NUMBER}
              </p>
            </div>
            <LinkButton href="/contact" variant="white" size="sm" className="mt-5">
              Find a Showroom
            </LinkButton>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10 py-6">
        <Container className="flex flex-col items-center justify-between gap-3 text-xs text-white/45 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} BRD Car World Limited. All rights reserved.</p>
          <p>Authorised Maruti Suzuki India Limited Dealer &middot; Privacy Policy &middot; Terms of Use</p>
        </Container>
      </div>
    </footer>
  );
}
