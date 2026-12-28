"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Menu } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { cn } from "@/lib/cn";
import { AuthModal } from "../auth/AuthModal";
import { ConnectDerivButton } from "../deriv/ConnectDerivButton";

import { AnchoredPopover } from "../order/fields/AnchoredPopover";
import { AccountSelector, type OptionsAccountMode } from "./AccountSelector";
import { ContractTypeTabs } from "./ContractTypeTabs";
import { DepositButton } from "./DepositButton";
import { TradeTypesFlyout } from "./TradeTypesFlyout";
import type { ContractTypeId } from "./contractTypes";

interface TopBarProps {
  contractType: ContractTypeId;
  onContractTypeChange: (id: ContractTypeId) => void;
  accountMode: OptionsAccountMode;
  accountBalance: number | null;
  onAccountOpen?: () => void;
  onDeposit?: () => void;
}

/**
 * Top bar — a single flex row split into two clusters:
 *
 *   [ trading-method tabs (flex-1, scrolls) ] [ right cluster (shrink-0) ]
 *
 * The tabs live in their own `flex-1 min-w-0 overflow-x-auto` track so a long
 * list scrolls *inside* itself instead of pushing the account / deposit
 * controls off-screen (the overlap bug). The right cluster is `ml-auto
 * shrink-0` so it stays pinned far-right regardless of tab count.
 *
 * Below lg the row wraps into two: the account cluster on top (it is what a
 * trader checks first — which account, how much) and the trade types beneath
 * it at full width, where there is room to scroll them.
 *
 * Right cluster is auth-gated: logged-out users see a single "Log in / Sign
 * up" CTA (opens the Deriv-connect modal); authenticated users get the Deriv
 * link chip, account selector and deposit button.
 */
export function TopBar({
  contractType,
  onContractTypeChange,
  accountMode,
  accountBalance,
  onAccountOpen,
  onDeposit,
}: TopBarProps) {
  const status = useAuthStore((s) => s.status);
  const authed = status === "authenticated";
  const [authOpen, setAuthOpen] = useState(false);
  const [flyoutOpen, setFlyoutOpen] = useState(false);
  const gridRef = useRef<HTMLButtonElement>(null);
  const tabsScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollIndicators = useCallback(() => {
    const el = tabsScrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const el = tabsScrollRef.current;
    if (!el) return;
    updateScrollIndicators();
    const ro = new ResizeObserver(updateScrollIndicators);
    ro.observe(el);
    if (el.firstElementChild) {
      ro.observe(el.firstElementChild);
    }
    el.addEventListener("scroll", updateScrollIndicators, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", updateScrollIndicators);
    };
  }, [updateScrollIndicators]);

  const scrollTabs = (direction: "left" | "right") => {
    tabsScrollRef.current?.scrollBy({
      left: direction === "left" ? -220 : 220,
      behavior: "smooth",
    });
  };

  return (
    <div className="flex h-full flex-wrap items-center gap-x-2 gap-y-1 px-3 py-2 land:flex-nowrap land:py-1 lg:flex-nowrap lg:px-4 lg:py-0">
      {/* Trade-types flyout trigger (§2 grid icon → §11 flyout) */}
      <button
        ref={gridRef}
        type="button"
        aria-label="Trade types"
        aria-haspopup="dialog"
        aria-expanded={flyoutOpen}
        onClick={() => setFlyoutOpen((v) => !v)}
        className={cn(
          "grid h-10 w-10 shrink-0 place-items-center rounded-lg transition-colors lg:h-9 lg:w-9",
          flyoutOpen
            ? "bg-opt-bg-sunk text-opt-ink"
            : "text-opt-ink-3 hover:bg-opt-bg-sunk hover:text-opt-ink",
        )}
      >
        <Menu className="h-[18px] w-[18px]" />
      </button>
      {flyoutOpen && (
        <AnchoredPopover anchorRef={gridRef} onClose={() => setFlyoutOpen(false)}>
          <TradeTypesFlyout
            activeType={contractType}
            onSelect={(id) => {
              onContractTypeChange(id);
              setFlyoutOpen(false);
            }}
          />
        </AnchoredPopover>
      )}

      {/* Trading methods — scroll independently, never push the right cluster */}
      <div className="relative flex min-w-0 flex-1 items-center overflow-hidden">
        {canScrollLeft && (
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center bg-gradient-to-r from-opt-bg-elev via-opt-bg-elev/90 to-transparent pr-5">
            <button
              type="button"
              aria-label="Scroll trade types left"
              onClick={() => scrollTabs("left")}
              className="pointer-events-auto grid h-6 w-6 place-items-center rounded-full border border-opt-line/80 bg-opt-bg-elev/95 text-opt-ink-3 shadow-sm transition-colors hover:bg-opt-bg-sunk hover:text-opt-ink"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        <div
          ref={tabsScrollRef}
          className="no-scrollbar min-w-0 flex-1 overflow-x-auto whitespace-nowrap pl-2"
        >
          <ContractTypeTabs value={contractType} onChange={onContractTypeChange} />
        </div>

        {canScrollRight && (
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 flex items-center bg-gradient-to-l from-opt-bg-elev via-opt-bg-elev/90 to-transparent pl-5">
            <button
              type="button"
              aria-label="Scroll trade types right"
              onClick={() => scrollTabs("right")}
              className="pointer-events-auto grid h-6 w-6 place-items-center rounded-full border border-opt-line/80 bg-opt-bg-elev/95 text-opt-ink-3 shadow-sm transition-colors hover:bg-opt-bg-sunk hover:text-opt-ink"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Right cluster — pinned far right */}
      <div className="order-first flex w-full min-w-0 items-center justify-between gap-2 land:order-none land:w-auto land:shrink-0 lg:order-none lg:ml-auto lg:w-auto lg:shrink-0 lg:justify-start lg:gap-4">
        <span className="min-w-0 truncate font-display text-[15px] font-semibold text-opt-ink land:hidden lg:hidden">
          Trade Pilot
        </span>
        <div className="flex shrink-0 items-center gap-2 lg:contents">
        {authed ? (
          <>
            <ConnectDerivButton />
            <AccountSelector
              mode={accountMode}
              balance={accountBalance}
              onOpen={onAccountOpen}
            />
            <DepositButton onClick={onDeposit} />
          </>
        ) : (
          <LoginButton onClick={() => setAuthOpen(true)} />
        )}
        </div>
      </div>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}

function LoginButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex min-h-[40px] shrink-0 items-center rounded-[10px] px-4 py-1.5 lg:min-h-0",
        "text-[13px] font-semibold text-opt-bg transition-[filter] duration-150",
        "bg-opt-ink hover:brightness-110",
      )}
    >
      Log in / Sign up
    </button>
  );
}
