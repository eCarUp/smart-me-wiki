---
title: 'smart-me System und Pico'
slug: '/planung/elektromobilitaet/smart-me-zev-und-pico'
description: 'E-Mobilität in der smart-me ZEV mit der Pico Ladestationshardware'
sidebar_label: 'smart-me System und Pico'
---
E-Mobilität in der smart-me ZEV / Mieterstrom mit der Pico Ladestationshardware

### Prinzipschema einer Überbauung im ZEV / Mieterstrom

<div className="bild--voll">

![smart-me ZEV und Pico – Abbildung 1](/img/planung-elektromobilitaet-smart-me-zev-und-pico/01.png)

</div>

### Beschreibung der Lastmanagementlösung im Messkonzept eines ZEV / Mieterstrom Objekts

Das Lastmanagement der Pico Ladestation basiert auf der smart-me Zählerhardware. Diese Hardware kann direkt als Referenzpunkte verwendet werden.

Ist bereits eine Fremdzählerinstallation vorhanden, kann das Lastmanagement für Picos auch über eine Drittanbietersoftware gelöst werden, anstelle des smart-me Multi-Level-Lastmanagements.
Weitere Informationen dazu findest du hier unter "erweiterte Informationen".

Vorteile des smart-me Lastmanagements:

- Keine zusätzliche Messhardware nötig

- Gleicher Hersteller der Messhardware und Ladestation: Top Kompatibilität und Zuverlässigkeit

- Mehrstufiges dynamisch gesteuertes Lastenmanagement: Minimale Leistungsverluste und hohe Verfügbarkeit

- Zentral gesteuerter Lastabwurf der gesamten Anlage

- Areal- oder Hausoptimierte Solaroptimierungsfunktion

- Ladegruppenpriorisierungen und passive Lastspitzenminimierung


Funktional benötigte Hardwarepunkte für das gesamtheitliche Lastmanagement im ZEV / Mieterstrom mit smart-me Hardware (Rote Pfeile):

- 2x Haus Zähler ([Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) oder [Nimbus 100A](/produkte/nimbus-100a))
    \- Solaroptimierungspunkt und nötig zur Kapazitätsverteilung innerhalb des Areales.

- Optional aber empfohlen 2x E-Mobility Zähler ([Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) oder [Nimbus 100A](/produkte/nimbus-100a))
    \- Referenz, wenn mehrere Ladegruppen an einem Abgang angeschlossen sind und sich die Kapazität teilen.
    \- Abrechnungsmessung für Verluste und Standbyenergie
    \- Andere Verbraucher, welche nicht Pico Ladestationen sind, können zusätzlich berücksichtigt werden. z.B. Garagenbeleuchtung, Steckdosen, usw.

- Optional aber ausdrücklich empfohlen 1x Arealzähler ([Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) oder [Nimbus 100A](/produkte/nimbus-100a))
    \- Wenn im ZEV bereits vorhanden, kann dieser Punkt berücksichtigt werden. Fehlt der Arealzähler, kann dieser virtuell abgebildet werden.

Hinweis: Für den zentral gesteuerten Lastabwurf braucht es mindestens einen Telstar 80A oder Telstar CT, weil der Nimbus 100A keinen digitalen Eingang hat. [Mehr erfahren](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren#konfiguration-des-lastabwurfs)


### Erweiterte Informationen zum Lastmanagement der Pico Ladestation

[Funktionsbeschreibung des Pico Lastmanagements](/produkte/pico-ladestation/pico-lastmanagement)

[Kompatible Drittanbieter Lastmanagement Software](/drittsysteme)

[Pico allgemeine Installationsplanung Abgänge und Absicherungen.](/produkte/pico-ladestation/installationsplanung)

### Abrechnung der E-Mobilität im ZEV / Mieterstrom

Die Abrechnung kann auf verschiedene Arten erfolgen mit ihren spezifischen Vor- und Nachteilen:

- Abrechnung im Einheits- oder Mehrtarifsystem im ZEV mit [smart-me Billing](https://web.smart-me.com/energiekostenabrechnung/) separiert oder zusammen mit dem Wohnungsverbrauch.

- Abrechnung im Einheitstarifsystem mittels Post-Payment Methode und dem [eCarUp Backend](https://web.ecarup.com/referenzen/).

- Abrechnung im Einheitstarif mittels hoch automatisierter Kreditkartenabrechnung mittels [eCarUp Backend](https://web.ecarup.com/referenzen/).
