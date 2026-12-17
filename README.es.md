<p align="center"><img src="assets/demo.gif" alt="ARA 1077 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1077 logo" width="120"></p>

# ARA 1077 — Atlas de Puentes

**Puentes por río y región, con edad y estado — solo en tu máquina.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1077/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1077 mapea datos y lugares de puentes: cada puente (río, región, año, longitud, estado, x/y esquemático) se convierte en edad en el año de referencia fijo 2026, conteos por río, región y estado, edad y longitud medias y el puente más antiguo — dibujado en un mapa esquemático de ríos.

- Mapa esquemático de ríos a ancho completo con puentes coloreados por estado
- Tarjetas de indicadores (puentes, ríos, regiones, edad media) y ranking por edad
- Interfaz trilingüe EN (por defecto) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista sin conexión, gráfico SVG del propio código

## Interfaz

![ARA 1077](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (TypeScript on Node 22+, standard library only)

```bash
./bin/ara1077 demo
./bin/ara1077 atlas exemplo/pontes.json
./bin/ara1077 grafico assets/grafico.svg
./bin/ara1077 serve   # http://127.0.0.1:10770
make check
```

## Demo determinista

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

## Ejemplo de entrada

See [`exemplo/`](exemplo/) — datos ficticios y fijos (fecha de referencia 2026-12-17), totalmente sin conexión.

## API local

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1077","porta":10770}` |
| GET | `/api/demo` | resumen de la demo determinista |
| POST | `/api/atlas` | mapear `{"bridges":[...]}` |

## Pruebas

```bash
make test
make check   # pruebas + diff del gráfico byte a byte + demo + ejemplo
```

## Privacidad

Funciona solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN por defecto, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos

Atlas esquemático de los datos que aportas, no un levantamiento geográfico: las posiciones (x/y) son ilustrativas. **No** sustituye la cartografía oficial, los registros de inspección ni al organismo responsable.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).
