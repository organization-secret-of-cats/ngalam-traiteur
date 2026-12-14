import { ArrowRight, ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";

import LOGO from "../assets/logo.png";
import { business, serviceDepartments } from "../config/site";
import { cityLandings, serviceLandings } from "../data/landings";
import { localePath, locales, type Locale } from "../i18n/config";
import type { Dictionary } from "../i18n/dictionaries";

interface FooterProps {
  lang: Locale;
  t: Dictionary["footer"];
  nav: Dictionary["nav"];
  callLabel: string;
  langPaths?: Record<Locale, string>;
}

export default function Footer({ lang, t, nav, callLabel, langPaths }: FooterProps) {
  const home = localePath(lang);
  const pagePath = (slug: string) => `${home === "/" ? "" : home}/${slug}`;
  const links = [
    { href: `${home}#services`, label: nav.services },
    { href: `${home}#plats`, label: nav.dishes },
    { href: `${home}#a-propos`, label: nav.about },
    { href: `${home}#zones`, label: nav.areas },
    { href: `${home}#faq`, label: nav.faq },
    { href: "#contact", label: nav.cta },
  ];

  return (
    <footer className="relative bg-ink text-cream/70">
      {/* Call-to-action banner overlapping the section above */}
      <div className="container-page relative -top-24 -mb-24">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-brand-500 px-7 py-10 text-white shadow-lift sm:px-12 sm:py-12">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 opacity-20"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1.2px, transparent 0)",
              backgroundSize: "20px 20px",
            }}
          />
          <div aria-hidden className="absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full bg-brand-300/50 blur-2xl" />
          <Image
            src={LOGO}
            alt=""
            width={220}
            height={220}
            className="absolute -bottom-12 -right-6 -z-10 hidden h-56 w-56 rotate-12 opacity-20 md:block"
          />

          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="font-display text-3xl font-semibold leading-tight sm:text-4xl">{t.ctaTitle}</p>
              <p className="mt-3 text-white/85">{t.ctaText}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-brand-700 shadow-soft transition hover:-translate-y-0.5"
              >
                {nav.cta}
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={business.phones[0].href}
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/60 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <Phone size={16} />
                {callLabel} · {business.phones[0].display}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container-page grid gap-12 pt-16 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.7fr_1fr_0.85fr_1.4fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image src={LOGO} alt="" width={48} height={48} className="h-12 w-12" />
            <span className="whitespace-nowrap font-display text-xl font-semibold text-cream">
              Ngalam <span className="italic text-brand-400">Traiteur</span>
            </span>
          </div>
          <p className="mt-5 max-w-xs leading-relaxed">{t.tagline}</p>
          <div className="mt-6 inline-flex rounded-full bg-white/5 p-1 text-xs font-bold ring-1 ring-white/10">
            {locales.map((l) => (
              <a
                key={l}
                href={langPaths?.[l] ?? localePath(l)}
                hrefLang={l}
                lang={l}
                aria-current={l === lang ? "true" : undefined}
                className={`rounded-full px-3 py-1 uppercase transition-colors ${
                  l === lang ? "bg-brand-500 text-white" : "text-cream/60 hover:text-cream"
                }`}
              >
                {l}
              </a>
            ))}
          </div>
        </div>

        <div>
          <FooterTitle>{t.navTitle}</FooterTitle>
          <ul className="space-y-2.5">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="group inline-flex items-center gap-2 transition-colors hover:text-brand-400">
                  <span className="h-px w-0 bg-brand-400 transition-all duration-300 group-hover:w-3" />
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <FooterTitle>{t.citiesTitle}</FooterTitle>
          <ul className="space-y-2.5">
            {cityLandings.map((l) => (
              <li key={l.id}>
                <a href={pagePath(l.slug[lang])} className="transition-colors hover:text-brand-400">
                  {l.content[lang].navLabel}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <FooterTitle>{t.servicesTitle}</FooterTitle>
          <ul className="space-y-2.5">
            {serviceLandings.map((l) => (
              <li key={l.id}>
                <a href={pagePath(l.slug[lang])} className="transition-colors hover:text-brand-400">
                  {l.content[lang].navLabel}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <FooterTitle>{t.contactTitle}</FooterTitle>
          <ul className="space-y-3.5 text-[15px]">
            {business.phones.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="flex items-center gap-3 transition-colors hover:text-brand-400">
                  <FooterIcon>
                    <Phone size={14} />
                  </FooterIcon>
                  {p.display}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${business.email}`} className="flex items-center gap-3 transition-colors hover:text-brand-400">
                <FooterIcon>
                  <Mail size={14} />
                </FooterIcon>
                <span className="text-sm [overflow-wrap:anywhere]">{business.email}</span>
              </a>
            </li>
            <li>
              <a
                href={business.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 transition-colors hover:text-brand-400"
              >
                <FooterIcon>
                  <MapPin size={14} />
                </FooterIcon>
                <address className="not-italic leading-snug">
                  {business.address.street}
                  <br />
                  {business.address.postalCode} {business.address.city}, {business.address.department}
                </address>
              </a>
            </li>
          </ul>
        </div>

      </div>

      <div className="container-page mt-14 border-t border-white/10 pt-10">
        <FooterTitle>{t.areasTitle}</FooterTitle>
        <ul className="flex flex-wrap gap-1.5">
          {serviceDepartments.map((d) => (
            <li key={d.code} className="rounded-full bg-white/5 px-3 py-1 text-xs text-cream/70 ring-1 ring-white/10">
              {d.name} ({d.code})
            </li>
          ))}
        </ul>
      </div>

      {/* Oversized outlined wordmark */}
      <div aria-hidden className="pointer-events-none mt-14 select-none overflow-hidden">
        <p
          className="text-center font-display text-[22vw] font-semibold italic leading-[0.8] text-transparent lg:text-[16rem]"
          style={{ WebkitTextStroke: "1px rgba(245, 158, 27, 0.22)" }}
        >
          Ngalam
        </p>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 pb-24 text-sm text-cream/45 sm:flex-row md:pb-6">
          <p>
            © {business.foundingYear} – {new Date().getFullYear()} {business.name}. {t.rights}
          </p>
          <a
            href="#accueil"
            className="group inline-flex items-center gap-2 rounded-full px-4 py-2 font-semibold text-cream/70 ring-1 ring-white/15 transition hover:bg-brand-500 hover:text-white hover:ring-brand-500"
          >
            {t.backToTop}
            <ArrowUp size={15} className="transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-semibold text-cream">
      <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
      {children}
    </h3>
  );
}

function FooterIcon({ children }: { children: React.ReactNode }) {
  return (
    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-500/15 text-brand-400">
      {children}
    </span>
  );
}
