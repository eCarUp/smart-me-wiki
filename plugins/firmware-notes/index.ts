/**
 * Schreibt die Firmware Release Notes beim Bauen als `firmware-notes.json` in
 * den Build-Ordner jeder Sprache (`/firmware-notes.json`, `/en/firmware-notes.json`, …).
 *
 * Gelesen wird die Datei vom smart-me Cloud Portal: Auf der Seite für
 * Firmware-Updates zeigt es zu einer angebotenen Version deren Notes an. Die
 * Seite unter `docs/news/firmware-release-notes.md` bleibt die einzige Quelle,
 * die Übersetzungen entstehen wie bei jeder anderen Seite.
 *
 * Ein Eintrag ist ein `<details id="…">` unter einer `###`-Überschrift (dem
 * Produkt). Die `id` ist der Schlüssel, über den das Portal verlinkt – sie
 * bleibt deshalb stehen, auch wenn der Text darunter geändert wird. Fehlt sie,
 * oder findet sich gar kein Eintrag, bricht der Build ab: eine leere oder
 * unvollständige Datei fiele sonst niemandem auf.
 */
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import type {LoadContext, Plugin} from '@docusaurus/types';
import matter from 'gray-matter';
import {docsDirFor} from '../llms-txt';

export const SEITE = 'news/firmware-release-notes.md';

export type Abschnitt = {titel: string | null; punkte: string[]};

export type Eintrag = {
  id: string;
  produkt: string;
  titel: string;
  datum: string | null;
  versionen: string[];
  url: string;
  abschnitte: Abschnitt[];
  markdown: string;
};

const DETAILS = /<details\b([^>]*)>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g;

/** `12.11.2026` oder `1.7.2024` als ISO-Datum. */
function datumVon(text: string): string | null {
  const m = text.match(/\b(\d{1,2})\.(\d{1,2})\.(\d{4})\b/);
  return m ? `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}` : null;
}

/**
 * Pico schreibt `0.0.59-r59`, ein Eintrag kann zwei Builds nennen. Telstar
 * zählt `Version 9 (V18 and V19)` – dort gilt die Versionsnummer.
 */
function versionenVon(text: string): string[] {
  const pico = [...text.matchAll(/\d+\.\d+\.\d+-r\d+/g)].map((m) => m[0]);
  if (pico.length > 0) return pico;
  return [...text.matchAll(/Version\s+(\d+)/g)].map((m) => m[1]);
}

/** Zeilen ohne Aufzählungszeichen sind Zwischentitel („Bugs:", „Feature"). */
function abschnitteVon(markdown: string): Abschnitt[] {
  const abschnitte: Abschnitt[] = [];
  let aktuell: Abschnitt | null = null;
  for (const zeile of markdown.split(/\r?\n/)) {
    const text = zeile.trim();
    if (text === '') continue;
    const punkt = text.match(/^[-*]\s+(.*)$/);
    if (punkt) {
      if (!aktuell) abschnitte.push((aktuell = {titel: null, punkte: []}));
      aktuell.punkte.push(punkt[1]);
    } else if (/^\s/.test(zeile) && aktuell?.punkte.length) {
      aktuell.punkte[aktuell.punkte.length - 1] += ` ${text}`;
    } else {
      abschnitte.push((aktuell = {titel: text.replace(/\s*:\s*$/, ''), punkte: []}));
    }
  }
  return abschnitte;
}

export function leseEintraege(inhalt: string, seitenUrl: string): Eintrag[] {
  const rumpf = matter(inhalt).content;
  const produkte = [...rumpf.matchAll(/^###\s+(.+?)\s*$/gm)].map((m) => ({
    name: m[1],
    ab: m.index ?? 0,
  }));

  const eintraege: Eintrag[] = [];
  for (const m of rumpf.matchAll(DETAILS)) {
    const [, attribute, summary, body] = m;
    const titel = summary.trim();
    const id = attribute.match(/\bid="([^"]+)"/)?.[1];
    if (!id) throw new Error(`[firmware-notes] Eintrag ohne id: "${titel}"`);
    const produkt = produkte.filter((p) => p.ab < (m.index ?? 0)).at(-1)?.name;
    if (!produkt) throw new Error(`[firmware-notes] Eintrag "${id}" steht unter keiner ###-Überschrift.`);
    const markdown = body.trim();
    eintraege.push({
      id,
      produkt,
      titel,
      datum: datumVon(titel),
      versionen: versionenVon(titel),
      url: `${seitenUrl}#${id}`,
      abschnitte: abschnitteVon(markdown),
      markdown,
    });
  }
  return eintraege;
}

export default function firmwareNotesPlugin(context: LoadContext): Plugin<unknown> {
  return {
    name: 'smart-me-firmware-notes',

    async postBuild({outDir, siteConfig}) {
      const {currentLocale, defaultLocale} = context.i18n;
      const datei = join(docsDirFor(context.siteDir, currentLocale, defaultLocale), SEITE);
      const inhalt = await readFile(datei, 'utf8');
      const slug = (matter(inhalt).data as {slug?: string}).slug ?? '/news/firmware-release-notes';
      const seitenUrl = `${siteConfig.url.replace(/\/$/, '')}${context.baseUrl.replace(/\/$/, '')}${slug}`;

      const eintraege = leseEintraege(inhalt, seitenUrl);
      if (eintraege.length === 0) {
        throw new Error(`[firmware-notes] Keine Einträge in ${datei} gefunden.`);
      }

      const json = {sprache: currentLocale, seite: seitenUrl, eintraege};
      await writeFile(join(outDir, 'firmware-notes.json'), `${JSON.stringify(json, null, 2)}\n`, 'utf8');
      console.log(`[firmware-notes] ${eintraege.length} Einträge für "${currentLocale}" geschrieben.`);
    },
  };
}
