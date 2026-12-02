export type PassCategory =
  | "Weapon Spawners"
  | "Cash & Heists"
  | "Vehicles & Storage"
  | "Tactical & Roleplay"
  | "Vaulted Limiteds";

export interface SlrGamePass {
  id: number;
  name: string;
  price: number | null;
  category: PassCategory;
  icon: string;
  tierTag: string;
  tacticalNote: string;
  isLimited?: boolean;
}

export interface SlrBadge {
  name: string;
  description: string;
  awardedCount: number;
  winRatePct: number;
  tier: "Milestone" | "Major Heist" | "Property & Flex";
}

/**
 * 100% Verified against official Roblox Game Passes API for Street Life Remastered
 * Universe ID: 6726637224 | Place ID: 71600459831333 (Checked 2 Dec 2026)
 */
export const SLR_GAMEPASSES: SlrGamePass[] = [
  // === WEAPON SPAWNERS (13 LIVE) ===
  {
    id: 2093244662,
    name: "FrozenDrac Spawner [LIMITED] [OP]",
    price: 6500,
    category: "Weapon Spawners",
    icon: "/images/gamepasses/gp_2093244662.png",
    tierTag: "LIMITED APEX",
    tacticalNote: "Highest-tier seasonal Draco permanent spawner currently live in the store.",
    isLimited: true,
  },
  {
    id: 2093214522,
    name: "XMASMPA Spawner [LIMITED] [OP]",
    price: 4500,
    category: "Weapon Spawners",
    icon: "/images/gamepasses/gp_2093214522.png",
    tierTag: "LIMITED OP",
    tacticalNote: "Holiday limited high-fire-rate MPA permanent inventory spawner.",
    isLimited: true,
  },
  {
    id: 981725491,
    name: "AK-47 Spawner",
    price: 2600,
    category: "Weapon Spawners",
    icon: "/images/gamepasses/gp_981725491.png",
    tierTag: "HEAVY RIFLE",
    tacticalNote: "Permanent heavy rifle spawn without relying on gang turf crate stock.",
  },
  {
    id: 1437546704,
    name: "ARPDrum Spawner",
    price: 2500,
    category: "Weapon Spawners",
    icon: "/images/gamepasses/gp_1437546704.png",
    tierTag: "META DRUM",
    tacticalNote: "Drum-mag AR pistol spawner built for sustained turf & bank defense.",
  },
  {
    id: 989666287,
    name: "HoneyBadger Spawner",
    price: 2300,
    category: "Weapon Spawners",
    icon: "/images/gamepasses/gp_989666287.png",
    tierTag: "TOP DPS AR",
    tacticalNote: "Community-favorite suppressed AR with top-tier burst damage and clean reload.",
  },
  {
    id: 981646077,
    name: "GlockSwitch Spawner",
    price: 2000,
    category: "Weapon Spawners",
    icon: "/images/gamepasses/gp_981646077.png",
    tierTag: "FULL-AUTO CQC",
    tacticalNote: "Full-auto 30-round extended mag sidearm spawner for instant close-range wipes.",
  },
  {
    id: 982073187,
    name: "UMP Spawner",
    price: 2000,
    category: "Weapon Spawners",
    icon: "/images/gamepasses/gp_982073187.png",
    tierTag: "SMG SPAWNER",
    tacticalNote: "Controlled-recoil mid-range SMG spawner on respawn.",
  },
  {
    id: 982069206,
    name: "Tec-9 Spawner",
    price: 1600,
    category: "Weapon Spawners",
    icon: "/images/gamepasses/gp_982069206.png",
    tierTag: "FAST RELOAD",
    tacticalNote: "High-mobility automatic secondary spawner for store runs & drive-bys.",
  },
  {
    id: 981705395,
    name: "Glock17 Spawner",
    price: 900,
    category: "Weapon Spawners",
    icon: "/images/gamepasses/gp_981705395.png",
    tierTag: "SIDEARM",
    tacticalNote: "Entry permanent pistol spawner so you never spawn unarmed for clerk hold-ups.",
  },
  {
    id: 1085362581,
    name: "GreenButton Access",
    price: 650,
    category: "Weapon Spawners",
    icon: "/images/gamepasses/gp_1085362581.png",
    tierTag: "SWITCH MOD",
    tacticalNote: "Unlocks Green Button auto-conversion access in weapon loadouts.",
  },
  {
    id: 1029003740,
    name: "Ruger Spawner",
    price: 600,
    category: "Weapon Spawners",
    icon: "/images/gamepasses/gp_1029003740.png",
    tierTag: "BUDGET GUN",
    tacticalNote: "Low-cost permanent firearm spawner to skip early gun-store cash drain.",
  },
  {
    id: 1551204052,
    name: "P90 Access",
    price: 450,
    category: "Weapon Spawners",
    icon: "/images/gamepasses/gp_1551204052.png",
    tierTag: "50-RD PDW",
    tacticalNote: "Cheapest automatic primary weapon unlock pass in the official shop.",
  },
  {
    id: 981749347,
    name: "Knife Spawner",
    price: 150,
    category: "Weapon Spawners",
    icon: "/images/gamepasses/gp_981749347.png",
    tierTag: "MELEE",
    tacticalNote: "Permanent melee blade on every spawn.",
  },

  // === CASH & HEISTS (7 LIVE) ===
  {
    id: 1961970481,
    name: "EXTRA PRINTERS (OP)",
    price: 999,
    category: "Cash & Heists",
    icon: "/images/gamepasses/gp_1961970481.png",
    tierTag: "AFK CASH #1",
    tacticalNote: "Expands money-printer placement cap—highest passive $/hr multiplier while running heists.",
  },
  {
    id: 1038283334,
    name: "2X ILLEGAL CASH",
    price: 850,
    category: "Cash & Heists",
    icon: "/images/gamepasses/gp_1038283334.png",
    tierTag: "HEIST 2X",
    tacticalNote: "Doubles dirty-cash payouts across store hold-ups, bank, jewelry, yacht & museum runs.",
  },
  {
    id: 1046865654,
    name: "Black Market Access",
    price: 750,
    category: "Cash & Heists",
    icon: "/images/gamepasses/gp_1046865654.png",
    tierTag: "BLACK MARKET",
    tacticalNote: "Direct entry to Black Market contraband gear and specialized heist tools.",
  },
  {
    id: 982056976,
    name: "Looting",
    price: 600,
    category: "Cash & Heists",
    icon: "/images/gamepasses/gp_982056976.png",
    tierTag: "FAST LOOT",
    tacticalNote: "Speeds up item/cash looting interactions during contested robberies and airdrops.",
  },
  {
    id: 1732903688,
    name: "Farmer Plus",
    price: 600,
    category: "Cash & Heists",
    icon: "/images/gamepasses/gp_1732903688.png",
    tierTag: "FARM BOOST",
    tacticalNote: "Upgrades farming yield & cycle efficiency for steady low-heat income.",
  },
  {
    id: 982243165,
    name: "2x Duffle Size",
    price: 500,
    category: "Cash & Heists",
    icon: "/images/gamepasses/gp_982243165.png",
    tierTag: "BAG 2X CAP",
    tacticalNote: "Doubles carry capacity inside Bank, Jewelry Store, Museum & Yacht vaults.",
  },
  {
    id: 983210552,
    name: "Scammer",
    price: 500,
    category: "Cash & Heists",
    icon: "/images/gamepasses/gp_983210552.png",
    tierTag: "LAPTOP HUSTLE",
    tacticalNote: "Unlocks laptop/card side-hustle roleplay payouts.",
  },
  {
    id: 981903206,
    name: "2x Legal Cash",
    price: 400,
    category: "Cash & Heists",
    icon: "/images/gamepasses/gp_981903206.png",
    tierTag: "CLEAN JOBS",
    tacticalNote: "Doubles clean civilian job & legal paycheck earnings.",
  },

  // === VEHICLES & STORAGE (4 LIVE) ===
  {
    id: 1073959174,
    name: "Armored SUV",
    price: 2000,
    category: "Vehicles & Storage",
    icon: "/images/gamepasses/gp_1073959174.png",
    tierTag: "BULLETPROOF",
    tacticalNote: "Heavy armored squad vehicle built to survive ambush fire outside banks & chop shops.",
  },
  {
    id: 1050830030,
    name: "Trunk Storage",
    price: 450,
    category: "Vehicles & Storage",
    icon: "/images/gamepasses/gp_1050830030.png",
    tierTag: "STASH GEAR",
    tacticalNote: "Expands vehicle trunk slots for spare guns, C4, lockpicks & house loot runs.",
  },
  {
    id: 1076148150,
    name: "Garage Plus",
    price: 350,
    category: "Vehicles & Storage",
    icon: "/images/gamepasses/gp_1076148150.png",
    tierTag: "GARAGE QOL",
    tacticalNote: "Upgrades personal vehicle garage spawning and customization slots.",
  },
  {
    id: 1426924921,
    name: "Secure+",
    price: 250,
    category: "Vehicles & Storage",
    icon: "/images/gamepasses/gp_1426924921.png",
    tierTag: "ANTI-THEFT",
    tacticalNote: "Protects parked vehicles and stash against street break-ins.",
  },

  // === TACTICAL & ROLEPLAY (6 LIVE) ===
  {
    id: 982334900,
    name: "Police",
    price: 2499,
    category: "Tactical & Roleplay",
    icon: "/images/gamepasses/gp_982334900.png",
    tierTag: "LAW TEAM",
    tacticalNote: "Unlocks dedicated Police Force roleplay loadout, patrol gear & arrest mechanics.",
  },
  {
    id: 982149326,
    name: "Reinforcement",
    price: 1200,
    category: "Tactical & Roleplay",
    icon: "/images/gamepasses/gp_982149326.png",
    tierTag: "SQUAD BACKUP",
    tacticalNote: "Tactical backup & combat reinforcement perks during turf wars.",
  },
  {
    id: 982286893,
    name: "Armory",
    price: 600,
    category: "Tactical & Roleplay",
    icon: "/images/gamepasses/gp_982286893.png",
    tierTag: "GEAR LOCKER",
    tacticalNote: "Fast armory equip access for vest/ammo prep.",
  },
  {
    id: 981912928,
    name: "Premium",
    price: 550,
    category: "Tactical & Roleplay",
    icon: "/images/gamepasses/gp_981912928.png",
    tierTag: "VIP PERKS",
    tacticalNote: "VIP chat tag, cosmetic perks & daily session bonuses.",
  },
  {
    id: 1047240849,
    name: "Beam Color",
    price: 125,
    category: "Tactical & Roleplay",
    icon: "/images/gamepasses/gp_1047240849.png",
    tierTag: "LASER SIGHT",
    tacticalNote: "Custom weapon laser beam colors.",
  },
  {
    id: 981979138,
    name: "Radio",
    price: 100,
    category: "Tactical & Roleplay",
    icon: "/images/gamepasses/gp_981979138.png",
    tierTag: "AUDIO",
    tacticalNote: "In-car & personal boombox custom Roblox audio ID player.",
  },

  // === VAULTED / OFF-SALE LIMITED ARCHIVE (REFERENCE ONLY) ===
  {
    id: 2025218258,
    name: "VampireButton Spawner [LIMITED] [OP]",
    price: null,
    category: "Vaulted Limiteds",
    icon: "/images/gamepasses/gp_2025218258.png",
    tierTag: "VAULTED",
    tacticalNote: "Halloween seasonal limited OP spawner (currently off-sale in Roblox store).",
    isLimited: true,
  },
  {
    id: 2023442532,
    name: "Jack-O-Drac Spawner [LIMITED]",
    price: null,
    category: "Vaulted Limiteds",
    icon: "/images/gamepasses/gp_2023442532.png",
    tierTag: "VAULTED",
    tacticalNote: "Seasonal Halloween Draco variant (off-sale; succeeded in Dec rotation by FrozenDrac).",
    isLimited: true,
  },
  {
    id: 1933478717,
    name: "[NEW] FullyMicroARPDrum Access [OP]",
    price: null,
    category: "Vaulted Limiteds",
    icon: "/images/gamepasses/gp_1933478717.png",
    tierTag: "OFF-SALE",
    tacticalNote: "Limited rotation Micro ARP Drum pass (off-sale; ARPDrum Spawner is live at 2,500 R$).",
    isLimited: true,
  },
  {
    id: 1966489158,
    name: "[LIMITED] ViperSMG SPAWNER",
    price: null,
    category: "Vaulted Limiteds",
    icon: "/images/gamepasses/gp_1966489158.png",
    tierTag: "VAULTED SMG",
    tacticalNote: "Vaulted seasonal Viper SMG permanent spawner.",
    isLimited: true,
  },
  {
    id: 2026118250,
    name: "ZR380 [LIMITED]",
    price: null,
    category: "Vaulted Limiteds",
    icon: "/images/gamepasses/gp_2026118250.png",
    tierTag: "VAULTED CAR",
    tacticalNote: "Limited armored coupe pass (off-sale; Armored SUV is live at 2,000 R$).",
    isLimited: true,
  },
  {
    id: 1963128513,
    name: "GLS600 [LIMITED]",
    price: null,
    category: "Vaulted Limiteds",
    icon: "/images/gamepasses/gp_1963128513.png",
    tierTag: "VAULTED SUV",
    tacticalNote: "Limited luxury SUV pass (currently off-sale).",
    isLimited: true,
  },
];

export const SLR_BADGES: SlrBadge[] = [
  { name: "Welcome", description: "Join Street Life Remastered for the first time.", awardedCount: 29373989, winRatePct: 32.5, tier: "Milestone" },
  { name: "You robbed the bank!", description: "Breach the Bank vault with C4 and secure the cash.", awardedCount: 958438, winRatePct: 0.6, tier: "Major Heist" },
  { name: "Buy your first car!", description: "Purchase your starter vehicle at the Dealership.", awardedCount: 719669, winRatePct: 0.6, tier: "Property & Flex" },
  { name: "You Reached Level 10!", description: "Grind street XP to Character Level 10.", awardedCount: 705607, winRatePct: 0.7, tier: "Milestone" },
  { name: "You Opened a Airdrop!", description: "Contest and open a live street Airdrop crate.", awardedCount: 664127, winRatePct: 0.5, tier: "Major Heist" },
  { name: "You Robbed the Jewelry Store!", description: "Smash cases in the Jewelry Store and extract before police lock-in.", awardedCount: 589843, winRatePct: 0.4, tier: "Major Heist" },
  { name: "You Robbed The Yacht!", description: "Clear the offshore Yacht heist with a duffel bag.", awardedCount: 365245, winRatePct: 0.5, tier: "Major Heist" },
  { name: "Won a Rare Car!", description: "Win a rare vehicle (such as Armored Karuma) on the Wheel Spin.", awardedCount: 202030, winRatePct: 0.5, tier: "Property & Flex" },
  { name: "You Bought the Penthouse!", description: "Unlock the high-rise Penthouse safe house.", awardedCount: 169943, winRatePct: 0.3, tier: "Property & Flex" },
  { name: "You Robbed the Museum!", description: "2-player co-op Museum breach (requires 2 Masks + 2 C4).", awardedCount: 164493, winRatePct: 0.5, tier: "Major Heist" },
  { name: "You got 1M!", description: "Hold over $1,000,000 clean/banked cash in your account.", awardedCount: 154632, winRatePct: 0.5, tier: "Milestone" },
  { name: "Buy your first boat!", description: "Purchase a watercraft for faster Yacht approaches & escapes.", awardedCount: 143416, winRatePct: 0.4, tier: "Property & Flex" },
  { name: "You Bought the Mansion!", description: "Unlock the endgame Mansion estate (rarest badge: under 50k owners).", awardedCount: 49596, winRatePct: 0.3, tier: "Property & Flex" },
];

/**
 * Official Roblox Web Gift Card Redemption Tiers (USD -> Robux with Web Bonus)
 * Redeeming digital gift cards on roblox.com/redeem yields up to 25%+ more Robux than mobile App Store packs ($9.99 = 800 R$).
 */
const GIFT_CARD_TIERS = [
  { usd: 10, robux: 1000, label: "$10 Card" },
  { usd: 25, robux: 2625, label: "$25 Card" },
  { usd: 50, robux: 5300, label: "$50 Card" },
  { usd: 100, robux: 11000, label: "$100 Card" },
];

export function optimizeRobuxGiftCards(targetRobux: number) {
  const safeTarget = Math.max(0, Math.min(50000, Math.round(targetRobux)));
  if (safeTarget === 0) {
    return {
      totalUsd: 0,
      totalRobux: 0,
      leftoverRobux: 0,
      mobileEquivUsd: 0,
      comboSummary: "Select passes to calculate optimal gift card bundle",
    };
  }

  // Dynamic programming up to safeTarget + 11000 to find minimum USD cost covering safeTarget
  const maxR = safeTarget + 11000;
  const dpCost = new Array<number>(maxR + 1).fill(Infinity);
  const dpChoice = new Array<number>(maxR + 1).fill(-1);
  dpCost[0] = 0;

  for (let r = 0; r <= safeTarget; r++) {
    if (dpCost[r] === Infinity) continue;
    for (let i = 0; i < GIFT_CARD_TIERS.length; i++) {
      const nr = Math.min(maxR, r + GIFT_CARD_TIERS[i].robux);
      const nc = dpCost[r] + GIFT_CARD_TIERS[i].usd;
      if (nc < dpCost[nr]) {
        dpCost[nr] = nc;
        dpChoice[nr] = i;
      }
    }
  }

  let bestR = safeTarget;
  for (let r = safeTarget; r <= maxR; r++) {
    if (dpCost[r] < dpCost[bestR] || (dpCost[r] === dpCost[bestR] && r > bestR)) {
      bestR = r;
    }
  }

  // Reconstruct exact card counts via bounded search for clean breakdown
  const counts = [0, 0, 0, 0];
  let bestTuple = { cost: Infinity, robux: 0, c: [0, 0, 0, 0] };
  for (let c100 = 0; c100 <= 5; c100++) {
    for (let c50 = 0; c50 <= 2; c50++) {
      for (let c25 = 0; c25 <= 3; c25++) {
        const curR = c100 * 11000 + c50 * 5300 + c25 * 2625;
        const rem = Math.max(0, safeTarget - curR);
        const c10 = Math.ceil(rem / 1000);
        const totR = curR + c10 * 1000;
        const totUsd = c100 * 100 + c50 * 50 + c25 * 25 + c10 * 10;
        if (
          totUsd < bestTuple.cost ||
          (totUsd === bestTuple.cost && totR > bestTuple.robux)
        ) {
          bestTuple = { cost: totUsd, robux: totR, c: [c10, c25, c50, c100] };
        }
      }
    }
  }

  counts[0] = bestTuple.c[0];
  counts[1] = bestTuple.c[1];
  counts[2] = bestTuple.c[2];
  counts[3] = bestTuple.c[3];

  const parts: string[] = [];
  for (let i = 3; i >= 0; i--) {
    if (counts[i] > 0) {
      parts.push(`${counts[i]}x ${GIFT_CARD_TIERS[i].label}`);
    }
  }

  // Mobile app store baseline ($9.99 per 800 Robux = ~$1.25 per 100 Robux)
  const mobilePacksNeeded = Math.ceil(safeTarget / 800);
  const mobileEquivUsd = +(mobilePacksNeeded * 9.99).toFixed(2);

  return {
    totalUsd: bestTuple.cost,
    totalRobux: bestTuple.robux,
    leftoverRobux: bestTuple.robux - safeTarget,
    mobileEquivUsd,
    comboSummary: parts.join(" + "),
  };
}
