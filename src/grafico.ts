// grafico.ts — condition-count bars, deterministic byte-for-byte.
import { analyze, demoBridges } from "./atlas.ts";

export function chartSvg(): string {
  const s = analyze({ bridges: demoBridges() });
  const rows: Array<[string, number, string]> = [
    ["good", s.by_condition.good, "#34d399"],
    ["fair", s.by_condition.fair, "#facc15"],
    ["poor", s.by_condition.poor, "#ffb340"],
    ["critical", s.by_condition.critical, "#ff5a5a"],
  ];
  const max = Math.max(1, ...rows.map((r) => r[1]));
  let out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 420" role="img" aria-label="Bridges by condition">\n`;
  out += `<rect width="880" height="420" fill="#06181f"/><text x="40" y="46" font-family="monospace" font-size="24" font-weight="700" fill="#eafcff">ARA 1077 — Bridges by condition</text>\n`;
  rows.forEach(([label, v, color], i) => {
    const y = 86 + i * 76;
    const w = (v / max) * 460;
    out += `<text x="40" y="${y + 24}" font-family="monospace" font-size="17" fill="#bdeefb">${label}</text>`;
    out += `<rect x="190" y="${y}" width="${w.toFixed(1)}" height="38" rx="10" fill="${color}"/>`;
    out += `<text x="${(202 + w).toFixed(1)}" y="${y + 24}" font-family="monospace" font-size="17" font-weight="700" fill="#ffffff">${v}</text>\n`;
  });
  out += `</svg>\n`;
  return out;
}
