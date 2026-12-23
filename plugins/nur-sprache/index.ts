/**
 * Entfernt `<NurSprache sprache="…">`-Abschnitte schon beim Bauen aus den
 * Sprachfassungen, für die sie nicht gelten.
 *
 * Die Komponente `src/components/NurSprache/` blendet den Abschnitt zwar aus,
 * das Inhaltsverzeichnis entsteht aber vorher aus dem Markdown. Ohne diesen
 * Schritt stünde die Überschrift des Abschnitts dort trotzdem drin, im
 * ausgelieferten HTML zeigte ein Link auf einen Anker, den es nicht gibt, und
 * Docusaurus meldete beim Bauen „broken anchors". Läuft das Plugin vor den
 * Standard-Plugins (`beforeDefaultRemarkPlugins`), ist der Abschnitt weg, bevor
 * das Verzeichnis gebildet wird.
 *
 * Die Sprache ergibt sich aus dem Dateipfad: Übersetzungen liegen unter
 * `i18n/<sprache>/…`, alles andere ist die deutsche Quelle. Fehlt einer Sprache
 * die Übersetzung, zeigt Docusaurus dort die deutsche Seite — dann bleibt auch
 * der deutsche Abschnitt stehen, was zum übrigen Text passt.
 *
 * Die Komponente bleibt als zweite Sicherung bestehen.
 */
import path from 'path';

const QUELLSPRACHE = 'de';

type Knoten = {
  type: string;
  name?: string | null;
  attributes?: Array<{type: string; name?: string; value?: unknown}>;
  children?: Knoten[];
};

function spracheAusPfad(datei: string | undefined): string {
  if (!datei) return QUELLSPRACHE;
  const teile = datei.split(path.sep).join('/').split('/');
  const i = teile.lastIndexOf('i18n');
  return i >= 0 && teile[i + 1] ? teile[i + 1] : QUELLSPRACHE;
}

function sprachenDes(knoten: Knoten): string[] | null {
  if (knoten.type !== 'mdxJsxFlowElement' || knoten.name !== 'NurSprache') return null;
  const attr = knoten.attributes?.find((a) => a.type === 'mdxJsxAttribute' && a.name === 'sprache');
  if (typeof attr?.value !== 'string') return null;
  return attr.value.split(',').map((s) => s.trim()).filter(Boolean);
}

function entferne(knoten: Knoten, sprache: string): void {
  if (!knoten.children) return;
  knoten.children = knoten.children.filter((kind) => {
    const sprachen = sprachenDes(kind);
    return sprachen === null || sprachen.includes(sprache);
  });
  knoten.children.forEach((kind) => entferne(kind, sprache));
}

export default function remarkNurSprache() {
  return (baum: Knoten, datei: {path?: string}) => {
    entferne(baum, spracheAusPfad(datei.path));
  };
}
