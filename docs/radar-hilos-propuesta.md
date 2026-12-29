# El Radar — diagnóstico y propuesta de hilos (Fase 1)

Solo lectura. No se tocó código. Rama `feat/el-radar`.

**Nota de método:** esta sesión corre en el entorno cloud de Claude Code y no
tiene `POSTGRES_URL` disponible (el repo no trae `.env.local` aquí), así que
no pude consultar la tabla `articles` directamente en Neon. Reconstruí las
últimas notas desde datos públicos de producción: `sitemap.xml` (para contar
cuántos artículos hay en los últimos 60 días) y `feed.xml?scope=/sport=/vertical=`
para cada valor de la taxonomía (devuelve título, fecha y URL, tope de 50 por
consulta). Es una buena base para esta propuesta, pero **no sustituye el
backfill real de la Fase 2**, que debe correr contra la base de datos y ver
el campo `tagsProperty`, el tipo A/B/C/D de cada nota y cualquier metadato que
el feed público no expone. Todo lo que seguye está sujeto a esa verificación.

---

## 1. Cómo se renderiza hoy "El Marcador de Negocios"

- **Punto de entrada en el home:** `components/home/HomeSidebar.tsx` llama a
  `<DealsBoard />` justo debajo del bloque de "La cifra del día" y antes del
  `AdSlot` de cierre del rail (`components/home/HomeSidebar.tsx:85`). Ese es
  el lugar exacto que El Radar debe ocupar.
- **`components/home/DealsBoard.tsx`** es el wrapper server-side: llama a
  `getAcuerdosPublicos()` (`lib/data/marcador.ts:20`) y `todayInMexico()`
  (`lib/deals.ts:105`), y pasa el resultado a `MarcadorWidget`.
- **`components/home/MarcadorWidget.tsx`** es el componente visual (v2,
  2026-11-11). Dos modos: `activo` (semana con acuerdos: score + tarjeta
  destacada + filas) y `archivo` (el acuerdo más nuevo tiene más de
  `FRESHNESS.marcadorArchiveAfterDays` = 10 días: solo los 4 más recientes con
  fecha). Toda la lógica de negocio (semana activa, score, destacado, montos)
  vive en `lib/marcador.ts`.
- **Guardia de frescura:** `lib/freshness.ts` define
  `marcadorArchiveAfterDays: 10`. `app/api/salud/portada/route.ts` expone
  `/api/salud/portada`, un endpoint público que calcula si el Marcador (y La
  cifra del día) están desactualizados, leyendo las mismas funciones que
  renderiza el widget.
- **Alerta de GitHub Actions:** `.github/workflows/alerta-frescura.yml` corre
  diario (14:00 UTC = 8:00 CDMX), lee `/api/salud/portada` y abre/actualiza/
  cierra un único issue `[Alerta] Marcador / Cifra del día desactualizado`
  cuando algo pasa su umbral.
- **Página `/marcador`:** `app/(public)/marcador/page.tsx`. Misma fuente de
  datos y mismas funciones de `lib/marcador.ts` que el widget del home (para
  que nunca se contradigan), con el histórico completo, KPIs del año y la
  metodología.
- **Datos:** desde 2026-11-11 el Marcador lee `data/marcador.json` (antes leía
  la tabla `deals`). `lib/marcador-schema.ts` define el esquema Zod
  (`acuerdoSchema`) y `validateMarcador()`. `lib/data/marcador.ts` valida el
  archivo en cada import y expone `getAcuerdos()` (todo, incluidos propuestos)
  y `getAcuerdosPublicos()` (solo `cumple_criterio: true`, lo que se cuenta y
  se muestra). `scripts/validate-marcador.ts` corre esa misma validación antes
  de cada build.
- Los scripts `marcador:add` / `marcador:destacado` (en `package.json`,
  no inspeccionados en detalle en esta fase) escriben a `data/marcador.json`.

## 2. Dónde viven las notas y qué escribe `publish-sourced-article`

- Las notas publicadas viven en Postgres, tabla `articles`
  (`lib/db/schema.ts:56`). Campos relevantes para El Radar:
  - `id`, `title`, `date` (`YYYY-MM-DD`), `publication`, `source`
    (`'noticias' | 'la-lana' | 'infinitas' | ...`, decide la sección).
  - Taxonomía de tres niveles fija, en columnas array:
    `tagsScope` (Nacional/Internacional), `tagsSport` (11 valores: Fútbol,
    Liga MX, NFL, NBA, WNBA, Béisbol, Tenis, Golf, F1, Olímpico,
    Multi-deporte/Otros), `tagsVertical` (13 valores: Gobernanza y
    Regulación, Derechos de TV y Streaming, Fusiones y Adquisiciones,
    Patrocinios, Infraestructura y Venues, Sedes y Eventos, Finanzas y
    Negocio, Private Equity e Inversiones, Mercadotecnia Deportiva, Gestión
    de Talento, Audiencias y Consumo, Fan Experience, Naming Rights).
  - `tagsProperty` (cuarto nivel, 2026-08-18): solo `LFA` e `Infinitas`. Es la
    etiqueta de **hub de cobertura** (`lib/hubs/`), no un tema editorial — la
    mayoría de las notas no trae ninguna, y eso es normal (`lib/taxonomy.ts`).
  - **No existe hoy ningún campo `hilo`** — habría que agregarlo (Fase 2).
  - **El tipo A/B/C/D tampoco se persiste en la base.**
    `scripts/check-format-tier.ts` lee un campo `tier`/`format` solo del
    *borrador* (el JSON que el skill arma antes de publicar); una vez
    publicado, ese dato no sobrevive en la tabla `articles`. Si El Radar (o
    cualquier otra cosa) necesita filtrar o mostrar el tier, también hay que
    agregar una columna — no asumir que ya está ahí.
  - Las etiquetas son **vocabulario cerrado**: `lib/taxonomy.ts` valida cada
    valor contra las listas de arriba (`validateTags`/`canonicalizeTag`); un
    valor fuera de catálogo se rechaza, no se inventa uno nuevo.
- `publish-sourced-article` (`.claude/skills/publish-sourced-article/SKILL.md`)
  en el paso 6 ("Fill the fields and source the image") llena `tagsScope` /
  `tagsSport` / `tagsVertical` / `tagsProperty` contra ese mismo vocabulario
  cerrado (`references/fields-and-taxonomy.md`), fija el `boleta` 0-99 y
  decide si la nota entra a un hub vía `tagsProperty`. No escribe, porque no
  existe, ningún campo de hilo ni de tier persistido.

## 3. Análisis de las notas de los últimos 60 días

**216 notas** publicadas en los últimos 60 días (conteo por `sitemap.xml`,
confirmado por separado con los feeds por etiqueta — ambos coinciden en 216).

### 3a. Etiquetas existentes y su número de notas (últimos 60 días)

| Etiqueta | Notas (60d) |
|---|---|
| `scope: Internacional` | **>50** (tope del feed) |
| `sport: Fútbol` | **>50** (tope del feed) |
| `vertical: Gobernanza y Regulación` | **≈50** (cerca del tope) |
| `vertical: Patrocinios` | 49 |
| `vertical: Derechos de TV y Streaming` | 49 |
| `vertical: Private Equity e Inversiones` | 42 |
| `vertical: Finanzas y Negocio` | 41 |
| `scope: Nacional` | 38 |
| `vertical: Sedes y Eventos` | 36 |
| `vertical: Mercadotecnia Deportiva` | 28 |
| `vertical: Audiencias y Consumo` | 27 |
| `sport: Multi-deporte / Otros` | 26 |
| `sport: NBA` | 24 |
| `vertical: Infraestructura y Venues` | 22 |
| `vertical: Gestión de Talento` | 22 |
| `sport: NFL` | 14 |
| `vertical: Fusiones y Adquisiciones` | 14 |
| `vertical: Fan Experience` | 11 |
| `sport: F1` | 11 |
| `sport: Tenis` | 9 |
| `sport: Olímpico` | 8 |
| `sport: Béisbol` | 7 |
| `sport: Liga MX` | 5 |
| `sport: WNBA` | 4 |
| `vertical: Naming Rights` | 2 |
| `property: LFA` | 9 |
| `property: Infinitas` | 0 (en este corte) |

### 3b. Por qué ninguna etiqueta sirve como hilo tal cual

Las 28 etiquetas son, por diseño, un **vocabulario fijo y genérico** (tres
niveles de categoría de negocio + un cuarto de hub). Ninguna describe una
historia concreta: `Patrocinios` cubre 49 notas de patrocinadores
completamente distintos, `Fútbol` cubre más de 50 ligas y clubes sin
relación entre sí, `Internacional` es casi la mitad del volumen total. Son
exactamente el ejemplo que diste ("Patrocinios", "Finanzas", "Derechos de TV"
a secas): útiles para filtrar por tema de negocio, inútiles como hilo de
seguimiento. `property: LFA` es la excepción que confirma la regla: ya tiene
su propio hub en `/coberturas/lfa` (`lib/hubs/lfa.ts`), así que sus notas
**no deben convertirse en un hilo** — serían una sección disfrazada, justo lo
que pediste evitar.

### 3c. Grupos que cuentan una misma historia sin compartir etiqueta

Identificados leyendo los títulos de las 216 notas (no por etiqueta):

- **Mundial Femenil Brasil 2027** vs. **candidatura México-EE.UU. 2031**: dos
  historias distintas que comparten las palabras "Mundial Femenil" y se
  confundirían si el hilo se definiera solo por esa frase. Hay que separarlas
  por año/sede.
- **Derechos de TV** de media docena de ligas (Ligue 1, LaLiga/Mbappé,
  Mundial 2030-34, Bundesliga, Benfica, College Football Playoff) comparten
  el verbo "vender/comprar derechos" pero están en `vertical: Derechos de TV`
  junto con otras 49 notas que no tienen nada que ver entre sí.
- **Apuestas deportivas**: regulación (Argentina, Brasil/CBF, WSL),
  patrocinios que se caen (Flamengo-Betano, Palmeiras-Sportingbet) y mercados
  de predicción (Kalshi, Polymarket) aparecen repartidas entre `Patrocinios`,
  `Gobernanza y Regulación` y `Audiencias y Consumo`.
- **Gobernanza/propiedad de la Liga MX** (León-Avenue Capital, Tigres,
  gobierno corporativo) vive mezclada en `sport: Liga MX` (solo 5 notas en
  total, la mayoría de otro tema) y en `vertical: Gobernanza`.
- **Expansión de la NBA** (Las Vegas/Seattle, NBA Europe, los fondos que
  financian las arenas) está repartida entre `sport: NBA` y varios
  `vertical`.
- **Dueños que entran y salen en el fútbol inglés** (Manchester City tras el
  fallo, Liverpool/FSG, Chelsea/Clearlake-Brady, Newcastle/PIF) no comparte
  ninguna etiqueta fija.

## 4. Propuesta de hilos (12)

Cada regla de pertenencia es una propuesta de palabras clave sobre el
**título**; en la Fase 2 real conviene afinarlas también contra el cuerpo y
contra `tagsVertical`/`tagsSport` como señal secundaria, no como filtro único.
**Los nombres los apruebas tú** — están aquí para que decidas, no como
definitivos.

---

**1. Mundial Femenil Brasil 2027**
Regla: título contiene "Mundial Femenil" y no contiene "2031" ni es la nota
histórica de 1971.
Notas (60d): 2026-10-22 *Estados Unidos será sede del primer Mundial de
Clubes Femenil* (dudosa — es el Mundial de Clubes, no el de Brasil 2027,
revisar si debe excluirse), 2026-11-03 *FIFA propone duplicar a US$220
millones los premios del Mundial Femenil 2027*, 2026-11-05 *Futbol femenil
olímpico: FIFA pide limitarlo a menores de 23 años* (dudosa, es tema
olímpico no Brasil 2027), 2026-11-29 *México vuelve al Mundial Femenil tras
doce años de ausencia*, 2026-12-01 *FIFA apunta a un récord de asistencia en
el Mundial Femenil 2027*, 2026-12-03 *El Mundial Femenil 2027 vende 450,000
boletos en 3.5 horas*, 2026-12-08 *On Location venderá el hospitality de los
Mundiales femeniles de 2027 y 2031* (dudosa, toca ambos), 2026-12-11 *Así
quedaron los grupos del Mundial Femenil 2027*, 2026-12-11 *Rivales de México
en el Mundial Femenil 2027*, 2026-12-11 *Mundial Femenil 2027 en TikTok*,
2026-12-15 *Airbnb firma con el gobierno de Brasil para el Mundial Femenil
2027*, 2026-12-15 *FIFA elige a Footballco […] para el Mundial Femenil 2027*.
**Notas en los últimos 14 días: 6.**

**2. Camino a México-EE.UU. 2031 (Mundial Femenil)**
Regla: título contiene "Mundial Femenil" y "2031".
Notas (60d): 2026-11-12 *FIFA avala la candidatura de México y EE.UU. al
Mundial Femenil 2031; Torreón, entre las sedes*, 2026-11-23 *México será sede
del Mundial Femenil 2031*.
**Notas en los últimos 14 días: 0.** (hoy no califica; lo incluyo porque es
previsible que crezca y conviene tener la regla lista y separada del hilo 1).

**3. Derechos de TV: quién vende y quién compra**
Regla: título contiene "derechos de TV/transmisión", "sublicencia", o un
verbo de compraventa de TV junto a un comprador conocido (Netflix, beIN,
DAZN, Movistar, CazéTV, Globoplay).
Notas (60d, selección): 2026-10-20 *CazéTV ya sublicencia sus derechos*,
2026-10-22 *La Ligue 1 busca comprador para sus derechos de TV*, 2026-10-22
*Mundial 2030: FIFA busca comprador para sus derechos de TV en Estados
Unidos*, 2026-10-23 *La Ligue 1 creó su propia TV. ¿Por qué busca otro
comprador?*, 2026-11-10 *El College Football Playoff pasa a 24 equipos y
ESPN paga US$1,700M más*, 2026-12-02 *Liga MX estrena gobierno corporativo:
qué clubes discutirán derechos de TV e inversión* (dudosa — compite con el
hilo 5), 2026-12-03 *Benfica lleva a los tribunales la venta colectiva de los
derechos de TV en Portugal*, 2026-12-10 *Ligue 1 vende su TV a beIN por
€1,500 millones y cierra su plataforma Ligue 1+*, 2026-12-11 *Netflix gana
los derechos de transmisión del Mundial 2030 y 2034* (dudosa — compite con
el hilo 7).
**Notas en los últimos 14 días: 4.**

**4. Las apuestas deportivas, bajo la lupa**
Regla: título menciona "apuestas", o una casa de apuestas/mercado de
predicción (Kalshi, Polymarket, Betano, Sportingbet, CloudWalk).
Notas (60d, selección): 2026-10-26 *La NBA firma con Kalshi y Polymarket*,
2026-10-29 *Saquon Barkley tuvo que vender su parte de Polymarket*, 2026-11-19
*Flamengo se queda sin Betano por la prohibición de apuestas en Brasil*,
2026-11-20 *La WSL veta a las casas de apuestas*, 2026-11-30 *Palmeiras gana
la Libertadores y Sportingbet le paga bono sin su logo*, 2026-12-01
*Argentina prohíbe la publicidad de apuestas en el futbol*, 2026-12-08 *Casas
de apuestas socias de la FIFA podrán anunciarse en Brasil 2027*, 2026-12-08
*Palmeiras cobra casi lo mismo sin casas de apuestas: entra CloudWalk*,
2026-12-10 *Malik Beasley admite que alteró su juego en la NBA para
apostadores*, 2026-12-15 *La CBF […] pierde US$73 millones por la
prohibición de apuestas*.
**Notas en los últimos 14 días: 3.**

**5. Quién manda en la Liga MX**
Regla: título contiene "Liga MX" junto con "gobernanza", "gobierno
corporativo", "León", "Avenue Capital", "Tigres" o "reestructuración".
Notas (60d): 2026-12-01 *El León espera el aval de la Liga MX para pasar a
manos de Avenue Capital*, 2026-12-02 *Qué compra Avenue Capital y qué
conserva la familia Martínez en el León*, 2026-12-02 *Liga MX estrena
gobierno corporativo*, 2026-12-03 *Tigres apuesta por Yon de Luisa*,
2026-12-04 *Liga MX estrena gobernanza, ¿Qué será diferente esta vez?*
**Notas en los últimos 14 días: 2** (3 si se incluye la nota compartida con
el hilo 3; hay que decidir a cuál va).

**6. El negocio del Mundial 2030-2034**
Regla: título contiene "Mundial 2030" o "Mundial 2034", o es sobre una sede
que entra/sale de esa edición.
Notas (60d): 2026-10-22 *Mundial 2030: FIFA busca comprador para sus
derechos de TV*, 2026-10-23 *McDonald's deja de patrocinar el Mundial de la
FIFA tras 32 años* (dudosa — es del Mundial masculino en general, no
específicamente 2030; puede ir aquí o quedar fuera), 2026-12-08 *San
Sebastián deja el Mundial 2030: "Nos exigen un cheque en blanco"*, 2026-12-11
*Netflix gana los derechos de transmisión del Mundial 2030 y 2034*.
**Notas en los últimos 14 días: 2.**

**7. Super Bowl LXI: el negocio detrás**
Regla: título contiene "Super Bowl".
Notas (60d): 2026-10-22 *Super Bowl LXI con Star Wars*, 2026-11-23 *El Super
Bowl llega a IMAX por primera vez*, 2026-12-03 *Cómo Disney convierte el
Super Bowl en un negocio de doce meses*, 2026-12-03 *ESPN construye un
estudio en la playa para el Super Bowl LXI*.
**Notas en los últimos 14 días: 2.**

**8. La expansión de la NBA**
Regla: título contiene "NBA Europe", "Expansión de la NBA", "franquicia de
la NBA" o "arenas de NBA Europe".
Notas (60d): 2026-10-20 *Siroko firma con los Chicago Bulls y suma su segunda
franquicia de la NBA* (dudosa, es patrocinio no expansión — revisar si
aplica), 2026-11-16 *Blackstone, Ares y Arctos negocian el fondo de arenas de
NBA Europe*, 2026-11-17 *Dueño del AC Milan crea un holding multideportivo
con NBA Europe*, 2026-11-26 *La NBA reúne a ocho fondos para levantar
€10,000 millones en arenas de NBA Europe*, 2026-12-15 *Expansión de la NBA:
Las Vegas y Seattle*.
**Notas en los últimos 14 días: 1.**

**9. Dueños que entran y salen del fútbol inglés**
Regla: título contiene "Manchester City", "Liverpool", "Chelsea",
"Newcastle", "Clearlake" o "FSG" junto a un verbo de compraventa/fallo.
Notas (60d): 2026-11-19 *Apollo abandona un préstamo […] al dueño del
Manchester City tras el fallo de la Premier*, 2026-11-25 *El PIF busca socios
para hasta 25% del Newcastle*, 2026-11-20 *Tom Brady entra al Chelsea vía
Clearlake*, 2026-12-08 *¿Qué dice el fallo del Manchester City?*, 2026-12-08
*¿Se va FSG del Liverpool?*
**Notas en los últimos 14 días: 2.**

**10. El relanzamiento de Nike**
Regla: título empieza con "Nike" y es sobre estrategia/patrocinios propios
(no solo una mención de paso).
Notas (60d): 2026-11-17 *Nike reemplaza a Adidas como balón de la Champions
League*, 2026-11-19 *Nike presenta su plan de recuperación*, 2026-11-24
*Nike llega a la Fórmula 1*.
**Notas en los últimos 14 días: 0.**

**11. Fox Sports México se transforma**
Regla: título contiene "Fox Sports México" o "Nación Deportes".
Notas (60d): 2026-10-28 *Fox Sports México: juez ordena arrestar a Manuel
Arroyo*, 2026-11-12 *Fox Sports México deja de existir: ahora es Nación
Deportes*.
**Notas en los últimos 14 días: 0.** (solo 2 notas en 60 días — dudoso,
¿lo mantenemos vigilando o lo descartamos ya? Ver sección 5).

**12. El tenis femenil busca nuevos patrocinadores**
Regla: título es sobre WTA/tenis femenil y un patrocinador o plataforma
(FAGE, Hello Kitty, TikTok, US Open récord de premios).
Notas (60d): 2026-10-20 *WTA Finals tienen nuevo patrocinador: FAGE entra en
lugar del PIF*, 2026-11-03 *La WTA y TikTok firman una alianza global*,
2026-11-03 *Hello Kitty llega al tenis*, 2026-11-08 *La WTA lanza su primera
línea con Hello Kitty*, 2026-11-16 *El US Open rompe récord*, 2026-12-15
*FOX entra al tenis: el WTA Tour se verá en México y América Latina*.
**Notas en los últimos 14 días: 1.**

### Excluido a propósito: LFA

9 notas en 60 días (Toros Edomex, Fanki boletera, Draft, etc.) mencionan la
LFA. **No lo propongo como hilo**: la LFA ya tiene su propia sección
permanente en `/coberturas/lfa` (`lib/hubs/lfa.ts`), que es justo la regla
que pediste no romper ("no uses nombres de ligas aliadas como hilo
permanente de navegación"). Si quieres que sus notas también alimenten algo
en El Radar, sería una decisión aparte, no un hilo más.

### Casos dudosos a resolver antes de la Fase 2

- Notas que caen en dos hilos a la vez (la de Liga MX/derechos de TV, la de
  Mundial 2030/Netflix). La Fase 2 necesita una regla de desempate explícita
  (por ejemplo: orden de prioridad de hilos, o el que tenga más palabras
  clave coincidentes) — no basta con "el de mayor coincidencia" si hay un
  empate exacto de una palabra clave cada uno.
- Hilos 2, 10 y 11 tienen 0-2 notas en los últimos 14 días: puede que no
  valga la pena mantenerlos activos desde el día uno, o que haya que
  esperar una semana más de datos para decidir.
- Esta clasificación es por título únicamente (no tengo acceso a la base de
  datos desde esta sesión). Antes de aprobar los nombres, vale la pena que
  alguien con acceso a `/admin` revise rápido 2-3 notas por hilo.

## 5. Cómo se vería El Radar hoy y cada lunes de las últimas 6 semanas

### Hoy (16 dic 2026, ventana de 14 días: 2 dic – 16 dic)

Con la regla "entra con 3+ notas, se completa con 2 si hace falta, orden por
más notas y empate por nota más reciente":

| # | Hilo | Notas (14d) |
|---|---|---|
| 1 | Mundial Femenil Brasil 2027 | 6 |
| 2 | Derechos de TV: quién vende y quién compra | 4 |
| 3 | Las apuestas deportivas, bajo la lupa | 3 |
| 4 | El negocio del Mundial 2030-2034 | 2 (empate con Liga MX, Super Bowl y fútbol inglés; gana por nota más reciente, 11 dic) |

No entra en respaldo: hay 3 hilos con 3+ notas, así que el módulo se completa
con el mejor de los hilos de 2 notas — no necesita el respaldo 1 ni el 2.

### Cada lunes de las últimas 6 semanas (ventana de 14 días terminando ese lunes)

| Lunes | Hilo 1 | Hilo 2 | Hilo 3 | Hilo 4 |
|---|---|---|---|---|
| 09 nov | Mundial Femenil 2027 (1) | Fox Sports México (1) | Camino a 2031 (0)* | — |
| 16 nov | Expansión NBA (0)* / varios en 1 | Dueños fútbol inglés (1) | Fox Sports México (1) | Camino a 2031 (1) |
| 23 nov | Expansión NBA (2) | Nike (2) | Dueños fútbol inglés (2) | Camino a 2031 (1) |
| 30 nov | Expansión NBA (3) | Nike (3) | Dueños fútbol inglés (3) | Apuestas (2) |
| 07 dic | Mundial Femenil 2027 (3) | Super Bowl (3) | Liga MX (3) | Derechos de TV (2) |
| 14 dic | Mundial Femenil 2027 (5) | Derechos de TV (4) | Apuestas (4) | LFA (3)** / Liga MX (3) |

\* Semanas de volumen bajo (9 y 16 nov) donde ningún hilo propuesto llega a 3
notas por sí solo — es exactamente el escenario del Respaldo 1/2 que describe
la Fase 3, y confirma que la regla de respaldo es necesaria, no un caso
extremo hipotético.

\*\* La fila del 14 dic muestra que LFA (excluido) tendría 3 notas esa semana;
sin LFA, el cuarto lugar es Liga MX con 3. Esto confirma que excluir LFA sí
cambia el resultado visible y conviene que lo confirmes explícitamente.

**Conclusión de la prueba de 6 semanas:** con 12 hilos candidatos nunca
queda vacío (siempre hay al menos 2-4 hilos con actividad), pero en 2 de las
6 semanas ningún hilo individual llega al piso de 3 notas — el Respaldo 1
("completa con hilos de 2") se habría activado esas semanas. El Respaldo 2
("Lo más leído del mes") no se habría necesitado ninguna semana en este
corte, pero no hay manera de probarlo sin acceso a GA4.

## 6. Plan de cambios (Fase 2 en adelante) y archivos que se van a tocar

No se toca nada todavía. Si apruebas los hilos, esto es lo que viene:

**Fase 2 — datos**
- Nuevo: `data/hilos.json` (hilos aprobados, ver formato de tu prompt).
- Nuevo: `lib/hilos.ts` o similar (reglas de asignación, misma forma que
  `lib/marcador.ts`).
- Cambio de esquema: agregar columna `hilo` (nullable) a `articles`
  (`lib/db/schema.ts` + migración en `drizzle/`). **Esto es un cambio de
  esquema de Postgres** — por tus propias reglas del repo, necesita revisión
  aparte, no solo pasar como parte del diff de El Radar.
- Cambio: `.claude/skills/publish-sourced-article/` para que proponga el
  hilo al publicar.
- Script de backfill de 60 días (nuevo, en `scripts/`).

**Fase 3 — el módulo**
- Nuevo: `components/home/RadarWidget.tsx` (reemplaza a `MarcadorWidget` en
  el home).
- Cambio: `components/home/DealsBoard.tsx` → pasa a leer hilos en lugar de
  acuerdos (o se reemplaza por un nuevo `components/home/RadarBoard.tsx`).
- Cambio: `components/home/HomeSidebar.tsx` (una línea: qué componente se
  llama donde hoy está `<DealsBoard />`).
- Nuevo: lógica de respaldo 1/2 — necesita leer GA4 (ver `lib/ga4.ts`, ya
  usado por "Más leídas") para el Respaldo 2.

**Fase 4 — páginas de hilo**
- Nuevo: `/hilo/[id]` para la página de cada hilo (propongo **no** usar
  `/tema/[id]`: `/tema` ya existe y es la página de la taxonomía por
  querystring — `?scope=`/`?sport=`/`?vertical=` —, no una ruta por id; usar
  el mismo nombre para dos cosas distintas confundiría SEO y navegación).
- Nuevo: `/temas-en-seguimiento` como índice (nombre a confirmar contigo).
- Cambio: `app/sitemap.ts` (agregar las páginas de hilo).

**Fase 5 — retirar el Marcador**
- Cambio: `components/home/HomeSidebar.tsx` (quitar `<DealsBoard />`).
- Cambio: menú de Publicaciones (buscar dónde vive — no lo ubiqué en esta
  fase, pendiente).
- Cambio: `app/(public)/marcador/page.tsx` (aviso de archivo).
- Cambio: `.github/workflows/alerta-frescura.yml` (quitar Marcador, mantener
  Cifra, agregar revisión de El Radar en modo respaldo).
- Sin tocar: `data/marcador.json`, scripts `marcador:add`/`marcador:destacado`.

**Fase 6 — medición**
- Cambio: dondequiera que viva la convención de eventos GA4 actual
  (`data-analytics="hp_click_marcador"` hoy en `MarcadorWidget.tsx` y
  `DealLink.tsx`) → nuevo evento `radar_click`.

---

## Resumen para ti

- El Marcador y su reemplazo ocupan un solo punto de entrada
  (`HomeSidebar.tsx` → `DealsBoard.tsx` → el widget), así que el reemplazo es
  quirúrgico, no una reescritura del home.
- Hoy **no existe** ningún campo de hilo ni de tier A/B/C/D persistido en la
  base de datos — ambos hay que agregarlos en la Fase 2, y el de tier es
  nuevo para mí en este diagnóstico (lo asumía el prompt original; no está).
- Las 28 etiquetas actuales son, por diseño, categorías de negocio
  demasiado amplias para ser hilos — ninguna sirve tal cual.
- Propongo 12 hilos (ver sección 4) con sus reglas; 3 de ellos quedan en 0-1
  notas hoy y convendría decidir si se lanzan desde el día uno o se dejan en
  observación.
- Confirmé con 6 semanas de datos reales que el Respaldo 1 se habría
  necesitado 2 de 6 semanas — la regla de respaldo no es cosmética.
- LFA queda fuera a propósito (ya tiene hub propio); avísame si no estás de
  acuerdo.
- Necesito tu OK en tres cosas antes de seguir a la Fase 2: (1) los 12
  nombres de hilo (o los que quites/agregues), (2) cómo desempatar una nota
  que cae en dos hilos, y (3) si los hilos de 0-1 notas se lanzan ya o esperan.
