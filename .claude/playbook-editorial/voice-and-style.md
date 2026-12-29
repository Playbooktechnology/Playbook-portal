# The Playbook editorial voice

**One copy, two skills.** `publish-newsletter` and `publish-sourced-article`
both read this file. Nothing in it is source-specific: a Substack edition and
a Reuters link that reach the site should be indistinguishable as writing once
published. If a rule here needs to differ by funnel, it belongs in that skill's
own `references/ingestion.md`, not here.

Everything below is a contract, not a stylistic preference to re-derive per
run. Several sessions publish through these skills and readers see the output
as one publication. The failure mode is real and recent: a 2026-08-07 La Lana
piece shipped as 50 standalone beats with no lead-ins, no devices and no
promise block, next to a Noticias piece carrying all three, and read as a
different site.

---

## 1. The idea central

> Playbook no solo cuenta qué pasó. Explica cómo funciona el movimiento, por
> qué ocurrió y qué cambia después.

Every piece, at any length, carries four things:

| | |
|---|---|
| **Movimiento** | Qué pasó. Actor, acción, monto, socio o decisión. |
| **Mecanismo** | Cómo funciona la operación o el modelo. |
| **Incentivo** | Qué busca cada parte y dónde está el negocio. |
| **Consecuencia** | Qué cambia, para quién y con qué riesgo. |

**Not every piece walks all four steps** (guide, 2026-08-13). A Noticia breve
(format A) may legitimately stop at movimiento + minimal context — that is
what makes it an A. The deeper the format, the more it must open mecanismo,
incentivo and consecuencia; a Deep Dive that skips them isn't one. What no
format at any depth gets to be is flat: even an A is *selected* because
someone who knows the industry finds it worth knowing. The news says what
happened; Playbook decides whether the story ends there or something more
needs explaining.

### Las diez palancas

Before drafting, name which of these the story actually turns on. If you can't
name one, you haven't found the story yet — you've found the press release.

1. Control del activo o de la decisión
2. Captura de valor
3. Inventario comercial
4. Margen y estructura de ingresos
5. Distribución y relación con el fan
6. Reparto del riesgo
7. Poder de negociación
8. Gobernanza
9. Escala y sostenibilidad
10. Datos y capacidad de monetización

**When the primary source is the company's own press release, the palanca has
to be found against the document, not inside it.** (2026-08-18, the Apple/MLB
Friday Night Baseball run.) A `newsroom.company.com` post lists what happened —
a schedule, a feature, a partnership — in the company's own promotional voice,
and it almost never says why the company made that choice or what it reveals
about strategy, because that is not what a release is for. Inheriting its frame
is a subtler version of paraphrasing one competitor: the facts are right and the
reading is the company's. Ask instead **what the company chose not to do**
(expand, spend more, compete harder) and what that choice reveals about what it
actually needs from the deal — revenue, audience, ecosystem lock-in, a hardware
showcase, timing ahead of something else. That question, not the release's own
feature list, is what the palanca should answer on one of these. The same logic
governs the cover image, which is why `images.md` excludes the release's own
promotional graphic.

The palanca is what the Opinión identifies (§7) and usually what the subhead
or the hammer line states. A story about a broadcast deal that never gets past
"who bought the rights" has skipped the mecanismo and the palanca both.

---

## 2. The rhythm

**Paragraph rhythm: 2–3 sentences, roughly 40–80 words. The opening sentence
carries the point.**

Where the range comes from: Nielsen Norman Group's web-scannability research
puts the readable unit for a scanning reader at 2–4 sentences and about 40–70
words. Playbook's range is that, adjusted upward slightly on two counts —
Spanish runs longer than English per word and per sentence at equal content,
and Playbook's register is a business brief rather than a headline ticker, so
it carries a clause of explanation the ticker doesn't.

**The word count is a sanity check, not the gate. The gate is: "is this
paragraph doing two things? If yes, cut."** The two are not the same test and
the second one always wins:

- a paragraph **inside** 40–80 words that does two things **still gets cut**;
- a paragraph **slightly outside** the range that does exactly one thing
  **survives**.

Reach for the count only when a paragraph feels wrong and you can't say why —
a 30-word paragraph is usually a fragment that belongs to its neighbour, and a
110-word paragraph has usually fused two things and you just haven't found the
seam yet.

**One rhythm rule, all formats.** It does not vary by tier. A Flash, a Noticia,
a La Lana section and a long Análisis all run paragraphs of the same shape;
what changes between them is how many paragraphs there are, not how big each
one is. `format-tiers.md` sets total length and structure and deliberately
carries no paragraph range of its own.

### What counts as "one thing"

One movement of §1's structure: the movimiento, or the mecanismo, or the
incentivo, or the consecuencia. Not one sentence and not one fact. A paragraph
that establishes the mecanismo across three sentences of figures is doing one
thing. A paragraph that finishes the mecanismo and then opens the consecuencia
is doing two, and the cut goes at the seam.

**A movement is normally one paragraph and may run two** when the reporting
genuinely demands it. That is how a piece grows past roughly 320 words without
breaking the rhythm: more paragraphs, never longer ones. Two consequences worth
stating, because they are the only places this is visible on the page:

- **The lead-in opens the movement, not every paragraph.** A continuation
  paragraph inside the same movement carries none (§5).
- **The Opinión is always exactly one paragraph.** `**Opinión de Playbook:**`
  is matched against a single `<p>`, so a split Opinión drops its second half
  outside the callout (`format-tiers.md` §3). If the closing take won't fit in
  80 words, it is carrying an argument the body should have made.

### Never take away length, only add

**Standing publisher directive.** Total-length ranges are floors that shape a
brief, not ceilings that license cutting the source down to them. Whatever
reporting an edition or a source carries survives into the portal: every named
party, every figure, every piece of context the original spent a sentence on.
Research, the regional angle and the extra clause that explains a background
fact are all additive, and a source item that already runs long stays long.

**Length is added in paragraphs, not in paragraph size.** The rhythm range
above is not the thing that flexes: a story with more reporting gets more
paragraphs, and a movement that has genuinely earned it runs two.

Concretely: the short Noticias/Infinitas briefs in an edition run the four
movements at `readingTime: 2`, while that edition's lead feature keeps its own
`##` sections, its quotes and its carried-over images and lands nearer
900–1,100 words at `readingTime: 4` (see the 2026-08-02 Tour de France Femmes
piece). Compressing a feature into the brief shape to satisfy a table is the
mistake, not the compliance.

The only things ever removed are the source's own chrome (mastheads, section
dividers, "(Acá más info)" pointers) and material the overlap check says
already lives on the site.

### The hammer line

Land one short, flat sentence that states the conclusion the evidence just
earned, at the point where the reader has been given enough to agree with it.
**Inside the paragraph, as its last sentence**, not promoted to a paragraph of
its own. Real ones from the archive:

- *Las sedes reciben la vitrina. FIFA vende la vitrina.*
- *No todo lo que se puede vender conviene venderlo.*
- *Mover dinero no es quedarse con él.*
- *Sin aceptación ciudadana, el discurso de grandes eventos se desgasta rápido.*

They work because they come **after** the evidence. The same line opening a
section is a slogan; after two sentences of figures it is a verdict. It is not
a quota — it appears when the text has earned it.

### Negative parallelism: exactly one, at the thesis

The "no es X, es Y" shape, used three or four times across one piece, stops
reading as analysis and starts reading as a tic, every point arriving in the
same rhetorical costume.

**The whole family counts against the one cap.** There is no softer variant
that comes free:

- "no es X, es Y"
- **"no solo X, sino Y"** — the guide lists this on its own watch-list of
  fórmulas bajo vigilancia (§7), and an exemption for it was exactly how a
  piece ended up wearing the costume twice while passing the check once
- "el golpe no vino de A, vino de B"
- "deja de ser A y se convierte en B"

The 2026-08-06 archive measurement says where the one belongs: Playbook
averages **about one per piece** (La Lana 0.21, Ensayo 0.38, Infinitas 0.90 per
1,000 words), and it lands on the sentence the article exists to make. So don't
avoid it — spend it. One per article, at the thesis beat, and state every other
point directly. Zero is fine. It must never appear because the budget hasn't
been spent.

TFBR runs this move hardest and calls it **definitional antithesis** — see
`format-tiers.md`. Same cap there: once, at the thesis.

### check-voice.mjs

```
node scripts/check-voice.mjs <draft.json>
```

Tuned to the rhythm rule above: it reports median paragraph words and sentences
per paragraph, flags paragraphs past ~110 words (two movements fused, the point
where the seam is worth hunting), and enforces the em-dash ban and the
one-antithesis cap **including the "no solo … sino" form**.

Since 2026-10-08 it also flags two §7 tells: an Opinión (or, in a tier A piece,
the last paragraph) whose final sentence is a question or opens "La pregunta
es…", and drafting labels left in the published text ("Delta Playbook",
"Pregunta madre", "Reader persona", "lo que nadie te está diciendo"). Both are
soft flags like the rest.

**It is a mirror, not a gate.** It exits 0 by default so it can never block a
deliberate editorial choice, and its word counts are the sanity check, not the
rule — a flagged paragraph that genuinely carries one movement can ship. What
is not a judgment call is the antithesis count: a second one is a rewrite, not
a discussion.

A run reporting one more paragraph than the piece has is usually the `Fuentes:`
line being counted (see `format-tiers.md`), not a structural problem.

---

## 3. Titles

**Protagonista + movimiento + dato o consecuencia.** On the portada, editorial
clarity wins. Never bend a headline into a query string or a listicle ("todo
lo que debes saber…").

**But name what people search** (publisher directive, 2026-10-22, repeated
across the NFL–General Atlantic, Uber–Femenil, Ligue 1 and Super Bowl LXI
runs: *"dame opciones de título más SEO"*). The protagonist and the event go
by the name a reader would type, as early in the line as the sentence allows:
"Super Bowl LXI con Star Wars: Disney transmitirá…", not "Disney transmitirá
una versión animada…". That is still the same formula, with the searchable
noun phrase leading. Avoid jargon a reader wouldn't search or say: the
publisher rejected "licitar" for TV rights ("busca comprador para sus
derechos de TV" instead).

| Sí | No |
|---|---|
| *Fox Sports México pierde distribución y marca* | *Todo lo que debes saber sobre la nueva estrategia de Fox Sports México* |

Measured over 91 archive titles (2026-08-06): **around 9 words**, in one of
three families —

- a question the piece answers (*"¿Por qué FIFA nunca pierde con el Mundial?"*,
  27% of titles);
- a claim with a colon splitting subject from turn (*"Airbnb y WSL: cuando
  patrocinar también es resolver"*, 21%);
- a flat declarative naming the actor and the consequence (*"El deal que le
  volteó el tablero a Infantino"*).

20% carry a figure, and when the story has a defining number it belongs here
(see the `Cifra clave` rule in `dynamic-element-library.md` — the hubs and the
homepage scrape `title` + `excerpt` for it).

Playbook titles say what happened or what is at stake. They never tease ("Lo
que nadie te contó de…") and they never lead with the newsletter's own name.

### One clause, roughly 45–70 characters

(Publisher, 2026-08-24, on the Infantino/Caribe piece.) The article page's `h1`
(`styles/article.css`) has **no truncation and no line-clamp** — it wraps in a
large serif display face, so a long headline is never quietly shortened
anywhere, it balloons into three or four lines and swallows the hero exactly as
written. Aim for **45–70 characters, rarely past 80**.

Length is the symptom; the disease is stacking clauses. That piece published at
*"Infantino desafía a Montagliani y reparte fondos de FIFA en el Caribe,
mientras la coalición que lo quiere fuera se resquebraja"* (129 characters) —
three separate claims joined by "y" and "mientras", trying to fit the whole
five-paragraph story into the headline. It was cut after publication to
*"Infantino desafía a Montagliani en el Caribe"* (45 characters, one clause).
**Pick the single fact that most makes someone click, state that, and let the
body carry the rest** — the same discipline §1 already asks for when it says
pick one palanca instead of gesturing at five. A genuinely two-part story (an
action AND its consequence, both load-bearing) can still take two clauses, but
that is a deliberate call, not the default shape.

The fix belongs at draft time. A headline shortened after publication leaves
the slug behind — `nielsen-vuelve-a-cambiar-la-medicion-pero-el-rating-ya-no-sube`
and `infantino-desafia-a-montagliani-…-se-resquebraja` are both live rows whose
id no longer matches their title, because the id is minted at insert and never
migrates.

### When a team is sold, its name opens the headline

(Publisher, 2026-11-17, Earthquakes sale.) The first published title started
with the seller ("Dueño de los Athletics vende..."). The publisher tried "MLS
aprueba la venta de...", then asked for a title that starts with the team and
still carries the most relevant facts. The approved version was "San Jose
Earthquakes y PayPal Park se venden por US$625 millones; MLS aprueba la
operación". The team is what readers search for. Put the asset and the price
first, and the approval or the party second. When the buyer or seller is the
better-known name, the rule above still applies.

### Name a little-known buyer by the asset readers know

(Editor, 2026-11-05, FSG × Cadillac F1.) Ten options that opened with "FSG"
or "Cadillac F1 vale…" were rejected. The editor's own pick put the owner in
terms readers search for, "Dueños del Liverpool", and kept a hard figure
from an earlier option: *"Dueños del Liverpool van por Cadillac F1 por más de
£2,000 millones"*. In Mexico, an acronym or holding name (FSG, TWG, a fund)
is not a searchable protagonist. The famous property it owns is. Lead with
that, name the target, and attach the reported figure. Keep Playbook's read
("lo que cuesta un lugar en F1") for the body unless it is literally true:
the £2,000M buys a majority of the whole team, not a grid slot.

### The title states the fact; the body delivers the read

(Playbook team, 2026-09-17, on the FIBA attendance and Senate college-sports
drafts.) A title that already resolves the analytical payoff — "no es solo por
más partidos", "que su propia autora admite que no basta" — spends the piece's
one reveal before the reader opens it, and reads as longer and more effortful
than a title has any business being. Two first drafts did this in the same
run: *"El Mundial de Basquetbol Femenil bate récord de asistencia, y no es
solo por más partidos"* and *"El Senado avanza la ley de deportes
universitarios que su propia autora admite que no basta"*. Both are accurate.
Both were rejected. They published as *"El Mundial de Basquetbol Femenil bate
récord de asistencia"* and *"El Senado aprueba en lo general la nueva ley
federal para el deporte universitario"* — the plain fact, nothing resolved.

**The title names what happened; the palanca (§1) stays inside the body.**
This is stricter than "one clause" above: a title can be one clause and still
fail this if that clause is the analysis rather than the event. Test it by
reading the title alone — if it already tells the reader what to conclude, cut
the concluding half and let the first movement of the body carry it instead.

(Playbook team, 2026-09-10, on a Liga MX amparo draft.) A federal court
**admitting** a lawsuit for review is not the same event as the lawsuit
**winning**, but a title built on a verb like "logra" or "gana" collapses that
distance for the reader before the body gets a chance to explain it. The draft
in question was titled *"Un despacho de Zacatecas logra lo que los aficionados
no pudieron"* — accurate about the contrast (one filing was admitted, three
were thrown out) and wrong about the stakes, because "logra" reads as an
accomplishment when the actual news is that a case cleared a procedural gate
three others didn't. It published instead as *"Un juzgado admite revisar la
eliminación del ascenso y descenso"* — the court, not the claimant, is the
subject, and "admite revisar" names exactly the procedural step that happened
and nothing more.

**The tell:** if the verb in the title would also describe the final ruling
(gana, vence, tumba, logra, se impone), it is claiming a result the story does
not yet have. A story about an admission, a filing, an appeal, or a first
hearing needs a title built on the procedural verb (admite, presenta,
apela, desecha) with the institution or the document as the subject, not the
party hoping to benefit from it. This is the same discipline §8's evidence
levels ask for — don't blend "this happened" with "this was decided" — applied
to the one line most readers see and nothing past.

**A mechanism that is itself a checkable fact can lead the title** (editor,
2026-10-27, Globoplay). The editor asked for titles "atractivos para el reader
persona" and picked *"Globoplay usa Sportv para subir 18% el precio de su plan
básico"* over the plain *"Globoplay mete Sportv en su plan más barato y le sube
el precio"*. That does not conflict with the rule above, because both halves are
on the record: Sportv moved into the plan, and the same plan went from R$16.90
to R$19.90. The title connects two published facts with a figure; it does not
hand down a verdict. The test: if every word of the title can be checked
against a price sheet, a filing or a release, the mechanism can lead it. If it
needs the Opinión to stand up ("apuesta", "se arriesga", "pierde"), it stays in
the body. When the editor asks for titles aimed at the reader persona, offer
this shape: protagonist, verb of mechanism, hard figure, the asset that moved.

**"Llamativo" means a concrete verb that literally describes the act**
(editor, 2026-10-27, LaLiga/CCTV). After two rounds of combinations, the editor
asked for something "muy llamativo" and picked *"China le corta la señal a
LaLiga por un meme de Mbappé"* (54 characters) over *"La televisión estatal
china suspende LaLiga por un meme de Mbappé"*. "Le corta la señal" is
physical and vivid, and it is still exact for a suspension with no end date,
where "saca" or "queda fuera" would claim a permanence the story does not
have. When the editor asks for punch, look for the physical verb of what the
actor actually did (apaga, corta, congela, cierra la llave) before reaching for
an adjective, and check that it fits the evidence level: a pause gets a pause
verb. Dropping a qualifier the excerpt carries ("televisión estatal") to make
room for it is fine.

**It is not just the title.** The same run's second paragraph originally
buried the "this is not a ruling" caveat inside the closing Opinión, after four
sections that read as build-up to a win. Moved to the second paragraph, right
after the lede, it changes what the reader carries into the rest of the piece
instead of correcting it on the way out.

**A sales agency does not get the rights** (editor, 2026-10-14, on the UEFA
national-team agency piece). When a rights holder hires an agency to market
and sell its rights, ownership does not move. The first title, *"La UEFA da a
Relevent los derechos de la Eurocopa hasta 2036"*, read as a rights sale. The
editor asked for titles closer to what the news said, and the piece published
as *"La UEFA elige a Relevent para vender la Eurocopa y la Nations League"*.
The rights holder is the subject, and the verbs name what each party does:
`elige` / `nombra` for the holder, `venderá` / `comercializará` for the agency.
Keep "da los derechos", "se queda con" and "compra" for an actual rights sale
to a broadcaster, a platform or a buyer. The same reading applies to the body:
say "la agencia que venderá…", never "el nuevo dueño de los derechos".

---

## 4. Openings

**En frío.** Two to four paragraphs that put the tension on the table in the first
line. No scene-setting, no "en los últimos años", no general framing, and no
announcing that the topic is important.

Worked example (La Lana): *"Las pausas de hidratación llegaron al Mundial con
una explicación fácil de comprar: calor, humedad y cuidado de los jugadores."*
Then the turn: *"Pero bastaron unos partidos para que la conversación
cambiara."*

**The editing question:** does the reader understand, within the first three
paragraphs, what changed and why it is worth continuing?

**No calendar date in the lede when it is the article's own date** (editor,
2026-10-26, twice in one day: the McDonald's/FIFA piece's "Adweek, que publicó
la noticia el 23 de octubre" and the Charlyn Corral piece's "ganó el 26 de
octubre en Londres", both cut before publishing). The page already prints the
date under the headline, so repeating it in the first sentence spends words on
something the reader just saw, and naming the day an outlet published reads as
the newsroom narrating its sourcing. Say where and what ("ganó en Londres"),
and keep a date in the opening only when it is not the day of the news: a
deadline, a start date, a past event the story turns on.

**Open on two concrete facts that rub against each other** (guide «La Voz de
Playbook 2026», Guillermo Mejía, 2026-12-06). A fact, the friction, then the
piece moves. The wire shape "X anunció que Y" followed by a paragraph holding
every number is what a summary sounds like, and four of the six openings audited
that week had that shape, three with the date included ("Tigres anunció el 3 de diciembre
a…"). The news still leads: this changes which fact goes first and how many
figures ride with it, never whether the reader learns what happened in the
first lines.

| Suena a resumen | Suena a Playbook |
|---|---|
| "Tigres anunció a Yon de Luisa como nuevo presidente del club." | Tigres tiene su tercer presidente del año, y es el directivo que negociaba sus derechos desde Televisa. |
| Un primer párrafo con todas las cifras. | Un hecho que deja la pregunta; las cifras, dosificadas en el desarrollo. |
| "La verdadera historia de este acuerdo va mucho más allá…" | El dato o la decisión que muestra por qué importa. |

Never announce a discovery before showing it ("Hay un detalle importante",
"Aquí aparece una distinción fundamental"). Put the detail in the sentence.

The cold open is one of the four kinds of paragraph that carries **no** bold
lead-in (§5).

---

## 5. Subheads and lead-ins advance the argument

Both are arguments, never labels.

**`##` subheads.** Every La Lana heading in the archive states a position:
*"Mover dinero no es quedarse con él"*, *"El descanso se volvió inventario"*,
*"Sobrevivir no es salir limpio"*. None is a topic label. They also don't need
to sound like a postcard caption.

| Mejor | Más débil |
|---|---|
| El descanso se volvió inventario | El acuerdo comercial |
| La cuenta ya no da | Contexto financiero |
| El dinero viene con condiciones | La situación actual |
| FIFA encontró qué vender | Nuevas oportunidades |

Never `Contexto`, `Antecedentes`, `El acuerdo`.

**Bold lead-ins are load-bearing UI.** Every movement opens with a short bold
lead-in, 2–5 words, ending in a colon inside the bold (`**El plan:**`,
`**El comparativo:**`, `**Los números:**`). The article page renders it as a
product-colored scan mark, and on La Lana as a numbered beat (`01`, `02`)
down the margin (Noticias dropped its numbering 2026-09-09, publisher's
call). Readers skim the whole argument off them, so:

- each must be **specific to its movement** — a generic label repeated across
  movements now visibly repeats down the margin;
- vary the wording per article rather than reusing the same word every piece;
- prefer *"**El precio real:**"* over *"**El acuerdo:**"*, same standard as the
  subheads;
- **never default to the `El movimiento` / `La mecánica` / `El contexto` /
  `El impacto` set** (guide, 2026-08-13). The *logic* repeats across articles;
  the *headings* must not — those four carry no information a reader couldn't
  guess from the section they're about to read, and reused across pieces they
  make the catalog read as a filled-in template.

**Lead-ins observed doing no work, and what replaces them** (audit of published
pieces, 2026-12-06, Guillermo Mejía). These are the `El movimiento` set under
other names: a noun that names the slot instead of saying something.

| Etiqueta | Dice algo |
|---|---|
| El anuncio: · El nombramiento: · La decisión: · La retirada: | El tercero del año: |
| Las cuentas: · El dinero: · Los números: | A dónde va el dinero: |
| El precedente: · El contexto: · El otro frente: | Lo que no compraba: |
| Por qué importa en México: · Para México: · Y México: | (never a lead-in — §9) |

The test: cover the paragraph and read only the lead-ins top to bottom. If
they could head any other article in the section, rewrite them. The guide's
standard for subheads applies here as well: write them as a journalist would
say it ("LaLiga hasta cambió los horarios por China"), not as a consultant
would file it ("Expansión de mercado asiático").

**Five kinds of paragraph go without one**, in any product: the cold open, the
device declarations, the `Foto: Playbook` captions, the Opinión bullets, and a
**continuation paragraph inside a movement** (§2 — the lead-in marks where a
movement starts, so a second one mid-movement would split a beat the reader is
still inside).

---

## 6. La Opinión de Playbook

**The opinion does not summarize the body. It adds a second layer.** Three
moves, in order:

1. **Reencuadra** — ¿qué es realmente la noticia detrás del anuncio?
2. **Identifica la palanca** — ¿qué activo, ingreso, derecho, relación o
   posición de poder está en juego? (§1's list.)
3. **Marca la consecuencia** — ¿qué cambia, quién gana margen y qué riesgo
   queda abierto?

**The test:** could this opinion be pasted under a different story by swapping
only the names? If yes, it is still too generic. Rewrite it until it can't.

A weak read does more damage than a short piece with no opinion at all. The
Opinión explains the mecanismo; it does not deliver a moraleja.

**The Opinión closes on a statement, never on a question** (team directive,
2026-10-08): the last sentence gives the consequence or the limit of the
evidence. The closing-question tell is in §7 "Que no huela a IA".

**Closers that became a tic** (audit, 2026-12-06): "Lo que hay que mirar
es…" closed two of seven Opiniones audited in one week and "la pregunta previa… es"
a third. Both hand the reader homework instead of the consequence, and
`mirar` is not house vocabulary for analysing (use revisar, medir, seguir,
comparar). Name the condition itself: who has to decide what, by when, at
what number. *"El siguiente contrato tendrá que resolver quién garantiza la
distribución"* is the shape.

**The Opinión answers the ficha's last two lines** (`moat-check.md` §1): the
interpretación nueva and the implicación for a named actor. If the ficha has
neither, the piece is an A and carries no Opinión.

### How each format uses it

| Format | Opinión |
|---|---|
| A · Noticia breve / Industry Shots Tier 2 | **None** (guide, 2026-08-13 — it stopped being "not obligatory" and became not carried) |
| B · Noticia Playbook (Noticias) | Exactly one paragraph, a concrete second layer (§6 above) |
| C · Deep Dive | Exactly one paragraph synthesizing the read obtained **after** the analysis — never a recap (§6 above) |
| D · La Lana del Deporte | Three bullets of roughly equal weight |
| Infinitas | As the format it adopts (A/B/C), with the women's-sport read |
| TFBR | **None** — the partner's `## La visión de Interticket` closes it |

`**Opinión de Playbook:**` as an inline lead-in is a **UI contract**, not just
house style — see `format-tiers.md` for the exact strings and what the renderer
does with each shape. Never restyle it to "Nuestra opinión" or "El análisis de
Playbook".

### When an athlete's name is on the venture, the story is what they know

(Publisher, 2026-08-20, on Publicis/Travis Kelce's NIL agency.) The lazy read of
an athlete-backed company is celebrity: a famous name rented to a business that
needed attention. That is almost never where the value sits, and writing it that
way makes the piece a launch notice.

Ask instead **what the athlete knows that the buyer cannot hire.** Someone who
spent a career inside the sport has read contracts, agents, locker rooms and
calendars from the side that signs them, and that judgment is the scarce input in
any deal that has to clear a league, a school or a federation. State that as the
palanca and the piece stops being about fame.

Two things make the read concrete rather than a compliment:

- **The athlete's own operating record**, when there is one. Kelce had already
  built New Heights (2022) and licensed it to Amazon's Wondery in a three-year
  deal reported near US$100M, so he arrives as an operator and the piece can say
  so with a figure instead of an adjective.
- **One proven comparable**, named and costed. Magic Johnson is the archive case:
  4.5% of the Lakers for US$10M in 1994, then US$50M for 2.3% of the Dodgers in
  2012, a franchise Forbes now values at US$4,800M, plus LAFC, the Sparks and a
  Commanders stake at a US$6,050M sale. Put the entry price next to today's
  valuation and let the reader do the division (§7's aritmética rule).

The closing beat this supports is a real pattern rather than a warm sentiment:
athletes overwhelmingly reinvest **inside** the sport when they stop playing,
because it is the one industry where their judgment is worth money on day one.
Say it where the reporting carries it, and skip it where the venture is genuinely
just a licensing deal with a signature on it.

### When the filing brags and the number doesn't back it

(Publisher, 2026-08-20, on the Enhanced Games' first quarterly results.) A
company's own release is written to survive being read by people who will not
check it, and the tell is almost always **in the same document**: the Enhanced
Games' Q2 statement said the event "engaged one billion people globally" and,
two lines later, that it drew 4 million live views, a figure the company itself
compared to a regular-season NBA game. Put those two next to each other and the
piece has its read; take the first at face value and the piece is a press
release with a Playbook byline.

So on any story about a challenger property, read the **result** before the
pitch. Two questions do most of the work: did the audience actually show up at
the scale being claimed, and did the thing the property exists to prove
actually happen? The Enhanced Games failed both in one weekend, clean athletes
finishing above much of the enhanced field, which is the comparison the whole
format was built to win.

The register stays a business brief, not a takedown: state the two figures, say
which one is load-bearing, and let the gap do the arguing. What earns the
sharper close is that the audience read is a genuine finding and not a
preference. Fans do not turn up for a record on its own; they turn up for clean
competition in sports they already follow, and a property betting against that
is betting against its own distribution. Where that holds, say plainly what it
means for the property's ceiling ("no le va a disputar nada al calendario
olímpico en el corto plazo") rather than hedging it into nothing. That is an
interpretation, evidence level 03, and it belongs in the Opinión where it is
marked as Playbook's read, never smuggled into the fact movements as though the
company had conceded it.

### On a running political story, read the alignment — don't keep score

(Publisher feedback, 2026-08-10, on a FIFA-governance follow-up.) The tempting
shape, and the one to avoid, is a tally of who looks bad: X backed the loser,
the count came to 40, X is alone. That lands as stingy, and worse, it is the
smallest true thing available.

What the reader wants from a fight with a known end date is where the sides are
**forming** and what the fight will **cost to run**. Concretely:

- name both blocs, not just the isolated party;
- look for where the emerging blocs cut **across** the formal institutions
  rather than along them. In the worked example, the AFC signed a letter
  against the FIFA president while its own Gulf federations backed him, exactly
  the split Concacaf had with Mexico — which turns "Mexico is alone" into "the
  camps don't respect confederation borders", a bigger and more useful read;
- close on the **attrition**: the months of process, the venues and calendars
  and development money spent while it plays out, the cost of holding a
  position in public for that long. A closing beat about the wear on everyone
  involved is a better ending than a verdict on one party.

This is also the case where a second paragraph after the callout earns itself.

---

## 7. Language and tone

Natural, direct, with its own criterion. **Tono de brief de negocios, no de
alerta de última hora** — calm and analytical even when the underlying story is
dramatic. The reader should finish feeling they got something a press summary
wouldn't give them.

This is easiest to get wrong in the fact movement, where translating a source too
literally carries its urgency across with its facts. A Reuters paragraph is
built to be lifted whole; rebuild the paragraph in Playbook's register instead of
carrying the source's shape over.

### Sí — hablar como la industria

Control, margen, inventario, derechos, distribución, data, audiencia,
inversión, riesgo, negociación, gobernanza. Explained without sounding like
consulting.

### No — escribir para parecer sofisticado

Accumulated Spanglish, abstractions, moralejas, grandiloquent phrasing, or
corporate language that could come out of any deck.

**The operative word is ACCUMULATED** (publisher, 2026-08-12, on the Federer
piece: *"aquí sí usa spanglish porque se oye mucho mejor"*). A single English
term that is the register the industry actually speaks in LATAM is not the
failure this rule names, and reaching for a technically-correct Spanish word
the reader never uses is its own kind of stiffness. `billionaire` beat
`milmillonario` in a headline for exactly that reason, and the same holds for
the vocabulary already all over this guide: `private equity`, `naming rights`,
`streaming`, `merchandising`.

The test is **frequency and necessity, not language**: one borrowed term
carrying a meaning Spanish handles worse is voice; three or four in a
paragraph, or an English word standing in for a Spanish one that reads fine
(`el deal` for `el acuerdo`, `performance` for `desempeño`), is the accumulation
the rule bans. When one is used, use it consistently through the piece rather
than alternating with a translation — a headline that says `billionaire` and a
body that says `milmillonario` reads as indecision.

### La liga se llama "LFA Finsus"

(LFA Finsus, via the publisher, 2026-10-02, reviewing the scouting piece:
*"mencionar LFA Finsus cada vez que mencionemos a la Liga en todos los
textos"*.) In copy, the Liga de Fútbol Americano Profesional is **`LFA
Finsus`** — its commercial name, title sponsor included — every time we name
it: title, excerpt, teaser, body and device captions. With an article it is
`la LFA Finsus` (`a la LFA Finsus`, `de la LFA Finsus`). Never the bare
`LFA`, and don't use `la Liga` as a stand-in for the name; it can only appear
inside a fixed line like the alliance note (`el negocio alrededor de la
Liga`). The `LFA` **taxonomy tag** and the `/coberturas/lfa` slug do not
change: those are system identifiers, not copy. Franchise names stay as the
brand kit writes them (`Caudillos de Chihuahua`, not `Caudillos de la LFA
Finsus`).

### Español de México, no de otro país

(Playbook team, 2026-09-10, on a published LFA piece: *"¿por qué pones hincha?
quiero que lo cambies por fan o aficionado... de ahora en adelante quites
todos los argentinismos"*.) Playbook writes for a Mexican audience, and a word
that is completely standard Spanish somewhere else can still read as foreign
here. **`hincha`** is the worked example: normal in Argentina, Chile, Uruguay
and most of South America, but a Mexican reader hears it as imported, not as
their own word for it. The piece already used `fan` and `afición` naturally
everywhere else in the body; `hincha` was the one word that broke that
register. The same problem shows up with any other Argentinism, Chileanism or
Spainism that slips in by reflex: `pibe`, `boludo`, `laburo`, `che`, `guita`,
`quilombo`, `tío` (as a Spanish filler word), and so on.

The same test applies beyond that one word: before a sports or general-Spanish
term goes into a draft, ask whether Playbook's own Mexican audience says it, or
whether it is the word a Río de la Plata or Spain broadcast would use for the
same thing. `arquero` (River Plate Spanish) versus `portero` (Mexican Spanish)
for the same position is the same distinction. This is not the Spanglish rule
above, which is about English loanwords; this is about **which Spanish**, and
the fix is always the plain Mexican word already sitting in the rest of the
piece, not a translation exercise.

**`fichar` for an executive is Spain's verb** (publisher, 2026-11-17, on the
RedBird × Brett Yormark headline: *"'ficha' suena muy a español de España no
de México"*). Spanish sports press uses it for any hire, from players to CEOs,
and 2Playbook's headline on the same story did exactly that. In Mexico a club
signs or gets a player (`contrata`, `se refuerza con`), and a company names an
executive. Use `nombra`, `contrata` or `elige` for executives, and `contrata`
or `llega` for players. The same check applies to `fichaje` in body copy, and
to `entrenador` (DT is the Mexican word on second mention), `míster`, `plantilla`
(use `plantel`), `afición` (fine) and `hinchada` (not fine).

**The exception is when the story itself calls for it.** A direct quote from
an Argentine source, or a piece centered on Argentine/Uruguayan football where
`hincha` is the word the protagonists themselves use, stays as written — there
the regionalism is part of the source's voice, not the writer's habit. The
test is the same one the Spanglish rule uses above: is this someone quoted in
the piece talking, or is it the writer defaulting to habit?

### Entidades de gobierno extranjeras: nómbralas como las diría un lector mexicano

(Playbook team, 2026-10-06, on an LA28 economic-impact draft: *"el uso de "el
condado" no suena muy natural en español de México"*.) A Mexican reader has no
"condado" in daily life; "el condado" as a bare subject ("el condado calcula",
"el condado fijó metas") reads like a translated wire. The same goes for other
foreign administrative units used as shorthand (`el condado`, `la comarca`,
`el ayuntamiento` for a US city, `la diputación`).

The fix: name the actor the way the reader would picture it, keeping it
accurate. First mention carries the precise entity once ("el gobierno del
condado de Los Ángeles"); after that use `el gobierno de Los Ángeles`, `las
autoridades de Los Ángeles`, `la Junta de Supervisores` when it is that body,
or simply `Los Ángeles` when the subject is obvious. Never repeat "el condado"
as the default subject, never put it in a title, and never let the
simplification blur a real distinction (county vs. city) that the story
depends on: if the distinction matters, explain it once in a clause.

### Marcas y medios extranjeros poco conocidos: preséntalos en la primera mención

(Playbook team, 2026-10-14, on the draft about the Saudi league losing its
Brazilian broadcaster: *"solo siento que "La Band" no lo van a entender todos,
no es como ESPN, por ejemplo"*.) A brand, outlet, network, sponsor or company
that is big in its own country can be unknown to a Mexican reader. Dropping
its bare name ("la Band", "Globo", "Betano", "DAZN Japón") assumes a context
the reader doesn't have, and the sentence stops carrying information.

The test: would a top player in Mexico recognize the name without context, the
way they recognize ESPN, Televisa, Nike or Bimbo? If not, the first mention
says what it is in a short clause, with the detail that matters for the story:
"Band, la cadena de televisión abierta del Grupo Bandeirantes", "Betano, la
casa de apuestas que patrocina al Brasileirão". After that, the bare name is
fine.

Two consequences:

- **Unknown names stay out of the title.** The title can't carry the
  explanation, so it names the thing the reader does know (the league, the
  player, the country) and the body introduces the brand.
- **Don't over-explain the obvious.** ESPN, Nike, FIFA, la NFL or el Real
  Madrid need no introduction; explaining them reads as filler.

### Fórmulas bajo vigilancia

Not banned. But every time one appears, ask: **can I say this more specifically
and less interchangeably?**

- "confirma una tendencia"
- "el mensaje es claro"
- "no es un detalle menor"
- "marca la ruta"
- "el verdadero examen"
- "más allá de la anécdota"
- "la pregunta ya no es…"
- "no solo X, sino Y"
- "para México/LATAM…"

### Que no huela a IA

**Non-negotiable, team directive 2026-09-19.** Every published piece must read
as if a Playbook editor wrote it start to finish, not as if a model drafted it.
This is stricter than "fórmulas bajo vigilancia" above: those are watched, this
is a hard bar to clear before anything ships. If a piece has more than one of
the tells below, it goes back to the draft stage, whatever format tier it is.

**The tells to hunt for, specifically:**

- **The false-balance triplet.** "No solo X, sino también Y" and its cousins
  ("por un lado… por otro lado", "si bien es cierto que… también es cierto
  que"). One clean claim beats two clauses performing nuance the story didn't
  ask for. (Already flagged above; here it is a hard fail, not a watchlist
  item.)
- **The three-item list for its own sake.** A model defaults to bullets or
  triads ("control, transparencia y sostenibilidad"; "un reto, una
  oportunidad y una advertencia") even when the story only supports one or two
  real points. If a list doesn't come from the reporting, cut it to what
  actually happened.
- **Throat-clearing openers and closers.** "Es importante destacar que…",
  "Cabe mencionar que…", "En resumen…", "En conclusión…", "Vale la pena
  señalar que…", "Habrá que ver cómo evoluciona esto". None of these carry
  information; they announce that information is coming, or that the piece is
  ending. Cut the phrase and start with the fact.
- **The manufactured big-picture close.** A tidy moral, a "solo el tiempo
  dirá", a sentence that zooms out to "la industria del deporte" or "el futuro
  del negocio" when the story itself never earned that scope. Playbook's own
  closing move is the Opinión's mechanism-level insight, never a vague
  gesture at History or the Industry.
- **Symmetrical sentence architecture.** Two clauses of near-identical length
  built around the same connector, repeated paragraph after paragraph, reads
  as generated even when each sentence is individually fine. Vary sentence
  length on purpose; a punchy four-word sentence after a long one is a feature,
  not sloppiness.
- **Hedge-stacking.** "Podría", "posiblemente", "parece indicar", "sugiere que
  tal vez" piled on the same claim. Playbook states what is confirmed plainly
  and flags what isn't with ONE marker (`.claude/playbook-editorial/*` evidence
  levels, §8), never several softeners at once.
- **Generic connective tissue.** "Además", "Asimismo", "Por otro lado", "Cabe
  destacar que" opening consecutive paragraphs. If removing the connector
  changes nothing, it was filler holding two unrelated sentences together
  instead of a real transition earned by the reporting.
- **Adjectives doing the work nouns and verbs should do.** "Crucial",
  "fundamental", "significativo", "notable", "clave" (outside the `Cifra
  clave` device name) attached to something whose importance was never
  actually shown. Show the number or the mechanism that makes it crucial;
  don't just call it that.

- **The closing question.** A last sentence that hands the reader a
  rhetorical question ("La pregunta es si Guadalajara tiene demanda para…",
  "¿cuánto de esto se puede repetir…?", "la pregunta es cuánto…"). It is the
  manufactured close in a different costume: it gestures at depth instead of
  delivering it. The Opinión ends on a statement: the mechanism, the
  consequence, or the limit of what the numbers show ("con los datos
  disponibles no se puede separar X de Y"). If the open question is real, say
  what is missing to answer it, in the affirmative. (Team directive,
  2026-10-08, Atlas and Valkyries pieces; applies to every tier and every
  update to a live piece.)
- **Interchangeable capability lists.** "Tiene capital, marca global, relaciones
  de medios y maquinaria comercial": a list of generic strengths that fits any
  league or company. Name the one asset that matters in this story and show it
  with a number or a contract. (2026-10-08.)
- **Working labels in the published text.** "Delta Playbook", "Tensión",
  "Pregunta madre", "Reader persona", "Job-to-be-done", and any phrasing that
  announces the piece's own originality ("lo que nadie te está diciendo", "la
  historia Playbook es otra"). They are drafting scaffolding: the delta shows
  in the content, it is never announced. (Team directive, 2026-10-07 and
  2026-10-08.)

**The self-check, every piece, every tier:** read the draft once purely
hunting for these eleven patterns, out loud if it helps. A piece that needed
zero fixes on this pass is rare and worth noting; a piece needing more than
one or two is not ready, regardless of what the format-tier and device checks
already passed. This runs as part of Checklist de publicación item 13 (§12).

### La aritmética

**Do the math when it reveals the business. Skip it when it only performs
rigor.** Recovering an investment several times over without losing control is
analysis; dividing for the sake of dividing is not.

Corollary, from a 2026-08-05 review round: don't compute a ratio or percentage
the sources didn't publish in order to land a rhetorical punch ("el rescate
vale menos del 5% de lo que costó llegar hasta aquí", "la aritmética es
brutal"). Put the two real figures next to each other and say what the gap
means in business terms; the reader does the division. A calculated stat
wearing a verdict reads as a hot take.

Where a long piece genuinely does arithmetic, do it out loud and invite the
reader in: *"Analicemos esto: En 104 partidos, dos pausas de tres minutos por
juego significan 624 minutos nuevos de inventario potencial."*

### Hard mechanical rules

- **Never use an AI-cliché reframe construction**, above all *"la pregunta
  real no es X, sino Y"* and its family: *"no se trata de X, sino de Y"*,
  *"esto no es solo X, es Y"*, *"lo que parece X es en realidad Y"*, *"en el
  fondo, esto es sobre X"*. (Publisher, 2026-09-19, on the MLS/Altius8
  Opinión: *"la pregunta real no es cuánto vale este sponsorship, sino qué le
  compra a MLS centralizar inventario"*, flagged as reading like AI output on
  sight.) The tell isn't the idea, it's the announcing. These templates spend
  a whole sentence staging a reframe before delivering it, which is exactly
  the LLM tic of narrating its own reasoning move instead of just making it.
  **State the read directly instead:** "Lo que MLS realmente compra al
  centralizar este inventario es poder de negociación" says the same thing in
  half the words with no staging clause. This is a stricter, separate rule
  from §2's negative parallelism ("no es X, es Y"), which stays allowed once
  per piece at the thesis — the difference is a plain reframe vs. one that
  announces itself as a reframe first. When in doubt: if the sentence could
  open with "la verdadera pregunta/razón/historia" and still make sense with
  the subject swapped out, it's the template, not the analysis, and it goes.
- **Never use an em dash (`—`) in drafted text**, in any field. Use commas,
  periods, parentheses, or "y"/"pero". (The device syntaxes in
  `dynamic-element-library.md` are the sole exception: their ` — ` separator is
  parser syntax, not prose.)
- **`*single asterisks*` render as italics; write them with confidence.**
  (2026-09-19, after a verbatim La Lana ingest — INDYCAR/Pato O'Ward — shipped
  `*connector*` and a dozen other spans as literal asterisks on the live page.
  The gap was in `parseInlineMarks` in `scripts/publish-newsletter.ts`, which
  only recognized `**bold**` and `[link](url)`; it's fixed now and every
  publish path shares that one function, so this applies to all three skills.)
  Use italics the way house style already implies elsewhere: a foreign word or
  borrowed term (*engagement*, *merchandise*), a publication or show name, or
  — on a verbatim La Lana ingest — whatever emphasis the source author's own
  markdown carried. Don't reach for `**bold**` as a substitute when the source
  or the sentence calls for italics; the two marks read differently and now
  both work.
- **Metric units always.** Convert feet, miles, yards, pounds, acres into
  meters/kilometers/kilos before they reach any field. "7,300 pies de altura"
  is a unit the reader has to translate mid-sentence; "más de 2,200 metros" is
  one they feel. Sport-specific units genuinely used in Spanish-language
  coverage of that sport (yardas in golf/NFL) are the exception.
- **Figures carry their currency symbol** in the house shapes ("US$250
  millones", "MX$42.8 millones", "€3M"), never spelled out ("250 millones de
  dólares"). Every extractor on the site ranks symbol-prefixed money above bare
  counts, so the spelled-out form loses to any bare number appearing earlier.
  Money and percentages in plain prose get an automatic marker highlight
  (capped at 6 per article); the single most important figure goes **bold**,
  which makes it count up.
- **A non-USD figure carries its USD equivalent in parentheses.** (Publisher
  directive, 2026-09-17, on the Chelsea/Clearlake piece, citing the FT's own
  convention: *"Walter and Boehly will receive £950 million ($1.3 billion) for
  their combined stake in a deal that values the club at £5 billion ($6.7
  billion) including debt."*) A piece almost never stays in one currency: this
  one moved from £950M/£5,000M to the Lakers sale in US$ and the Liverpool
  comparison in US$, and without a conversion the £ figures go untethered the
  moment the piece crosses into dollars — the reader can no longer place £950M
  against US$12,500M without doing the math themselves. Give it immediately
  after the figure, in the FT's own shape: "£950 millones (US$1,300 millones)".

  **Every non-USD figure, not once per zone** (Playbook team, 2026-10-13, on
  the Fundación Cox x FMF draft: *"quiero que pongas esa regla en todas las
  cifras que no sean USD"*). Every figure in pesos, pounds, euros, reales or
  any other currency carries its USD equivalent in parentheses, in the
  excerpt, the teaser, the body, the Opinión and a `Cifra clave` caption,
  every time it appears. This supersedes the 2026-09-29 scope, which asked
  only for the **first** non-USD figure of each zone (excerpt, lede, each
  `##` section, Opinión) and let the rest stay in their own currency. That
  narrower scope existed because the Manchester United FY2026 results carried
  43 figures in pounds; the team has now chosen the per-figure rule anyway.
  The consequence for a dense financial piece is to **cut figures, not
  conversions**: if a section carries so many numbers that the parentheses
  crowd the sentence, keep the ones that carry the argument and move the rest
  to a device or drop them.

  **The conversion is Playbook's own arithmetic, never attributed.** Compute
  it at the day's rate and write only the result, "MX$275 millones (US$15
  millones)", never "(US$15 millones, según EFE)" or "unos US$15 millones"
  (same Cox draft: the team asked for the "según EFE" to go). Record the rate,
  its source and its date in the boleta notes (e.g. "MXN→USD 0.054665,
  open.er-api, 12 oct") so a reviewer can rerun it, and round the result to
  the precision of the original figure. Applies going forward; published
  articles are only converted when they are otherwise being edited.

  **A rate printed in the filing is not the day's rate** (editor, 2026-10-31,
  Ollamani 3T26). Quarterly reports state their own period-end exchange rate
  (Ollamani: 18.0692 at 30 Sep), and it is tempting to reuse it because it
  sits next to the figures. That run did, published US$53.6M for MX$967.8M,
  and the editor caught it against outlets using the current rate (~18.8,
  US$51.4M): all 18 conversions were 4–5% high and had to be redone live.
  Fetch the rate on publication day (`https://open.er-api.com/v6/latest/USD`)
  even when the source hands you one. For an MXN figure the editor's reference
  is Banxico's FIX for the publication date, read from
  `https://www.banxico.org.mx/tipcamb/tipCamIHAction.do?idioma=sp` (column
  tables: the date column, then Determinación, Publicación DOF, Para
  solventar; FIX is the Determinación value on that date's row).

  **A minority partner's line on the income statement is not money it paid**
  (editor, 2026-10-31, same Ollamani piece). The draft read the consolidated
  "participación no controladora" (MX$205.7M) as what General Atlantic
  "absorbe", and the editor pulled it: it is an accounting allocation of the
  subsidiary's result to the minority stake, not a cash outlay, and the filing
  ties it to "el 49% del negocio de Fútbol", not to a named investor. Report the
  ownership fact (who holds what since when) and leave the line out unless the
  piece explains exactly what it is. The same correction removed a causal read
  ("la desviación vino de operar la sede") that the filing's breakdown did not
  support: when a report does not itemise a line, say that it does not, and
  stop there.

  A device's own **value** slot keeps the
  original currency only (`Cifra clave`'s 24-character cap has no room for a
  conversion); put the USD figure in the device's caption instead, in prose,
  not in the caption's reserved attribution parenthetical
  (`dynamic-element-library.md`'s "Cifra clave" section) — that slot credits a
  source, not a currency.

  **Exception: a `Tablero` whose point is a ratio** (editor, 2026-10-14, on
  the IFR State of the Game deep dive). When the tiles exist to compare a
  proportion across rows, as in average loss per club with its share of revenue
  for each division, the tile notes keep the ratio and skip the USD figure.
  A tile note holds 24 characters. Fitting "US$29M; 59%" meant cutting "del
  ingreso" from every tile and moving it into the strip's title, and the
  device got harder to read in order to carry a number the reader can already
  place from the converted figures in the surrounding text. The exception
  covers only a `Tablero` built around a ratio; a `Tablero` of plain money
  totals, a `Cifra clave` caption and all prose still carry the conversion.
  Note the exception in the boleta notes when you use it.
- **Explain the financial mechanism in the reader's words, not the filing's.**
  (Publisher, 2026-08-15, on a deep dive about a federal probe into an owner's
  insurance companies: *"entidades afiliadas, por algo más simple"* and *"que
  sea más fácil de entender para no financieros"*.) The audience knows the
  business of sport; it does not necessarily know insurance accounting,
  securities procedure or private credit, and a term lifted from a disclosure
  reads as precision while landing as nothing. Say what the money actually did:
  *"prestado a empresas del mismo dueño"* beats *"inversiones en entidades
  afiliadas"*, *"un gran jurado ordenó entregar documentos, el paso con el que
  se decide si hay algo que perseguir"* beats *"citaciones de un gran jurado"*,
  and *"sus auditores no les pusieron objeción alguna"* beats *"opiniones sin
  salvedades"*. This is the same instinct as the background-fact rule below,
  applied to vocabulary instead of context, and it costs a clause. The test:
  read the sentence as someone who follows the league and has never opened a
  10-K. Where the plain phrasing would lose a distinction that matters, keep
  the technical term AND gloss it once; where it would not, the technical term
  was decoration. This is not dumbing down, it is the difference between a
  reader who finishes the paragraph knowing what happened and one who finishes
  it knowing a phrase.
- **Explain a background fact, don't name-drop it.** When a paragraph references
  something the reader can't be assumed to carry (a state's incentive package,
  a canceled event, a prior lawsuit, a regulatory ruling), spend the extra
  clause. "Luisiana espera la devolución de 1.2 millones de dólares de un
  acuerdo de sede" tells a reader nothing; the same fact with its shape (a
  7.2-million incentive package, 5 of it a hosting fee, 1.2 already advanced,
  the event canceled in April, the money never returned) is what makes the
  piece worth reading. It costs one sentence and it is usually the sentence a
  competitor's recap left out.
- Write the body as `**bold**` / `##` formatted prose plus any `![alt](url)`
  images. **Never raw HTML tags.**

---

## 8. Four evidence levels that never blend

| | Level | How it is written |
|---|---|---|
| 01 | **Hecho confirmado** | Direct, with a clear source. |
| 02 | **Reporte de terceros** | Attributed. Never presented as Playbook's own finding. |
| 03 | **Interpretación** | Playbook explains what the evidence suggests. |
| 04 | **Escenario** | Marked as a possibility, with what would have to happen. |

A rumored figure is level 2 or 4 and must be attributed **in the caption or the
prose**, never smuggled into a device value or a headline as level 1. Every
number that feeds a device needs the same sourcing bar as any other fact —
never a rounder guess because it's going into a chart instead of a sentence.

**When sources disagree**, the more specific, better-attributed figure wins: a
company filing over a wire summary, a wire over a newsletter brief.

### "Según reportó X" only when X actually broke it

(Publisher, 2026-08-17.) Level 02 says *attributed*. It does not say attributed
**to a newsroom**, and the habit of reaching for one is the single most common
way a Playbook piece ends up reading like a rewrite of somebody else's article.
The archive shows how routine it had become: the 2026-08-10 Liverpool piece
carries "según reportó Sky Sports" and "según reportó Yahoo Sports" in
consecutive movements, for facts that a dozen outlets were carrying the same
morning.

**The test is exclusivity, not convenience.** Name the outlet only when the fact
exists *because that newsroom found it* — when no one else had it and the
reporting is itself the news. Everything else gets stated directly, or
attributed to the **party**, which is who actually knows:

| Sí | No |
|---|---|
| Clearlake negocia comprar las participaciones de Boehly y Walter | Según reportó Sports Business Journal, Clearlake negocia… |
| FIFA confirmó que la relación laboral terminó el 17 de agosto | Según reportó un medio, FIFA habría terminado la relación |
| El New York Post reportó una inversión cercana a US$250 millones; LIV no la confirma | *(correct as written — the Post had that figure alone)* |

Two live examples of the exception, both legitimate: the **New York Post**'s
US$250M LIV financing figure, which no other outlet had and LIV never confirmed,
and **The Athletic**'s 2026-08-17 confirmation of Kevin Lamour's exit, published
under its own EXCLUSIVE flag with a FIFA statement given to it directly. In both
the newsroom is a primary source for that fact and belongs in the prose **and**
on the `Fuentes:` line.

This is the prose-side twin of a rule that already governs the credit line
(`format-tiers.md` §6: only primary sources, "the one exception is an
**exclusive**"). Same test, applied in the body. The failure it prevents is
subtle and expensive: attributing a widely-carried fact to whichever outlet
happened to supply the link silently promotes a conduit to a source, tells the
reader that Playbook's contribution was finding somebody else's article, and
buries the party who actually made the decision behind the party who wrote it
up.

**When several outlets carry the same fact off one originating scoop, credit the
origin, not the relay.** A story reaching Playbook through an aggregator that
credits the Financial Times is a Financial Times fact; the aggregator's name
never enters the piece.

**The specialized sports-business trade press (Sportico, Front Office Sports,
Sports Business Journal) is where this rule bites hardest, not where it stops
applying.** (Publisher, 2026-09-07, on the Goodell contract-extension run.)
These outlets do carry genuine original analysis often enough that the
exclusivity test regularly resolves "yes" — Sportico's own team-by-team revenue
estimates, built from financial-distribution reports nobody else tracks the
same way, are a real example, not a courtesy citation. The failure mode is
different from the Sky Sports one above: not attributing a widely-known fact to
whoever supplied the link, but **naming the same outlet two or three times
across consecutive figures in one piece** because every number in a financial
section happens to trace back to its research. The piece then reads as an
annotated Sportico printout instead of a Playbook analysis built partly from
Sportico's work. The fix is not to stop citing them — it is to attribute the
**cluster once**, with enough of the method to earn the citation ("Sportico,
que rastrea los reportes de distribución financiera que la liga envía a sus
equipos, calcula que…"), and then let the rest of that cluster's figures stand
on that one attribution instead of repeating the brand name as a tic. A fact
from a second, unrelated source inside the same piece earns its own citation
same as always; this is about one source's own figures, not about outlets in
general.

---

## 9. The regional connection (México / LATAM)

**Not obligatory.** It enters when there is a concrete actor, market, capital,
sede, precedent or consequence. Never as a forced closer, and never as "México
debería aprender".

**"Cuando sea relevante" is a real permission not to** (publisher, 2026-08-11,
on a batch of four foreign business stories). Research the regional stake every
time — it is a research task, not something to reason out at drafting time —
but when the honest answer is that the region has no stake, close on a global
industry read. A tacked-on final sentence reaching for the region because the
format seems to demand one reads as filler and tells the reader nothing.

**The regional angle is never its own labelled movement** (Guillermo Mejía,
2026-12-06). "Por qué importa en México:", "Para México:" and "Y México:"
appeared as a closing movement in four of eleven pieces audited that week,
which is the forced closer with a lead-in on top. One of them had to say that
the Mexican league "aún no ha probado una operación así", which is a regional
stake that does not exist. When the stake is real (a Mexican buyer in the
ticket data, Caliente on Liga MX shirts), it enters in the movement where that
actor or number belongs, in a sentence about the news. When it is not real,
nothing replaces it.

Worked example from that batch: the F1 quarter genuinely bears on the region,
because a shrinking calendar makes the Gran Premio de México's confirmed date
through 2028 worth more, so it kept the angle. Fox's advertising quarter, a
naming-rights reversal in Kansas City, and a prediction market buying ATP
streaming had no honest regional stake, and all three closed on the industry
read instead. **Both outcomes are correct.**

The same rule, stated earlier with a different example (team directive,
2026-08-08, after a Premier League sponsorship-renewal piece shipped with a
bolted-on closing line comparing it to LATAM stadium naming rights that had no
basis in the story): a lot of items are genuinely region-neutral — a shirt
sponsorship between two European entities, an executive appointment at a league
with no LATAM footprint, a stadium-tech vendor deal. Forcing a "para
México/LATAM…" sentence onto one of those reads as a template being filled in
rather than a read on the news, which is the opposite of what the Opinión is
for. In that case the real read was already in the story: brand stability as a
commercial asset, and the deal resetting the shirt-sponsorship price benchmark.
**A strong industry-wide close beats a forced regional comparison every time.**

**The bar for "genuine" is a fact in the piece, not a theme the story happens
to touch.** (Publisher, 2026-08-20, on the NBA ad-revenue piece.) A Mexican or
LATAM person, company, deal or figure that is actually in the reporting is
genuine: Juan Carlos Rodríguez in the FIFA Sub-15 piece, a Liga MX rights
number, a Mexico City host city. *"This general business dynamic also applies to
Mexican leagues"* is not, even when true — and the tell is that it would be
equally true bolted onto a dozen other stories with nothing Mexican in them.
That piece closed on *"esto es exactamente la pregunta que hoy se hacen las
ligas y las televisoras en México y América Latina"* for a story that never
mentioned a single LATAM party, deal or figure. The fix was to end on the global
insight itself — what the jump from US$10M to US$874M proves about streaming ad
economics — and stop there.

**A genuine regional angle can still lose to the story's own mechanism**
(publisher, 2026-08-12, on the record Lakers sale). The rule above is about
*forced* angles; this is the case one step in. The draft closed on Liga MX
having just eliminated promotion and relegation and put two slots up for sale,
which is a real, researched, non-forced parallel and still the wrong ending:
the bigger read was why US franchise prices are compounding at all (a closed
league, national media contracts, rationed expansion, so the franchise prices
like an income asset with guaranteed growth), and spending the close on a
smaller market's version of it traded the mechanism for a comparison.

So the test is not only "is this angle real?" but **"is it the most load-bearing
thing I can end on?"** When the story's own structure is the more interesting
finding, close on that and leave the region out entirely, even when a
defensible regional parallel exists. This is a third outcome alongside the two
above, not a replacement for either.

**Research it, don't infer it.** The failure mode is deriving the angle from
the story's own logic instead of checking. On 2026-08-05 a draft argued that a
shrinking league would probably drop its Mexican stop; the league had already
announced that venue's next edition months earlier, so the honest read was the
reverse — a shorter calendar makes a surviving venue *more* important. Before
writing the Opinión, run the searches that would falsify it:

- does this league/competition actually play in Mexico, and at which venue?
- is the next edition already confirmed?
- who is the local commercial partner?
- which Mexican or LATAM athletes are involved, and on which team?

Those specifics — a named club, a named promoter, named players — are also what
turns a generic "esto importa para la región" closer into something a reader
can't get elsewhere.

---

## 10. Building on prior Playbook coverage

When the overlap check (`overlap-check.md`) surfaces an earlier Playbook piece
on the same running story, this is a follow-up, not a fresh explainer that
re-establishes everything.

Don't re-explain what the earlier piece established. Weave **one inline link**
back to it into a sentence that is already stating a new fact
(`[what it covered](/articulo?id=<id>)` — a relative path resolves fine on the
same site). Never as the paragraph's opening frame.

Concretely: never open with "Horas después de que Playbook reportó…" or any
variant narrating the newsroom's own reporting process. That reads as the
outlet talking about itself instead of about the news. State the new
development directly, with the backlink sitting inside that sentence. What
belongs in this piece is what **changed** since the earlier one, not a recap.

---

## 11. Qué se queda fuera

Length does not demonstrate depth. Selection does.

- Full biographies when two antecedents suffice.
- Operational detail that doesn't change the business read.
- Corporate quotes that only repeat the communiqué.
- Three secondary stories competing with the main one.
- A regional connection added only to close.

---

## 12. Checklist de publicación

Run these nineteen before considering a piece done (guide, 2026-08-13, grown
since). This is the last gate in both skills' decision flow.

1. ¿Elegimos correctamente entre A, B, C y D? (`format-tiers.md` §1)
2. ¿El movimiento principal aparece desde el inicio?
3. ¿Hay una sola historia central?
4. ¿El nivel de contexto corresponde al formato?
5. ¿Cada párrafo hace una sola cosa?
6. ¿El dato fuerte aparece pronto?
7. ¿La opinión añade una segunda capa real (y el formato la lleva)?
8. ¿Separamos hecho, reporte, interpretación y escenario?
9. ¿La conexión con México/LATAM es concreta?
10. ¿Los gráficos explican algo o solo decoran?
11. ¿Quitamos la frase intercambiable o demasiado perfecta?
12. ¿El texto termina antes de explicar de más?
13. ¿Pasamos el chequeo "que no huela a IA" (§7) — sin tríadas de relleno,
    sin cierre moralizante, sin conectores genéricos entre párrafos?
14. ¿**Cada** cifra en divisa distinta al dólar lleva su equivalente en USD
    entre paréntesis, calculado por nosotros y sin atribuirlo a un medio, en
    excerpt, teaser, cuerpo, Opinión y pie de `Cifra clave`? (§7; desde
    2026-10-13 aplica a todas las cifras, no solo a la primera de cada zona.
    `check-voice.mjs` lo marca desde 2026-09-28, cuando la nota del veto a las
    apuestas en Brasil se publicó con 2 de 11 conversiones y la regla llevaba
    once días escrita.)
15. ¿Cada marca, medio o empresa extranjera que un lector mexicano no
    reconocería sin contexto se presenta en su primera mención, y queda fuera
    del título? (§7, "Marcas y medios extranjeros poco conocidos"; desde
    2026-10-14.)
16. ¿**2Playbook, Récord, Estadio y Mediotiempo** están fuera de `Fuentes:`,
    del cuerpo (nada de "según 2Playbook"), de `sourceUrl` y del crédito de la
    portada, y `Fuentes:` lleva **tres nombres como máximo**? Un dato que solo
    trae uno de esos cuatro se confirma con otra fuente, va como "según
    reportes" o sale de la nota. (`format-tiers.md` §6, `images.md`; desde
    2026-11-10, cuando cuatro notas de la semana anterior salieron con
    2Playbook en `Fuentes:` y la regla llevaba escrita desde septiembre.)

17. ¿La ficha del Delta está completa y pasa las tres invalidaciones, y la
    pieza pasa los tres gates del Moat Check? (`moat-check.md`; desde
    2026-12-06.)
18. ¿Los lead-ins dicen algo leídos solos, la apertura choca dos hechos en vez
    de narrar un anuncio, y la región no tiene movimiento propio? (§4, §5, §9;
    desde 2026-12-06.)
19. ¿Cada gráfico responde una pregunta que la prosa no responde igual de
    rápido, y ninguno repite cifras que ya están en el párrafo anterior?
    (`dynamic-element-library.md` §1; desde 2026-12-06.)

> **La definición final.** Playbook escribe para alguien que conoce el deporte
> y quiere entender mejor su negocio. Abre con el movimiento, elimina el
> lenguaje del comunicado, pone las cifras que importan y explica quién gana
> control, dinero, margen, audiencia o poder.
