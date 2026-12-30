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
 * Geprüft wird gegen `firmware-notes/schema.json` – dieselbe Datei, mit der
 * die Release-Pipeline in eCarUp/firmware-releases eine neue Version prüft.
 * Was ein Schema nicht ausdrücken kann (Ordner, doppelte IDs, Produkt passt zur
 * Gruppe, gültiges Datum), steht in `leseQuellen`.
 *
 * Gebraucht wird das hier vom Plugin, von `scripts/translate.ts`,
 * `scripts/fixAnchors.ts` und `plugins/llms-txt`. Alles synchron: es sind ein
 * paar Dutzend kleine Dateien.
 */
import {createHash} from 'node:crypto';
import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import yaml from 'js-yaml';
import Ajv2020 from 'ajv/dist/2020';

export const NOTES_DIR = 'firmware-notes';
export const GRUPPEN_DATEI = `${NOTES_DIR}/products.yaml`;
const SCHEMA_DATEI = `${NOTES_DIR}/schema.json`;
const STATE_DATEI = '.translation-state.json';
export const QUELLSPRACHE = 'en';

/** Abschnitte eines Eintrags, in der Reihenfolge auf der Seite. `changes` steht ohne Titel. */
export const ARTEN = ['changes', 'new', 'fixed', 'technical'] as const;
export type Art = (typeof ARTEN)[number];
const TEXT_SCHLUESSEL = ['label', 'remark', ...ARTEN] as const;

/** Was übersetzt wird. */
export type Texte = {label?: string; remark?: string} & Partial<Record<Art, string[]>>;

export type Gruppe = {key: string; name: string; products: string[]};

export type Quelle = Texte & {
  /** Pfad relativ zum Repository, POSIX. */
  datei: string;
  /** Hash des Dateiinhalts – derselbe, den `.translation-state.json` festhält. */
  hash: string;
  gruppe: string;
  id: string;
  product?: string;
  component?: string;
  versions: string[];
  codes?: number[];
  date: string;
};

/** Beschriftungen je Sprache. Hier statt in code.json, weil auch die JSON-Datei sie braucht. */
export const BESCHRIFTUNG: Record<string, Record<Exclude<Art, 'changes'> | 'und' | 'doppelpunkt', string>> = {
  de: {new: 'Neu', fixed: 'Behoben', technical: 'Technisch', und: 'und', doppelpunkt: ':'},
  en: {new: 'New', fixed: 'Fixed', technical: 'Technical', und: 'and', doppelpunkt: ':'},
  // Französisch setzt vor den Doppelpunkt ein (geschütztes) Leerzeichen.
  fr: {new: 'Nouveautés', fixed: 'Corrections', technical: 'Technique', und: 'et', doppelpunkt: ' :'},
  it: {new: 'Novità', fixed: 'Correzioni', technical: 'Aspetti tecnici', und: 'e', doppelpunkt: ':'},
};

export function hashOf(content: string): string {
  return createHash('sha256').update(content, 'utf8').digest('hex').slice(0, 16);
}

/** YAML mit JSON-Schema: `2026-11-12` bleibt Text statt Datum. */
function lade(text: string): unknown {
  return yaml.load(text, {schema: yaml.JSON_SCHEMA});
}

function fehler(datei: string, text: string): Error {
  return new Error(`[firmware-notes] ${datei}: ${text}`);
}

export function uebersetzungsPfad(locale: string, datei: string): string {
  return `i18n/${locale}/${datei}`;
}

export function leseGruppen(siteDir: string): Gruppe[] {
  const roh = lade(readFileSync(join(siteDir, GRUPPEN_DATEI), 'utf8'));
  const ok =
    Array.isArray(roh) &&
    roh.every((g) => typeof g?.key === 'string' && typeof g?.name === 'string' && Array.isArray(g?.products));
  if (!ok) throw fehler(GRUPPEN_DATEI, 'erwartet eine Liste mit key, name und products je Gruppe.');
  return roh as Gruppe[];
}

let pruefer: ReturnType<Ajv2020['compile']> | undefined;
function schema(siteDir: string) {
  pruefer ??= new Ajv2020({allErrors: true}).compile(JSON.parse(readFileSync(join(siteDir, SCHEMA_DATEI), 'utf8')));
  return pruefer;
}

/**
 * Liest und prüft alle Quelldateien, neueste Version je Gruppe zuerst. Jeder
 * Fehler bricht ab: Ein Pull Request mit einer ungültigen Datei soll im Check
 * scheitern, nicht erst beim Veröffentlichen.
 */
export function leseQuellen(siteDir: string): {gruppen: Gruppe[]; quellen: Quelle[]} {
  const gruppen = leseGruppen(siteDir);
  const erlaubt = new Set(['products.yaml', 'schema.json', ...gruppen.map((g) => g.key)]);
  for (const eintrag of readdirSync(join(siteDir, NOTES_DIR))) {
    if (!erlaubt.has(eintrag)) {
      throw fehler(`${NOTES_DIR}/${eintrag}`, `gehört zu keiner Gruppe in ${GRUPPEN_DATEI}.`);
    }
  }

  const pruefe = schema(siteDir);
  const quellen: Quelle[] = [];
  const ids = new Map<string, string>();
  const codes = new Map<string, string>();

  for (const gruppe of gruppen) {
    const ordner = join(siteDir, NOTES_DIR, gruppe.key);
    if (!existsSync(ordner)) continue;
    const eigene: Quelle[] = [];
    for (const name of readdirSync(ordner, {withFileTypes: true})) {
      const datei = `${NOTES_DIR}/${gruppe.key}/${name.name}`;
      if (!name.isFile() || !name.name.endsWith('.yaml')) throw fehler(datei, 'erwartet nur .yaml-Dateien.');

      const inhalt = readFileSync(join(siteDir, datei), 'utf8');
      const daten = lade(inhalt);
      if (!pruefe(daten)) {
        const gruende = pruefe.errors!.map((e) => `${e.instancePath || '/'} ${e.message}`).join('; ');
        throw fehler(datei, `passt nicht zu ${SCHEMA_DATEI}: ${gruende}`);
      }
      const quelle = {...(daten as Omit<Quelle, 'datei' | 'hash' | 'gruppe'>), datei, hash: hashOf(inhalt), gruppe: gruppe.key};

      // `2026-02-30` passt zum Muster des Schemas, ist aber kein Tag.
      if (new Date(`${quelle.date}T00:00:00Z`).toISOString().slice(0, 10) !== quelle.date) {
        throw fehler(datei, `"${quelle.date}" ist kein gültiges Datum.`);
      }
      if (quelle.product && !gruppe.products.includes(quelle.product)) {
        throw fehler(datei, `Produkt "${quelle.product}" gehört nicht zur Gruppe "${gruppe.key}" (${GRUPPEN_DATEI}).`);
      }
      const doppelt = ids.get(quelle.id);
      if (doppelt) throw fehler(datei, `id "${quelle.id}" steht schon in ${doppelt}.`);
      ids.set(quelle.id, datei);
      // Das Portal findet die Notes über den Code; zwei Dateien mit demselben Code wären mehrdeutig.
      for (const code of quelle.codes ?? []) {
        const schluessel = `${quelle.product ?? gruppe.key}:${code}`;
        const vorher = codes.get(schluessel);
        if (vorher) throw fehler(datei, `Code ${code} steht schon in ${vorher}.`);
        codes.set(schluessel, datei);
      }
      eigene.push(quelle);
    }
    quellen.push(...eigene.sort(neuesteZuerst));
  }
  return {gruppen, quellen};
}

/** Versionen als Zahlenfolge verglichen (0.0.59-r59 → 0,0,59,59), bei Gleichstand das Datum. */
function neuesteZuerst(a: Quelle, b: Quelle): number {
  const x = (a.versions[0].match(/\d+/g) ?? []).map(Number);
  const y = (b.versions[0].match(/\d+/g) ?? []).map(Number);
  for (let i = 0; i < Math.max(x.length, y.length); i += 1) {
    const d = (y[i] ?? -1) - (x[i] ?? -1);
    if (d !== 0) return d;
  }
  return b.date.localeCompare(a.date);
}

export function texteVon(quelle: Texte): Texte {
  const texte: Texte = {};
  for (const key of TEXT_SCHLUESSEL) {
    if (quelle[key] !== undefined) (texte as Record<string, unknown>)[key] = quelle[key];
  }
  return texte;
}

/** Hat die Übersetzung dieselben Felder und gleich viele Punkte wie die Quelle? */
export function passtZu(quelle: Texte, uebersetzung: Texte): boolean {
  const felder = (t: Texte) => Object.keys(t).sort().join();
  return (
    felder(texteVon(quelle)) === felder(uebersetzung) &&
    TEXT_SCHLUESSEL.every((key) => {
      const q = quelle[key];
      const u = uebersetzung[key];
      return Array.isArray(q)
        ? Array.isArray(u) && u.length === q.length && u.every((p) => typeof p === 'string' && p.trim() !== '')
        : q === undefined || (typeof u === 'string' && u.trim() !== '');
    })
  );
}

export function leseTexte(inhalt: string): Texte {
  const roh = lade(inhalt);
  if (!roh || typeof roh !== 'object' || Array.isArray(roh)) throw new Error('kein Objekt');
  return roh as Texte;
}

export function schreibeTexte(texte: Texte): string {
  return yaml.dump(texte, {lineWidth: -1, quotingType: '"'});
}

type NotesState = Record<string, Partial<Record<string, {hash: string}>>>;

function leseState(siteDir: string): NotesState {
  const pfad = join(siteDir, STATE_DATEI);
  return existsSync(pfad) ? ((JSON.parse(readFileSync(pfad, 'utf8')) as {notes?: NotesState}).notes ?? {}) : {};
}

/**
 * Die Übersetzung einer Version – nur wenn sie aus genau dieser Quelle
 * entstanden ist. Wurde der englische Text seither geändert, steht bis zum
 * nächsten Übersetzungslauf der englische Text, nicht ein veralteter.
 */
function uebersetzung(siteDir: string, state: NotesState, quelle: Quelle, locale: string): Texte | null {
  if (state[quelle.datei]?.[locale]?.hash !== quelle.hash) return null;
  const pfad = join(siteDir, uebersetzungsPfad(locale, quelle.datei));
  if (!existsSync(pfad)) return null;
  const texte = leseTexte(readFileSync(pfad, 'utf8'));
  return passtZu(quelle, texte) ? texte : null;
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
  /** Keine aktuelle Übersetzung: es steht der englische Text. */
  quellsprache: boolean;
};

export function eintraegeFuer(
  siteDir: string,
  locale: string,
): {gruppen: Gruppe[]; eintraege: Eintrag[]; doppelpunkt: string} {
  const {gruppen, quellen} = leseQuellen(siteDir);
  const state = leseState(siteDir);
  const beschriftung = BESCHRIFTUNG[locale] ?? BESCHRIFTUNG.en;
  const gesehen = new Set<string>();

  const eintraege = quellen.map((quelle): Eintrag => {
    const uebersetzt = locale === QUELLSPRACHE ? null : uebersetzung(siteDir, state, quelle, locale);
    const texte = uebersetzt ?? texteVon(quelle);
    const name = gruppen.find((g) => g.key === quelle.gruppe)!.name;
    const label = texte.label ?? `${name} v${quelle.versions.join(` ${beschriftung.und} `)}`;
    const [j, m, t] = quelle.date.split('-');
    const open = !gesehen.has(quelle.gruppe);
    gesehen.add(quelle.gruppe);
    return {
      id: quelle.id,
      gruppe: quelle.gruppe,
      product: quelle.product,
      component: quelle.component,
      titel: `${label} · ${t}.${m}.${j}${texte.remark ? ` (${texte.remark})` : ''}`,
      datum: quelle.date,
      versionen: quelle.versions,
      codes: quelle.codes ?? [],
      open,
      abschnitte: ARTEN.filter((art) => texte[art]?.length).map((art) => ({
        art,
        titel: art === 'changes' ? null : beschriftung[art],
        punkte: texte[art]!,
      })),
      quellsprache: locale !== QUELLSPRACHE && uebersetzt === null,
    };
  });
  return {gruppen, eintraege, doppelpunkt: beschriftung.doppelpunkt};
}

/** IDs einer Gruppe, für `scripts/fixAnchors.ts`: Links auf einen Eintrag sollen ihren Anker behalten. */
export function idsDerGruppe(siteDir: string, gruppe: string): string[] {
  return leseQuellen(siteDir).quellen.filter((q) => q.gruppe === gruppe).map((q) => q.id);
}

/** Eine Gruppe als Markdown, für llms-full.txt. */
export function alsMarkdown(siteDir: string, locale: string, gruppe: string): string {
  const {eintraege, doppelpunkt} = eintraegeFuer(siteDir, locale);
  return eintraege
    .filter((e) => e.gruppe === gruppe)
    .map((e) =>
      [
        `#### ${e.titel}`,
        '',
        ...e.abschnitte.flatMap((a) => [
          ...(a.titel ? [`${a.titel}${doppelpunkt}`, ''] : []),
          ...a.punkte.map((p) => `- ${p}`),
          '',
        ]),
      ].join('\n'),
    )
    .join('\n')
    .trim();
}
