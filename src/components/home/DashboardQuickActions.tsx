"use client";
import Link from "next/link";
import { Bot, ChartCandlestick, LayoutGrid, ArrowRight } from "lucide-react";
import { useCommerce } from "@/hooks/useCommerce";
import { plansAreOff } from "@/services/commerce";
import { useListAutoHubBots } from "@/services/api/endpoints/auto-hub/auto-hub";

const TOOLS = [
  {
    id: "dtrader",
    name: "Trade Pilot",
    href: "/options/dtrader" as const,
    icon: ChartCandlestick,
    heading: "Trade your way",
    description:
      "Live charts, contract types and manual trading on your selected Deriv account.",
  },
  {
    id: "dbot",
    name: "Bot Forge",
    href: "/dbot" as const,
    icon: Bot,
    heading: "Build a strategy",
    description:
      "Create your own bot, review its rules and follow each run from start to finish.",
  },
  {
    id: "autohub",
    name: "Auto Hub",
    href: "/autohub" as const,
    icon: LayoutGrid,
    heading: "Find your next bot",
    description:
      "Browse ready-made strategies, save favourites and review your settings before every run.",
  },
];
export function DashboardQuickActions() {
  const commerce = useCommerce();
  const bots = useListAutoHubBots({ query: { staleTime: 60000 } });
  return (
    <section className="space-y-3">
      <div className="flex justify-between gap-3 items-center">
        <h2 className="text-lg font-semibold text-ink">Your trading tools</h2>
        <Link href="/tools" className="text-xs text-ink-2 hover:underline">
          {plansAreOff(commerce.data) ? "Discover tools →" : "Packages & bundles →"}
        </Link>
      </div>
      <div className="grid md:grid-cols-3 gap-3">
        {TOOLS.map((item) => {
          const tool = commerce.data?.tools.find((tool) => tool.id === item.id);
          const ready = tool?.access.allowed && tool.access.active;
          return (
            <article
              key={item.id}
              className="flex h-full flex-col justify-between rounded-xl border border-line bg-surface p-4 transition-colors hover:border-ink-3"
            >
              <div>
                <div className="flex justify-between items-start gap-2">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-surface-2 text-ink-2 tool-symbol">
                    <item.icon size={19} />
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-1 text-[10px] ${
                      ready && tool?.access.tier_name?.toLowerCase() === "open access"
                        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                        : "border-line bg-surface-2 text-ink-2"
                    }`}
                  >
                    {!commerce.isSuccess
                      ? "Checking access…"
                      : ready
                        ? (tool?.access.tier_name ?? "Ready")
                        : tool?.access.renewal_due
                          ? "Renewal needed"
                          : plansAreOff(commerce.data)
                            ? "Not active"
                            : "Package required"}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-semibold text-ink">{item.name}</h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-2">
                  {item.description}
                </p>
              </div>
              <div className="mt-4">
                <p className="mb-3 min-h-4 text-xs text-ink-3">
                  {item.id === "autohub" && bots.data
                    ? `${bots.data.bots.length} bots in the library`
                    : "\u00a0"}
                </p>
                <Link
                  href={item.href}
                  className="flex min-h-10 items-center justify-center gap-2 rounded-lg border border-line bg-surface-2 text-sm font-medium text-ink-2 transition-colors hover:border-ink-3 hover:text-ink"
                >
                  Open{" "}
                  {item.id === "autohub"
                    ? "Auto Hub"
                    : item.id === "dbot"
                      ? "Bot Builder"
                      : "Trader"}{" "}
                  <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
