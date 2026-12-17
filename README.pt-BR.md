<p align="center"><img src="assets/demo.gif" alt="ARA 1077 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1077 logo" width="120"></p>

# ARA 1077 — Atlas de Pontes

**Pontes por rio e região, com idade e estado — só na sua máquina.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1077/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1077 mapeia dados e lugares de pontes: cada ponte (rio, região, ano, comprimento, estado, x/y esquemático) vira idade no ano de referência fixo 2026, contagens por rio, região e estado, idade e comprimento médios e a ponte mais antiga — desenhada num mapa esquemático de rios.

- Mapa esquemático de rios em largura total com pontes coloridas por estado
- Cartões de indicadores (pontes, rios, regiões, idade média) e ranking por idade
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo determinística offline, gráfico SVG do próprio código

## Interface

![ARA 1077](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

Sem dependências externas. Só biblioteca padrão. (TypeScript on Node 22+, standard library only)

```bash
./bin/ara1077 demo
./bin/ara1077 atlas exemplo/pontes.json
./bin/ara1077 grafico assets/grafico.svg
./bin/ara1077 serve   # http://127.0.0.1:10770
make check
```

## Demo determinística

```text
ARA 1077 — Bridge Atlas (demo, 2026-12-17)
- Vale Verde Bridge    Rio Vale    South    1939  age  87   140 m  critical
- Serra Azul Bridge    Rio Pedra   West     1954  age  72   180 m  poor
- Aurora Bridge        Rio Claro   Central  1968  age  58   420 m  fair
- Porto Bridge         Rio Maré    East     1972  age  54   310 m  fair
- Farol Bridge         Rio Maré    East     1985  age  41   260 m  good
- Jardim Bridge        Rio Claro   Central  2008  age  18    95 m  good
6 bridges · 4 rivers · 4 regions · mean age 55.0 years · total length 1405 m · oldest Vale Verde Bridge (87 years)
```

## Exemplo de entrada

See [`exemplo/`](exemplo/) — dados fictícios e fixos (data de referência 2026-12-17), totalmente offline.

## API local

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1077","porta":10770}` |
| GET | `/api/demo` | resumo da demo determinística |
| POST | `/api/atlas` | mapear `{"bridges":[...]}` |

## Testes

```bash
make test
make check   # testes + diff do gráfico byte a byte + demo + exemplo
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com a preferência salva em `localStorage`.

## Limites honestos

Atlas esquemático dos dados que você fornece, não um levantamento geográfico: as posições (x/y) são ilustrativas. **Não** substitui cartografia oficial, registros de inspeção nem o órgão responsável.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
