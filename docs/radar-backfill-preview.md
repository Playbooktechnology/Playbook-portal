# El Radar — preview del backfill de hilos (Fase 2, punto 4)

**Esto es una previsualización, no el backfill real.** El script que hace el
backfill de verdad es `scripts/backfill-hilos.ts` y necesita `POSTGRES_URL`
contra producción — esta sesión no lo tiene (ver nota de método en
`docs/radar-hilos-propuesta.md`). Esta tabla usa el mismo algoritmo
(`lib/hilos.ts`'s `matchScore`, aplicado a `data/hilos.json` tal como quedó
aprobado) pero contra los títulos sacados de `feed.xml`/`sitemap.xml`
públicos, los mismos ~216 artículos de los últimos 60 días de la Fase 1.
Antes de aplicar el backfill real, alguien con acceso a la base debe correr:

```bash
POSTGRES_URL=... npx tsx scripts/backfill-hilos.ts --dry-run
```

y comparar contra esta tabla — deberían coincidir casi nota por nota, salvo
alguna que el feed público no trajo completa o que ya tenga `hilo` puesto a
mano.

## Resultado (preview)

| | |
|---|---|
| Total notas (60d) | 216 |
| Con hilo propuesto | 60 |
| Sin hilo (no es un error — la mayoría de las notas no debe entrar a ningún hilo) | 156 |

| Hilo | Notas (60d) |
|---|---|
| Mundial Femenil Brasil 2027 (`mundial-femenil-2027`) | 9 |
| Las apuestas deportivas, bajo la lupa (`apuestas`) | 11 |
| Derechos de TV: quién vende y quién compra (`derechos-tv`) | 7 |
| Dueños que entran y salen del fútbol inglés (`duenos-futbol-ingles`) | 6 |
| El tenis femenil busca nuevos patrocinadores (`tenis-femenil-patrocinios`) | 6 |
| La expansión de la NBA (`nba-expansion`) | 5 |
| Super Bowl LXI: el negocio detrás (`super-bowl`) | 4 |
| El relanzamiento de Nike (`nike`) | 4 |
| Quién manda en la Liga MX (`liga-mx-gobernanza`) | 3 |
| Camino a México-EE.UU. 2031 (Mundial Femenil) (`mundial-femenil-2031`) | 2 |
| Fox Sports México se transforma (`fox-sports-mx`) | 2 |
| El negocio del Mundial 2030-2034 (`mundial-2030`) | 1 |

## Casos dudosos (empate entre dos hilos)

Con la regla final de `scripts/backfill-hilos.ts` — dudoso es un **empate**
entre hilos, no solo una sola palabra clave acertada — salieron **2**, muy por
debajo del límite de 10 del punto 4, así que el script real no debería
detenerse a pedir revisión:

| Fecha | Empate | Nota |
|---|---|---|
| 2026-10-22 | `derechos-tv` / `mundial-2030` | *Mundial 2030: FIFA busca comprador para sus derechos de TV en Estados Unidos* |
| 2026-12-11 | `derechos-tv` / `mundial-2030` | *Netflix gana los derechos de transmisión del Mundial 2030 y 2034 en Estados Unidos* |

Las dos son genuinamente de ambos hilos (venden/compran derechos de TV **del**
Mundial 2030). `asignarHilo()` las resuelve a favor de `derechos-tv` (gana el
primero en `data/hilos.json` en caso de empate, la regla de desempate que
quedó documentada en `lib/hilos.ts`). Si prefieres que estas dos vayan a
`mundial-2030` en vez de `derechos-tv`, dímelo y reordeno el archivo (el
orden decide el desempate) o les pongo `hilo` a mano.

**Nota de honestidad sobre el método:** la primera versión de este análisis
marcaba como "dudoso" cualquier nota que acertara una sola palabra clave, lo
que etiquetó 50 de las 60 asignaciones como dudosas — un criterio inútil,
porque casi todos los hilos se definieron a propósito con una frase
distintiva de un solo acierto (p. ej. "Mundial Femenil 2027"). Corregí la
regla a "solo empates" antes de entregar esta tabla; queda así en
`scripts/backfill-hilos.ts`.

## Siguiente paso

1. Revisar esta tabla (o, mejor, la que salga de `--dry-run` contra la base
   real).
2. `POSTGRES_URL=... npx tsx scripts/backfill-hilos.ts --apply`.
