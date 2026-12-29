import Image from 'next/image';
import Link from 'next/link';
import { ShowUntil } from './ShowUntil';
import {
  REPORTE_FEMENIL_COVER,
  REPORTE_FEMENIL_HOME_BAND_UNTIL,
  REPORTE_FEMENIL_PATH,
  REPORTE_FEMENIL_TITLE,
  REPORTE_FEMENIL_TOPBAR_UNTIL,
  isBefore,
} from '@/lib/reporte-femenil';

// Las tres superficies de promoción del reporte femenil fuera de su propia
// página. Las dos con fecha de salida se apagan en el servidor (request
// time: el segmento (public) es force-dynamic) y en el navegador (ShowUntil).

/** Barra superior, en todo el sitio, encima del header. */
export function ReporteFemenilTopBar() {
  if (!isBefore(REPORTE_FEMENIL_TOPBAR_UNTIL)) return null;
  return (
    <ShowUntil until={REPORTE_FEMENIL_TOPBAR_UNTIL}>
      <div className="rf-topbar">
        <div className="container rf-topbar-inner">
          <span>Nuevo reporte: {REPORTE_FEMENIL_TITLE}</span>
          <Link href={REPORTE_FEMENIL_PATH}>Descargar el reporte</Link>
        </div>
      </div>
    </ShowUntil>
  );
}

/** Franja en la homepage, arriba de «Último en Playbook». */
export function ReporteFemenilHomeBand() {
  if (!isBefore(REPORTE_FEMENIL_HOME_BAND_UNTIL)) return null;
  return (
    <ShowUntil until={REPORTE_FEMENIL_HOME_BAND_UNTIL}>
      <section className="rf-homeband" aria-labelledby="rf-homeband-title">
        <div className="container rf-homeband-grid">
          <div>
            <p className="rf-kicker">NUEVO REPORTE · PLAYBOOK INTELLIGENCE × ISAC</p>
            <h2 className="rf-homeband-title" id="rf-homeband-title">
              El negocio del fútbol femenil en México, club por club
            </h2>
            <p className="rf-homeband-copy">
              Quién es el fan, qué lo mueve y dónde hay espacio para las marcas. Una guía comercial de la
              Liga Femenil BBVA para marcas, clubes, agencias y la Liga.
            </p>
            <div className="rf-homeband-cta">
              <Link className="btn accent" href={REPORTE_FEMENIL_PATH}>Descargar el reporte</Link>
              <span>Deja tu correo y te llega</span>
            </div>
          </div>
          <Link className="rf-homeband-cover" href={REPORTE_FEMENIL_PATH} tabIndex={-1} aria-hidden="true">
            <Image src={REPORTE_FEMENIL_COVER} alt="" width={1920} height={1080} sizes="(max-width: 860px) 100vw, 520px" />
          </Link>
        </div>
      </section>
    </ShowUntil>
  );
}

/** Tarjeta fija en la columna lateral de la homepage, sin fecha de salida. */
export function ReporteFemenilSideCard() {
  return (
    <section className="side-module rf-sidecard" aria-labelledby="rf-sidecard-title">
      <Link className="rf-sidecard-cover" href={REPORTE_FEMENIL_PATH} tabIndex={-1} aria-hidden="true">
        <Image src={REPORTE_FEMENIL_COVER} alt="" width={1920} height={1080} sizes="300px" />
      </Link>
      <p className="rf-sidecard-tag">REPORTE</p>
      <h2 className="rf-sidecard-title" id="rf-sidecard-title">{REPORTE_FEMENIL_TITLE}</h2>
      <p className="rf-sidecard-copy">Los patrocinadores de los 18 clubes y los perfiles del público.</p>
      <Link className="btn rf-sidecard-btn" href={REPORTE_FEMENIL_PATH}>Descargar el reporte</Link>
    </section>
  );
}
