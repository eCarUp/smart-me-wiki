import React from 'react';
import Details from '@theme/Details';
import {usePluginData} from '@docusaurus/useGlobalData';
import type {FirmwareNotesDaten} from '../../../plugins/firmware-notes';

type Props = {
  /** Schlüssel aus firmware-notes/products.yaml, z.B. `pico`. */
  gruppe: string;
};

/**
 * Die Firmware Release Notes einer Gruppe, neueste zuerst. Die Einträge stammen
 * aus firmware-notes/ (plugins/firmware-notes), nicht aus dem Markdown. Jeder
 * Eintrag ist ein aufklappbarer Block mit fester id, wie im FAQ.
 */
export default function FirmwareNotes({gruppe}: Props): React.ReactElement {
  const {eintraege} = usePluginData('smart-me-firmware-notes') as FirmwareNotesDaten;
  return (
    <>
      {eintraege
        .filter((e) => e.gruppe === gruppe)
        .map((e) => (
          <Details key={e.id} id={e.id} open={e.open} summary={<summary>{e.titel}</summary>}>
            {e.abschnitte.map((a) => (
              <React.Fragment key={a.art}>
                {a.titel && <p>{a.titel}:</p>}
                <ul>
                  {a.punkte.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </React.Fragment>
            ))}
          </Details>
        ))}
    </>
  );
}
