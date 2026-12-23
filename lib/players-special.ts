// «Fin de año entre Players» (especial, diciembre 2026). El cuerpo vive en el
// CMS como texto normal de TipTap (imágenes, H2, H3, cita, párrafos), así que
// se puede seguir editando y guardando desde /admin. El montaje del especial
// (cabecera por participante, recomendación con portada y línea verde) se arma
// aquí al renderizar, igual que los demás devices, y se pinta en
// styles/players-special.css. Nada del diseño se guarda en body_html.
//
// Convención de cada participante, en este orden:
//   imagen (cabecera) · H2 nombre · párrafo cargo
//   H3 "Su cierre de año" · cita
//   H3 "Qué ver y leer" · imagen(es) portada · párrafo título ·
//     párrafo tipo/autor · párrafo explicación · párrafo "También recomienda:"
// La sección "Qué ver y leer" es opcional. Si una no cumple la convención se
// queda como texto corrido: nunca se pierde contenido.

const SLUG_PREFIX = 'fin-de-ano-entre-players-';

export function isPlayersSpecial(articleId: string): boolean {
  return articleId.startsWith(SLUG_PREFIX);
}

const REC_RE =
  /<h3[^>]*>(Qué ver y leer)<\/h3>((?:\s*<img[^>]*>)+)\s*<p[^>]*>([\s\S]*?)<\/p>\s*<p[^>]*>([\s\S]*?)<\/p>\s*<p[^>]*>([\s\S]*?)<\/p>(?:\s*<p[^>]*>(También recomienda:)([\s\S]*?)<\/p>)?/g;

function buildRecommendations(html: string): string {
  return html.replace(REC_RE, (_m, label, covers, title, kind, why, extrasLabel, extras) => {
    const count = (covers.match(/<img/g) ?? []).length;
    return (
      `<section class="players-rec"><div class="players-rec-top">` +
      `<div class="players-covers${count > 1 ? ' is-pair' : ''}">${covers}</div>` +
      `<div class="players-rec-id"><h3 class="players-label">${label}</h3>` +
      `<p class="players-rec-title">${title.replace(' / ', '<br>')}</p>` +
      `<p class="players-rec-kind">${kind}</p></div></div>` +
      `<p class="players-rec-why">${why}</p>` +
      (extrasLabel ? `<p class="players-rec-extras"><span>${extrasLabel}</span>${extras}</p>` : '') +
      `</section>`
    );
  });
}

export type PlayersSpecialBody = { intro: string; voices: string[]; closing: string };

/** Splits the body into intro, one block per participant, and the sign-off
    (from the H2 "La próxima entrega" on). */
export function playersSpecialBody(html: string): PlayersSpecialBody {
  // A participant opens at an image immediately followed by an H2.
  const parts = html.split(/(?=<img[^>]*>\s*<h2)/);
  const intro = parts[0];
  const voices = parts.slice(1);
  let closing = '';
  if (voices.length) {
    const last = voices[voices.length - 1];
    const at = last.search(/<h2[^>]*>La próxima entrega/);
    if (at > 0) {
      closing = last.slice(at);
      voices[voices.length - 1] = last.slice(0, at);
    }
  }
  return { intro, voices: voices.map(buildRecommendations), closing };
}
