---
title: 'Zähler Löschen / Deaktivieren'
slug: '/konfiguration/inbetriebnahme/zaehler-loeschen'
description: 'Hier wird beschrieben, wie ein Zähler gelöscht oder deaktiviert werden kann.'
sidebar_label: 'Zähler löschen / deaktivieren'
displayed_sidebar: wikiSidebar
---
<Menueweg>Monitor → Dashboard → Gerät → Einstellungen (Zahnrad)</Menueweg>

Hier wird beschrieben, wie ein Zähler gelöscht oder deaktiviert werden kann.

## Allgemein

Die Daten eines gelöschten Zählers sind unwiderruflich gelöscht und können nicht wiederhergestellt werden.

Das Löschen von Zählern wird grundsätzlich von smart-me nicht empfohlen. Wir empfehlen generell, die Zähler zu deaktivieren. Deaktivierte Zähler verursachen keine Lizenzkosten und es ist jederzeit möglich, auf die historischen Daten zuzugreifen.

Bei M-Bus-Zählern ist das Löschen nicht effektiv, da die Zähler bei der nächsten Ablesung, sofern immer noch online, wieder im Portal auftauchen, in diesem Fall ist die Deaktivierung die einzige Möglichkeit.

Wurde ein Gerät im falschen Konto installiert, musst du es nicht löschen. Installiere es im richtigen Konto neu: [Kann ich ein Gerät von einem smart-me Konto zu einem anderen schieben?](/konfiguration/inbetriebnahme/smart-me-geraete#kann-ich-ein-gerät-von-einem-smart-me-konto-zu-einem-anderen-schieben)

## Zähler ersetzen

Lösche den alten Zähler nicht, wenn du ihn durch einen neuen ersetzt. Seine Daten brauchst du für die laufende Abrechnung, und sie lassen sich nicht auf das neue Gerät übertragen.

1.  Benenne den alten Zähler um, z.B. «Wohnung 1 (bis 15.12.2026)».

2.  Installiere den neuen Zähler und ziehe ihn in den gleichen Ordner.

3.  Weise den neuen Zähler überall zu, wo der alte verwendet wurde: Abrechnungseinheit, virtuelle Tarife (Solar- und Bilanzzähler), virtuelle Zähler und Visualisierung.

4.  Rechne die virtuellen Tarife ab dem Wechseldatum neu.

5.  Deaktiviere den alten Zähler erst, wenn die laufende Periode abgerechnet ist.

## Zähler deaktivieren

- Anmeldung im Portal

- Zähler wählen

- Zahnrad oben rechts wählen

- Erweiterte Einstellungen

- Zähler aktiv auf nein setzen

- Speichern

- Wähle den Pfeil oben links, um zur Hauptübersicht zurückzukehren

- Der Zähler ist nun grau


![Zähler Löschen / Deaktivieren – Abbildung 1](/img/konfiguration-inbetriebnahme-zaehler-loeschen/01.png)

## Pico deaktivieren

- Anmeldung im Portal

- **Konfiguration → Zähler und Ordner** öffnen

- Im Baum Pico wählen

- Knoten editieren

- Zähler aktiv abwählen

- Ja

- Speichern

- Die Pico ist nun grau


![Zähler Löschen / Deaktivieren – Abbildung 2](/img/konfiguration-inbetriebnahme-zaehler-loeschen/02.png)

## Zähler löschen

- Das Löschen ist unwiderruflich

- Anmeldung im Portal

- Zähler wählen

- Zahnrad oben rechts wählen

- Prüfen ob die Seriennummer korrekt ist. Das feld darf nicht leer sein.

- Gerät Löschen

- Prüfen ob die Seriennummer korrekt ist. Das feld darf nicht leer sein.

- Ja

- Wähle den Pfeil oben links, um zur Hauptübersicht zurückzukehren.

- Der Zähler ist nun gelöscht.

![Zähler Löschen / Deaktivieren – Abbildung 3](/img/konfiguration-inbetriebnahme-zaehler-loeschen/03.png)
