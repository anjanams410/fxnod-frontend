"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

const TABS = [
  { href: "/partner/dashboard", label: "Overview" },
  { href: "/partner/dashboard/earnings", label: "Earnings" },
  { href: "/partner/dashboard/network", label: "Network" },
  { href: "/partner/dashboard/rules", label: "Rates & rules" },
  { href: "/partner/dashboard/broker-links", label: "Broker links" },
] as const;

const PAGE_COPY: Record<string, { title: string; description: string }> = {
  "/partner/dashboard": {
    title: "Partners",
    description: "Track your invite link, team activity, and earnings.",
  },
  "/partner/dashboard/earnings": {
    title: "Partner earnings",
    description: "Review commissions, rates, and payment history.",
  },
  "/partner/dashboard/network": {
    title: "Partner network",
    description: "View your team, levels, and earnings.",
  },
  "/partner/dashboard/rules": {
    title: "Rates & rules",
    description: "Understand partner rates, eligibility, and payout timing.",
  },
  "/partner/dashboard/broker-links": {
    title: "Broker affiliate links",
    description:
      "Add your Deriv signup link for referrals. More brokers are coming soon.",
  },
};

/** The page heading shared across Partner Hub sections. */
export function PartnerPageHeading() {
  const pathname = usePathname();

  return (
    <header className="px-4 pb-3 pt-4 lg:px-6">
      <h1 className="text-xl font-semibold text-ink sm:text-2xl">
        {PAGE_COPY[pathname]?.title ?? "Partners"}
      </h1>
      <p className="mt-1 text-sm text-ink-2">
        {PAGE_COPY[pathname]?.description ?? PAGE_COPY["/partner/dashboard"].description}
      </p>
    </header>
  );
}

/** The sections of the Partner Hub. Each is its own route, so a link to one can be shared. */
export function PartnerTabs() {
  const pathname = usePathname();

  return (
    <nav aria-label="Partner Hub sections" className="border-b border-line px-4 lg:px-8">
      <ul className="-mb-px flex gap-1 overflow-x-auto">
        {TABS.map((tab) => {
          const on = pathname === tab.href;
          return (
            <li key={tab.href} className="shrink-0">
              <Link
                href={tab.href as Route}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "flex h-11 items-center border-b-2 px-3 text-sm font-medium transition-colors",
                  on ? "border-ink text-ink" : "border-transparent text-ink-3 hover:text-ink",
                )}
              >
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
