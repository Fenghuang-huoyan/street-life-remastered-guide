import { monetizationConfig } from "@/config/monetization.config";

/** Clean Roblox Gift Card & Gamepass Partner Callout (replaces legacy Adsterra script). */
export function AdBanner({ placement = "slr_bottom_banner" }: { placement?: string }) {
  const usUrl = (monetizationConfig.lootbarRobloxUrl || "").trim();
  const globalUrl = (monetizationConfig.lootbarGlobalUrl || "").trim();
  if (!usUrl && !globalUrl) return null;

  return (
    <aside
      aria-label="Partner Robux & Gamepass Deals"
      className="my-6 rounded-2xl border border-[hsl(var(--theme))]/35 bg-[hsl(var(--card))] p-4 sm:p-5 shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0 flex-1 space-y-1">
          <span className="inline-block rounded-full bg-[hsl(var(--theme))]/15 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[hsl(var(--theme))]">
            Street Life Remastered · Robux &amp; Gamepasses
          </span>
          <h3 className="text-base font-extrabold">
            Save on Robux for Street Life Gamepasses, Custom Turf &amp; Cash Boosts
          </h3>
          <p className="text-xs text-[hsl(var(--muted))]">{monetizationConfig.disclosure}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {usUrl && (
            <a
              href={usUrl}
              target="_blank"
              rel="sponsored noopener"
              data-aff-partner="lootbar"
              data-aff-placement={placement}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[hsl(var(--theme))] px-4 py-2 text-xs font-extrabold text-white transition hover:brightness-105"
            >
              <span>Roblox US Gift Cards (LootBar)</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
          {globalUrl && (
            <a
              href={globalUrl}
              target="_blank"
              rel="sponsored noopener"
              data-aff-partner="lootbar"
              data-aff-placement={`${placement}_global`}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--bg))] px-3.5 py-2 text-xs font-bold transition hover:border-[hsl(var(--theme))]"
            >
              <span>Global Codes</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </aside>
  );
}
