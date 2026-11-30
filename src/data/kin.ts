export type Rarity = "Common" | "Uncommon" | "Rare" | "Mythic";
export type Species = "Bramble" | "Lumen" | "Cinder" | "Tide";

export type Kin = {
  id: string;
  name: string;
  species: Species;
  rarity: Rarity;
  level: number;
  exp: number;
  expNext: number;
  stats: { str: number; agi: number; vit: number; int: number; dex: number; luk: number };
  appearance: { motif: string; eyes: string; accent: string };
  equipment: string[];
  owner: string;
  mintAddress: string | null;
  isSample: true;
  priceSol: number | null;
  listed: boolean;
  blurb: string;
};

export const SPECIES: Species[] = ["Bramble", "Lumen", "Cinder", "Tide"];
export const RARITIES: Rarity[] = ["Common", "Uncommon", "Rare", "Mythic"];

export const KIN: Kin[] = [
  {
    id: "VL-0142",
    name: "Mosswick",
    species: "Bramble",
    rarity: "Rare",
    level: 18,
    exp: 640,
    expNext: 900,
    stats: { str: 22, agi: 14, vit: 19, int: 11, dex: 13, luk: 9 },
    appearance: { motif: "bark collar", eyes: "amber", accent: "fern cloak" },
    equipment: ["Thorncudgel", "Root Band"],
    owner: "Sample steward",
    mintAddress: null,
    isSample: true,
    priceSol: 2.4,
    listed: true,
    blurb: "A hollow-keeper who tracks by scent of wet bark. Species stays Bramble; gear and dye can change.",
  },
  {
    id: "VL-0208",
    name: "Pell",
    species: "Lumen",
    rarity: "Mythic",
    level: 27,
    exp: 120,
    expNext: 1400,
    stats: { str: 9, agi: 21, vit: 12, int: 28, dex: 16, luk: 18 },
    appearance: { motif: "moth antennae", eyes: "dusk blue", accent: "lavender wrap" },
    equipment: ["Lantern Pin"],
    owner: "Sample steward",
    mintAddress: null,
    isSample: true,
    priceSol: 8.1,
    listed: true,
    blurb: "Carries a quiet glow used as a trail marker, never as a weapon of record.",
  },
  {
    id: "VL-0077",
    name: "Emberpuck",
    species: "Cinder",
    rarity: "Uncommon",
    level: 12,
    exp: 210,
    expNext: 600,
    stats: { str: 18, agi: 16, vit: 15, int: 8, dex: 12, luk: 7 },
    appearance: { motif: "short horns", eyes: "coal", accent: "ash cape" },
    equipment: ["Cinder Knife"],
    owner: "Sample steward",
    mintAddress: null,
    isSample: true,
    priceSol: 0.85,
    listed: true,
    blurb: "Compact scales, quick hands. Still a Cinder after every dye and charm.",
  },
  {
    id: "VL-0311",
    name: "Brine",
    species: "Tide",
    rarity: "Rare",
    level: 21,
    exp: 40,
    expNext: 1100,
    stats: { str: 14, agi: 19, vit: 17, int: 15, dex: 20, luk: 11 },
    appearance: { motif: "fin ears", eyes: "pearl", accent: "kelp clasp" },
    equipment: ["Reed Spear", "Shell Guard"],
    owner: "Sample steward",
    mintAddress: null,
    isSample: true,
    priceSol: 3.2,
    listed: true,
    blurb: "Reads currents the way scouts read wind. Not minted. Not for sale on a chain.",
  },
  {
    id: "VL-0044",
    name: "Thistle",
    species: "Bramble",
    rarity: "Common",
    level: 6,
    exp: 80,
    expNext: 240,
    stats: { str: 10, agi: 9, vit: 12, int: 7, dex: 8, luk: 6 },
    appearance: { motif: "bud horns", eyes: "leaf", accent: "twine sash" },
    equipment: ["Practice Stake"],
    owner: "Unassigned sample",
    mintAddress: null,
    isSample: true,
    priceSol: null,
    listed: false,
    blurb: "Starter silhouette used to show collection layout. Clearly not a blockchain asset.",
  },
  {
    id: "VL-0188",
    name: "Wisp",
    species: "Lumen",
    rarity: "Uncommon",
    level: 9,
    exp: 300,
    expNext: 420,
    stats: { str: 7, agi: 15, vit: 8, int: 16, dex: 11, luk: 13 },
    appearance: { motif: "soft nimbus", eyes: "pale gold", accent: "ribbon" },
    equipment: [],
    owner: "Unassigned sample",
    mintAddress: null,
    isSample: true,
    priceSol: 1.1,
    listed: true,
    blurb: "Light enough that armor is mostly cloth. Identity stays Lumen.",
  },
  {
    id: "VL-0260",
    name: "Kiln",
    species: "Cinder",
    rarity: "Mythic",
    level: 31,
    exp: 900,
    expNext: 1600,
    stats: { str: 26, agi: 14, vit: 22, int: 17, dex: 13, luk: 10 },
    appearance: { motif: "cracked gold horns", eyes: "white-hot", accent: "forge wrap" },
    equipment: ["Heartbrand", "Ember Plate"],
    owner: "Sample steward",
    mintAddress: null,
    isSample: true,
    priceSol: null,
    listed: false,
    blurb: "Shown as an unlisted showcase. Purchase controls stay disabled.",
  },
  {
    id: "VL-0091",
    name: "Nere",
    species: "Tide",
    rarity: "Common",
    level: 4,
    exp: 20,
    expNext: 160,
    stats: { str: 8, agi: 11, vit: 9, int: 8, dex: 10, luk: 7 },
    appearance: { motif: "small gills", eyes: "sea glass", accent: "cord" },
    equipment: ["Driftwood"],
    owner: "Unassigned sample",
    mintAddress: null,
    isSample: true,
    priceSol: 0.4,
    listed: true,
    blurb: "A sample listing with a display price only. No wallet, no transfer.",
  },
];

export function powerOf(k: Kin) {
  const s = k.stats;
  return s.str * 2 + s.agi + s.vit * 2 + s.int + s.dex + Math.floor(s.luk / 2) + k.level * 3;
}

export function findKin(id: string) {
  return KIN.find((k) => k.id === id);
}
