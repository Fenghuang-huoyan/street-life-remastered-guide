"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  SLR_GAMEPASSES,
  optimizeRobuxGiftCards,
  type PassCategory,
} from "@/lib/gamepasses";
import { monetizationConfig } from "@/config/monetization.config";

const CATEGORIES: ("All Live (31)" | PassCategory)[] = [
  "All Live (31)",
  "Weapon Spawners",
  "Cash & Heists",
  "Vehicles & Storage",
  "Tactical & Roleplay",
  "Vaulted Limiteds",
];

const LOADOUT_PRESETS: { label: string; tag: string; ids: number[] }[] = [
  {
    label: "Cash Grind Starter",
    tag: "2,349 R$",
    ids: [1961970481, 1038283334, 982243165], // Extra Printers + 2x Illegal Cash + 2x Duffle
  },
  {
    label: "Turf PvP Meta",
    tag: "4,300 R$",
    ids: [989666287, 981646077], // HoneyBadger + GlockSwitch
  },
  {
    label: "Armored Heist Squad",
    tag: "3,600 R$",
    ids: [1073959174, 1038283334, 1046865654], // Armored SUV + 2x Illegal + Black Market
  },
  {
    label: "FrozenDrac Limited OP",
    tag: "6,500 R$",
    ids: [2093244662], // FrozenDrac Spawner
  },
];

export function ArmoryRobuxPlanner({
  initialCategory = "All Live (31)",
  defaultSelectedIds = [989666287, 1038283334],
  defaultIdsCsv,
  placement = "slr_armory_workbench",
}: {
  initialCategory?: "All Live (31)" | PassCategory;
  defaultSelectedIds?: number[];
  defaultIdsCsv?: string;
  placement?: string;
}) {
  const parsedInitialIds = defaultIdsCsv
    ? defaultIdsCsv
        .split(",")
        .map((s) => parseInt(s.trim(), 10))
        .filter((n) => Number.isFinite(n) && n > 0)
    : defaultSelectedIds;
  const [category, setCategory] = useState<"All Live (31)" | PassCategory>(initialCategory);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<"price-desc" | "price-asc">("price-desc");
  const [selectedIds, setSelectedIds] = useState<number[]>(parsedInitialIds);
  const [ownedRobuxInput, setOwnedRobuxInput] = useState<string>("0");

  const toggleId = (id: number, price: number | null) => {
    if (price === null) return;
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SLR_GAMEPASSES.filter((item) => {
      if (category === "All Live (31)") {
        if (item.price === null) return false;
      } else if (item.category !== category) {
        return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.tacticalNote.toLowerCase().includes(q) ||
        item.tierTag.toLowerCase().includes(q)
      );
    }).sort((a, b) => {
      const pa = a.price ?? -1;
      const pb = b.price ?? -1;
      return sortBy === "price-desc" ? pb - pa : pa - pb;
    });
  }, [category, query, sortBy]);

  const selectedPasses = useMemo(
    () => SLR_GAMEPASSES.filter((p) => p.price !== null && selectedIds.includes(p.id)),
    [selectedIds]
  );

  const totalRobux = useMemo(
    () => selectedPasses.reduce((acc, p) => acc + (p.price || 0), 0),
    [selectedPasses]
  );

  const ownedRobux = useMemo(() => {
    const clean = ownedRobuxInput.replace(/[^\d]/g, "");
    if (!clean) return 0;
    const parsed = parseInt(clean, 10);
    return Number.isFinite(parsed) && parsed > 0 ? Math.min(parsed, 999999) : 0;
  }, [ownedRobuxInput]);

  const shortfallRobux = useMemo(
    () => Math.max(0, totalRobux - ownedRobux),
    [totalRobux, ownedRobux]
  );

  const plan = useMemo(() => optimizeRobuxGiftCards(shortfallRobux), [shortfallRobux]);
  const robuxUrl = (monetizationConfig.u7buyRobuxUrl || "").trim();
  const giftCardUrl = (monetizationConfig.u7buyGiftCardUrl || "").trim();

  return (
    <section
      id="armory-workbench"
      aria-label="Street Life Remastered Official Gamepass & Robux Shortfall Planner"
      className="my-6 scroll-mt-24 rounded-2xl border border-slate-800 bg-[#0d1320]/95 shadow-2xl overflow-hidden"
    >
      {/* Top Workbench Telemetry Header */}
      <div className="border-b border-slate-800/90 bg-gradient-to-r from-rose-950/40 via-[#111827] to-amber-950/25 px-4 py-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-rose-400 font-mono">
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              <span>OFFICIAL ROBLOX API VERIFIED · 31 LIVE PASSES</span>
            </div>
            <h2 className="mt-1 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              Gamepass Shortfall &amp; Cheapest Robux Gift Card Calculator
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              1) Pick target passes → 2) Enter your current Robux balance → 3) Cover only the exact shortfall with the lowest-cost Web Gift Card (+25% bonus).
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {LOADOUT_PRESETS.map((pr) => (
              <button
                key={pr.label}
                type="button"
                onClick={() => setSelectedIds(pr.ids)}
                className="cursor-pointer rounded-lg border border-slate-700/80 bg-slate-900/90 px-2.5 py-1.5 text-left text-xs transition hover:border-amber-400/70 hover:bg-slate-800"
              >
                <span className="block font-bold text-slate-100">{pr.label}</span>
                <span className="font-mono text-[11px] text-amber-400">{pr.tag}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Loadout -> Owned Robux -> Net Shortfall -> Cheapest Bundle Bar */}
      <div className="border-b border-slate-800 bg-[#090e18] px-4 py-4 sm:px-6">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-2.5">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              1. Target Loadout ({selectedPasses.length})
            </span>
            <strong className="mt-1 block font-mono text-lg font-extrabold text-amber-400">
              {totalRobux.toLocaleString("en-US")} R$
            </strong>
            <span className="mt-0.5 block text-[11px] text-slate-400">
              Official Roblox pass total
            </span>
          </div>

          <div className="rounded-xl border border-sky-500/35 bg-slate-900/85 px-3.5 py-2.5">
            <label
              htmlFor={`owned-robux-${placement}`}
              className="block text-[11px] font-semibold uppercase tracking-wider text-sky-300"
            >
              2. Owned Robux Balance
            </label>
            <div className="mt-1 flex items-center gap-1.5">
              <input
                id={`owned-robux-${placement}`}
                type="text"
                inputMode="numeric"
                value={ownedRobuxInput}
                onChange={(e) => setOwnedRobuxInput(e.target.value.replace(/[^\d]/g, "").slice(0, 6))}
                placeholder="0"
                aria-label="Owned Robux balance"
                className="min-w-0 w-full rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1 font-mono text-sm font-bold text-white focus:border-sky-400 focus:outline-none"
              />
              <span className="shrink-0 font-mono text-xs font-bold text-slate-400">R$</span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {[0, 400, 800, 1700].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setOwnedRobuxInput(String(val))}
                  className={`cursor-pointer rounded px-1.5 py-0.5 font-mono text-[10px] font-bold transition ${
                    ownedRobux === val
                      ? "bg-sky-500/25 text-sky-200 border border-sky-400/50"
                      : "bg-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  {val.toLocaleString("en-US")}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-rose-500/35 bg-rose-950/20 px-3.5 py-2.5">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-rose-300">
              3. Net Shortfall Needed
            </span>
            <strong className="mt-1 block font-mono text-lg font-extrabold text-white">
              {shortfallRobux > 0
                ? `${shortfallRobux.toLocaleString("en-US")} R$`
                : totalRobux > 0
                  ? "0 R$ (Covered)"
                  : "0 R$"}
            </strong>
            <span className="mt-0.5 block text-[11px] text-slate-400">
              {ownedRobux > 0 && totalRobux > 0
                ? `${totalRobux.toLocaleString("en-US")} − ${ownedRobux.toLocaleString("en-US")} R$ owned`
                : "Exact gap left to unlock"}
            </span>
          </div>

          <div className="rounded-xl border border-emerald-500/35 bg-emerald-950/20 px-3.5 py-2.5">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
              4. Cheapest Web Card Bundle
            </span>
            <strong className="mt-1 block font-mono text-sm font-extrabold text-emerald-400 leading-snug">
              {shortfallRobux > 0
                ? `$${plan.totalUsd} (${plan.comboSummary})`
                : totalRobux > 0
                  ? "$0 Card Needed"
                  : "$0"}
            </strong>
            <span className="mt-0.5 block font-mono text-[11px] text-sky-300">
              {shortfallRobux > 0
                ? `+${plan.leftoverRobux.toLocaleString("en-US")} R$ spare (vs $${plan.mobileEquivUsd} App)`
                : "Web redeem gives +25% R$"}
            </span>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-500/30 bg-gradient-to-r from-rose-950/40 via-slate-900/90 to-amber-950/30 p-2.5 sm:px-3.5">
          <div className="text-xs text-slate-300">
            {shortfallRobux > 0 ? (
              <span>
                Need <strong className="font-mono text-white">{shortfallRobux.toLocaleString("en-US")} R$</strong> more? Buy cheap Robux / in-game pass gift on{" "}
                <strong className="text-emerald-300">U7BUY (4.9★, no password needed)</strong> or redeem{" "}
                <strong className="font-mono text-amber-300">{plan.comboSummary}</strong> ({plan.totalRobux.toLocaleString("en-US")} R$).
              </span>
            ) : totalRobux > 0 ? (
              <span>Your owned Robux already covers this loadout—or stock up on discounted Robux &amp; Gift Cards on U7BUY.</span>
            ) : (
              <span>Select any Gamepass below to compute your exact Robux shortfall and cheapest top-up option.</span>
            )}
          </div>

          <div className="flex w-full sm:w-auto flex-wrap items-center justify-end gap-2">
            {selectedPasses.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="cursor-pointer min-h-[42px] rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-bold text-slate-300 transition hover:border-slate-500 hover:text-white"
              >
                Clear
              </button>
            )}
            {robuxUrl && (
              <a
                href={robuxUrl}
                target="_blank"
                rel="sponsored noopener"
                data-aff-partner="u7buy"
                data-aff-placement={placement}
                className="inline-flex min-h-[42px] flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2.5 text-center text-xs font-extrabold !text-white !no-underline shadow-lg shadow-rose-950/50 transition hover:bg-rose-500"
              >
                <span>
                  {shortfallRobux > 0
                    ? `Cover ${shortfallRobux.toLocaleString("en-US")} R$ Shortfall — Cheap Robux on U7BUY`
                    : "Get Cheap Robux & Pass Gifting (U7BUY)"}
                </span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
            {giftCardUrl && (
              <a
                href={giftCardUrl}
                target="_blank"
                rel="sponsored noopener"
                data-aff-partner="u7buy"
                data-aff-placement={`${placement}_giftcard`}
                className="inline-flex min-h-[42px] items-center justify-center gap-1 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 text-xs font-bold !text-amber-300 !no-underline transition hover:bg-amber-500/20"
              >
                <span>{shortfallRobux > 0 ? `$${plan.totalUsd} Gift Card` : "Roblox Gift Cards"}</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>

        {selectedPasses.length > 0 && (
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-slate-400 font-semibold mr-1">Active Cart:</span>
            {selectedPasses.map((sp) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => toggleId(sp.id, sp.price)}
                className="cursor-pointer inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300 hover:bg-rose-500/20 hover:border-rose-500/40 hover:text-rose-200"
              >
                <span>{sp.name.replace(" [LIMITED] [OP]", "")}</span>
                <span className="font-mono text-amber-300">({sp.price} R$)</span>
                <span aria-hidden="true">×</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Filter & Search Bar */}
      <div className="border-b border-slate-800/80 bg-[#0d1320] px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Gamepass categories">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    active
                      ? "bg-rose-600 text-white shadow-xs"
                      : "bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-600 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <div className="flex flex-1 sm:flex-initial items-center gap-2 min-w-[220px]">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search gun, printer, SUV..."
              aria-label="Search Street Life Remastered Gamepasses"
              className="w-full sm:w-52 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:border-rose-500 focus:outline-none"
            />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "price-desc" | "price-asc")}
              aria-label="Sort passes by Robux price"
              className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs font-semibold text-slate-200 focus:border-rose-500 focus:outline-none"
            >
              <option value="price-desc">High → Low R$</option>
              <option value="price-asc">Low → High R$</option>
            </select>
          </div>
        </div>
      </div>

      {/* Interactive Pass Grid */}
      <div className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3 sm:p-6 max-h-[540px] overflow-y-auto">
        {filtered.map((item) => {
          const isSelected = selectedIds.includes(item.id);
          const isVaulted = item.price === null;
          return (
            <button
              key={item.id}
              type="button"
              disabled={isVaulted}
              onClick={() => toggleId(item.id, item.price)}
              className={`group flex items-start gap-3 rounded-xl border p-3 text-left transition ${
                isVaulted
                  ? "cursor-default border-slate-800/60 bg-slate-950/50 opacity-70"
                  : isSelected
                    ? "cursor-pointer border-emerald-500 bg-emerald-950/25 ring-1 ring-emerald-500/40"
                    : "cursor-pointer border-slate-800 bg-slate-900/60 hover:border-rose-500/60 hover:bg-slate-900"
              }`}
            >
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-slate-700/70 bg-slate-950 p-1">
                <Image
                  src={item.icon}
                  alt={item.name}
                  width={56}
                  height={56}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1.5">
                  <span
                    className={`inline-block rounded px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase ${
                      item.isLimited
                        ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                        : "bg-slate-800 text-slate-300"
                    }`}
                  >
                    {item.tierTag}
                  </span>
                  <span
                    className={`font-mono text-xs font-extrabold ${
                      isVaulted
                        ? "text-slate-500"
                        : isSelected
                          ? "text-emerald-400"
                          : "text-amber-400"
                    }`}
                  >
                    {item.price !== null ? `${item.price.toLocaleString("en-US")} R$` : "OFF-SALE"}
                  </span>
                </div>
                <div className="mt-1 truncate text-sm font-bold text-white group-hover:text-rose-200">
                  {item.name}
                </div>
                <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-400">
                  {item.tacticalNote}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="border-t border-slate-800/80 bg-[#090d16] px-4 py-2.5 text-[11px] text-slate-400 sm:px-6 flex flex-wrap items-center justify-between gap-2">
        <span>
          <strong>Tip:</strong> Redeem digital Roblox Gift Cards at <code className="text-slate-200">roblox.com/redeem</code> on browser before opening the game to receive the +25% Web Robux bonus.
        </span>
        <span className="opacity-80">{monetizationConfig.disclosure}</span>
      </div>
    </section>
  );
}
