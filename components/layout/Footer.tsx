import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";
import Container from "@/components/ui/Container";
import Logo from "./Logo";
import { Facebook, Instagram, Linkedin, Youtube } from "@/components/ui/BrandIcons";
import { whatsappLink } from "@/lib/utils";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "All Properties", href: "/properties" },
      { label: "Independent Houses", href: "/independent-houses" },
      { label: "Commercial", href: "/commercial" },
      { label: "Agricultural Land", href: "/agricultural-land" },
      { label: "Industrial Land", href: "/industrial-land" },
      { label: "Farmhouses", href: "/farmhouses" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Areas We Serve", href: "/areas" },
      { label: "Investment", href: "/investment" },
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Property Search", href: "/search" },
      { label: "EMI Calculator", href: "/tools/emi-calculator" },
      { label: "FAQ", href: "/faq" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
    ],
  },
];

const socials = [
  { icon: Instagram, href: site.social.instagram, label: "Instagram" },
  { icon: Facebook, href: site.social.facebook, label: "Facebook" },
  { icon: Youtube, href: site.social.youtube, label: "YouTube" },
  { icon: Linkedin, href: site.social.linkedin, label: "LinkedIn" },
].filter((s) => s.href);

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-charcoal text-[#e9e3d8]">
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <Container className="relative py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo invert />
            <p className="mt-5 text-sm leading-relaxed text-white/60">
              A premium real estate consultancy for Greater Noida — pairing verified inventory with
              honest, unhurried advice for buyers, NRIs and long-term investors.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-white/75 hover:text-gold">
                <Phone className="h-4 w-4 text-gold" /> {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-white/75 hover:text-gold">
                <Mail className="h-4 w-4 text-gold" /> {site.email}
              </a>
              <p className="flex items-start gap-3 text-white/75">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {site.address.line1}, {site.address.line2}, {site.address.city} — {site.address.pincode}
                </span>
              </p>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-white/65 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs text-white/45">
            <p>
              © {new Date().getFullYear()} {site.legalName}. All rights reserved.
            </p>
            {site.rera && (
              <p className="mt-1">
                RERA: {site.rera.number} · {site.rera.authority}
              </p>
            )}
          </div>
          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-gold hover:text-gold"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
            <a
              href={whatsappLink(site.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold hover:text-gold-soft"
            >
              WhatsApp Us →
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
