"use client";

import { useAuthStore } from "@/stores/authStore";
import { accountBalanceText } from "@/components/deriv/balancePresentation";
import type { Route } from "next";
import Link from "next/link";
import {
  getGetWalletTransactionsQueryKey,
  useGetWalletTransactions,
} from "@/services/api/endpoints/wallet/wallet";
import { Wallet } from "lucide-react";
import { RunningNow } from "./RunningNow";

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(d);
}

export function DashboardActivity() {
  const userId = useAuthStore((state) => state.user?.id);
  const {
    data: transactionsData,
    isLoading,
    isError,
  } = useGetWalletTransactions(undefined, {
    query: {
      queryKey: [...getGetWalletTransactionsQueryKey(), userId],
      enabled: !!userId,
      refetchInterval: 15000,
    },
  });
  const transactions = (transactionsData?.items || []).slice(0, 4);
  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
      <RunningNow />

      {/* Recent Wallet */}
      <article className="bg-surface border border-line rounded-xl p-4 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-sm font-semibold text-ink">
            Recent wallet
          </h2>
          <Link
            href={"/wallet" as Route}
            className="text-xs text-ink-2 hover:text-ink transition-colors"
          >
            Open &rarr;
          </Link>
        </div>

        <div className="flex-1 flex flex-col gap-3">
          {isLoading ? (
            <p className="text-sm text-ink-3">Loading activity...</p>
          ) : isError ? (
            <p className="text-sm text-negative">Failed to load activity.</p>
          ) : transactions.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center rounded-lg border border-dashed border-line bg-surface-2/50 px-3 py-5 text-center">
              <Wallet size={19} className="text-ink-3" aria-hidden />
              <p className="mt-2 text-sm text-ink-2">No recent activity.</p>
              <Link
                href={"/wallet" as Route}
                className="mt-2 text-xs font-medium text-ink hover:underline"
              >
                Top up wallet →
              </Link>
            </div>
          ) : (
            transactions.map((tx) => {
              const amount = tx.amount.replace(/^[-+]/, "");
              const isPositive = tx.direction === "credit";

              return (
                <div
                  key={tx.id}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-ink mb-0.5 capitalize truncate">
                      {tx.transaction_type
                        ? tx.transaction_type.replace(/_/g, " ")
                        : tx.description || "Transaction"}
                    </p>
                    <p className="text-xs text-ink-3 truncate">
                      {formatDate(tx.created_at)}
                    </p>
                  </div>
                  <span
                    className={`text-sm font-medium tabular-nums shrink-0 ${isPositive ? "text-positive" : "text-ink-2"}`}
                  >
                    {isPositive ? "+" : "-"}
                    {accountBalanceText({
                      balance: amount,
                      currency: tx.currency,
                    })}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </article>
    </div>
  );
}
