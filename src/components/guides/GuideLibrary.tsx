"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, Search } from "lucide-react";

export interface GuideCardData {
  slug: string;
  title: string;
  description: string;
  tag: string;
  updatedLabel: string;
  readMinutes: number;
}

export interface GuideLibrarySection {
  id: string;
  title: string;
  intro: string;
  guides: GuideCardData[];
}

const CATEGORIES = ["All", "Getting Started", "Trade Pilot", "Bot Forge"] as const;
type GuideCategory = (typeof CATEGORIES)[number];

export function GuideLibrary({
  sections,
}: {
  sections: GuideLibrarySection[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<GuideCategory>("All");
  const normalizedQuery = query.trim().toLocaleLowerCase();

  const visibleSections = useMemo(
    () =>
      sections
        .map((section) => ({
          ...section,
          guides: section.guides.filter((guide) => {
            const matchesCategory =
              category === "All" ||
              guide.tag.toLocaleLowerCase() === category.toLocaleLowerCase();
            const matchesQuery =
              !normalizedQuery ||
              `${guide.title} ${guide.description} ${guide.tag}`
                .toLocaleLowerCase()
                .includes(normalizedQuery);
            return matchesCategory && matchesQuery;
          }),
        }))
        .filter((section) => section.guides.length > 0),
    [category, normalizedQuery, sections],
  );

  return (
    <>
      <div className="mb-12 mt-9 flex flex-col gap-3 rounded-xl border border-line bg-surface/60 p-3 lg:flex-row lg:items-center lg:justify-between">
        <label className="relative block w-full lg:max-w-sm">
          <span className="sr-only">Search guides</span>
          <Search
            aria-hidden="true"
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-3"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search guides…"
            className="h-10 w-full rounded-lg border border-line bg-bg pl-9 pr-3 text-sm text-ink outline-none placeholder:text-ink-3 focus-visible:border-action-line focus-visible:ring-2 focus-visible:ring-action/20"
          />
        </label>
        <div
          aria-label="Filter guides by category"
          className="no-scrollbar flex gap-2 overflow-x-auto"
          role="group"
        >
          {CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={`min-h-9 shrink-0 rounded-full border px-3.5 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-line ${
                category === item
                  ? "border-action-line bg-action/15 text-ink"
                  : "border-line bg-bg/70 text-ink-3 hover:border-action-line/60 hover:text-ink-2"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {visibleSections.length > 0 ? (
        visibleSections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-heading`}
            className="mt-14"
          >
            <h2
              id={`${section.id}-heading`}
              className="mb-2 font-display text-2xl font-semibold"
            >
              {section.title}
            </h2>
            <p className="mb-6 text-sm text-zinc-400">{section.intro}</p>

            <div className="grid auto-rows-fr grid-cols-1 gap-4 md:grid-cols-2">
              {section.guides.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/guides/${guide.slug}` as Route}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-panel p-6 transition hover:border-action-line focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-line sm:p-8"
                >
                  <div>
                    <p className="mb-3 text-[11px] uppercase tracking-wider text-gold">
                      {guide.tag} &middot; {guide.updatedLabel} &middot;{" "}
                      {guide.readMinutes} min read
                    </p>
                    <h3 className="mb-2 font-display text-xl font-semibold">
                      {guide.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-400">
                      {guide.description}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-action-line transition-colors group-hover:text-ink">
                    Read guide
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))
      ) : (
        <p
          role="status"
          className="rounded-xl border border-line bg-surface/60 px-4 py-8 text-center text-sm text-ink-3"
        >
          No guides match your search. Try another term or category.
        </p>
      )}
    </>
  );
}
