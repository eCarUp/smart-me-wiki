/**
 * Firmware Release Notes: Seite und `firmware-notes.json` aus den Daten unter
 * `firmware-notes/` (siehe `daten.ts`).
 *
 * - Für die Seite legt das Plugin die Einträge der aktuellen Sprache als
 *   generierte Datei ab (`@generated/smart-me-firmware-notes/default/eintraege.json`).
 *   Nur `src/components/FirmwareNotes` importiert sie, und nur die Notes-Seite
 *   importiert die Komponente – so landen die Daten nicht in jeder Seite.
 * - Nach dem Bauen schreibt es `firmware-notes.json` in den Build-Ordner jeder
 *   Sprache (`/firmware-notes.json`, `/en/firmware-notes.json`, …). Gelesen wird
 *   die Datei vom smart-me Cloud Portal (Seite Firmware-Updates). Felder nicht
 *   umbenennen, ohne das Portal mitzuziehen.
 *
 * Eine ungültige Datei unter `firmware-notes/` bricht den Build ab.
 */
import {readFileSync} from 'node:fs';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import type {LoadContext, Plugin} from '@docusaurus/types';
import matter from 'gray-matter';
import {docsDirFor} from '../llms-txt';
import {eintraegeFuer} from './daten';

export const SEITE = 'news/firmware-release-notes.md';

type Inhalt = ReturnType<typeof eintraegeFuer>;

export default function firmwareNotesPlugin(context: LoadContext): Plugin<unknown> {
  const posix = context.siteDir.split('\\').join('/');
  return {
    name: 'smart-me-firmware-notes',

    getPathsToWatch() {
      return [`${posix}/firmware-notes/**/*`, `${posix}/i18n/*/firmware-notes/**/*.yaml`];
    },

    loadContent() {
      return eintraegeFuer(context.siteDir, context.i18n.currentLocale);
    },

    async contentLoaded({content, actions}) {
      await actions.createData('eintraege.json', JSON.stringify(content));
    },

    async postBuild({outDir, siteConfig, content}) {
      const {gruppen, eintraege} = content as Inhalt;
      const {currentLocale, defaultLocale} = context.i18n;
      const seite = readFileSync(join(docsDirFor(context.siteDir, currentLocale, defaultLocale), SEITE), 'utf8');
      const slug = (matter(seite).data as {slug?: string}).slug ?? '/news/firmware-release-notes';
      const seitenUrl = `${siteConfig.url.replace(/\/$/, '')}${context.baseUrl.replace(/\/$/, '')}${slug}`;

      const json = {
        sprache: currentLocale,
        seite: seitenUrl,
        gruppen,
        eintraege: eintraege.map(({open: _open, ...eintrag}) => ({...eintrag, url: `${seitenUrl}#${eintrag.id}`})),
      };
      await writeFile(join(outDir, 'firmware-notes.json'), `${JSON.stringify(json, null, 2)}\n`, 'utf8');
      const englisch = eintraege.filter((e) => e.quellsprache).length;
      console.log(
        `[firmware-notes] ${eintraege.length} Einträge für "${currentLocale}" geschrieben` +
          (englisch > 0 ? `, ${englisch} davon (noch) auf Englisch.` : '.'),
      );
    },
  };
}
