"use client";

import Link from "next/link";
import type { Route } from "next";
import { COMPANY_LEGAL_NAME } from "@/lib/site";
import { useAuthStore } from "@/stores/authStore";

const PRODUCT_LINKS: { label: string; href: Route }[] = [
  { label: "Trade Pilot", href: "/guides/dtrader-manual-trading" as Route },
  { label: "Bot Forge", href: "/guides/build-a-deriv-bot-with-dbot" as Route },
  { label: "Auto Hub", href: "/guides/auto-hub-ready-made-bots" as Route },
];

const COMPANY_LINKS: { label: string; href: Route }[] = [
  { label: "About", href: "/about" as Route },
  { label: "Guides", href: "/guides" as Route },
  { label: "Blog", href: "/blog" as Route },
  { label: "Partner programme", href: "/partner" as Route },
];

const LEGAL_LINKS: { label: string; href: Route }[] = [
  { label: "Risk warning", href: "/risk-disclosure" as Route },
  { label: "Terms", href: "/terms" as Route },
  { label: "Privacy", href: "/privacy" as Route },
];

interface PublicFooterProps {
  theme?: "dark" | "light";
}

export function PublicFooter({ theme = "dark" }: PublicFooterProps) {
  const status = useAuthStore((state) => state.status);
  const isLight = theme === "light";

  return (
    <footer className="border-t border-line px-5 py-12 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <img
              src="/assets/fxnod-logo.png"
              alt="FXNOD"
              className="h-7 w-auto"
              width="84"
              height="28"
              style={isLight ? { filter: "brightness(0) saturate(100%)" } : undefined}
            />
            <p className="mt-4 max-w-xs text-[13px] leading-6 text-ink-3">
              Trading terminal for Deriv accounts. Bybit and Binance are planned for the future.
            </p>
          </div>

          <FooterLinkGroup title="Product" links={PRODUCT_LINKS} />
          <FooterLinkGroup title="Company" links={COMPANY_LINKS} />

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-3">
              Account &amp; legal
            </p>
            <ul className="space-y-2.5 text-sm text-ink-2">
              {status === "authenticated" ? (
                <li>
                  <Link href={"/home" as Route} className="hover:text-ink">
                    Dashboard
                  </Link>
                </li>
              ) : (
                <>
                  <li>
                    <Link href={"/auth/register" as Route} className="hover:text-ink">
                      Sign up
                    </Link>
                  </li>
                  <li>
                    <Link href={"/auth/login" as Route} className="hover:text-ink">
                      Log in
                    </Link>
                  </li>
                </>
              )}
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-10 border-t border-line pt-6 text-[11px] leading-5 text-ink-3">
          © {new Date().getFullYear()} FXNOD, operated by {COMPANY_LEGAL_NAME}. Trading involves risk and you can lose your
          entire stake. FXNOD is an independent product and is not affiliated with Deriv, Bybit or Binance.
        </p>
      </div>
    </footer>
  );
}

function FooterLinkGroup({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: Route }[];
}) {
  return (
    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-3">
        {title}
      </p>
      <ul className="space-y-2.5 text-sm text-ink-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="hover:text-ink">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
