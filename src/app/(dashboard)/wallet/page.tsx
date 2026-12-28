"use client";

import { useState } from "react";
import { ReceiptText } from "lucide-react";
import Link from "next/link";
import { DepositModal } from "@/components/home/DepositModal";
import { accountBalanceText } from "@/components/deriv/balancePresentation";
import { cn } from "@/lib/cn";
import {
  useGetWalletBalance,
  useGetWalletTransactions,
} from "@/services/api/endpoints/wallet/wallet";

type ActivityFilter = "all" | "deposits" | "transfers";

const ACTIVITY_FILTERS: { id: ActivityFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "deposits", label: "Deposits" },
  { id: "transfers", label: "Transfers" },
];

export default function WalletPage() {
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false);
  const [activityFilter, setActivityFilter] = useState<ActivityFilter>("all");

  const { data: walletData, isError: isBalanceError } = useGetWalletBalance();
  const balance = Number(walletData?.balance || 0);
  const canTransfer = Number.isFinite(balance) && balance > 0;

  const { data: transactionsData, isLoading, isError } = useGetWalletTransactions();
  const transactions = transactionsData?.items || [];
  const filteredTransactions = transactions.filter((tx) => {
    const details =
      `${tx.transaction_type} ${tx.reference_type ?? ""} ${tx.description ?? ""}`.toLowerCase();
    if (activityFilter === "deposits") return details.includes("deposit");
    if (activityFilter === "transfers") {
      return details.includes("transfer") || details.includes("withdrawal");
    }
    return true;
  });

  function formatDate(dateStr: string) {
    const d = new Date(dateStr);
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "short",
    }).format(d);
  }

  return (
    <section data-view="wallet" className="space-y-4 p-4 lg:p-6">
      <header>
        <h1 className="text-xl font-semibold text-ink sm:text-2xl">Wallet</h1>
        <p className="mt-1 text-sm text-ink-2">
          Your balance, top-ups, and Deriv transfers.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <article className="min-w-0 rounded-xl border border-line bg-surface p-4 md:col-span-2">
          <p className="mb-3 text-xs uppercase tracking-[0.14em] text-ink-3">
            Available
          </p>
          <p className="break-words font-display text-3xl font-semibold tabular-nums text-ink sm:text-4xl">
            {walletData
              ? accountBalanceText(walletData)
              : isBalanceError
                ? "Unavailable"
                : "—"}
          </p>
          <p className="mt-2 text-sm text-ink-3">
            Keep funds here for tools, or transfer them onto Deriv.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:flex">
            <button
              type="button"
              onClick={() => setIsDepositModalOpen(true)}
              className="min-h-11 rounded-lg bg-action px-4 text-sm font-medium text-action-ink transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
            >
              Top up
            </button>
            {canTransfer ? (
              <Link
                href="/transfer"
                className="flex min-h-11 items-center justify-center rounded-lg border border-line px-4 text-sm text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink"
              >
                Send to Deriv
              </Link>
            ) : (
              <button
                type="button"
                disabled
                title="Top up your wallet first to transfer to Deriv"
                className="flex min-h-11 cursor-not-allowed items-center justify-center rounded-lg border border-line px-4 text-sm text-ink-3 opacity-60"
              >
                Send to Deriv
              </button>
            )}
          </div>
        </article>

        <article className="rounded-xl border border-line bg-surface p-4">
          <p className="mb-3 text-xs uppercase tracking-[0.14em] text-ink-3">
            How it works
          </p>
          <ol className="list-decimal space-y-2 pl-4 text-sm text-ink-2">
            <li>Deposit USDT via the payment gateway</li>
            <li>Send a balance to Deriv</li>
            <li>Trade with Trade Pilot, Bot Forge, or Auto Hub</li>
          </ol>
        </article>
      </div>

      <article className="min-w-0 overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
          <h3 className="font-display text-sm font-semibold text-ink">Activity</h3>
          <div
            className="flex shrink-0 items-center gap-0.5 rounded-lg border border-line bg-bg/50 p-0.5"
            role="group"
            aria-label="Filter wallet activity"
          >
            {ACTIVITY_FILTERS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={activityFilter === id}
                onClick={() => setActivityFilter(id)}
                className={cn(
                  "rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors",
                  activityFilter === id
                    ? "bg-surface-2 text-ink"
                    : "text-ink-3 hover:text-ink-2",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="divide-y divide-line">
          {isLoading ? (
            <div className="px-5 py-6 text-center text-sm text-ink-3">
              Loading activity...
            </div>
          ) : isError ? (
            <div className="px-5 py-6 text-center text-sm text-negative">
              Failed to load activity.
            </div>
          ) : filteredTransactions.length === 0 ? (
            <div className="flex flex-col items-center px-5 py-12 text-center">
              <ReceiptText className="h-5 w-5 text-ink-3" aria-hidden />
              <p className="mt-3 text-sm text-ink-2">
                {activityFilter === "all"
                  ? "No recent activity."
                  : `No ${activityFilter} yet.`}
              </p>
              <p className="mt-1 max-w-md text-xs leading-relaxed text-ink-3">
                Your deposits, tool payments, and Deriv transfers will appear
                here.
              </p>
              <button
                type="button"
                onClick={() => setIsDepositModalOpen(true)}
                className="mt-3 text-xs font-medium text-ink transition-colors hover:text-action"
              >
                Top up wallet →
              </button>
            </div>
          ) : (
            filteredTransactions.map((tx) => {
              const amount = tx.amount.replace(/^[-+]/, "");
              const isPositive = tx.direction === "credit";

              return (
                <div
                  key={tx.id}
                  className="flex min-w-0 items-start justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-surface-2"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm capitalize text-ink">
                      {tx.transaction_type
                        ? tx.transaction_type.replace(/_/g, " ")
                        : tx.description || "Transaction"}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] text-ink-3">
                      {formatDate(tx.created_at)}
                    </p>
                  </div>
                  <p
                    className={cn(
                      "shrink-0 tabular-nums text-sm",
                      isPositive ? "text-positive" : "text-ink-2",
                    )}
                  >
                    {isPositive ? "+" : "-"}
                    {accountBalanceText({ balance: amount, currency: tx.currency })}
                  </p>
                </div>
              );
            })
          )}
        </div>
      </article>

      {isDepositModalOpen && (
        <DepositModal onClose={() => setIsDepositModalOpen(false)} />
      )}
    </section>
  );
}
