---
title: 'Reduxi'
slug: '/drittsysteme/reduxi'
description: 'Das KI-gestützte Energiemanagementsystem Reduxi liest smart-me Zähler und Ladestationen direkt über Modbus TCP aus.'
sidebar_label: 'Reduxi'
---
<div className="row">
<div className="col col--7">

Das KI-gestützte Energiemanagementsystem Reduxi liest smart-me Zähler und Ladestationen direkt über Modbus TCP aus.

Reduxi ist ein europäisches Energietechnologieunternehmen mit Sitz in Wien und Entwicklung in Slowenien, mit weiteren Niederlassungen in Schweden und Deutschland. Der Reduxi Controller steuert Photovoltaikanlagen, Batteriespeicher, Wärmepumpen und Ladestationen aufeinander abgestimmt; die Reduxi App zeigt die Werte in Echtzeit. Gegen Aufpreis übernimmt der AI Energy Manager die Steuerung mit Verbrauchsprognosen statt mit festen Regeln. Nach eigenen Angaben ist Reduxi in über 20 europäischen Ländern im Einsatz und kennt über 2500 Gerätetypen.

</div>
<div className="col col--5 bild--mitte">

![Logo von Reduxi: ein türkiser Blitz neben dem Schriftzug reduxi](/img/drittsysteme-reduxi/logo.png)

</div>
</div>

**Zielgruppe:**

- Einfamilienhaus

- Mehrfamilienhaus

- Gewerbe und Industrie


**Verbindungsart:**

Direktintegration mittels Modbus TCP für lokale Kommunikation.


**Voraussetzung:**

- smart-me Professional Abo. [Mehr erfahren](/planung/cloud-lizenzen)

## Integrierte Geräte

Diese Geräte sind in Reduxi als Standardintegration über Modbus TCP hinterlegt:

- [smart-me 3-Phasen Zähler Telstar](/produkte/telstar-80a)

- [3-Phasen Zähler Telstar CT](/produkte/telstar-ct)

- [Pico Ladestation](/produkte/pico-ladestation)

## Schnellanleitung

1.  [Modbus TCP am smart-me Gerät aktivieren](/schnittstellen/modbus-tcp#modbus-tcp-aktivieren).

2.  IP-Adresse oder Hostnamen des Gerätes notieren. Beides steht im Portal unter **Gerät → Konfiguration → Erweiterte Einstellungen**. Wie sich die Adresse sonst ermitteln lässt, steht unter [Adresse des Gerätes herausfinden](/schnittstellen/modbus-tcp#adresse-des-gerätes-herausfinden).

3.  In Reduxi beim Anlegen des Gerätes nach dem Hersteller **smart-me** suchen und das passende Modell wählen.

4.  IP-Adresse oder Hostnamen eintragen und speichern.

Für die Pico gelten im Lastmanagement Einschränkungen: Nur ein Einzelgerät oder der Master einer Gruppe ist über Modbus TCP erreichbar. Die Einzelheiten stehen unter [Spezifisches zu Pico und Modbus TCP](/schnittstellen/modbus-tcp#spezifisches-zu-pico-und-modbus-tcp).

## Kontakt

<Kacheln min="20rem">

<Kachel titel="Reduxi FlexCo">

Hersteller des Reduxi Controllers und der Plattform.

Europaplatz 2, A-1150 Wien

+43 676 3246681 · [info@reduxi.eu](mailto:info@reduxi.eu) · [www.reduxi.eu](https://www.reduxi.eu/du/)

</Kachel>

<Kachel titel="Bezugsquelle">

Reduxi verkauft über Distributoren. Für die Schweiz ist zurzeit keiner gelistet — Anfragen laufen direkt über Reduxi.

[Übersicht der Distributoren](https://www.reduxi.eu/du/wo-zu-kaufen/)

</Kachel>

</Kacheln>
