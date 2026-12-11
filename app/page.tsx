import Link from "next/link";
import Image from "next/image";
import { site } from "@/config/site.config";
import { JsonLd, websiteSchema } from "@/components/JsonLd";
import { ArmoryRobuxPlanner } from "@/components/ArmoryRobuxPlanner";
import { SLR_BADGES } from "@/lib/gamepasses";

const TACTICAL_MODULES = [
  {
    tag: "CROSSHAIR VAULT",
    title: "Crosshair Codes & 1-Click ID Preview",
    desc: "Copy 12 verified Street Life Remastered crosshair codes (OMNI 981009490, Blue Dot 1175800513, Red Dot, White Cross V2) with instant night-sight preview.",
    href: "/codes/street-life-remastered-crosshair-codes",
    stat: "12 Verified IDs",
    image: "/images/official/promo-5.png",
  },
  {
    tag: "ARMORY & SPAWNERS",
    title: "Guns, Turf Crates & All 13 Spawners",
    desc: "Compare free Gang Turf crate drops (ARP Dragon, M16) against permanent Robux gun spawners from Knife (150 R$) & P90 (450 R$) to FrozenDrac (6,500 R$).",
    href: "/guns/street-life-remastered-guns",
    stat: "13 Official Spawners",
    image: "/images/official/promo-5.png",
  },
  {
    tag: "CASH PROGRESSION",
    title: "$0 to $2M Money Route & Printers",
    desc: "Exact early-session sequence: $12k Group Scorpion claim → $60k store sweep → hidden $15k/5m Premium Printers → TRX house furniture runs.",
    href: "/money/street-life-remastered-money-methods",
    stat: "Extra Printers: 999 R$",
    image: "/images/official/promo-1.png",
  },
  {
    tag: "VAULT BREACHES",
    title: "Bank, Jewelry, Yacht & Museum Heists",
    desc: "Required merchant gear (C4, Duffel Bag, Lockpicks, 2x Masks for Museum), 10–30m vault cooldowns, and 2X Illegal Cash math.",
    href: "/robberies/street-life-remastered-robberies",
    stat: "5 Badge Heists",
    image: "/images/official/promo-4.png",
  },
  {
    tag: "FACTIONS & TURFS",
    title: "Joining Gangs & Turf Weapon Crates",
    desc: "Verified Roblox Community #15258900 (STB) rank tiers, Discord ticket crate verification, and faction hideout mechanics.",
    href: "/gangs/street-life-remastered-gangs",
    stat: "Free Crate Access",
    image: "/images/official/promo-2.png",
  },
  {
    tag: "PRIVATE SERVERS",
    title: "Admin Commands & Private Server Rules",
    desc: "How Private Server owner admin differs from developer Staff ranks, opening the in-game help list, and avoiding fake script scams.",
    href: "/admin/street-life-remastered-admin-commands",
    stat: "Type 'help' In-Chat",
    image: "/images/official/promo-3.png",
  },
  {
    tag: "VEHICLES & WHEEL",
    title: "Armored SUV, Karuma & Loot Trucks",
    desc: "2,000 R$ Armored SUV pass vs. 2% Wheel Spin Armored Karuma, plus why TRX / Silverado pickups are mandatory for house burglaries.",
    href: "/cars/street-life-remastered-cars",
    stat: "Armored SUV: 2,000 R$",
    image: "/images/official/promo-6.png",
  },
  {
    tag: "HEIST TOOLS & WATCH",
    title: "How to Get Duffle Bag, C4 & Unequip Watch",
    desc: "Exact Merchant & Black Market setup for Duffle Bags and C4, 2x Duffle Size (500 R$) vault payout math, Trunk Storage backup, and removing watches.",
    href: "/robberies/street-life-remastered-duffle-bag-and-c4",
    stat: "2x Duffle: 500 R$",
    image: "/images/official/promo-4.png",
  },
  {
    tag: "FAST XP & RANK",
    title: "How to Level Up Fast & Best XP Loops",
    desc: "Zero-death solo store & farming XP circuit vs. 100% gang turf captures, 10–30m vault rotations, and Looting / Farmer Plus multipliers.",
    href: "/guide/street-life-remastered-how-to-level-up-fast",
    stat: "Solo & Gang XP",
    image: "/images/official/promo-2.png",
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-6">
      <JsonLd data={websiteSchema()} />

      {/* Tactical Command Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0c1220] shadow-2xl">
        <div className="grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:gap-8">
          <div className="relative z-10 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/35 bg-rose-500/10 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-rose-300">
              <span>STREET LIFE REMASTERED · TACTICAL COMPANION</span>
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Armory Spawners, Heist Routes &amp; Robux Planner
            </h1>
            <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300">
              Live companion workbench for <strong className="text-white">Street Life Remastered</strong> on Roblox: calculate exact gift-card bundles across all <strong className="text-amber-300">31 official store Gamepasses</strong>, plan $0-to-$2M printer &amp; vault loops, and check verified gang turf &amp; private-server admin rules.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2">
                <span className="block text-[10px] font-mono uppercase text-slate-400">Total Visits</span>
                <strong className="font-mono text-sm font-extrabold text-white">188.0M+</strong>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2">
                <span className="block text-[10px] font-mono uppercase text-slate-400">Concurrent</span>
                <strong className="font-mono text-sm font-extrabold text-emerald-400">2,400+ Live</strong>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2">
                <span className="block text-[10px] font-mono uppercase text-slate-400">Store Passes</span>
                <strong className="font-mono text-sm font-extrabold text-amber-400">31 On-Sale</strong>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2">
                <span className="block text-[10px] font-mono uppercase text-slate-400">Redeem Codes</span>
                <strong className="font-mono text-sm font-extrabold text-rose-400">0 (Group $12k)</strong>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a href="#armory-workbench" className="btn btn-theme">
                Open Spawner &amp; Robux Calculator ↓
              </a>
              <Link href="/guns/street-life-remastered-guns" className="btn btn-accent">
                All Gun Spawners &amp; Turf Crates
              </Link>
              <Link href="/money/street-life-remastered-money-methods" className="btn btn-plain">
                $2M Printer &amp; Heist Order
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950 shadow-xl">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950">
                <Image
                  src={site.hero.image.src}
                  alt={site.hero.image.alt}
                  width={768}
                  height={432}
                  priority
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute left-3 top-3 rounded-md border border-slate-700/80 bg-slate-950/85 px-2.5 py-1 font-mono text-[10px] font-bold text-emerald-400 backdrop-blur">
                  ● OFFICIAL ROBLOX PREVIEW · 16:9
                </div>
              </div>

              <div className="grid grid-cols-3 divide-x divide-slate-800 border-t border-slate-800 bg-[#080d18]">
                <a
                  href="#armory-workbench"
                  className="flex items-center gap-2 p-2.5 transition hover:bg-slate-900/90"
                >
                  <Image
                    src="/images/gamepasses/gp_1038283334.png"
                    alt="FrozenDrac Spawner"
                    width={36}
                    height={36}
                    className="h-9 w-9 shrink-0 rounded-lg bg-slate-900/90 p-0.5 object-contain"
                  />
                  <div className="min-w-0">
                    <span className="block truncate text-[11px] font-bold text-white">FrozenDrac</span>
                    <span className="block font-mono text-[10px] font-bold text-amber-400">6,500 R$</span>
                  </div>
                </a>
                <a
                  href="#armory-workbench"
                  className="flex items-center gap-2 p-2.5 transition hover:bg-slate-900/90"
                >
                  <Image
                    src="/images/gamepasses/gp_989666287.png"
                    alt="HoneyBadger Spawner"
                    width={36}
                    height={36}
                    className="h-9 w-9 shrink-0 rounded-lg bg-slate-900/90 p-0.5 object-contain"
                  />
                  <div className="min-w-0">
                    <span className="block truncate text-[11px] font-bold text-white">HoneyBadger</span>
                    <span className="block font-mono text-[10px] font-bold text-amber-400">2,300 R$</span>
                  </div>
                </a>
                <a
                  href="#armory-workbench"
                  className="flex items-center gap-2 p-2.5 transition hover:bg-slate-900/90"
                >
                  <Image
                    src="/images/gamepasses/gp_981646077.png"
                    alt="GlockSwitch Spawner"
                    width={36}
                    height={36}
                    className="h-9 w-9 shrink-0 rounded-lg bg-slate-900/90 p-0.5 object-contain"
                  />
                  <div className="min-w-0">
                    <span className="block truncate text-[11px] font-bold text-white">GlockSwitch</span>
                    <span className="block font-mono text-[10px] font-bold text-amber-400">2,000 R$</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Interactive Workbench */}
      <ArmoryRobuxPlanner placement="slr_home_shortfall" />

      {/* 6 High-Density Tactical Field Guides */}
      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-slate-800 pb-3">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-rose-400">
              FIELD OPERATIONS &amp; MECHANICS
            </p>
            <h2 className="mt-0.5 text-2xl font-extrabold text-white">
              Verified Street Life Tactical Modules
            </h2>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-bold">
            <Link href="/codes/street-life-remastered-codes" className="text-amber-300 hover:underline">
              Why Code Strings Are Fake (Free $12k Group Claim) →
            </Link>
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TACTICAL_MODULES.map((m) => (
            <Link
              key={m.href}
              href={m.href}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#0d1320] transition hover:-translate-y-0.5 hover:border-rose-500/60"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-slate-950">
                <Image
                  src={m.image}
                  alt={m.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 380px"
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1320] via-transparent to-black/30" />
                <span className="absolute left-3 top-3 rounded-md border border-slate-700/80 bg-slate-950/85 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-300 backdrop-blur">
                  {m.tag}
                </span>
                <span className="absolute right-3 bottom-2.5 rounded-md border border-amber-500/35 bg-slate-950/90 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-300">
                  {m.stat}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h3 className="text-base font-extrabold text-white group-hover:text-rose-300">
                    {m.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{m.desc}</p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-rose-400">
                  Open Module <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Official 13 Roblox Badges Rarity Matrix */}
      <section className="mt-12 rounded-2xl border border-slate-800 bg-[#0d1320] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-400">
              LIVE ROBLOX BADGES API SNAPSHOT
            </span>
            <h2 className="text-xl font-extrabold text-white">
              All 13 Official Progression &amp; Heist Badges (Rarity Index)
            </h2>
          </div>
          <Link
            href="/achievements/street-life-remastered-badges"
            className="text-xs font-bold text-amber-300 hover:underline"
          >
            Full Badge Unlock Guide →
          </Link>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-mono uppercase">
                <th className="py-2 pr-3">Badge Name</th>
                <th className="py-2 px-3">Category</th>
                <th className="py-2 px-3">Requirement</th>
                <th className="py-2 px-3 text-right">Total Awarded</th>
                <th className="py-2 pl-3 text-right">Rarity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {SLR_BADGES.map((b) => (
                <tr key={b.name} className="hover:bg-slate-900/50">
                  <td className="py-2.5 pr-3 font-bold text-white whitespace-nowrap">{b.name}</td>
                  <td className="py-2.5 px-3">
                    <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                      {b.tier}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-slate-300">{b.description}</td>
                  <td className="py-2.5 px-3 text-right font-mono text-slate-300">
                    {b.awardedCount.toLocaleString("en-US")}
                  </td>
                  <td className="py-2.5 pl-3 text-right font-mono font-bold text-amber-400">
                    {b.winRatePct}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
