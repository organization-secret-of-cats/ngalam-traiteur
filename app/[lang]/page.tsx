import type { Metadata } from "next";

import AboutSection from "@/src/components/AboutSection";
import Areas from "@/src/components/Areas";
import CallButton from "@/src/components/CallButton";
import ContactSection from "@/src/components/ContactSection";
import DishesSection from "@/src/components/DishesSection";
import Faq from "@/src/components/Faq";
import Footer from "@/src/components/Footer";
import Header from "@/src/components/Header";
import Hero from "@/src/components/Hero";
import Marquee from "@/src/components/Marquee";
import Process from "@/src/components/Process";
import Services from "@/src/components/Services";
import { localePath, locales, type Locale } from "@/src/i18n/config";
import { getDictionary } from "@/src/i18n/dictionaries";
import { JsonLd, businessNode, faqNode, homeUrl, websiteNode } from "@/src/seo/jsonLd";
import { pageMetadata } from "@/src/seo/metadata";

type Params = { params: Promise<{ lang: string }> };

const homePaths = Object.fromEntries(locales.map((l) => [l, localePath(l)])) as Record<Locale, string>;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);
  return pageMetadata({
    locale: lang,
    title: t.meta.title,
    description: t.meta.description,
    keywords: t.meta.keywords,
    paths: homePaths,
    image: { url: "/og-image.jpg", alt: t.meta.ogAlt, width: 1200, height: 630 },
  });
}

export default async function Home({ params }: Params) {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);

  return (
    <>
      <Header lang={lang} t={t.nav} langPaths={homePaths} />
      <main>
        <Hero t={t.hero} />
        <Marquee items={t.marquee} />
        <Services lang={lang} t={t.services} />
        <DishesSection lang={lang} t={t.dishes} />
        <AboutSection t={t.about} why={t.why} />
        <Process t={t.process} cta={t.nav.cta} />
        <Areas lang={lang} t={t.areas} />
        <Faq t={t.faq} callLabel={t.call} />
        <ContactSection lang={lang} t={t.contact} />
      </main>
      <Footer lang={lang} t={t.footer} nav={t.nav} callLabel={t.call} langPaths={homePaths} />
      <CallButton label={t.call} />
      <JsonLd nodes={[businessNode(lang), websiteNode(), faqNode(homeUrl(lang), lang, t.faq.items)]} />
    </>
  );
}
