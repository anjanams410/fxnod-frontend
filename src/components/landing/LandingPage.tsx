"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Route } from "next";
import {
  ArrowRight,
  Blocks,
  Bot,
  ChartCandlestick,
  Check,
  ChevronDown,
  ShieldCheck,
  WalletCards,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useAuthStore } from "@/stores/authStore";
import { HOME_FAQ } from "@/content/homeFaq";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";

export interface LandingGuide {
  slug: string;
  tag: string;
  date: string;
  title: string;
  description: string;
}

const tools = [
  {
    name: "Trade Pilot",
    description:
      "Manual trading with a live chart and ten trade types, from Rise/Fall to Multipliers.",
    href: "/guides/dtrader-manual-trading",
    icon: ChartCandlestick,
    image: "/assets/guides/trade-pilot-dtrader-manual-trading.jpg",
  },
  {
    name: "Bot Forge",
    description:
      "Build a bot in plain language. Tell it what to buy, when to enter, when to stop, and the stake.",
    href: "/guides/build-a-deriv-bot-with-dbot",
    icon: Blocks,
    image: "/assets/login-slide-2.jpg",
  },
  {
    name: "Auto Hub",
    description:
      "Ready-made bots. Pick one, set a stake and a stop-loss, and start it.",
    href: "/guides/auto-hub-ready-made-bots",
    icon: Bot,
    image: "/assets/login-slide-3.jpg",
  },
] as const;

export function LandingPage({ guides }: { guides: LandingGuide[] }) {
  const [mounted, setMounted] = useState(false);
  const status = useAuthStore((s) => s.status);
  const { resolvedTheme } = useTheme();
  const accountHref = status === "authenticated" ? "/home" : "/auth/register";
  const isDark = resolvedTheme !== "light";

  useEffect(() => setMounted(true), []);

  return (
    <div
      data-theme={mounted && !isDark ? "light" : "dark"}
      className="min-h-screen overflow-x-hidden bg-bg text-ink font-sans antialiased"
    >
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-ink focus:px-4 focus:py-3 focus:text-bg"
        href="#main"
      >
        Skip to content
      </a>

      <PublicHeader variant="landing" />

      <main id="main">
        <section className="relative px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-40 lg:px-10 lg:pb-24">
          <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(420px,0.72fr)] lg:gap-16">
            <div>
              <h1 className="max-w-[760px] font-display text-[clamp(2.55rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
                Trade Deriv by hand,
                <span className="block text-ink-2">or run a bot.</span>
              </h1>
              <p className="mt-6 max-w-[620px] text-[16px] leading-7 text-ink-2 sm:text-[18px] sm:leading-8">
                Place trades yourself, build a bot without code, or start a
                ready-made bot. All three tools run on the Deriv account you
                connect.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={accountHref as Route}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-accent px-6 text-sm font-semibold text-[#07131A] transition-colors hover:bg-[#91EDDE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {status === "authenticated"
                    ? "Go to Dashboard"
                    : "Get started"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                {status !== "authenticated" && (
                  <Link
                    href={"/auth/login" as Route}
                    className="inline-flex h-12 items-center justify-center rounded-md border border-line-2 px-6 text-sm font-semibold text-ink transition-colors hover:border-ink-3 hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    Log in
                  </Link>
                )}
              </div>
              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-ink-3">
                {["Free to use", "No subscription", "No package fees"].map(
                  (item) => (
                    <span key={item} className="inline-flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-accent" />
                      {item}
                    </span>
                  ),
                )}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-8 -z-10 rounded-[32px] bg-accent/[0.035]" />
              <div className="relative aspect-[1.44] w-full overflow-hidden rounded-xl border border-line bg-surface shadow-card">
                <Image
                  src="/assets/hero_right.png"
                  alt="FXNOD dashboard and Deriv trading terminal"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section
          id="product"
          className="scroll-mt-24 px-5 py-20 sm:px-8 lg:px-10 lg:py-24"
        >
          <div className="mx-auto max-w-[1280px]">
            <div className="mb-9 max-w-2xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                The product
              </p>
              <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-tight tracking-[-0.025em]">
                Three tools on one Deriv connection.
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-ink-2 sm:text-base">
                Trade by hand, build your own bot, or start with a ready-made
                bot. Each runs on the Deriv account you connect, demo or real.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {tools.map((tool) => {
                const Icon = tool.icon;
                return (
                  <Link
                    key={tool.name}
                    href={tool.href as Route}
                    className="group flex min-h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors duration-200 hover:border-ink-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <div className="relative h-48 overflow-hidden border-b border-line bg-navy sm:h-52">
                      <img
                        src={tool.image}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-[1.025]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
                      <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-md border border-line bg-bg/85 text-accent backdrop-blur">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <h3 className="font-display text-xl font-semibold">
                        {tool.name}
                      </h3>
                      <p className="mt-2 flex-1 text-[14px] leading-6 text-ink-2">
                        {tool.description}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                        {tool.name === "Trade Pilot"
                          ? "Explore Trade Pilot"
                          : tool.name === "Bot Forge"
                            ? "Build a Bot"
                            : "Explore Auto Hub"}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="venues"
          className="scroll-mt-24 border-y border-line bg-surface/25 px-5 py-20 sm:px-8 lg:px-10 lg:py-24"
        >
          <div className="mx-auto max-w-[1280px]">
            <div className="mb-9 max-w-2xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                Supported platforms
              </p>
              <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-tight tracking-[-0.025em]">
                Connect the platform the tools run on.
              </h2>
            </div>
            <div className="grid gap-4 lg:grid-cols-3">
              {[
                {
                  name: "Deriv",
                  status: "Available now",
                  description:
                    "Connect your Deriv account and trade using Trade Pilot, Bot Forge, and Auto Hub.",
                  live: true,
                },
                {
                  name: "Bybit",
                  status: "Coming soon",
                  description: "Perpetual futures trading support is planned.",
                  live: false,
                },
                {
                  name: "Binance",
                  status: "Coming soon",
                  description: "Spot and futures trading support is planned.",
                  live: false,
                },
              ].map((venue) => (
                <article
                  key={venue.name}
                  className={`rounded-xl border p-5 sm:p-6 ${venue.live ? "border-accent/35 bg-accent/[0.04]" : "border-line bg-surface"}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-xl font-semibold">
                      {venue.name}
                    </h3>
                    <span
                      className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${venue.live ? "border-positive/25 bg-positive/10 text-positive" : "border-line text-ink-3"}`}
                    >
                      {venue.status}
                    </span>
                  </div>
                  <p className="mt-4 text-[14px] leading-6 text-ink-2">
                    {venue.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="access"
          className="scroll-mt-24 px-5 py-20 sm:px-8 lg:px-10 lg:py-24"
        >
          <div className="mx-auto max-w-[1280px]">
            <div className="mb-9 max-w-2xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                Access
              </p>
              <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-tight tracking-[-0.025em]">
                Every tool is free.
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-ink-2 sm:text-base">
                A clear pricing model: no card, no subscription, and no package
                fee.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <article className="rounded-xl border border-line bg-surface p-6 sm:p-8">
                <WalletCards className="h-5 w-5 text-accent" />
                <h3 className="mt-5 font-display text-xl font-semibold">
                  All three tools
                </h3>
                <p className="mt-3 max-w-xl text-[14px] leading-7 text-ink-2">
                  Trade Pilot, Bot Forge and Auto Hub are open to every account,
                  on demo and real Deriv accounts. No subscriptions, fees or
                  packages.
                </p>
              </article>
              <article className="rounded-xl border border-accent/20 bg-accent/[0.045] p-6 sm:p-8">
                <ShieldCheck className="h-5 w-5 text-accent" />
                <h3 className="mt-5 font-display text-xl font-semibold">
                  It stays in your Deriv account
                </h3>
                <p className="mt-3 max-w-xl text-[14px] leading-7 text-ink-2">
                  No card and no wallet top-up is needed. Funds remain in your
                  own Deriv account; FXNOD does not act as a wallet.
                </p>
                <Link
                  href={"/guides/how-to-start-trading-on-fxnod" as Route}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent"
                >
                  Read getting started <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section
          id="guides"
          className="scroll-mt-24 border-y border-line bg-surface/25 px-5 py-20 sm:px-8 lg:px-10 lg:py-24"
        >
          <div className="mx-auto max-w-[1280px]">
            <div className="mb-9 flex items-end justify-between gap-4">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Guides
                </p>
                <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-tight tracking-[-0.025em]">
                  How the tools work.
                </h2>
              </div>
              <Link
                href={"/guides" as Route}
                className="hidden items-center gap-2 text-sm font-semibold text-accent sm:inline-flex"
              >
                View all guides <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {guides.slice(0, 6).map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/guides/${guide.slug}` as Route}
                  className="group flex min-h-[190px] flex-col rounded-xl border border-line bg-surface p-5 transition-colors hover:border-ink-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:p-6"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                    {guide.tag} <span className="text-ink-3">/</span>{" "}
                    {guide.date}
                  </p>
                  <h3 className="mt-4 font-display text-lg font-semibold leading-snug">
                    {guide.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[13px] leading-6 text-ink-2">
                    {guide.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ink">
                    Read guide{" "}
                    <ArrowRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
            <Link
              href={"/guides" as Route}
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-md border border-line px-4 text-sm font-semibold sm:hidden"
            >
              View all guides <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        <section
          className="px-5 py-20 sm:px-8 lg:px-10 lg:py-24"
          aria-labelledby="faq-heading"
        >
          <div className="mx-auto max-w-[820px]">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Common questions
            </p>
            <h2
              id="faq-heading"
              className="font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-tight tracking-[-0.025em]"
            >
              Frequently asked questions.
            </h2>
            <div className="mt-8 border-t border-line">
              {HOME_FAQ.map((item) => (
                <details key={item.q} className="group border-b border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-[15px] font-semibold text-ink sm:text-[16px] [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <ChevronDown className="h-4 w-4 shrink-0 text-ink-3 transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <p className="max-w-3xl pb-5 pr-8 text-[14px] leading-7 text-ink-2 sm:text-[15px]">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 pb-20 sm:px-8 lg:px-10 lg:pb-24">
          <div className="mx-auto max-w-[1280px] overflow-hidden rounded-xl border border-accent/20 bg-surface px-6 py-14 text-center sm:px-12 sm:py-16">
            <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-tight tracking-[-0.03em]">
              Open the terminal.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-[15px] leading-7 text-ink-2 sm:text-base">
              Connect your Deriv demo account and try Trade Pilot, Bot Forge and
              Auto Hub with virtual funds.
            </p>
            <Link
              href={accountHref as Route}
              className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-accent px-6 text-sm font-semibold text-[#07131A] transition-colors hover:bg-[#91EDDE] sm:w-auto"
            >
              {status === "authenticated" ? "Go to Dashboard" : "Get started"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <PublicFooter theme={isDark ? "dark" : "light"} />
    </div>
  );
}
