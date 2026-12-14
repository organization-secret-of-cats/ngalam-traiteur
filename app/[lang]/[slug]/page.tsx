import type { Metadata } from "next";
import { notFound } from "next/navigation";

import CallButton from "@/src/components/CallButton";
import ContactSection from "@/src/components/ContactSection";
import Faq from "@/src/components/Faq";
import Footer from "@/src/components/Footer";
import Header from "@/src/components/Header";
import LandingBody from "@/src/components/landing/LandingBody";
import LandingGallery from "@/src/components/landing/LandingGallery";
import LandingHero from "@/src/components/landing/LandingHero";
import RelatedLinks from "@/src/components/landing/RelatedLinks";
import Process from "@/src/components/Process";
import Services from "@/src/components/Services";
import { SITE_URL } from "@/src/config/site";
import { findLanding, landings, type Landing } from "@/src/data/landings";
import { isLocale, localePath, locales, type Locale } from "@/src/i18n/config";
import { getDictionary } from "@/src/i18n/dictionaries";
import {
  JsonLd,
  breadcrumbNode,
  businessNode,
  faqNode,
  homeUrl,
  landingServiceNode,
} from "@/src/seo/jsonLd";
import { pageMetadata } from "@/src/seo/metadata";

type Params = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { lang: string } }) {
  const lang = params.lang as Locale;
  return landings.map((l) => ({ slug: l.slug[lang] }));
}

function pathsFor(landing: Landing): Record<Locale, string> {
  return Object.fromEntries(
    locales.map((l) => {
      const home = localePath(l);
      return [l, `${home === "/" ? "" : home}/${landing.slug[l]}`];
    }),
  ) as Record<Locale, string>;
}

async function resolve(params: Params["params"]) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return null;
  const landing = findLanding(lang, slug);
  return landing ? { lang, landing } : null;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const found = await resolve(params);
  if (!found) return {};
  const { lang, landing } = found;
  const c = landing.content[lang];
  return pageMetadata({
    locale: lang,
    title: c.title,
    description: c.description,
    paths: pathsFor(landing),
    image: { url: `/photos/1/${landing.image}`, alt: c.h1 },
  });
}

export default async function LandingPage({ params }: Params) {
  const found = await resolve(params);
  if (!found) notFound();
  const { lang, landing } = found;

  const t = getDictionary(lang);
  const c = landing.content[lang];
  const paths = pathsFor(landing);
  const pageUrl = `${SITE_URL}${paths[lang]}`;

  return (
    <>
      <Header lang={lang} t={t.nav} langPaths={paths} />
      <main>
        <LandingHero
          landing={landing}
          lang={lang}
          homeLabel={t.landing.home}
          cta={t.nav.cta}
          callLabel={t.call}
        />
        <LandingBody content={c} whyTitle={t.landing.whyTitle} />
        <Services lang={lang} t={t.services} />
        <LandingGallery landing={landing} lang={lang} t={t} />
        <Process t={t.process} cta={t.nav.cta} />
        <Faq t={{ eyebrow: c.eyebrow, title: t.landing.faqTitle, items: c.faq }} callLabel={t.call} />
        <RelatedLinks current={landing} lang={lang} t={t.landing} />
        <ContactSection lang={lang} t={t.contact} />
      </main>
      <Footer lang={lang} t={t.footer} nav={t.nav} callLabel={t.call} langPaths={paths} />
      <CallButton label={t.call} />
      <JsonLd
        nodes={[
          businessNode(lang),
          landingServiceNode(landing, lang, pageUrl),
          faqNode(pageUrl, lang, c.faq),
          breadcrumbNode([
            { name: t.landing.home, url: homeUrl(lang) },
            { name: c.h1, url: pageUrl },
          ]),
        ]}
      />
    </>
  );
}
