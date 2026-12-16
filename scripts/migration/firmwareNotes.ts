/**
 * Einmalig: Firmware Release Notes von der Markdown-Seite in Daten überführen.
 *
 *   npx tsx scripts/migration/firmwareNotes.ts
 *
 * Liest die bisherige Seite `docs/news/firmware-release-notes.md` (deren Text
 * ist Englisch) und ihre fr/it-Fassungen. Schreibt je Eintrag
 * `firmware-notes/<gruppe>/<version>.yaml` und die vorhandenen Übersetzungen
 * nach `i18n/<fr|it>/firmware-notes/…`, und verbucht diese in
 * `.translation-state.json`. Deutsch gab es nie, das übersetzt danach
 * `npm run translate`.
 *
 * Muss vor dem Umbau der Seite laufen – danach stehen dort keine Einträge mehr.
 */
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {dirname} from 'node:path';
import yaml from 'js-yaml';
import matter from 'gray-matter';
import {ARTEN, type Art, type Texte, schreibeTexte, uebersetzungsPfad} from '../../plugins/firmware-notes/daten';
import {hashOf, loadState, saveState} from '../translate';

const SEITE = 'news/firmware-release-notes.md';
const GRUPPE: Record<string, string> = {Pico: 'pico', 'Telstar 80A / Telstar CT': 'telstar'};

type Roh = {id: string; gruppe: string; summary: string; abschnitte: {titel: string | null; punkte: string[]}[]};

function leseSeite(inhalt: string): Roh[] {
  const rumpf = matter(inhalt).content;
  const gruppen = [...rumpf.matchAll(/^###\s+(.+?)\s*$/gm)].map((m) => ({name: m[1], ab: m.index ?? 0}));
  const eintraege: Roh[] = [];
  for (const m of rumpf.matchAll(/<details\b([^>]*)>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)) {
    const id = m[1].match(/\bid="([^"]+)"/)?.[1];
    const name = gruppen.filter((g) => g.ab < (m.index ?? 0)).at(-1)?.name;
    if (!id || !name) throw new Error(`Eintrag ohne id oder Produkt: ${m[2]}`);
    const abschnitte: Roh['abschnitte'] = [];
    let aktuell: Roh['abschnitte'][number] | null = null;
    for (const zeile of m[3].split(/\r?\n/)) {
      const text = zeile.trim();
      if (text === '') continue;
      const punkt = text.match(/^[-*]\s+(.*)$/);
      if (punkt) {
        if (!aktuell) abschnitte.push((aktuell = {titel: null, punkte: []}));
        aktuell.punkte.push(punkt[1]);
      } else if (/^\s/.test(zeile) && aktuell?.punkte.length) {
        // Eingerückte Fortsetzung eines Punkts.
        aktuell.punkte[aktuell.punkte.length - 1] += ` ${text}`;
      } else {
        abschnitte.push((aktuell = {titel: text.replace(/\s*:\s*$/, ''), punkte: []}));
      }
    }
    eintraege.push({id, gruppe: name, summary: m[2].trim(), abschnitte});
  }
  return eintraege;
}

/** Zwischentitel der englischen Quelle → Abschnitt. */
function artVon(titel: string | null): Art {
  if (titel === null) return 'changes';
  if (/feature/i.test(titel)) return 'new';
  if (/bug/i.test(titel)) return 'fixed';
  if (/technical/i.test(titel)) return 'technical';
  throw new Error(`Unbekannter Zwischentitel: ${titel}`);
}

/** „Version 9 (V18 and V19) · 19.09.2023 (beta test ran until 08.2024)" zerlegt. */
function zerlegeSummary(summary: string): {label: string; datum: string; remark?: string} {
  const m = summary.match(/^(.*?)\s*·\s*(\d{1,2})\.(\d{1,2})\.(\d{4})\s*(?:\((.*)\))?\s*$/);
  if (!m) throw new Error(`Zusammenfassung nicht lesbar: ${summary}`);
  return {label: m[1], datum: `${m[4]}-${m[3].padStart(2, '0')}-${m[2].padStart(2, '0')}`, remark: m[5]};
}

function texteVon(roh: Roh, arten: Art[], mitLabel: boolean): Texte {
  const {label, remark} = zerlegeSummary(roh.summary);
  const texte: Texte = {};
  if (mitLabel) texte.label = label;
  if (remark) texte.remark = remark;
  roh.abschnitte.forEach((a, i) => {
    // Ein Zwischentitel ohne Punkte (0.0.37) wird weggelassen.
    if (a.punkte.length > 0) texte[arten[i]] = [...(texte[arten[i]] ?? []), ...a.punkte];
  });
  return texte;
}

async function main(): Promise<void> {
  const quelle = leseSeite(await readFile(`docs/${SEITE}`, 'utf8'));
  const uebersetzt = Object.fromEntries(
    await Promise.all(
      ['fr', 'it'].map(async (l) => [
        l,
        new Map(
          leseSeite(await readFile(`i18n/${l}/docusaurus-plugin-content-docs/current/${SEITE}`, 'utf8')).map((e) => [e.id, e]),
        ),
      ]),
    ),
  ) as Record<string, Map<string, Roh>>;
  const state = await loadState();
  state.notes ??= {};

  for (const roh of quelle) {
    const gruppe = GRUPPE[roh.gruppe];
    if (!gruppe) throw new Error(`Unbekanntes Produkt: ${roh.gruppe}`);
    const arten = roh.abschnitte.map((a) => artVon(a.titel));
    const {label, datum} = zerlegeSummary(roh.summary);
    const pico = gruppe === 'pico';
    const versions = pico
      ? [...label.matchAll(/\d+\.\d+\.\d+-r\d+/g)].map((m) => m[0])
      : [...label.matchAll(/Version\s+(\d+)/g)].map((m) => m[1]);
    // Firmware-Code, wie ihn die Cloud kennt (Profil pico, version_code "pico").
    const codes = pico
      ? versions.map((v) => {
          const [x, y, z] = v.split('-')[0].split('.').map(Number);
          return x * 100000 + y * 1000 + z;
        })
      : [];

    // Pico bekommt die einheitliche Beschriftung „Pico v…", Telstar behält seine.
    const texte = texteVon(roh, arten, !pico);
    const daten: Record<string, unknown> = {
      id: roh.id,
      ...(pico ? {product: 'pico', component: 'controller'} : {}),
      versions,
      ...(codes.length > 0 ? {codes} : {}),
      date: datum,
      ...texte,
    };
    const datei = `firmware-notes/${gruppe}/${pico ? versions[0] : `version-${versions[0]}`}.yaml`;
    const inhalt = yaml.dump(daten, {lineWidth: -1, quotingType: '"'});
    await mkdir(dirname(datei), {recursive: true});
    await writeFile(datei, inhalt, 'utf8');

    for (const locale of ['fr', 'it']) {
      const ziel = uebersetzt[locale].get(roh.id);
      if (!ziel || ziel.abschnitte.length !== roh.abschnitte.length) {
        console.warn(`  [${locale}] ${roh.id}: keine passende Übersetzung, wird neu übersetzt.`);
        continue;
      }
      const pfad = uebersetzungsPfad(locale, datei);
      await mkdir(dirname(pfad), {recursive: true});
      await writeFile(pfad, schreibeTexte(texteVon(ziel, arten, !pico)), 'utf8');
      state.notes[datei] ??= {};
      state.notes[datei][locale as 'fr' | 'it'] = {hash: hashOf(inhalt), origin: 'translated'};
    }
    console.log(`${datei}  (${ARTEN.filter((a) => texte[a]).join(', ')})`);
  }
  await saveState(state);
}

void main();
