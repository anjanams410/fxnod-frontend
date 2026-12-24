"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Route } from "next";
import { Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useAuthStore } from "@/stores/authStore";

interface PublicHeaderProps {
  variant?: "standard" | "landing";
}

const NAV_LINKS: { label: string; href: Route }[] = [
  { label: "Product", href: "/#product" as Route },
  { label: "Venues", href: "/#venues" as Route },
  { label: "Access", href: "/#access" as Route },
  { label: "Guides", href: "/guides" as Route },
  { label: "Blog", href: "/blog" as Route },
];

export function PublicHeader({ variant = "standard" }: PublicHeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const status = useAuthStore((s) => s.status);
  const { resolvedTheme } = useTheme();
  const isDark = variant !== "landing" || resolvedTheme !== "light";

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen]);

  const mobileActionHref =
    status === "authenticated" ? ("/home" as Route) : ("/auth/register" as Route);

  return (
    <div
      className={
        variant === "landing"
          ? "fixed left-0 right-0 top-[var(--maintenance-banner-height,0px)] z-50 border-b border-line/80 bg-bg/90 backdrop-blur-xl"
          : "sticky top-0 z-30 border-b border-line/80 bg-bg/90 backdrop-blur-xl"
      }
    >
      <header className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link href="/" aria-label="FXNOD home" className="shrink-0">
          <img
            src="/assets/fxnod-logo.png"
            alt="FXNOD"
            className="h-7 w-auto"
            width="84"
            height="28"
            style={!isDark ? { filter: "brightness(0) saturate(100%)" } : undefined}
          />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm text-ink-2 transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {status === "authenticated" ? (
            <Link
              href={"/home" as Route}
              className="hidden h-10 items-center rounded-md bg-action px-4 text-sm font-semibold text-action-ink transition-colors hover:bg-action-hover md:inline-flex"
            >
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link
                href={"/auth/login" as Route}
                className="hidden h-10 items-center rounded-md px-3 text-sm font-medium text-ink-2 transition-colors hover:text-ink md:inline-flex"
              >
                Log in
              </Link>
              <Link
                href={"/auth/register" as Route}
                className="hidden h-10 items-center rounded-md bg-action px-4 text-sm font-semibold text-action-ink transition-colors hover:bg-action-hover md:inline-flex"
              >
                Get started
              </Link>
            </>
          )}
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink-2 hover:bg-surface hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="public-mobile-navigation"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </header>

      {isMobileMenuOpen && (
        <nav
          id="public-mobile-navigation"
          aria-label="Mobile"
          className="border-t border-line bg-bg px-5 py-5 md:hidden"
        >
          <div className="mx-auto flex max-w-[1280px] flex-col">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="border-b border-line py-3 text-base text-ink-2"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-5 grid grid-cols-2 gap-3">
              {status === "authenticated" ? (
                <Link
                  href={mobileActionHref}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="col-span-2 inline-flex h-12 items-center justify-center rounded-md bg-action text-sm font-semibold text-action-ink hover:bg-action-hover"
                >
                  Go to Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    href={"/auth/login" as Route}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="inline-flex h-12 items-center justify-center rounded-md border border-line text-sm font-medium"
                  >
                    Log in
                  </Link>
                  <Link
                    href={mobileActionHref}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="inline-flex h-12 items-center justify-center rounded-md bg-action text-sm font-semibold text-action-ink hover:bg-action-hover"
                  >
                    Get started
                  </Link>
                </>
              )}
            </div>
          </div>
        </nav>
      )}
    </div>
  );
}
