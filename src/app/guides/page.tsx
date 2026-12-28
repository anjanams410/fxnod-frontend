import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { Globe } from "lucide-react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { JsonLd } from "@/components/seo/JsonLd";
import { formatGuideDate, readMinutes, type Guide } from "@/content/guides";
import { ALL_GUIDES, GUIDE_SECTIONS } from "@/content/library";
import { GUIDE_LABELS, LOCAL_LOCALES } from "@/lib/locales";
import { absoluteUrl, pageMetadata } from "@/lib/site";
import {
  GuideLibrary,
  type GuideCardData,
  type GuideLibrarySection,
} from "@/components/guides/GuideLibrary";

const DESCRIPTION =
  "Guides to trading and trading bots: how FXNOD's Deriv tools work, how to choose, test and limit a bot, and the basics of charts, risk and discipline.";

function toGuideCard(guide: Guide): GuideCardData {
  return {
    slug: guide.slug,
    title: guide.title,
    description: guide.description,
    tag: guide.tag,
    updatedLabel: formatGuideDate(guide.updated),
    readMinutes: readMinutes(guide),
  };
}

function getGuidePageSections(): GuideLibrarySection[] {
  const toolsSection = GUIDE_SECTIONS.find((section) => section.id === "tools");
  if (!toolsSection) throw new Error("The guides library is missing its tools section.");

  const initialSections = [
    {
      id: "getting-started",
      title: "Getting started",
      intro: "Start here to create your FXNOD account, connect Deriv and understand account costs.",
      guides: toolsSection.guides.filter((guide) => guide.tag === "Getting started"),
    },
    {
      id: toolsSection.id,
      title: toolsSection.title,
      intro: toolsSection.intro,
      guides: toolsSection.guides.filter((guide) => guide.tag !== "Getting started"),
    },
    ...GUIDE_SECTIONS.filter((section) => section.id !== toolsSection.id),
  ];

  return initialSections.map((section) => ({
    id: section.id,
    title: section.title,
    intro: section.intro,
    guides: section.guides.map(toGuideCard),
  }));
}

const GUIDE_PAGE_SECTIONS = getGuidePageSections();

export const metadata: Metadata = pageMetadata({
  title: "Guides: trading bots, risk and the Deriv tools",
  description: DESCRIPTION,
  path: "/guides",
  languages: {
    en: "/guides",
    ...Object.fromEntries(LOCAL_LOCALES.map((locale) => [locale, GUIDE_LABELS[locale].guidesPath])),
    "x-default": "/guides",
  },
});

export default function GuidesPage() {
  return (
    <div data-theme="dark" className="bg-bg text-ink font-sans antialiased min-h-screen flex flex-col">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "FXNOD guides",
          description: DESCRIPTION,
          url: absoluteUrl("/guides"),
          hasPart: ALL_GUIDES.map((guide) => ({
            "@type": "Article",
            headline: guide.title,
            url: absoluteUrl(`/guides/${guide.slug}`),
          })),
        }}
      />
      <PublicHeader />

      <main className="px-5 sm:px-8 lg:px-10 py-10 sm:py-20 flex-1">
        <div className="max-w-[1280px] mx-auto">
          <p className="text-[11px] uppercase tracking-[0.18em] text-gold mb-3">Guides</p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold mb-4">Trading, bots and the tools.</h1>
          <p className="text-zinc-400 max-w-xl leading-relaxed">
            Plain answers to the questions traders ask: how each FXNOD tool works, how to choose, test and limit a
            trading bot, and what to understand about charts and risk first.
          </p>
          <nav aria-label="Guide languages" className="mt-5 flex flex-wrap gap-2">
            {LOCAL_LOCALES.map((locale) => (
              <Link
                key={locale}
                href={GUIDE_LABELS[locale].guidesPath as Route}
                hrefLang={locale}
                lang={locale}
                className="inline-flex items-center gap-1.5 rounded-full border border-action-line/40 bg-action/10 px-3 py-1.5 text-xs text-ink-2 transition-colors hover:border-action-line hover:bg-action/20 hover:text-ink"
              >
                <Globe aria-hidden="true" className="h-3.5 w-3.5 text-action-line" />
                {GUIDE_LABELS[locale].index.llmsHeading}
              </Link>
            ))}
          </nav>

          <GuideLibrary sections={GUIDE_PAGE_SECTIONS} />
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
