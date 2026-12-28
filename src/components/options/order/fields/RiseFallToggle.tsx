"use client";

import { cn } from "@/lib/cn";

/**
 * `Side` is the semantic name: `rise` = bullish/green/up, `fall` =
 * bearish/red/down. The same toggle pattern is reused for Rise/Fall,
 * Up/Down, Higher/Lower, etc.
 */
export type Side = "rise" | "fall";

interface SideToggleProps {
  value: Side;
  onChange: (next: Side) => void;
  /** Override the visible labels — defaults to "Rise"/"Fall". */
  labels?: { rise: string; fall: string };
}

/**
 * Directional sub-tabs. Two equal-width tabs with high-contrast directional
 * styling to help prevent accidental trades:
 *   - Rise active: green-tinted background, green text, crisp green bottom border
 *   - Fall active: red-tinted background, red text, crisp red bottom border
 */
export function RiseFallToggle({
  value,
  onChange,
  labels = { rise: "Rise", fall: "Fall" },
}: SideToggleProps) {
  return (
    <div className="grid grid-cols-2 overflow-hidden rounded-t-[8px] border-b border-opt-line">
      <Tab side="rise" on={value === "rise"} onClick={() => onChange("rise")}>
        {labels.rise}
      </Tab>
      <Tab side="fall" on={value === "fall"} onClick={() => onChange("fall")}>
        {labels.fall}
      </Tab>
    </div>
  );
}

function Tab({
  side,
  on,
  onClick,
  children,
}: {
  side: Side;
  on: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  const isRise = side === "rise";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      style={
        on
          ? {
              backgroundColor: isRise
                ? "rgba(16, 185, 129, 0.12)"
                : "rgba(239, 68, 68, 0.12)",
            }
          : undefined
      }
      className={cn(
        "relative -mb-px border-0 px-2 py-2.5 text-[14px] font-semibold",
        "transition-colors duration-150",
        on
          ? isRise
            ? "text-[#10B981]"
            : "text-[#EF4444]"
          : "bg-transparent text-opt-ink-3 hover:bg-opt-bg-sunk/40 hover:text-opt-ink",
      )}
    >
      {children}
      {on && (
        <span
          aria-hidden
          className={cn(
            "absolute inset-x-0 bottom-0 h-[2px]",
            isRise ? "bg-[#10B981]" : "bg-[#EF4444]",
          )}
        />
      )}
    </button>
  );
}
