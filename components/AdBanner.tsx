import { monetizationConfig } from "@/config/monetization.config";

export function AdBanner({ placement = "slr_bottom_banner" }: { placement?: string }) {
  const robuxUrl = (monetizationConfig.u7buyRobuxUrl || "").trim();
  const giftCardUrl = (monetizationConfig.u7buyGiftCardUrl || "").trim();
  if (!robuxUrl && !giftCardUrl) return null;

  return (
    <aside
      aria-label="Partner Robux & Gamepass Deals"
      className="my-6 rounded-2xl border border-rose-500/35 bg-gradient-to-r from-[#131929] via-[#0f1624] to-[#171324] p-4 sm:p-5 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-md bg-rose-500/15 border border-rose-500/30 px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-rose-300">
              CHEAP ROBUX &amp; IN-GAME PASS GIFTING
            </span>
            <span className="font-mono text-[11px] font-semibold text-amber-300">
              Trustpilot 4.9★ · No Password Needed
            </span>
          </div>
          <h3 className="text-base font-extrabold text-white">
            Unlocking HoneyBadger (2,300 R$), GlockSwitch (2,000 R$) or 2X Illegal Cash (850 R$)?
          </h3>
          <p className="text-xs text-slate-400">{monetizationConfig.disclosure}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {robuxUrl && (
            <a
              href={robuxUrl}
              target="_blank"
              rel="sponsored noopener"
              data-aff-partner="u7buy"
              data-aff-placement={placement}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-extrabold text-white shadow-md shadow-rose-950/50 transition hover:bg-rose-500"
            >
              <span>Cheap Robux &amp; Pass Gifting (U7BUY)</span>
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
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2 text-xs font-bold text-amber-300 transition hover:bg-amber-500/20"
            >
              <span>Roblox Gift Cards</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </aside>
  );
}
