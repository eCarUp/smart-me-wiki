---
title: 'Rechnung erstellen'
slug: '/konfiguration/billing-deutschland/rechnung-erstellen'
description: 'Proberechnung und echte Rechnungen für den Mieterstrom erstellen – der letzte Schritt der Konfiguration.'
sidebar_label: 'Rechnung erstellen'
naechste_schritte: [konfiguration/benutzerkonfiguration]
vorheriger_schritt: konfiguration/billing-deutschland/sonstige-kosten
---
<Menueweg>Rechnungserstellung → Rechnung erstellen</Menueweg>

<div className="row">
<div className="col col--5">

Wenn der blaue Kasten bei den virtuellen Tarifen auf dem heutigen Datum ist, kann eine Proberechnung erstellt werden.

- Datum eingeben

- Rechnungsvorschau erstellen

Bist du zufrieden mit der Vorschau, so kannst du zurückkehren und die echten Rechnungen erstellen.

Gratulation, du hast es geschafft! Wenn du nun Rechnungen im smart-me Billing Tool generierst, wird dir ein Rechnungsdokument mit allen nötigen Angaben sowie den visuellen Darstellungen ausgegeben.

Auf dieser Seite findest du eine Beschreibung der häufigsten Fehlermeldungen und mögliche Lösungen: [Billing Fehlermeldungen](/stoerungsbehebung/billing-fehlermeldungen)

</div>
<div className="col col--7 bild--mitte">

![Dialog „Rechnung erstellen" mit Abrechnungszeitraum, Rechnungsnummer und den Schaltflächen Rechnungsvorschau, Rechnung erstellen und Exportieren](/img/konfiguration-billing/14.png)

</div>
</div>

## Die Rechnungsübersicht lesen

Die Rechnungsvorschau zeigt oben drei Kennzahlen: die Anzahl der Empfängerrechnungen, den Stromverbrauch über alle Empfänger und die voraussichtliche Gesamtsumme, aufgeteilt in Netto und Umsatzsteuer.

Darunter stehen die Erlöse nach Herkunft getrennt:

- **Netzstrom (einschliesslich Zusatzleistung)** — Menge, Durchschnittspreis und Erlös je Tarif, etwa Hoch- und Niedertarif

- **Spitzenlasttarife** — je Abrechnungsmonat die gemessene Netzspitze, der Preis pro kW und die daraus entstehenden Kosten der Liegenschaft

- **Lokaler Strom** — die Menge aus der eigenen Produktion, etwa über den Solartarif

- **Weitere Kosten** — was unter [Sonstige Kosten](/konfiguration/billing-deutschland/sonstige-kosten) hinterlegt ist, zum Beispiel eine Grundgebühr oder eine Netzanschlussgebühr

<div className="bild--voll">

![Rechnungsübersicht Elektrizität: oben die Kennzahlen zu Empfängerrechnungen, Stromverbrauch und voraussichtlicher Gesamtsumme, darunter die Abschnitte Netzstrom, Spitzenlasttarife, Lokaler Strom und Weitere Kosten mit ihren Zwischensummen](/img/konfiguration-billing/15.png)

</div>

Die vier Zwischensummen ergeben zusammen den Nettobetrag der voraussichtlichen Gesamtsumme.

## Gegen die Rechnung des Energieversorgers prüfen

Damit die Prüfung schnell geht, zähle diese drei Positionen zusammen:

**Netzstrom + Spitzenlasttarife + Weitere Kosten**

Die Summe muss die Rechnungen des Energieversorgers für denselben Zeitraum decken. Tut sie das nicht, fehlt etwas in der Konfiguration — meist ein Tarif, der zu tief angesetzt ist, oder eine Gebühr, die noch nicht unter Sonstige Kosten erfasst wurde.

Der lokale Strom gehört bewusst nicht in diese Rechnung. Diese Energie stammt aus der eigenen Produktion und taucht auf keiner Rechnung des Energieversorgers auf.
