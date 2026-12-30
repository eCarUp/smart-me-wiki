---
title: 'Delete meter'
slug: '/konfiguration/inbetriebnahme/zaehler-loeschen'
description: 'This page describes how to delete or deactivate a meter.'
sidebar_label: 'Delete / deactivate meter'
displayed_sidebar: wikiSidebar
---
<Menueweg>Monitor → Dashboard → Device → Settings (gear icon)</Menueweg>

This page describes how to delete or deactivate a meter.

## General

The data of a deleted meter is permanently deleted and cannot be restored.

As a rule, smart-me does not recommend deleting meters. We generally recommend deactivating them instead. Deactivated meters do not incur any licence costs, and you can access the historical data at any time.

Deleting M-Bus meters is not effective, because the meters reappear in the portal at the next reading if they are still online. In this case, deactivation is the only option.

If a device was installed in the wrong account, you do not need to delete it. Reinstall it in the correct account: [Can I move a device from one smart-me account to another?](/konfiguration/inbetriebnahme/smart-me-geraete#kann-ich-ein-gerät-von-einem-smart-me-konto-zu-einem-anderen-schieben)

## Replacing a meter

Do not delete the old meter when you replace it with a new one. You need its data for the current billing, and it cannot be transferred to the new device.

1.  Rename the old meter, e.g. “Apartment 1 (until 15.12.2026)”.

2.  Install the new meter and drag it into the same folder.

3.  Assign the new meter everywhere the old one was used: billing unit, virtual tariffs (solar and balance meters), virtual meters and visualization.

4.  Recalculate the virtual tariffs from the replacement date.

5.  Do not deactivate the old meter until the current period has been billed.

## Deactivating a meter

- Log in to the portal

- Select the meter

- Select the gear icon at the top right

- Advanced settings (Erweiterte Einstellungen)

- Set Meter active (Zähler aktiv) to no (nein)

- Save (Speichern)

- Select the arrow at the top left to return to the main overview

- The meter is now grey


![Delete / deactivate meter – Figure 1](/img/konfiguration-inbetriebnahme-zaehler-loeschen/01.png)

## Deactivating a Pico

- Log in to the portal

- Open **Setup → Meters and folders** (Konfiguration → Zähler und Ordner)

- Select the Pico in the tree

- Edit node (Knoten editieren)

- Deselect Meter active (Zähler aktiv)

- Yes (Ja)

- Save (Speichern)

- The Pico is now grey


![Delete / deactivate meter – Figure 2](/img/konfiguration-inbetriebnahme-zaehler-loeschen/02.png)

## Deleting a meter

- Deletion is irreversible

- Log in to the portal

- Select the meter

- Select the gear icon at the top right

- Check that the serial number is correct. The field must not be empty.

- Delete device (Gerät Löschen)

- Check that the serial number is correct. The field must not be empty.

- Yes (Ja)

- Select the arrow at the top left to return to the main overview.

- The meter is now deleted.

![Delete / deactivate meter – Figure 3](/img/konfiguration-inbetriebnahme-zaehler-loeschen/03.png)
