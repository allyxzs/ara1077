// atlas.ts — core of ARA 1077 Bridge Atlas: bridges by river/region, age, condition.
export const REFERENCE_YEAR = 2026;
export type Condition = "good" | "fair" | "poor" | "critical";

export interface Bridge {
  name: string; river: string; region: string; year: number;
  length_m: number; condition: Condition; x: number; y: number;
}
export interface BridgeReport extends Bridge { age_years: number; }
export interface AtlasSummary {
  agent: string; date: string; count: number;
  mean_age_years: number; total_length_m: number; mean_length_m: number;
  oldest: string; oldest_age_years: number;
  by_region: Record<string, number>; by_river: Record<string, number>;
  by_condition: Record<Condition, number>;
  bridges: BridgeReport[];
}
export class AtlasError extends Error {}

export function demoBridges(): Bridge[] {
  return [
    { name: "Aurora Bridge", river: "Rio Claro", region: "Central", year: 1968, length_m: 420, condition: "fair", x: 52, y: 48 },
    { name: "Farol Bridge", river: "Rio Maré", region: "East", year: 1985, length_m: 260, condition: "good", x: 78, y: 38 },
    { name: "Serra Azul Bridge", river: "Rio Pedra", region: "West", year: 1954, length_m: 180, condition: "poor", x: 22, y: 30 },
    { name: "Jardim Bridge", river: "Rio Claro", region: "Central", year: 2008, length_m: 95, condition: "good", x: 58, y: 62 },
    { name: "Porto Bridge", river: "Rio Maré", region: "East", year: 1972, length_m: 310, condition: "fair", x: 84, y: 58 },
    { name: "Vale Verde Bridge", river: "Rio Vale", region: "South", year: 1939, length_m: 140, condition: "critical", x: 38, y: 82 },
  ];
}

const CONDITIONS: Condition[] = ["good", "fair", "poor", "critical"];
const round2 = (v: number): number => Math.round(v * 100) / 100;

export function analyze(input: unknown): AtlasSummary {
  const list: unknown = Array.isArray(input) ? input
    : (input as { bridges?: unknown })?.bridges;
  if (!Array.isArray(list) || list.length === 0)
    throw new AtlasError("expected {\"bridges\":[...]} with at least one bridge");
  const bridges: BridgeReport[] = list.map((raw, i) => {
    const b = raw as Partial<Bridge>;
    if (typeof b.name !== "string" || !b.name.trim()) throw new AtlasError(`bridge ${i}: missing name`);
    if (typeof b.river !== "string" || typeof b.region !== "string")
      throw new AtlasError(`bridge ${i}: missing river/region`);
    if (!Number.isInteger(b.year) || (b.year as number) < 1000 || (b.year as number) > REFERENCE_YEAR)
      throw new AtlasError(`bridge ${i}: invalid year`);
    if (typeof b.length_m !== "number" || b.length_m <= 0)
      throw new AtlasError(`bridge ${i}: invalid length_m`);
    if (!CONDITIONS.includes(b.condition as Condition))
      throw new AtlasError(`bridge ${i}: invalid condition`);
    const x = typeof b.x === "number" ? b.x : 50;
    const y = typeof b.y === "number" ? b.y : 50;
    if (x < 0 || x > 100 || y < 0 || y > 100) throw new AtlasError(`bridge ${i}: x/y must be 0-100`);
    return { name: b.name, river: b.river, region: b.region, year: b.year as number,
      length_m: b.length_m, condition: b.condition as Condition, x, y,
      age_years: REFERENCE_YEAR - (b.year as number) };
  });
  bridges.sort((a, b) => b.age_years - a.age_years || a.name.localeCompare(b.name));
  const by_region: Record<string, number> = {};
  const by_river: Record<string, number> = {};
  const by_condition: Record<Condition, number> = { good: 0, fair: 0, poor: 0, critical: 0 };
  for (const b of bridges) {
    by_region[b.region] = (by_region[b.region] ?? 0) + 1;
    by_river[b.river] = (by_river[b.river] ?? 0) + 1;
    by_condition[b.condition] += 1;
  }
  const total = bridges.reduce((s, b) => s + b.length_m, 0);
  return {
    agent: "ara1077", date: "2026-12-17", count: bridges.length,
    mean_age_years: round2(bridges.reduce((s, b) => s + b.age_years, 0) / bridges.length),
    total_length_m: total, mean_length_m: round2(total / bridges.length),
    oldest: bridges[0].name, oldest_age_years: bridges[0].age_years,
    by_region, by_river, by_condition, bridges,
  };
}

export function reportText(s: AtlasSummary, lang = "en"): string {
  const titles: Record<string, string> = {
    en: "ARA 1077 — Bridge Atlas (demo, 2026-12-17)",
    pt: "ARA 1077 — Atlas de Pontes (demo, 2026-12-17)",
    es: "ARA 1077 — Atlas de Puentes (demo, 2026-12-17)",
  };
  const lines = [titles[lang] ?? titles.en];
  for (const b of s.bridges)
    lines.push(`- ${b.name.padEnd(20)} ${b.river.padEnd(11)} ${b.region.padEnd(8)} ${b.year}  age ${String(b.age_years).padStart(3)}  ${String(b.length_m).padStart(4)} m  ${b.condition}`);
  lines.push(`${s.count} bridges · ${Object.keys(s.by_river).length} rivers · ${Object.keys(s.by_region).length} regions · mean age ${s.mean_age_years.toFixed(1)} years · total length ${s.total_length_m} m · oldest ${s.oldest} (${s.oldest_age_years} years)`);
  return lines.join("\n");
}
