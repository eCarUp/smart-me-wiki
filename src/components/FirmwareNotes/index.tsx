import React from 'react';
import Details from '@theme/Details';
// Vom Plugin plugins/firmware-notes für die aktuelle Sprache erzeugt.
import daten from '@generated/smart-me-firmware-notes/default/eintraege.json';
import type {eintraegeFuer} from '../../../plugins/firmware-notes/daten';

type Props = {
  /** Schlüssel aus firmware-notes/products.yaml, z.B. `pico`. */
  gruppe: string;
};

const {eintraege, doppelpunkt} = daten as ReturnType<typeof eintraegeFuer>;

/**
 * Die Firmware Release Notes einer Gruppe, neueste zuerst, als aufklappbare
 * Blöcke mit fester id wie im FAQ. Die Punkte sind reiner Text.
 *
 * Wird nur auf der Notes-Seite importiert (nicht global in MDXComponents),
 * damit die Daten nicht im Bündel jeder Seite stecken.
 */
export default function FirmwareNotes({gruppe}: Props): React.ReactElement {
  return (
    <>
      {eintraege
        .filter((e) => e.gruppe === gruppe)
        .map((e) => (
          <Details key={e.id} id={e.id} open={e.open} summary={<summary>{e.titel}</summary>}>
            {e.abschnitte.map((a) => (
              <React.Fragment key={a.art}>
                {a.titel && <p>{`${a.titel}${doppelpunkt}`}</p>}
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
