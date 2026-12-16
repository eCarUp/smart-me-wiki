/**
 * Firmware Release Notes: Seite und `firmware-notes.json` aus den Daten unter
 * `firmware-notes/` (siehe `daten.ts`).
 *
 * - Für die Seite stellt das Plugin die Einträge der aktuellen Sprache als
 *   globale Daten bereit; `src/components/FirmwareNotes` zeichnet sie, im
 *   Markdown steht `<FirmwareNotes gruppe="pico" />`.
 * - Nach dem Bauen schreibt es `firmware-notes.json` in den Build-Ordner jeder
 *   Sprache (`/firmware-notes.json`, `/en/firmware-notes.json`, …). Gelesen wird
 *   die Datei vom smart-me Cloud Portal (Seite Firmware-Updates). Felder nicht
 *   umbenennen, ohne das Portal mitzuziehen.
 *
 * Eine ungültige Datei unter `firmware-notes/` bricht den Build ab.
 */
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import type {LoadContext, Plugin} from '@docusaurus/types';
import matter from 'gray-matter';
import {docsDirFor} from '../llms-txt';
import {eintraegeFuer, type Eintrag, type Gruppe} from './daten';

export const SEITE = 'news/firmware-release-notes.md';

export type FirmwareNotesDaten = {gruppen: Gruppe[]; eintraege: Eintrag[]};

// Plugin<unknown> wie die anderen Plugins: docusaurus.config.ts erwartet diesen Typ.
export default function firmwareNotesPlugin(context: LoadContext): Plugin<unknown> {
  return {
    name: 'smart-me-firmware-notes',

    getPathsToWatch() {
      return [join(context.siteDir, 'firmware-notes/**/*.yaml'), join(context.siteDir, 'i18n/*/firmware-notes/**/*.yaml')];
    },

    async loadContent() {
      return eintraegeFuer(context.siteDir, context.i18n.currentLocale);
    },

    async contentLoaded({content, actions}) {
      actions.setGlobalData(content);
    },

    async postBuild({outDir, siteConfig, content: geladen}) {
      const content = geladen as FirmwareNotesDaten;
      const {currentLocale, defaultLocale} = context.i18n;
      const seite = await readFile(join(docsDirFor(context.siteDir, currentLocale, defaultLocale), SEITE), 'utf8');
      const slug = (matter(seite).data as {slug?: string}).slug ?? '/news/firmware-release-notes';
      const seitenUrl = `${siteConfig.url.replace(/\/$/, '')}${context.baseUrl.replace(/\/$/, '')}${slug}`;

      const json = {
        sprache: currentLocale,
        seite: seitenUrl,
        gruppen: content.gruppen,
        eintraege: content.eintraege.map(({open: _open, ...eintrag}) => ({
          ...eintrag,
          url: `${seitenUrl}#${eintrag.id}`,
        })),
      };
      await writeFile(join(outDir, 'firmware-notes.json'), `${JSON.stringify(json, null, 2)}\n`, 'utf8');
      const englisch = content.eintraege.filter((e) => e.quellsprache).length;
      console.log(
        `[firmware-notes] ${content.eintraege.length} Einträge für "${currentLocale}" geschrieben` +
          (englisch > 0 ? `, ${englisch} davon noch ohne Übersetzung.` : '.'),
      );
    },
  };
}
