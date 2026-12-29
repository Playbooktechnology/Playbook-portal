# El Radar

El módulo del home que sustituyó a "El Marcador de Negocios" (retirado en
Fase 5, 2026-12-16 — ver `/marcador`, que sigue en línea como archivo).
Diseñado para funcionar sin que nadie lo toque: no hay una tarea manual
semanal como la que tenía el Marcador.

## Qué muestra

Hasta 4 "hilos" — historias en curso que Playbook está siguiendo — con,
para cada uno: cuántas notas tiene en los últimos 14 días, su nombre, la
etiqueta "Nuevo" si hubo una nota hoy (hora de México), y el titular de su
nota más reciente. El primero, en orden, va en una tarjeta negra destacada.
Nunca muestra fechas.

Reglas de entrada: un hilo entra con 3+ notas en los últimos 14 días. Si no
hay 4 así, se completa con hilos de 2 notas (nunca de 1). El orden es por
cantidad de notas y, en empate, por la nota más reciente.

## Los dos respaldos

Si ni siquiera 2 hilos tienen actividad real, el módulo no se vacía ni
muestra un error — cae en uno de dos respaldos, con la misma maqueta:

1. **"Lo más leído del mes"** — las 4 notas más leídas de los últimos 30
   días (GA4, o el conteo propio del sitio si GA4 no está disponible). Por
   la misma regla editorial que ya rige `MostReadSection.tsx`, nunca se
   publican las lecturas reales: el "número grande" es el lugar (01-04) y
   la barra es solo relativa al primero.
2. **"La Lana del Deporte"** — si no hay ninguna métrica de lecturas
   disponible (sitio nuevo, GA4 caído), las 4 notas más recientes de La
   Lana del Deporte. Aquí la barra no mide nada real.

`/api/salud/portada` expone si el módulo está hoy en algún respaldo
(`radar.enRespaldo`), y la alerta diaria de GitHub Actions abre un aviso
informativo si lleva 3 días seguidos así — ver más abajo.

**Al día de hoy (2026-12-16) el módulo está en el respaldo 1** porque
ninguna nota publicada tiene todavía el campo `hilo` puesto — el backfill
real (ver abajo) no se ha corrido contra la base de datos de producción.
Es el comportamiento esperado, no un error.

## Cómo se arma: `data/hilos.json`

Los hilos viven en el repo, no en la base de datos — igual que
`data/marcador.json`. Cada uno:

```json
{
  "id": "mundial-femenil-2027",
  "nombre": "Mundial Femenil Brasil 2027",
  "descripcion": "",
  "reglas": { "etiquetas": [], "palabras_titulo": ["Mundial Femenil 2027"] },
  "exclusiones": { "palabras_titulo": [] },
  "activo": true
}
```

- `id`: minúsculas y guiones, sin espacios. Define la URL (`/hilo/<id>`) —
  cambiarlo rompe cualquier link ya compartido a ese hilo.
- `nombre`: el que se ve en el sitio. Cambiarlo es seguro, no afecta nada
  más.
- `reglas.palabras_titulo` / `reglas.etiquetas`: una nota entra a este hilo
  si su título contiene alguna de esas palabras (sin distinguir
  mayúsculas/acentos) o si trae alguna de esas etiquetas de taxonomía.
- `exclusiones.palabras_titulo`: si el título trae alguna de estas, el hilo
  queda en 0 para esa nota aunque coincida con una regla — para notas que
  mencionan el tema de pasada sin ser realmente sobre él.
- `activo`: un hilo con `false` deja de recibir notas nuevas (ni por regla
  ni manualmente — ver abajo) y desaparece de "Temas en seguimiento", pero
  su página en `/hilo/<id>` sigue existiendo (no indexable) para no romper
  links ya compartidos.

### Agregar un hilo nuevo

1. Agregar el objeto a `data/hilos.json`.
2. `npm run hilos:validar` (o se valida solo en cada build —
   `scripts/validate-hilos.ts`, el build falla si algo está mal escrito).
3. Memo aprueba el nombre antes de que entre en producción (regla del
   encargo original) — no hace falta nada más técnico.

### Renombrar un hilo

Cambiar solo `nombre` en `data/hilos.json`. El `id` (y por lo tanto la URL)
se queda igual, así que no hace falta avisar a nadie más.

### Retirar un hilo

Poner `activo: false`. No borrarlo del archivo — eso dejaría notas viejas
con un `hilo` apuntando a un id que ya no existe, lo cual el build solo
avisa como warning, nunca rompe nada, pero es ruido evitable.

## Cómo se le asigna el hilo a una nota

Cada nota tiene un campo opcional `articles.hilo` en la base de datos.
Prioridad (`lib/hilos.ts`'s `asignarHilo`):

1. Si la nota trae `hilo` puesto a mano y ese id existe y sigue activo,
   ese gana — siempre, aunque las reglas automáticas apunten a otro hilo.
2. Si no, gana el hilo cuyas reglas tengan más coincidencias con el título
   / etiquetas de la nota.
3. Si no coincide con ninguno, la nota queda sin hilo: simplemente no
   aparece en El Radar. No es un error.

### Forzar el hilo de una nota a mano

Poner el campo `hilo` de esa nota (en el CMS / admin) al `id` exacto de
`data/hilos.json`. Gana sobre cualquier regla automática. Si se pone un id
que no existe o que está `activo: false`, se ignora silenciosamente (con
un warning en los logs del build) y decide la regla automática en su
lugar — nunca rompe el build.

### El flujo normal: `publish-sourced-article`

Al publicar una nota desde un link externo, la skill propone un hilo si
las reglas de `data/hilos.json` dan un único match claro — nunca lo fuerza
ni bloquea la publicación, y nunca inventa un hilo nuevo sobre la marcha
(ver `.claude/playbook-editorial/fields-and-taxonomy.md`).

### El backfill de notas ya publicadas

`scripts/backfill-hilos.ts` (con `--dry-run`/`--apply`) recorre las notas
de los últimos 60 días y les asigna el hilo que les tocaría por reglas.
**Nunca se corrió contra producción en esta fase** (esta sesión no tiene
`POSTGRES_URL`) — alguien con acceso a la base de datos real debe correr
`npm run tsx scripts/backfill-hilos.ts -- --dry-run` primero y revisar la
tabla de casos dudosos (empates entre dos hilos) antes de `--apply`. Ver
`docs/radar-backfill-preview.md` para la vista previa hecha con los datos
públicos del sitio (no la base de datos real) y los dos casos de empate
encontrados ahí.

## Si Memo no hace nada

El módulo sigue funcionando solo: cada build (y cada revalidación diaria)
vuelve a contar las notas de los últimos 14 días, así que un hilo puede
crecer, dejar de calificar o un respaldo puede activarse o desactivarse sin
que nadie publique código nuevo ni toque `data/hilos.json`. Lo único que
requiere una decisión de Memo es aprobar el nombre de un hilo nuevo cuando
`publish-sourced-article` proponga crear uno (hoy esa skill no crea hilos
sola, solo asigna entre los que ya existen — crear uno nuevo sigue siendo
una edición manual de `data/hilos.json`).

Si El Radar lleva 3 días seguidos mostrando un respaldo, la alerta diaria
de GitHub Actions (`.github/workflows/alerta-frescura.yml`) abre un issue
informativo `[Aviso] El Radar en modo respaldo` — no bloquea nada, es solo
una señal de que puede valer la pena revisar si falta un hilo o si las
reglas de alguno dejaron de capturar lo que se está publicando.

## Pendiente de alguien con acceso a la base de datos real

- Correr el backfill real (`scripts/backfill-hilos.ts --dry-run`, luego
  `--apply`) — hoy ninguna nota publicada tiene `hilo`, por eso el sitio
  muestra el respaldo 1.
- Revisar la migración de Postgres `drizzle/0016_article_hilo.sql` (agrega
  la columna `hilo`, nullable, aditiva) — no se pudo probar contra una base
  de datos real en esta sesión.
- Confirmar el desempate entre `derechos-tv` y `mundial-2030` en los dos
  casos de empate que encontró la vista previa del backfill (ver
  `docs/radar-backfill-preview.md`).

## Archivos relevantes

- `data/hilos.json` — los hilos.
- `lib/hilos.ts` — esquema, validación, `asignarHilo`, `matchScore`.
- `lib/radar.ts` — lógica pura del módulo (ventana de 14 días, selección,
  respaldo, "Nuevo", barra de intensidad). Sin JSX, para poder probarla
  con un reloj simulado — `scripts/test-radar.ts` (`npm run test:radar`).
- `components/home/RadarBoard.tsx` — arma los datos (servidor).
- `components/home/RadarWidget.tsx` — solo presentación.
- `app/(public)/hilo/[id]/page.tsx` — página de un hilo.
- `app/(public)/temas-en-seguimiento/page.tsx` — índice de todos los hilos
  activos.
- `app/api/salud/portada/route.ts` + `.github/workflows/alerta-frescura.yml`
  — la alerta diaria.
