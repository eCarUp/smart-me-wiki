---
title: 'Rechnung erstellen'
slug: '/konfiguration/billing/rechnung-erstellen'
description: 'Proberechnung und echte Rechnungen erstellen – der letzte Schritt der Billing-Konfiguration.'
sidebar_label: 'Rechnung erstellen'
naechste_schritte: [konfiguration/benutzerkonfiguration]
vorheriger_schritt: konfiguration/billing/vewa-abrechnung
---
<Menueweg>Rechnungserstellung → Rechnung erstellen</Menueweg>

<div className="row">
<div className="col col--5">

Wenn der blaue Kasten bei den Virtuellen Tarifen auf dem heutigen Datum ist, kann eine Proberechnung erstellt werden.

- Datum eingeben

- Rechnungsvorschau erstellen

Bist du zufrieden mit der Vorschau, so kannst du zurückkehren und die echten Rechnungen erstellen.

Auf dieser Seite findest du eine Beschreibung der häufigsten Fehlermeldungen und mögliche Lösungen: [Billing Fehlermeldungen](/stoerungsbehebung/billing-fehlermeldungen)

</div>
<div className="col col--7 bild--mitte">

![Dialog „Rechnung erstellen" mit Abrechnungszeitraum, Rechnungsnummer und den Schaltflächen Rechnungsvorschau, Rechnung erstellen und Exportieren](/img/konfiguration-billing/14.png)

</div>
</div>

## Die Rechnungsübersicht lesen

Die Rechnungsvorschau zeigt oben drei Kennzahlen: die Anzahl der Empfängerrechnungen, den Stromverbrauch über alle Empfänger und die voraussichtliche Gesamtsumme, aufgeteilt in Netto und Mehrwertsteuer.

Darunter stehen die Erlöse nach Herkunft getrennt:

- **Netzstrom (einschliesslich Zusatzleistung)** — Menge, Durchschnittspreis und Erlös je Tarif, etwa Hoch- und Niedertarif

- **Spitzenlasttarife** — je Abrechnungsmonat die gemessene Netzspitze, der Preis pro kW und die daraus entstehenden Kosten der Liegenschaft

- **Lokaler Strom** — die Menge aus der eigenen Produktion, etwa über den Solartarif

- **Weitere Kosten** — was unter [Sonstige Kosten](/konfiguration/billing/sonstige-kosten) hinterlegt ist, zum Beispiel eine Grundgebühr oder eine Netzanschlussgebühr

<div className="bild--voll">

![Rechnungsübersicht Elektrizität: oben die Kennzahlen zu Empfängerrechnungen, Stromverbrauch und voraussichtlicher Gesamtsumme, darunter die Abschnitte Netzstrom, Spitzenlasttarife, Lokaler Strom und Weitere Kosten mit ihren Zwischensummen](/img/konfiguration-billing/15.png)

</div>

Die vier Zwischensummen ergeben zusammen den Nettobetrag der voraussichtlichen Gesamtsumme.

## Gegen die Rechnung des Energieversorgers prüfen

Damit die Prüfung schnell geht, zähle diese drei Positionen zusammen:

**Netzstrom + Spitzenlasttarife + Weitere Kosten**

Die Summe muss die Rechnungen des Energieversorgers für denselben Zeitraum decken. Tut sie das nicht, fehlt etwas in der Konfiguration — meist ein Tarif, der zu tief angesetzt ist, oder eine Gebühr, die noch nicht unter Sonstige Kosten erfasst wurde.

Der lokale Strom gehört bewusst nicht in diese Rechnung. Diese Energie stammt aus der eigenen Produktion und taucht auf keiner Rechnung des Energieversorgers auf.

## Wärme und Wasser mit VEWA

Ist die [VEWA-Abrechnung](/konfiguration/billing/vewa-abrechnung) eingerichtet, kommt über der Empfängerliste ein Umschalter zwischen **Elektrizität** und **Wärme** dazu. Unter Wärme stehen die VEWA-Kostenverteilung auf Wärme, Kälte, Warmwasser und Kaltwasser sowie die Mengen und Durchschnittspreise für Wärme, Wasser und Gas.

Die Empfängerliste selbst lässt sich in zwei Ansichten lesen:

- **Verbrauch und Kosten** — die gemessenen Mengen je Empfänger und die Kosten, die daraus entstehen

- **Promille und Kosten** — die Verteilschlüssel in Promille, getrennt nach Fläche und Verbrauch, dazu die zugeteilten Kosten

<div className="bild--voll">

![Rechnungsübersicht Wärme: die VEWA-Kostenverteilung auf Wärme, Kälte, Warmwasser und Kaltwasser, darunter die Mengen je Kategorie und die Empfängerliste in der Ansicht Promille und Kosten](/img/konfiguration-billing/16.png)

</div>

### Eine Ansicht als PDF sichern

Beide Ansichten lassen sich mit der Maus markieren und mit **Strg + P** (auf dem Mac **Cmd + P**) drucken. Wähle im Druckdialog unter den weiteren Einstellungen **Nur Auswahl**, dann landet genau der markierte Bereich im PDF und nicht die ganze Seite.
