import Link from "next/link";
import Image from "next/image";
import { site } from "@/config/site.config";
import { getNavCategories } from "@/lib/content";

export function Nav() {
  const cats = getNavCategories();
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/90 bg-[#080c14]/90 backdrop-blur-md">
      <div className="border-b border-slate-800/60 bg-slate-950/80 px-4 py-1 text-[11px] font-mono text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              UNIVERSE #6726637224
            </span>
            <span className="hidden sm:inline">188M+ Visits · 31 Verified Store Passes · 13 Badges</span>
          </div>
          <a
            href="https://dropcodex.com/"
            target="_blank"
            rel="noopener"
            className="text-amber-300 hover:text-amber-200 font-semibold"
          >
            DropCodex Gaming Tools Network ↗
          </a>
        </div>
      </div>

      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-5 gap-y-2 px-4 py-2.5">
        <Link
          href="/"
          className="font-display flex shrink-0 items-center gap-2.5 text-base sm:text-lg font-extrabold tracking-tight text-white"
        >
          <Image src={site.logo} alt="" width={30} height={30} className="rounded-lg ring-1 ring-rose-500/40" />
          <span>Street Life <span className="text-rose-400">Workbench</span></span>
        </Link>

        <ul className="flex w-full items-center gap-1 overflow-x-auto whitespace-nowrap text-xs font-bold sm:w-auto sm:flex-1 sm:justify-end sm:flex-wrap sm:whitespace-normal">
          <li>
            <Link
              href="/#armory-workbench"
              className="inline-flex items-center rounded-lg bg-rose-600/20 border border-rose-500/40 px-2.5 py-1.5 text-rose-300 hover:bg-rose-600/30"
            >
              Robux Spawner Calc
            </Link>
          </li>
          {cats.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/${c.slug}`}
                className="inline-flex items-center rounded-lg px-2.5 py-1.5 text-slate-300 transition hover:bg-slate-800/80 hover:text-white"
              >
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export function Footer() {
  const { footer, links, gameName } = site;
  const external = [
    links.platform && { label: `Play ${gameName} on Roblox`, href: links.platform },
    links.official && { label: "flipsy's games Community", href: links.official },
    links.discord && { label: "Official Discord", href: links.discord },
    { label: "DropCodex Companion Calculators", href: "https://dropcodex.com/" },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <footer className="mt-16 border-t border-slate-800 bg-[#060910]">
      <div className="mx-auto max-w-6xl px-4 py-10 text-xs text-slate-400">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-xl space-y-1.5">
            <h2 className="text-sm font-extrabold text-white">{footer.aboutTitle}</h2>
            <p>{footer.about}</p>
            <p className="text-slate-500">
              All 31 Gamepass prices and 13 badge win-rates are queried directly from public Roblox Universe #6726637224 APIs (verified Dec 2, 2026).
            </p>
          </div>
          <div className="space-y-2">
            <ul className="flex flex-wrap gap-3 font-semibold text-slate-300">
              {external.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-rose-400 hover:underline">
                    {l.label} ↗
                  </a>
                </li>
              ))}
            </ul>
            <ul className="flex gap-4 text-slate-500">
              <li><Link href="/privacy" className="hover:text-slate-300 hover:underline">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-slate-300 hover:underline">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
