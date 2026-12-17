/**
 * Übersetzt die deutschen Masterinhalte nach en/fr/it.
 *
 *   npm run translate              # nur geänderte/fehlende Seiten
 *   npm run translate -- --all     # alles neu übersetzen
 *   npm run translate -- --locale fr --limit 5
 *   npm run translate -- --list    # nur anzeigen, was zu tun wäre
 *   npm run translate -- --adopt   # vorhandene Dateien als aktuell verbuchen
 *   npm run translate -- --ui      # nur Navigation/Kategorien/Fusszeile
 *   npm run translate -- --concurrency 6
 *
 * Dazu die Firmware Release Notes unter firmware-notes/: deren Quelle ist
 * Englisch, übersetzt wird nach de/fr/it (`--locale de` betrifft nur sie).
 *
 * Übersetzt wird **nicht** über einen API-Key, sondern über die Claude-Code-CLI
 * im Headless-Modus (`claude -p`). Lokal genügt damit die normale Anmeldung:
 *
 *   npm install -g @anthropic-ai/claude-code
 *   claude   # einmalig anmelden
 *
 * Welche Seiten zu tun sind, entscheidet ein Hash-Manifest
 * (.translation-state.json): Für jede deutsche Datei wird festgehalten, aus
 * welchem Quellstand die jeweilige Sprachfassung entstanden ist. Weicht der
 * heutige Hash ab, wird neu übersetzt.
 */
import {spawn} from 'node:child_process';
import {mkdir, readFile, readdir, rm, writeFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {dirname, join, sep} from 'node:path';
import {pathToFileURL} from 'node:url';
import {fixAnchors} from './fixAnchors';
import {localizeImages} from './localizeImages';
import {
  type Quelle,
  type Texte,
  hashOf,
  leseQuellen,
  leseTexte,
  passtZu,
  schreibeTexte,
  texteVon as notesTexteVon,
  uebersetzungsPfad,
} from '../plugins/firmware-notes/daten';

export const DOCS_ROOT = 'docs';
export const STATE_FILE = '.translation-state.json';
export const GLOSSARY_FILE = 'glossary.md';
export const TARGET_LOCALES = ['en', 'fr', 'it'] as const;

export type Locale = (typeof TARGET_LOCALES)[number];

/**
 * Ist die Datei ein Teilstück statt einer eigenen Seite?
 *
 * Teilstücke heissen mit führendem Unterstrich (`docs/_neuigkeiten.md`). Sie
 * werden von anderen Seiten eingebunden und haben deshalb **kein**
 * Frontmatter — Docusaurus warnt sogar, wenn eines dasteht. Übersetzt werden
 * müssen sie trotzdem, nur eben ohne den Frontmatter-Teil.
 */
export function istTeilstueck(pfad: string): boolean {
  // Wie Docusaurus: ein Unterstrich am Anfang eines Datei- *oder* Ordnernamens
  // nimmt den Pfad aus den Seiten heraus.
  return pfad.split(/[\\/]/).some((teil) => teil.startsWith('_'));
}

/**
 * Ist die Seite von der Übersetzung ausgenommen?
 *
 * Manche Seiten sind sprachspezifisch: Die Schulungsunterlagen etwa gibt es je
 * Sprache als eigene Seite mit eigenem Link — eine maschinelle Übersetzung der
 * deutschen Fassung wäre dort falsch. Solche Seiten tragen
 *
 *     uebersetzen: false
 *
 * im Frontmatter. `planJobs` überspringt sie dann in allen Sprachen, und weil
 * keine Zielseite entsteht, lässt auch `translate:check` sie aus.
 */
export function nichtUebersetzen(inhalt: string): boolean {
  const kopf = splitFrontmatter(inhalt);
  return kopf ? kopf.lines.some((zeile) => /^uebersetzen:\s*false\s*$/.test(zeile)) : false;
}

const LANGUAGE_NAMES: Record<Locale, string> = {
  en: 'Englisch',
  fr: 'Französisch (Schweiz)',
  it: 'Italienisch (Schweiz)',
};

/** Ordner, in dem Docusaurus die übersetzten Dokumente einer Sprache erwartet. */
export function docsRootFor(locale: Locale): string {
  return `i18n/${locale}/docusaurus-plugin-content-docs/current`;
}

/** Ordner mit den übersetzbaren JSON-Dateien (Navigation, Kategorien, UI). */
export function jsonRootFor(locale: Locale): string {
  return `i18n/${locale}`;
}

/** Woher eine Sprachfassung stammt. */
export type Origin =
  /** Von dieser Pipeline aus der deutschen Seite erzeugt. */
  | 'translated'
  /**
   * Eigenständig geschriebener Bestandsinhalt, hier übernommen aus dem alten
   * englischen Wiki. Solche Seiten dürfen strukturell von der deutschen Seite
   * abweichen und werden von der Strukturprüfung ausgenommen.
   */
  | 'adopted';

export type LocaleState = {
  /** Hash der deutschen Datei, als diese Sprachfassung entstand. */
  hash: string;
  origin: Origin;
};

/** Sprachen der Firmware Release Notes: Quelle ist Englisch, siehe plugins/firmware-notes. */
export const NOTES_LOCALES = ['de', 'fr', 'it'] as const;
export type NotesLocale = (typeof NOTES_LOCALES)[number];

export type TranslationState = {
  /** Pfad der deutschen Datei (POSIX) -> Stand je Sprache. */
  docs: Record<string, Partial<Record<Locale, LocaleState>>>;
  /** Pfad der englischen Notes-Datei (POSIX) -> Stand je Sprache. */
  notes?: Record<string, Partial<Record<NotesLocale, LocaleState>>>;
};

/** Eine Umsetzung für Seiten und Notes, sonst wichen die Hashes im Stand auseinander. */
export {hashOf};

async function walk(dir: string, suffix: string): Promise<string[]> {
  if (!existsSync(dir)) return [];
  const out: string[] = [];
  for (const entry of await readdir(dir, {withFileTypes: true})) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full, suffix)));
    else if (full.endsWith(suffix)) out.push(full);
  }
  return out;
}

const toPosix = (p: string) => p.split(sep).join('/');

export async function loadState(): Promise<TranslationState> {
  if (!existsSync(STATE_FILE)) return {docs: {}};
  try {
    const parsed = JSON.parse(await readFile(STATE_FILE, 'utf8')) as {
      docs?: Record<string, Partial<Record<Locale, string | LocaleState>>>;
      notes?: TranslationState['notes'];
    };
    const docs: TranslationState['docs'] = {};
    for (const [file, locales] of Object.entries(parsed.docs ?? {})) {
      docs[file] = {};
      for (const [locale, value] of Object.entries(locales)) {
        // Ältere Stände hielten nur den Hash fest.
        docs[file][locale as Locale] =
          typeof value === 'string' ? {hash: value, origin: 'translated'} : value;
      }
    }
    return {docs, notes: parsed.notes ?? {}};
  } catch {
    console.warn(`${STATE_FILE} ist unlesbar – es wird alles neu übersetzt.`);
    return {docs: {}};
  }
}

export async function saveState(state: TranslationState): Promise<void> {
  const sorted: TranslationState = {docs: {}, notes: {}};
  for (const key of Object.keys(state.docs).sort()) sorted.docs[key] = state.docs[key];
  for (const key of Object.keys(state.notes ?? {}).sort()) sorted.notes![key] = state.notes![key];
  await writeFile(STATE_FILE, `${JSON.stringify(sorted, null, 2)}\n`, 'utf8');
}

export type Job = {
  /** docs/... (POSIX) */
  source: string;
  locale: Locale;
  target: string;
  sourceHash: string;
  reason: 'neu' | 'geändert' | 'erzwungen';
};

/** Ermittelt, welche Seiten in welcher Sprache zu übersetzen sind. */
export async function planJobs(opts: {
  locales: readonly Locale[];
  all: boolean;
  state: TranslationState;
  /**
   * Nur diese Seiten (docs/…, POSIX), dafür unabhängig vom Hash. Für den Fall,
   * dass sich das Glossar geändert hat und nur wenige Seiten betroffen sind —
   * `--all` übersetzte sonst das ganze Wiki neu.
   */
  seiten?: readonly string[];
}): Promise<Job[]> {
  const sources = (await walk(DOCS_ROOT, '.md')).map(toPosix).sort();
  const jobs: Job[] = [];

  for (const source of sources) {
    if (opts.seiten?.length && !opts.seiten.includes(source)) continue;
    const content = await readFile(source, 'utf8');
    if (nichtUebersetzen(content)) continue;
    const sourceHash = hashOf(content);
    const relativePath = source.slice(`${DOCS_ROOT}/`.length);

    for (const locale of opts.locales) {
      const target = `${docsRootFor(locale)}/${relativePath}`;
      const known = opts.state.docs[source]?.[locale]?.hash;

      if (opts.all || opts.seiten?.length) {
        jobs.push({source, locale, target, sourceHash, reason: 'erzwungen'});
      } else if (!existsSync(target)) {
        jobs.push({source, locale, target, sourceHash, reason: 'neu'});
      } else if (known !== sourceHash) {
        jobs.push({source, locale, target, sourceHash, reason: known ? 'geändert' : 'neu'});
      }
    }
  }
  return jobs;
}

// ---------------------------------------------------------------------------
// Claude-Code-CLI
// ---------------------------------------------------------------------------

/**
 * Wie die CLI aufgerufen wird – unter Windows braucht npm-Bins die Shell.
 *
 * Der Prompt enthält alles, was zum Übersetzen nötig ist; Werkzeuge sind
 * deshalb ausdrücklich gesperrt. Sonst versucht das Modell bei einer Seite
 * ohne Fliesstext, im Dateisystem nachzusehen, und verbraucht damit seinen
 * einzigen Zug. Zwei Züge lassen einen solchen Fehlgriff verkraften.
 *
 * **`Bash` gehört nicht in diese Liste.** Unter Windows bricht die CLI sonst
 * noch vor dem ersten Zug ab: „Denying Bash also turns off the PowerShell
 * tool, so Claude has neither." Sie wertet das als Konfigurationsfehler, nicht
 * als Einschränkung. Dass es früher ging, lag nur an einer älteren CLI-Version
 * – die aktualisiert sich im Hintergrund, und mitten im Lauf kippte deshalb
 * jede weitere Seite in denselben Fehler. Die Absicherung liegt ohnehin bei
 * `--max-turns`: ein Übersetzungsauftrag ohne Dateiwerkzeuge kommt mit zwei
 * Zügen nicht weit genug, um Schaden anzurichten.
 */
function claudeCommand(): {command: string; args: string[]; shell: boolean} {
  const command = process.env.CLAUDE_BIN ?? 'claude';
  const args = [
    '-p',
    '--output-format',
    'text',
    '--max-turns',
    '2',
    '--disallowed-tools',
    'Read,Write,Edit,Glob,Grep,WebFetch,WebSearch,Task,TodoWrite,NotebookEdit',
  ];
  if (process.env.CLAUDE_MODEL) args.push('--model', process.env.CLAUDE_MODEL);
  return {command, args, shell: process.platform === 'win32'};
}

export class ClaudeUnavailableError extends Error {}

/** Schickt einen Prompt an die Claude-Code-CLI und gibt die Antwort zurück. */
export function runClaude(prompt: string, timeoutMs = 300_000): Promise<string> {
  const {command, args, shell} = claudeCommand();
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {shell, stdio: ['pipe', 'pipe', 'pipe']});
    let stdout = '';
    let stderr = '';
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error(`Zeitüberschreitung nach ${Math.round(timeoutMs / 1000)}s`));
    }, timeoutMs);

    child.on('error', (err: NodeJS.ErrnoException) => {
      clearTimeout(timer);
      reject(
        err.code === 'ENOENT'
          ? new ClaudeUnavailableError(
              'Die Claude-Code-CLI wurde nicht gefunden. Installation:\n' +
                '  npm install -g @anthropic-ai/claude-code\n' +
                '  claude   # einmalig anmelden\n' +
                'Alternativ den Pfad über die Umgebungsvariable CLAUDE_BIN setzen.',
            )
          : err,
      );
    });
    child.stdout.on('data', (d) => (stdout += d));
    child.stderr.on('data', (d) => (stderr += d));
    child.on('close', (code) => {
      clearTimeout(timer);
      if (code === 0) resolve(stdout);
      else reject(new Error(`claude endete mit Code ${code}: ${stderr.trim() || stdout.trim()}`));
    });

    child.stdin.write(prompt);
    child.stdin.end();
  });
}

/**
 * Entfernt einen Code-Zaun, in den das Modell die ganze Datei gepackt hat.
 * Ein Zaun *innerhalb* des Dokuments bleibt selbstverständlich erhalten.
 */
export function unwrapFence(text: string): string {
  const trimmed = text.trim();
  const match = trimmed.match(/^```[a-zA-Z]*\n([\s\S]*)\n```$/);
  if (!match) return trimmed;
  // Nur auspacken, wenn der Zaun tatsächlich das gesamte Dokument umschliesst.
  return match[1].includes('\n```') && !match[1].trimEnd().endsWith('```')
    ? trimmed
    : match[1];
}

/** Zerlegt eine Markdown-Datei in Frontmatter-Zeilen und Rumpf. */
function splitFrontmatter(content: string): {lines: string[]; body: string} | null {
  if (!content.startsWith('---')) return null;
  const end = content.indexOf('\n---', 3);
  if (end === -1) return null;
  const block = content.slice(content.indexOf('\n') + 1, end);
  const body = content.slice(content.indexOf('\n', end + 1) + 1);
  return {lines: block.split('\n'), body};
}

/** Liest einen YAML-Skalar, egal ob einfach, doppelt oder gar nicht gequotet. */
function parseScalar(raw: string): string {
  const value = raw.trim();
  if (value.length >= 2 && value.startsWith("'") && value.endsWith("'")) {
    return value.slice(1, -1).replace(/''/g, "'");
  }
  if (value.length >= 2 && value.startsWith('"') && value.endsWith('"')) {
    return value.slice(1, -1).replace(/\\"/g, '"');
  }
  return value;
}

function quoteScalar(value: string): string {
  return `'${value.replace(/'/g, "''")}'`;
}

/**
 * Setzt das Frontmatter der Übersetzung neu zusammen.
 *
 * Nötig, weil Französisch und Italienisch voller Apostrophe stecken: schreibt
 * das Modell `description: 'Aucun de ces produits n'est …'`, ist das kein
 * gültiges YAML mehr. Statt darauf zu vertrauen, dass die Anweisung befolgt
 * wird, werden die Werte hier ausgelesen und korrekt neu gequotet.
 *
 * `slug` und `displayed_sidebar` stammen immer aus der deutschen Quelle. Der
 * `slug` ist die URL und in allen Sprachen dieselbe; `displayed_sidebar` ist
 * eine Navigationseinstellung und kein Text. Beide werden unverändert
 * übernommen und notfalls ergänzt, statt darauf zu hoffen, dass das Modell sie
 * mitschleppt – ginge `displayed_sidebar` verloren, stünde die übersetzte
 * Seite plötzlich ohne linke Navigation da.
 *
 * Die drei Schlüssel der Schrittkette ebenso: Das sind Seitenkennungen, keine
 * Texte. Gelesen wird die Kette ohnehin nur aus dem deutschen Master (siehe
 * `plugins/schrittkette/`), hier stehen sie, damit das Modell sie nicht
 * übersetzt und die Übersetzung derselbe Text bleibt wie die Quelle. Die
 * Listen stehen bewusst in einer Zeile (`[a, b]`), denn diese Funktion
 * arbeitet zeilenweise – eine über mehrere Zeilen geschriebene YAML-Liste
 * würde sie zerlegen.
 */
const AUS_DER_QUELLE = [
  'slug',
  'displayed_sidebar',
  'naechste_schritte',
  'optionale_schritte',
  'vorheriger_schritt',
] as const;

export function normalizeFrontmatter(translated: string, source: string): string {
  const t = splitFrontmatter(translated);
  const s = splitFrontmatter(source);
  if (!t) throw new Error('Die Übersetzung hat kein Frontmatter.');

  const ausQuelle = new Map<string, string>();
  for (const key of AUS_DER_QUELLE) {
    const wert = s?.lines
      .map((l) => l.match(new RegExp(`^${key}:\\s*(.*)$`)))
      .find((m): m is RegExpMatchArray => Boolean(m))?.[1];
    if (wert !== undefined) ausQuelle.set(key, wert);
  }

  const rebuilt: string[] = [];
  const gesehen = new Set<string>();
  let sawTitle = false;

  for (const line of t.lines) {
    const match = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!match) continue; // Kommentare und Leerzeilen fallen weg.
    const [, key, raw] = match;
    if (key === 'title') sawTitle = true;
    if (ausQuelle.has(key)) {
      gesehen.add(key);
      rebuilt.push(`${key}: ${ausQuelle.get(key)}`);
      continue;
    }
    // Ein Schlüssel, den nur die Übersetzung kennt: Wert neu quoten.
    rebuilt.push(`${key}: ${quoteScalar(parseScalar(raw))}`);
  }

  if (!sawTitle) throw new Error('Im Frontmatter der Übersetzung fehlt der Titel.');

  // Was das Modell verschluckt hat, hinter dem Titel nachtragen.
  for (const [key, wert] of ausQuelle) {
    if (!gesehen.has(key)) rebuilt.splice(1, 0, `${key}: ${wert}`);
  }

  return `---\n${rebuilt.join('\n')}\n---\n${t.body}`;
}

export function buildPrompt(opts: {
  locale: Locale;
  glossary: string;
  sourcePath: string;
  content: string;
}): string {
  const teilstueck = istTeilstueck(opts.sourcePath);
  const frontmatterRegel = teilstueck
    ? [
        '3. Diese Datei ist ein Ausschnitt und hat **kein** Frontmatter. Fang',
        '   direkt mit dem Inhalt an und erfinde keines dazu.',
      ]
    : [
        '3. Das Frontmatter zwischen den `---`-Zeilen bleibt strukturell unverändert.',
        '   Die Werte stehen in einfachen Anführungszeichen; ein Apostroph im Text',
        "   wird darin verdoppelt: `description: 'Aucun produit n''est vendu.'`.",
        '   Übersetzt werden nur die Werte von `title`, `description` und',
        '   `sidebar_label`. Der Wert von `slug` bleibt **unverändert** – auch wenn er',
        '   deutsche Wörter enthält. Er ist die URL und in allen Sprachen dieselbe.',
      ];
  return [
    `Du übersetzt eine Seite des smart-me Support-Wikis aus dem Deutschen ins ${LANGUAGE_NAMES[opts.locale]}.`,
    '',
    'smart-me ist ein Schweizer Anbieter von Energiezählern, Abrechnungssoftware',
    'und Ladeinfrastruktur. Zielgruppe sind Elektroinstallateure, Liegenschafts-',
    'verwaltungen und technisch versierte Endkunden.',
    '',
    '## Regeln',
    '',
    '1. Gib **ausschliesslich** die übersetzte Datei aus. Keine Einleitung, keine',
    '   Erklärung, keine Rückfragen, kein umschliessender Code-Block.',
    '2. Die Markdown-Struktur bleibt exakt erhalten: gleiche Überschriftenebenen in',
    '   gleicher Reihenfolge, gleiche Listen, gleiche Absatzaufteilung, gleiche',
    '   Betonungen, gleiche Reihenfolge der Bilder.',
    ...frontmatterRegel,
    '4. Unverändert bleiben ausserdem: URLs und Linkziele, Bildpfade, Dateinamen,',
    '   Inhalte von Code-Blöcken und Inline-Code, HTML- und JSX-Elemente samt',
    '   ihren Attributwerten (z.B. `<Video src="..." />`, `<Embed src="..." />`),',
    '   Zahlen, Einheiten, Artikelnummern und Produktbezeichnungen.',
    '   Einzige Ausnahme: das Attribut `title` ist eine Beschriftung für',
    '   Screenreader und wird übersetzt. Alle übrigen Attributwerte, besonders',
    '   `src`, bleiben zeichengenau stehen.',
    '   Der sichtbare Text von Links wird dagegen übersetzt – aus',
    '   `[3-Phasen Zähler Telstar CT](/produkte/Telstar-CT)` wird also',
    '   `[Compteur triphasé Telstar CT](/produkte/Telstar-CT)`.',
    '5. Die Alt-Texte von Bildern werden übersetzt.',
    '6. HTML-Entities wie `&lt;`, `&#123;` und `&#125;` bleiben genau so stehen.',
    '   Sie schützen Zeichen, an denen sich der Seitengenerator sonst verschluckt.',
    '7. Bildschirmtexte der smart-me Software werden übersetzt, aber unmittelbar',
    '   danach steht der deutsche Originaltext in Klammern, damit Lesende die',
    '   Schaltfläche in der Oberfläche wiederfinden.',
    '8. Keine Inhalte hinzufügen, weglassen, kürzen oder „verbessern“.',
    '9. Ton: sachlich, direkt, in der Anredeform der Zielsprache, die eine',
    '   Support-Dokumentation üblicherweise verwendet.',
    '',
    '## Glossar (verbindlich)',
    '',
    opts.glossary,
    '',
    `## Zu übersetzende Datei: ${opts.sourcePath}`,
    '',
    opts.content,
  ].join('\n');
}

export async function translateFile(job: Job, glossary: string): Promise<void> {
  const content = await readFile(job.source, 'utf8');
  const prompt = buildPrompt({
    locale: job.locale,
    glossary,
    sourcePath: job.source,
    content,
  });
  const answer = await runClaude(prompt);
  const translated = unwrapFence(answer);

  // Teilstücke haben kein Frontmatter – also auch nichts zu prüfen oder
  // zusammenzusetzen. Der Rest der Regeln gilt unverändert.
  let normalized: string;
  if (istTeilstueck(job.source)) {
    normalized = translated;
  } else {
    if (!translated.startsWith('---')) {
      throw new Error(
        `Die Antwort beginnt nicht mit dem Frontmatter – Übersetzung verworfen.\n` +
          `Anfang der Antwort: ${translated.slice(0, 200)}`,
      );
    }
    normalized = normalizeFrontmatter(translated, content);
  }

  await mkdir(dirname(job.target), {recursive: true});
  await writeFile(job.target, `${normalized.trimEnd()}\n`, 'utf8');
}

// ---------------------------------------------------------------------------
// Oberflächentexte (Sidebar-Kategorien, Navigation, Fusszeile)
// ---------------------------------------------------------------------------

/**
 * Übersetzt die JSON-Dateien, die Docusaurus für Navigation, Fusszeile und die
 * Kategorien der Sidebar erzeugt.
 *
 * Diese Texte stammen nicht aus `docs/`, sondern aus `sidebars.ts` und
 * `docusaurus.config.ts`. Nach einer neuen Kategorie also erst
 * `npm run write-translations` laufen lassen (das ergänzt die neuen Schlüssel
 * auf Deutsch) und danach `npm run translate -- --ui`.
 *
 * `code.json` bleibt bewusst aussen vor: das sind die eingebauten Texte des
 * Docusaurus-Themes, die für en/fr/it bereits mitgeliefert werden.
 */
export async function translateUi(locales: readonly Locale[], glossary: string): Promise<number> {
  let count = 0;
  for (const locale of locales) {
    const files = (await walk(jsonRootFor(locale), '.json'))
      .map(toPosix)
      .filter((f) => !f.endsWith('/code.json'));

    for (const file of files) {
      const content = await readFile(file, 'utf8');
      process.stdout.write(`  [${locale}] ${file} … `);
      const prompt = [
        `Übersetze die Werte der Felder "message" in dieser Docusaurus-Datei aus`,
        `dem Deutschen ins ${LANGUAGE_NAMES[locale]}.`,
        '',
        'Regeln:',
        '- Gib ausschliesslich das vollständige JSON aus, ohne umschliessenden Code-Block.',
        '- Schlüssel, Reihenfolge und die Felder "description" bleiben unverändert.',
        '- Nur "message" wird übersetzt. Produktnamen bleiben stehen.',
        '- Es sind Beschriftungen in einer Navigation: kurz halten, keine ganzen Sätze.',
        '',
        '## Glossar (verbindlich)',
        '',
        glossary,
        '',
        '## Datei',
        '',
        content,
      ].join('\n');

      try {
        const answer = unwrapFence(await runClaude(prompt));
        JSON.parse(answer); // Kaputtes JSON würde den Build lahmlegen.
        await writeFile(file, `${answer.trimEnd()}\n`, 'utf8');
        count += 1;
        console.log('ok');
      } catch (err) {
        if (err instanceof ClaudeUnavailableError) throw err;
        console.log(`FEHLER: ${(err as Error).message.split('\n')[0]}`);
      }
    }
  }
  return count;
}

/**
 * Verbucht bereits vorhandene Sprachdateien als aktuell, ohne sie zu übersetzen.
 *
 * Gebraucht wird das nach der Migration: die englischen Seiten stammen aus dem
 * alten Wiki und sollen nicht überschrieben werden, solange sich die deutsche
 * Masterseite nicht ändert.
 */
export async function adoptExisting(
  locales: readonly Locale[],
  state: TranslationState,
): Promise<number> {
  const sources = (await walk(DOCS_ROOT, '.md')).map(toPosix).sort();
  let count = 0;
  for (const source of sources) {
    const sourceHash = hashOf(await readFile(source, 'utf8'));
    const relativePath = source.slice(`${DOCS_ROOT}/`.length);
    for (const locale of locales) {
      if (!existsSync(`${docsRootFor(locale)}/${relativePath}`)) continue;
      // Bereits verbuchte Sprachfassungen nicht umdeuten – sonst würde eine
      // erzeugte Übersetzung faelschlich als Bestandsinhalt gelten.
      if (state.docs[source]?.[locale]) continue;
      state.docs[source] ??= {};
      state.docs[source][locale] = {hash: sourceHash, origin: 'adopted'};
      count += 1;
    }
  }
  return count;
}

// ---------------------------------------------------------------------------
// Firmware Release Notes (firmware-notes/, Quelle Englisch)
// ---------------------------------------------------------------------------

const NOTES_LANGUAGE_NAMES: Record<NotesLocale, string> = {
  de: 'Deutsche (Schweiz, ss statt ß)',
  fr: LANGUAGE_NAMES.fr,
  it: LANGUAGE_NAMES.it,
};

export type NotesJob = {
  /** firmware-notes/... (POSIX) */
  source: string;
  locale: NotesLocale;
  target: string;
  quelle: Quelle;
  reason: Job['reason'];
};

/**
 * Ermittelt die fälligen Notes. Liest dabei alle Quelldateien und prüft sie –
 * eine ungültige Datei bricht ab, bevor etwas übersetzt wird.
 */
export function planNotesJobs(opts: {
  locales: readonly NotesLocale[];
  all: boolean;
  state: TranslationState;
}): NotesJob[] {
  const jobs: NotesJob[] = [];
  for (const quelle of leseQuellen(process.cwd()).quellen) {
    for (const locale of opts.locales) {
      const target = uebersetzungsPfad(locale, quelle.datei);
      const known = opts.state.notes?.[quelle.datei]?.[locale]?.hash;
      const reason: Job['reason'] | null = opts.all
        ? 'erzwungen'
        : !existsSync(target)
          ? 'neu'
          : known !== quelle.hash
            ? known
              ? 'geändert'
              : 'neu'
            : null;
      if (reason) jobs.push({source: quelle.datei, locale, target, quelle, reason});
    }
  }
  return jobs;
}

/** Entfernt Übersetzungen und Stand von Notes, deren Quelle es nicht mehr gibt. */
export async function pruneNotes(state: TranslationState): Promise<number> {
  const vorhanden = new Set(leseQuellen(process.cwd()).quellen.map((q) => q.datei));
  let entfernt = 0;
  for (const datei of Object.keys(state.notes ?? {})) {
    if (vorhanden.has(datei)) continue;
    delete state.notes![datei];
    for (const locale of NOTES_LOCALES) await rm(uebersetzungsPfad(locale, datei), {force: true});
    entfernt += 1;
  }
  return entfernt;
}

export function buildNotesPrompt(locale: NotesLocale, glossary: string, texte: Texte, vorherigerFehler?: string): string {
  return [
    `Du übersetzt die Release Notes einer smart-me Firmware aus dem Englischen ins ${NOTES_LANGUAGE_NAMES[locale]}.`,
    'Leser sind Elektroinstallateure, Liegenschaftsverwaltungen und technisch versierte Endkunden.',
    '',
    '## Regeln',
    '',
    '1. Gib **ausschliesslich** das übersetzte JSON aus, ohne Einleitung und ohne Code-Block.',
    '2. Gleiche Schlüssel, gleiche Listen, in jeder Liste gleich viele Einträge in gleicher',
    '   Reihenfolge. Ein Eintrag wird nie geteilt, zusammengelegt oder weggelassen.',
    '3. Unverändert bleiben: Versionsnummern, Zahlen, Einheiten, Produktnamen,',
    '   Abkürzungen und Protokolle (LTE, WiFi, OCPP, RFID, Modbus, SLAC, ESP32 …).',
    '4. Kurze, sachliche Sätze. Nichts hinzufügen, nichts „verbessern".',
    '5. Reiner Text, kein Markdown. Kein vorangestelltes „Behoben:", „Neu:" o.ä. –',
    '   die Seite setzt die Zwischentitel (new, fixed, technical) selbst darüber.',
    '',
    '## Glossar (verbindlich)',
    '',
    glossary,
    '',
    ...(vorherigerFehler
      ? ['## Der letzte Versuch wurde verworfen', '', vorherigerFehler, 'Halte dich diesmal genau an Regel 2.', '']
      : []),
    '## Zu übersetzen',
    '',
    JSON.stringify(texte, null, 2),
  ].join('\n');
}

/**
 * Übersetzt eine Version. Passt die Antwort nicht (andere Felder oder Anzahl
 * Punkte), gibt es einen zweiten Versuch mit dem Fehler im Prompt – sonst
 * bliebe dieselbe Note bei jedem Lauf hängen.
 */
export async function translateNote(job: NotesJob, glossary: string): Promise<void> {
  const texte = notesTexteVon(job.quelle);
  let fehler: string | undefined;
  for (let versuch = 1; versuch <= 2; versuch += 1) {
    const antwort = unwrapFence(await runClaude(buildNotesPrompt(job.locale, glossary, texte, fehler)));
    let uebersetzt: Texte | undefined;
    try {
      uebersetzt = leseTexte(antwort);
    } catch {
      fehler = 'Die Antwort war kein gültiges JSON.';
      continue;
    }
    if (!passtZu(texte, uebersetzt)) {
      fehler = 'Die Antwort hatte andere Felder oder eine andere Anzahl Punkte als die Vorlage.';
      continue;
    }
    await mkdir(dirname(job.target), {recursive: true});
    await writeFile(job.target, schreibeTexte(uebersetzt), 'utf8');
    return;
  }
  throw new Error(`${fehler} Zwei Versuche verworfen.`);
}

/** Verbucht vorhandene Notes-Übersetzungen als aktuell (wie `adoptExisting` für Seiten). */
export function adoptNotes(locales: readonly NotesLocale[], state: TranslationState): number {
  let count = 0;
  for (const quelle of leseQuellen(process.cwd()).quellen) {
    for (const locale of locales) {
      if (!existsSync(uebersetzungsPfad(locale, quelle.datei)) || state.notes?.[quelle.datei]?.[locale]) continue;
      state.notes ??= {};
      state.notes[quelle.datei] ??= {};
      state.notes[quelle.datei][locale] = {hash: quelle.hash, origin: 'adopted'};
      count += 1;
    }
  }
  return count;
}

// ---------------------------------------------------------------------------
// Kommandozeile
// ---------------------------------------------------------------------------

type Options = {
  locales: Locale[];
  /** Sprachen der Firmware Release Notes; `--locale de` betrifft nur diese. */
  notesLocales: NotesLocale[];
  all: boolean;
  list: boolean;
  adopt: boolean;
  ui: boolean;
  limit: number;
  concurrency: number;
  seiten: string[];
};

export function parseArgs(argv: string[]): Options {
  const options: Options = {
    locales: [...TARGET_LOCALES],
    notesLocales: [...NOTES_LOCALES],
    all: false,
    list: false,
    adopt: false,
    ui: false,
    limit: Number.POSITIVE_INFINITY,
    concurrency: 4,
    seiten: [],
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--all') options.all = true;
    else if (arg === '--list') options.list = true;
    else if (arg === '--adopt') options.adopt = true;
    else if (arg === '--ui') options.ui = true;
    else if (arg === '--locale') {
      const value = argv[++i];
      const genannt = value.split(',').map((l) => l.trim());
      options.locales = genannt.filter((l): l is Locale => (TARGET_LOCALES as readonly string[]).includes(l));
      options.notesLocales = genannt.filter((l): l is NotesLocale =>
        (NOTES_LOCALES as readonly string[]).includes(l),
      );
      if (options.locales.length + options.notesLocales.length === 0) {
        throw new Error(`Unbekannte Sprache: ${value}`);
      }
    } else if (arg === '--seite') {
      // Mehrfach angebbar oder mit Komma; mit oder ohne führendes "docs/".
      for (const teil of argv[++i].split(',')) {
        const pfad = toPosix(teil.trim()).replace(/^\.\//, '');
        if (pfad) options.seiten.push(pfad.startsWith(`${DOCS_ROOT}/`) ? pfad : `${DOCS_ROOT}/${pfad}`);
      }
    } else if (arg === '--limit') options.limit = Number(argv[++i]);
    else if (arg === '--concurrency') {
      const value = Number(argv[++i]);
      if (!Number.isInteger(value) || value < 1 || value > 12) {
        throw new Error(`--concurrency erwartet eine Zahl von 1 bis 12, nicht "${argv[i]}".`);
      }
      options.concurrency = value;
    } else throw new Error(`Unbekannte Option: ${arg}`);
  }
  return options;
}

/** Ein Auftrag, egal ob Seite oder Note: übersetzen, danach im Stand verbuchen. */
type Auftrag = {
  locale: string;
  source: string;
  reason: Job['reason'];
  ausfuehren: (glossary: string) => Promise<void>;
  verbuchen: () => void;
};

function alsAuftrag(state: TranslationState, job: Job | NotesJob): Auftrag {
  if ('quelle' in job) {
    return {
      ...job,
      ausfuehren: (glossary) => translateNote(job, glossary),
      verbuchen: () => {
        state.notes ??= {};
        state.notes[job.source] ??= {};
        state.notes[job.source][job.locale] = {hash: job.quelle.hash, origin: 'translated'};
      },
    };
  }
  return {
    ...job,
    ausfuehren: (glossary) => translateFile(job, glossary),
    verbuchen: () => {
      state.docs[job.source] ??= {};
      state.docs[job.source][job.locale] = {hash: job.sourceHash, origin: 'translated'};
    },
  };
}

async function main(): Promise<number> {
  const options = parseArgs(process.argv.slice(2));
  const state = await loadState();

  if (options.adopt) {
    const adopted =
      (await adoptExisting(options.locales, state)) + adoptNotes(options.notesLocales, state);
    await saveState(state);
    console.log(`${adopted} vorhandene Übersetzungen als aktuell verbucht.`);
    return 0;
  }

  if (options.ui) {
    const glossary = await readFile(GLOSSARY_FILE, 'utf8');
    try {
      const count = await translateUi(options.locales, glossary);
      console.log(`${count} Oberflächendateien übersetzt.`);
      return 0;
    } catch (err) {
      console.error(`
${(err as Error).message}`);
      return 2;
    }
  }

  // Seiten und Notes in einer Liste: --limit gilt für beide zusammen.
  // `--seite` heisst „genau diese Seiten" und lässt die Notes deshalb aus.
  const auftraege = [
    ...(await planJobs({locales: options.locales, all: options.all, state, seiten: options.seiten})),
    ...(options.seiten.length > 0
      ? []
      : planNotesJobs({locales: options.notesLocales, all: options.all, state})),
  ]
    .map((job) => alsAuftrag(state, job))
    .slice(0, options.limit);

  // Sprachvarianten von Bildern einsetzen, bevor ueber die Jobliste entschieden
  // wird. Ein neu abgelegtes 03_EN.png aendert keine Seite unter docs/ und
  // erzeugt deshalb keinen Uebersetzungsauftrag – der Austausch muss trotzdem
  // stattfinden. Nur beim echten Lauf: --list soll nichts verändern.
  if (!options.list) {
    const images = await localizeImages(options.locales);
    if (images.replacements.length > 0) {
      console.log(`${images.replacements.length} sprachspezifische Bilder eingesetzt.`);
    }
    const entfernt = await pruneNotes(state);
    if (entfernt > 0) {
      await saveState(state);
      console.log(`${entfernt} gelöschte Firmware Release Notes auch in den Übersetzungen entfernt.`);
    }
  }

  if (auftraege.length === 0) {
    console.log('Alle Übersetzungen sind aktuell.');
    return 0;
  }

  const zaehlung = [...new Set(auftraege.map((a) => a.locale))]
    .map((l) => `${l}: ${auftraege.filter((a) => a.locale === l).length}`)
    .join(', ');
  console.log(`${auftraege.length} Übersetzungen fällig (${zaehlung}).`);

  if (options.list) {
    for (const a of auftraege) console.log(`  [${a.locale}] ${a.source} (${a.reason})`);
    return 0;
  }

  const glossary = await readFile(GLOSSARY_FILE, 'utf8');
  let done = 0;
  let failed = 0;
  let aborted = false;
  let cursor = 0;

  // Ein Aufruf dauert rund eine Minute. Mehrere Aufträge parallel verkürzen
  // einen vollständigen Lauf von Stunden auf eine überschaubare Zeit. Der Stand
  // wird nach jedem fertigen Auftrag gespeichert, ein Abbruch kostet also
  // höchstens die gerade laufenden.
  const worker = async () => {
    while (cursor < auftraege.length && !aborted) {
      const auftrag = auftraege[cursor++];
      const position = `${cursor}/${auftraege.length}`;
      try {
        await auftrag.ausfuehren(glossary);
        auftrag.verbuchen();
        await saveState(state);
        done += 1;
        console.log(`  ${position} [${auftrag.locale}] ${auftrag.source} … ok`);
      } catch (err) {
        if (err instanceof ClaudeUnavailableError) {
          aborted = true;
          console.error(`\n${err.message}`);
          return;
        }
        failed += 1;
        console.log(
          `  ${position} [${auftrag.locale}] ${auftrag.source} … FEHLER: ` +
            `${(err as Error).message.split('\n')[0]}`,
        );
      }
    }
  };

  await Promise.all(
    Array.from({length: Math.min(options.concurrency, auftraege.length)}, worker),
  );

  if (aborted) return 2;

  // Anker entstehen aus dem Überschriftentext und ändern sich damit beim
  // Übersetzen. Sprungmarken zwischen Seiten müssen deshalb nachgezogen werden.
  const {changed, unresolved} = await fixAnchors(options.locales);
  if (changed > 0) console.log(`${changed} Dateien mit angepassten Sprungmarken.`);
  for (const item of unresolved) {
    console.log(`  Sprungmarke ohne Ziel: ${item.file} -> #${item.anchor}`);
  }

  console.log(`\n${done} übersetzt, ${failed} fehlgeschlagen.`);
  return failed > 0 ? 1 : 0;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  void main().then((code) => {
    process.exitCode = code;
  });
}
