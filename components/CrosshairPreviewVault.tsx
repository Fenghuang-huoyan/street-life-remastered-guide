"use client";

import React, { useState } from "react";

type CrosshairStyle = "dot" | "cross" | "hybrid";

interface CrosshairEntry {
  name: string;
  id: string;
  style: CrosshairStyle;
  colorHex: string;
  bestFor: string;
}

const CROSSHAIRS: CrosshairEntry[] = [
  { name: "OMNI Pro", id: "981009490", style: "hybrid", colorHex: "#f8fafc", bestFor: "All-round ARP / HoneyBadger tracking" },
  { name: "Blue Dot", id: "1175800513", style: "dot", colorHex: "#38bdf8", bestFor: "High-contrast night street shootouts" },
  { name: "Red Dot", id: "973821239", style: "dot", colorHex: "#fb7185", bestFor: "Clean headshot precision (zero screen clutter)" },
  { name: "Purple Dot", id: "973822291", style: "dot", colorHex: "#c084fc", bestFor: "Stands out against neon & police lights" },
  { name: "Default Green", id: "973825156", style: "cross", colorHex: "#4ade80", bestFor: "Best visibility on dark asphalt & interiors" },
  { name: "White Cross V2", id: "2141435943", style: "cross", colorHex: "#ffffff", bestFor: "Tight 4-line hip-fire spread control" },
  { name: "Scoop Reticle", id: "973822727", style: "hybrid", colorHex: "#facc15", bestFor: "Close-range Draco & SMG spray transfer" },
  { name: "Default White", id: "970416013", style: "cross", colorHex: "#e2e8f0", bestFor: "Classic crisp white tactical cross" },
  { name: "Default Red", id: "3965216376", style: "cross", colorHex: "#ef4444", bestFor: "Daylight exterior turf wars" },
  { name: "Default Pink", id: "1266447966", style: "dot", colorHex: "#f472b6", bestFor: "Maximum contrast across all weather/biomes" },
  { name: "Default Hybrid", id: "1851020644", style: "hybrid", colorHex: "#cbd5e1", bestFor: "Center dot + outer bracket alignment" },
  { name: "Light Micro Cross", id: "11716485793", style: "cross", colorHex: "#bae6fd", bestFor: "Minimalist first-shot accuracy" },
];

function ReticleSvg({ style, color }: { style: CrosshairStyle; color: string }) {
  return (
    <svg width="46" height="46" viewBox="0 0 46 46" aria-hidden="true" className="shrink-0 rounded-lg border border-slate-700/80 bg-[#070a12]">
      <circle cx="23" cy="23" r="17" fill="none" stroke="rgba(148,163,184,0.12)" strokeDasharray="2 2" />
      {style === "dot" && <circle cx="23" cy="23" r="3.4" fill={color} />}
      {style === "cross" && (
        <g stroke={color} strokeWidth="2.2" strokeLinecap="round">
          <line x1="23" y1="11" x2="23" y2="18" />
          <line x1="23" y1="28" x2="23" y2="35" />
          <line x1="11" y1="23" x2="18" y2="23" />
          <line x1="28" y1="23" x2="35" y2="23" />
        </g>
      )}
      {style === "hybrid" && (
        <g>
          <circle cx="23" cy="23" r="2.3" fill={color} />
          <g stroke={color} strokeWidth="1.9" strokeLinecap="round">
            <line x1="23" y1="10" x2="23" y2="15" />
            <line x1="23" y1="31" x2="23" y2="36" />
            <line x1="10" y1="23" x2="15" y2="23" />
            <line x1="31" y1="23" x2="36" y2="23" />
          </g>
        </g>
      )}
    </svg>
  );
}

export function CrosshairPreviewVault() {
  const [filter, setFilter] = useState<"all" | CrosshairStyle>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = filter === "all" ? CROSSHAIRS : CROSSHAIRS.filter((c) => c.style === filter);

  const handleCopy = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      setCopiedId(id);
    }
  };

  return (
    <section className="my-5 rounded-xl border border-slate-700/80 bg-[#0b101b] p-4 sm:p-5 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div>
          <span className="inline-block rounded bg-rose-500/20 px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-rose-300">
            1-Click Copy &amp; Night-Sight Preview
          </span>
          <h3 className="mt-1 text-base sm:text-lg font-extrabold text-white">
            Verified Street Life Remastered Crosshair IDs ({filtered.length})
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(["all", "dot", "cross", "hybrid"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-bold uppercase transition ${
                filter === tab
                  ? "bg-rose-600 text-white shadow"
                  : "border border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
              }`}
            >
              {tab === "all" ? "All (12)" : tab}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {filtered.map((item) => {
          const isCopied = copiedId === item.id;
          return (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-3 hover:border-slate-600 transition"
            >
              <div className="flex items-center gap-3 min-w-0">
                <ReticleSvg style={item.style} color={item.colorHex} />
                <div className="min-w-0">
                  <div className="font-bold text-white text-sm truncate">{item.name}</div>
                  <div className="font-mono text-xs text-emerald-400 select-all">ID: {item.id}</div>
                  <div className="text-[11px] text-slate-400 line-clamp-1">{item.bestFor}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(item.id)}
                className={`shrink-0 rounded-lg px-3 py-2 text-xs font-extrabold transition ${
                  isCopied
                    ? "bg-emerald-600 text-white"
                    : "bg-amber-400 text-slate-950 hover:bg-amber-300"
                }`}
              >
                {isCopied ? "Copied ✓" : "Copy ID"}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
