// main.ts — CLI of ARA 1077 Bridge Atlas (Atlas de Pontes).
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analyze, AtlasError, demoBridges, reportText } from "./atlas.ts";
import { chartSvg } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };
const AJUDA = `ARA 1077 · Bridge Atlas ${VERSAO}
A schematic map of bridges by river and region — local and private.
Usage:
  ./bin/ara1077 demo [--lang en|pt|es]   offline demo (fictional bridges)
  ./bin/ara1077 atlas exemplo/pontes.json  map bridges from a JSON file
  ./bin/ara1077 grafico [out.svg]        chart SVG from the code itself
  ./bin/ara1077 serve                    atlas at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1077 --version                version
Input JSON: {"bridges":[{name, river, region, year, length_m, condition, x, y}]}
with condition good|fair|poor|critical and schematic x/y in 0-100.`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}
export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  const lang = opcao(argv, "--lang") ?? "en";
  try {
    if (cmd === "--version" || cmd === "version") {
      console.log(`ara1077 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      console.log(reportText(analyze({ bridges: demoBridges() }), lang));
    } else if (cmd === "atlas") {
      const file = rest.find((a) => !a.startsWith("--") && a !== lang);
      if (!file) throw new AtlasError("usage: ara1077 atlas exemplo/pontes.json");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new AtlasError(`could not read JSON from ${file}: ${(e as Error).message}`); }
      console.log(reportText(analyze(parsed), lang));
    } else if (cmd === "grafico") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, chartSvg()); console.log(`wrote ${file}`); }
      else process.stdout.write(chartSvg());
    } else if (cmd === "serve") {
      servir(Number(opcao(rest, "--porta") ?? PORTA_PADRAO));
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
