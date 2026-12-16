/**
 * Die Firmware Release Notes als Daten: eine YAML-Datei je Version unter
 * `firmware-notes/<gruppe>/`, auf Englisch. Englisch, weil die Notes in der
 * Entwicklung entstehen (Release-Manifest in eCarUp/firmware-releases) und von
 * dort per Pull Request hierher kommen.
 *
 * Die Übersetzungen nach de/fr/it liegen unter
 * `i18n/<sprache>/firmware-notes/<gruppe>/` und enthalten nur die Texte. Sie
 * entstehen mit `npm run translate` wie die Seiten und werden nie von Hand
 * bearbeitet.
 *
 * Gebraucht wird das hier vom Plugin (Seite und `firmware-notes.json`), von
 * `scripts/translate.ts` und von `plugins/llms-txt`.
 */
import {readFile, readdir} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {join} from 'node:path';
import yaml from 'js-yaml';

export const NOTES_DIR = 'firmware-notes';
export const GRUPPEN_DATEI = `${NOTES_DIR}/products.yaml`;
export const QUELLSPRACHE = 'en';

/** Abschnitte eines Eintrags, in der Reihenfolge auf der Seite. `changes` steht ohne Titel. */
export const ARTEN = ['changes', 'new', 'fixed', 'technical'] as const;
export type Art = (typeof ARTEN)[number];

/** Was übersetzt wird. */
export type Texte = {label?: string; remark?: string} & Partial<Record<Art, string[]>>;

export type Gruppe = {key: string; name: string; products: string[]};

export type Quelle = Texte & {
  /** Pfad relativ zum Repository, POSIX. */
  datei: string;
  gruppe: string;
  id: string;
  product?: string;
  component?: string;
  versions: string[];
  codes: number[];
  date: string;
};

const QUELL_SCHLUESSEL = new Set([
  'id', 'product', 'component', 'versions', 'codes', 'date', 'label', 'remark', ...ARTEN,
]);
const TEXT_SCHLUESSEL = new Set(['label', 'remark', ...ARTEN]);

/** Beschriftungen je Sprache. Hier statt in code.json, weil auch die JSON-Datei sie braucht. */
export const BESCHRIFTUNG: Record<string, Record<Exclude<Art, 'changes'> | 'und', string>> = {
  de: {new: 'Neu', fixed: 'Behoben', technical: 'Technisch', und: 'und'},
  en: {new: 'New', fixed: 'Fixed', technical: 'Technical', und: 'and'},
  fr: {new: 'Nouveautés', fixed: 'Corrections', technical: 'Technique', und: 'et'},
  it: {new: 'Novità', fixed: 'Correzioni', technical: 'Aspetti tecnici', und: 'e'},
};

function lade(text: string): unknown {
  // JSON-Schema: `2026-11-12` bleibt Text statt Datum, `0.0.59-r59` sowieso.
  return yaml.load(text, {schema: yaml.JSON_SCHEMA});
}

function fehler(datei: string, text: string): Error {
  return new Error(`[firmware-notes] ${datei}: ${text}`);
}

function liste(datei: string, wert: unknown, name: string): string[] {
  if (wert === undefined || wert === null) return [];
  if (!Array.isArray(wert) || wert.some((x) => typeof x !== 'string' || x.trim() === '')) {
    throw fehler(datei, `"${name}" muss eine Liste von Texten sein.`);
  }
  return wert.map((x: string) => x.trim());
}

function text(datei: string, wert: unknown, name: string): string | undefined {
  if (wert === undefined || wert === null) return undefined;
  if (typeof wert !== 'string' || wert.trim() === '') throw fehler(datei, `"${name}" muss ein Text sein.`);
  return wert.trim();
}

function texteAus(datei: string, roh: Record<string, unknown>): Texte {
  const texte: Texte = {label: text(datei, roh.label, 'label'), remark: text(datei, roh.remark, 'remark')};
  for (const art of ARTEN) {
    const punkte = liste(datei, roh[art], art);
    if (punkte.length > 0) texte[art] = punkte;
  }
  return texte;
}

export function leseGruppen(inhalt: string): Gruppe[] {
  const roh = lade(inhalt);
  if (!Array.isArray(roh)) throw fehler(GRUPPEN_DATEI, 'erwartet eine Liste von Gruppen.');
  return roh.map((g: Record<string, unknown>) => {
    if (typeof g?.key !== 'string' || typeof g?.name !== 'string') {
      throw fehler(GRUPPEN_DATEI, 'jede Gruppe braucht "key" und "name".');
    }
    return {key: g.key, name: g.name, products: liste(GRUPPEN_DATEI, g.products, 'products')};
  });
}

/** Prüft eine Quelldatei. Ein Fehler bricht den Build ab. */
export function leseQuelle(datei: string, gruppe: string, inhalt: string): Quelle {
  const roh = lade(inhalt) as Record<string, unknown>;
  if (!roh || typeof roh !== 'object' || Array.isArray(roh)) throw fehler(datei, 'leer oder kein Objekt.');
  const unbekannt = Object.keys(roh).filter((k) => !QUELL_SCHLUESSEL.has(k));
  if (unbekannt.length > 0) throw fehler(datei, `unbekannte Felder: ${unbekannt.join(', ')}.`);

  const id = roh.id;
  if (typeof id !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) {
    throw fehler(datei, '"id" fehlt oder enthält mehr als Kleinbuchstaben, Ziffern und Bindestriche.');
  }
  const versions = Array.isArray(roh.versions) ? roh.versions.map(String) : [];
  if (versions.length === 0) throw fehler(datei, '"versions" braucht mindestens eine Version.');
  const codes = roh.codes ?? [];
  if (!Array.isArray(codes) || codes.some((c) => !Number.isInteger(c) || c < 0)) {
    throw fehler(datei, '"codes" muss eine Liste ganzer Zahlen sein.');
  }
  const date = roh.date;
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) {
    throw fehler(datei, '"date" muss ein Datum JJJJ-MM-TT sein.');
  }
  const quelle: Quelle = {
    datei,
    gruppe,
    id,
    product: text(datei, roh.product, 'product'),
    component: text(datei, roh.component, 'component'),
    versions,
    codes: codes as number[],
    date,
    ...texteAus(datei, roh),
  };
  // Ein leerer Eintrag kommt aus dem alten Wiki (0.0.37/0.0.36). Neue kommen über das
  // Manifest und haben Punkte; hier genügt ein Hinweis.
  if (!ARTEN.some((art) => quelle[art]?.length)) console.warn(`[firmware-notes] ${datei}: enthält keinen Punkt.`);
  return quelle;
}

export function texteVon(quelle: Quelle): Texte {
  const texte: Texte = {};
  for (const key of TEXT_SCHLUESSEL) {
    const wert = quelle[key as keyof Texte];
    if (wert !== undefined) (texte as Record<string, unknown>)[key] = wert;
  }
  return texte;
}

/** Passt eine Übersetzung Punkt für Punkt zur Quelle? */
export function passtZu(quelle: Texte, uebersetzung: Texte): boolean {
  for (const key of TEXT_SCHLUESSEL) {
    const q = quelle[key as keyof Texte];
    const u = uebersetzung[key as keyof Texte];
    if (Array.isArray(q) || Array.isArray(u)) {
      if (!Array.isArray(q) || !Array.isArray(u) || q.length !== u.length) return false;
    } else if ((q === undefined) !== (u === undefined)) {
      return false;
    }
  }
  return Object.keys(uebersetzung).every((k) => TEXT_SCHLUESSEL.has(k));
}

export function uebersetzungsPfad(locale: string, datei: string): string {
  return `i18n/${locale}/${datei}`;
}

export function leseTexte(datei: string, inhalt: string): Texte {
  const roh = lade(inhalt) as Record<string, unknown>;
  if (!roh || typeof roh !== 'object') throw fehler(datei, 'leer oder kein Objekt.');
  return texteAus(datei, roh);
}

export function schreibeTexte(texte: Texte): string {
  return yaml.dump(texte, {lineWidth: -1, quotingType: '"'});
}

/** Neueste zuerst: Versionen als Zahlenfolge verglichen (0.0.59-r59 → 0,0,59,59). */
function zahlen(version: string): number[] {
  return (version.match(/\d+/g) ?? []).map(Number);
}

function vergleicheAbsteigend(a: Quelle, b: Quelle): number {
  const x = zahlen(a.versions[0]);
  const y = zahlen(b.versions[0]);
  for (let i = 0; i < Math.max(x.length, y.length); i += 1) {
    const d = (y[i] ?? -1) - (x[i] ?? -1);
    if (d !== 0) return d;
  }
  return b.date.localeCompare(a.date);
}

export async function leseAlles(siteDir: string): Promise<{gruppen: Gruppe[]; quellen: Quelle[]}> {
  const gruppen = leseGruppen(await readFile(join(siteDir, GRUPPEN_DATEI), 'utf8'));
  const quellen: Quelle[] = [];
  const ids = new Map<string, string>();

  for (const gruppe of gruppen) {
    const ordner = join(siteDir, NOTES_DIR, gruppe.key);
    if (!existsSync(ordner)) continue;
    const dateien = (await readdir(ordner)).filter((f) => f.endsWith('.yaml')).sort();
    const eigene: Quelle[] = [];
    for (const name of dateien) {
      const datei = `${NOTES_DIR}/${gruppe.key}/${name}`;
      const quelle = leseQuelle(datei, gruppe.key, await readFile(join(siteDir, datei), 'utf8'));
      const doppelt = ids.get(quelle.id);
      if (doppelt) throw fehler(datei, `id "${quelle.id}" steht schon in ${doppelt}.`);
      ids.set(quelle.id, datei);
      eigene.push(quelle);
    }
    quellen.push(...eigene.sort(vergleicheAbsteigend));
  }
  return {gruppen, quellen};
}

export type Abschnitt = {art: Art; titel: string | null; punkte: string[]};

export type Eintrag = {
  id: string;
  gruppe: string;
  product?: string;
  component?: string;
  titel: string;
  datum: string;
  versionen: string[];
  codes: number[];
  open: boolean;
  abschnitte: Abschnitt[];
  /** Übersetzung fehlt oder passt nicht: es steht der englische Text. */
  quellsprache: boolean;
};

function datumAnzeige(iso: string): string {
  const [j, m, t] = iso.split('-');
  return `${t}.${m}.${j}`;
}

/**
 * Setzt Quelle und Übersetzung einer Sprache zusammen. Fehlt die Übersetzung
 * oder passt sie nicht mehr zur Quelle, steht der englische Text – die Seite
 * bleibt vollständig, bis der nächste Übersetzungslauf nachzieht.
 */
export async function eintraegeFuer(
  siteDir: string,
  locale: string,
): Promise<{gruppen: Gruppe[]; eintraege: Eintrag[]}> {
  const {gruppen, quellen} = await leseAlles(siteDir);
  const beschriftung = BESCHRIFTUNG[locale] ?? BESCHRIFTUNG.en;
  const ersteJeGruppe = new Set<string>();
  const eintraege: Eintrag[] = [];

  for (const quelle of quellen) {
    let texte = texteVon(quelle);
    let quellsprache = true;
    if (locale !== QUELLSPRACHE) {
      const pfad = join(siteDir, uebersetzungsPfad(locale, quelle.datei));
      if (existsSync(pfad)) {
        const uebersetzt = leseTexte(uebersetzungsPfad(locale, quelle.datei), await readFile(pfad, 'utf8'));
        if (passtZu(texte, uebersetzt)) {
          texte = uebersetzt;
          quellsprache = false;
        } else {
          console.warn(`[firmware-notes] ${locale}: ${quelle.datei} passt nicht zur Quelle – Englisch wird gezeigt.`);
        }
      }
    } else {
      quellsprache = false;
    }

    const gruppe = gruppen.find((g) => g.key === quelle.gruppe)!;
    const label = texte.label ?? `${gruppe.name} v${quelle.versions.join(` ${beschriftung.und} `)}`;
    const titel = `${label} · ${datumAnzeige(quelle.date)}${texte.remark ? ` (${texte.remark})` : ''}`;

    eintraege.push({
      id: quelle.id,
      gruppe: quelle.gruppe,
      product: quelle.product,
      component: quelle.component,
      titel,
      datum: quelle.date,
      versionen: quelle.versions,
      codes: quelle.codes,
      open: !ersteJeGruppe.has(quelle.gruppe),
      abschnitte: ARTEN.filter((art) => texte[art]?.length).map((art) => ({
        art,
        titel: art === 'changes' ? null : beschriftung[art],
        punkte: texte[art]!,
      })),
      quellsprache,
    });
    ersteJeGruppe.add(quelle.gruppe);
  }
  return {gruppen, eintraege};
}

/** Eine Gruppe als Markdown, für llms-full.txt. */
export function alsMarkdown(eintraege: Eintrag[], gruppe: string): string {
  return eintraege
    .filter((e) => e.gruppe === gruppe)
    .map((e) =>
      [
        `#### ${e.titel}`,
        '',
        ...e.abschnitte.flatMap((a) => [...(a.titel ? [`${a.titel}:`, ''] : []), ...a.punkte.map((p) => `- ${p}`), '']),
      ].join('\n'),
    )
    .join('\n')
    .trim();
}
