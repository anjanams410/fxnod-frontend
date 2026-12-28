import type { AutoHubBot } from "@/services/api/model";
export const contractLabels: Record<string, string> = {
  matches_differs: "Matches / Differs",
  even_odd: "Even / Odd",
  over_under: "Over / Under",
  rise_fall: "Rise / Fall",
  higher_lower: "Higher / Lower",
  touch_no_touch: "Touch / No Touch",
  accumulators: "Accumulators",
  multipliers: "Multipliers",
  CALL: "Rise",
  PUT: "Fall",
  CALLE: "Rise or equal",
  PUTE: "Fall or equal",
  DIGITMATCH: "Digit matches",
  DIGITDIFF: "Digit differs",
  DIGITOVER: "Digit over",
  DIGITUNDER: "Digit under",
  DIGITEVEN: "Even",
  DIGITODD: "Odd",
  ACCU: "Accumulators",
  MULTUP: "Multiplier up",
  MULTDOWN: "Multiplier down",
  ONETOUCH: "Touch",
  NOTOUCH: "No touch",
};
export function contractLabel(type: string) {
  return contractLabels[type] ?? type.replaceAll("_", " ");
}
export type CatalogueFilters = {
  search: string;
  contract: string;
  markets: string;
  favouritesOnly: boolean;
  sort: string;
};
export function filterBots(
  bots: AutoHubBot[],
  favourites: Set<string>,
  filters: CatalogueFilters,
) {
  const words = filters.search
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  const result = bots.filter((bot) => {
    const text = [
      bot.name,
      bot.tagline,
      bot.description,
      bot.bot_id,
      contractLabel(bot.contract_type),
      ...bot.suggested_symbols,
    ]
      .join(" ")
      .toLowerCase();
    return (
      words.every((word) => text.includes(word)) &&
      (!filters.contract || bot.contract_type === filters.contract) &&
      (!filters.markets ||
        (filters.markets === "single"
          ? bot.max_markets === 1
          : bot.max_markets > 1)) &&
      (!filters.favouritesOnly || favourites.has(bot.bot_id))
    );
  });
  if (filters.sort === "name")
    result.sort((a, b) => a.name.localeCompare(b.name));
  if (filters.sort === "stake")
    result.sort(
      (a, b) =>
        Number(a.min_stake) - Number(b.min_stake) ||
        a.name.localeCompare(b.name),
    );
  return result;
}

export function durationLabel(
  bot: Pick<AutoHubBot, "duration" | "duration_unit">,
) {
  if (bot.duration <= 0) return "Held position";
  return `${bot.duration}${bot.duration_unit === "t" ? (bot.duration === 1 ? " tick" : " ticks") : bot.duration_unit} / trade`;
}

export interface ContractTone {
  badge: string;
  icon: string;
}

export function contractTone(type: string): ContractTone {
  if (type === "matches_differs" || type === "DIGITMATCH" || type === "DIGITDIFF") {
    return {
      badge: "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20",
      icon: "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20",
    };
  }
  if (type === "even_odd" || type === "DIGITEVEN" || type === "DIGITODD") {
    return {
      badge: "bg-purple-500/10 text-purple-400 border border-purple-500/20",
      icon: "bg-purple-500/10 text-purple-400 border border-purple-500/20",
    };
  }
  if (type === "over_under" || type === "DIGITOVER" || type === "DIGITUNDER") {
    return {
      badge: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
      icon: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    };
  }
  return {
    badge: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
    icon: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
  };
}

export interface BotProfile {
  label: "Low Risk" | "High Payout" | "Steady" | "Recovery";
  className: string;
}

export function botProfile(bot: AutoHubBot): BotProfile {
  const text = `${bot.name} ${bot.tagline} ${bot.description}`.toLowerCase();
  const hasMartingaleSetting = bot.settings.some((s) =>
    /martingale|multiplier|recovery|step/i.test(`${s.key} ${s.title}`),
  );

  if (/martingale|recovery|step-up|step up|compound/i.test(text) || hasMartingaleSetting) {
    return {
      label: "Recovery",
      className: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
    };
  }
  if (
    bot.contract_type === "matches_differs" ||
    bot.contract_type === "DIGITMATCH" ||
    /high payout|sniper|jackpot|aggressive|burst/i.test(text)
  ) {
    return {
      label: "High Payout",
      className: "bg-rose-500/10 text-rose-400 border border-rose-500/20",
    };
  }
  if (bot.has_shadow_lane || /low risk|conservative|steady|safe|guard|filter/i.test(text)) {
    return {
      label: "Low Risk",
      className: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    };
  }
  return {
    label: "Steady",
    className: "bg-sky-500/10 text-sky-400 border border-sky-500/20",
  };
}

/**
 * Formats a backend bot description so it fits cleanly in ~2 lines on standard
 * desktop card widths without ending awkwardly mid-sentence with ellipses.
 */
export function conciseDescription(raw: string, maxLen = 96): string {
  const normalized = raw.replace(/\s+/g, " ").trim();
  if (!normalized) return "";
  if (normalized.length <= maxLen) return normalized;

  const sentences = normalized.match(/[^.!?]+[.!?]+(?:\s|$)/g);
  if (sentences && sentences.length > 0) {
    let combined = sentences[0].trim();
    if (combined.length <= maxLen) {
      if (sentences[1]) {
        const withSecond = `${combined} ${sentences[1].trim()}`;
        if (withSecond.length <= maxLen) return withSecond;
      }
      return combined;
    }
    const clause = combined.slice(0, maxLen);
    const punctIdx = Math.max(clause.lastIndexOf(";"), clause.lastIndexOf("—"), clause.lastIndexOf(","));
    if (punctIdx >= 42) {
      return `${clause.slice(0, punctIdx).trim()}.`;
    }
    const spaceIdx = clause.lastIndexOf(" ");
    if (spaceIdx >= 36) {
      return `${clause.slice(0, spaceIdx).trim()}.`;
    }
    return `${clause.trim()}.`;
  }

  const slice = normalized.slice(0, maxLen);
  const spaceIdx = slice.lastIndexOf(" ");
  return spaceIdx >= 36 ? `${slice.slice(0, spaceIdx).trim()}.` : slice.trim();
}
