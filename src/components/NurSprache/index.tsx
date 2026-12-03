/**
 * Zeigt einen Abschnitt nur in bestimmten Sprachfassungen.
 *
 * Gegenstück zu `NurFuer`, das nach Land filtert. Gedacht für Inhalte, die es
 * nur in einer Sprache gibt — gesprochene Videos etwa, die nicht übersetzt
 * vorliegen:
 *
 *     <NurSprache sprache="de">
 *
 *     ## Installationsvideos
 *
 *     …
 *
 *     </NurSprache>
 *
 * Der Abschnitt bleibt in der deutschen Quelle stehen und wandert bei einem
 * Übersetzungslauf wie jeder andere Text in die anderen Sprachfassungen. Dort
 * wird er schlicht nicht gezeichnet.
 *
 * Anders als bei der Länderwahl gibt es hier keinen unbestimmten Zustand: Eine
 * Sprache ist immer gewählt, sonst gäbe es die Seite nicht. Ohne Treffer
 * entfällt der Abschnitt deshalb ersatzlos.
 *
 * Überschriften darin verschwinden auch aus dem Inhaltsverzeichnis rechts —
 * darum kümmert sich `src/theme/TOC`, das nach dem Zeichnen nur behält, was
 * wirklich auf der Seite steht.
 */
import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

type Props = {
  /** Ein Sprachkürzel (`de`) oder mehrere, mit Komma: `de,en`. */
  sprache: string;
  children: React.ReactNode;
};

export default function NurSprache({sprache, children}: Props): React.ReactElement | null {
  const {i18n} = useDocusaurusContext();
  const sprachen = sprache.split(',').map((s) => s.trim()).filter(Boolean);
  return sprachen.includes(i18n.currentLocale) ? <>{children}</> : null;
}
