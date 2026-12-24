---
title: 'Multilevel Lastmanagement: Theorie'
slug: '/konfiguration/multilevel-lastmanagement'
description: 'So arbeitet das Multilevel Lastmanagement (MLM): Baum, Referenzzähler, Solaroptimierung, Priorität, Internetausfall, Lastabwurf und Grenzwerte.'
sidebar_label: 'Multilevel Lastmanagement: Theorie'
---

Diese Seite erklärt, wie das Multilevel Lastmanagement (MLM) arbeitet. Du willst ein MLM einrichten? Dann geh direkt zur Schritt-für-Schritt-Anleitung: [Konfiguration Multilevel Lastmanagement](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren).

## Was das MLM macht

Das MLM verteilt den verfügbaren Strom auf mehrere Pico Lastgruppen. Es misst laufend, wie viel Strom an einem Anschluss noch frei ist, und gibt diesen freien Strom an die Ladestationen dahinter weiter. So wird keine Absicherung überlastet, auch wenn im Haus gleichzeitig gekocht, geheizt und geladen wird.

Zusätzlich kann das MLM:

- Solarüberschuss auf die Ladestationen verteilen
- Lastspitzen reduzieren
- einzelne Lastgruppen bevorzugen
- bei einem Signal des Energieversorgers die Ladeleistung reduzieren (Lastabwurf)

Eine einzelne Lastgruppe ohne Rücksicht auf andere Verbraucher braucht kein MLM. Dafür genügt das statische [Pico Lastmanagement](/produkte/pico-ladestation/pico-lastmanagement).

## Aufbau als Baum

Das MLM bildet die Elektroinstallation als Baum ab. Der Strom fliesst von oben nach unten.

| Begriff | Was es in der Installation ist | Beispiele |
| --- | --- | --- |
| Stamm | oberster Anschlusspunkt | Hausanschluss, Arealanschluss |
| Ast | Abgang mit eigener Absicherung | Hausanschluss im Areal, Unterverteilung, Garagenabgang |
| Blatt | Pico Lastgruppe | Ladestationen an einem Flachbandkabel |

![Baum eines MLM mit Arealanschluss, drei Häusern und mehreren Lastgruppen](/img/konfiguration-multilevel-lastmanagement/01.png)

Stamm und Äste haben je ein Stromlimit. Es entspricht der Absicherung der Zuleitung in Ampere pro Phase und ist die absolute Obergrenze. Das MLM hält das Limit an jedem Punkt des Baums ein.

## Nicht gemessene Lasten und Referenzzähler

Das MLM kennt den Verbrauch der Pico Ladestationen. Alles andere muss ein Zähler messen: Wohnungen, Wärmepumpe, Beleuchtung, Solaranlage oder Batteriespeicher. Diese Verbraucher und Produzenten heissen im MLM "Nicht gemessene Lasten".

Daraus ergeben sich zwei Arten von Ästen.

### Ast mit Referenzzähler

Am Ast hängen neben den Lastgruppen weitere Verbraucher oder Produzenten. Ein Referenzzähler misst den gesamten Strom an diesem Punkt.

Typische Fälle:

- Hausanschluss mit Wohnungen, Solaranlage, Batteriespeicher und Aussenbeleuchtung
- Unterverteilung, die mehrere Gebäude versorgt
- E-Mobilitätsabgang, an dem auch die Garagenbeleuchtung hängt

Als Referenzzähler eignen sich [Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) und [Nimbus 100A](/produkte/nimbus-100a).

Ohne Referenzzähler kennt das MLM diese Lasten nicht. Du kannst den Ast dann nur statisch begrenzen: Setze das Stromlimit so tief, dass die Grundlast der übrigen Verbraucher immer Platz hat.

### Virtueller Ast ohne Zähler

Am Ast hängen nur Lastgruppen oder Äste, die selbst gemessen sind. Das MLM summiert diese Werte und kennt so den gesamten Strom. Ein eigener Zähler ist nicht nötig.

Typische Fälle:

- Ein Areal begrenzen, wenn jedes Haus einen Referenzzähler hat. Der Arealzähler entfällt.
- Mehrere Flachbandkabel schützen, die von einem gemeinsamen abgesicherten Abgang abzweigen.

![Virtueller Ast (violett) über zwei Lastgruppen und einem gemessenen Ast](/img/konfiguration-multilevel-lastmanagement/03.png)

### Beispiel einer Überbauung

In dieser Überbauung haben die vier Häuser und die E-Mobilitätsabgänge je einen Referenzzähler. Die Äste "Nord" und "Süd" sowie der Stamm "Areal" sind virtuell und rechnen mit der Summe der Häuser.

![Überbauung mit virtuellen Ästen (violett) und Ästen mit Referenzzähler](/img/konfiguration-multilevel-lastmanagement/04.png)

## Solaroptimierung

Mit der Solaroptimierung erhalten die Lastgruppen den Solarüberschuss, der an einem Punkt des Baums anfällt. Voraussetzung ist mindestens ein Ast mit Referenzzähler.

Du aktivierst die Solaroptimierung von oben nach unten nur auf einer Ebene. Nebeneinander liegende Äste dürfen sie gleichzeitig haben.

| Aktiv auf | Wirkung |
| --- | --- |
| Arealanschluss (Stamm) | Alle Häuser teilen den Überschuss. Die Ladestationen in Haus A laden auch mit Solarstrom aus Haus B. |
| Hausanschluss (Äste) | Der Überschuss bleibt im jeweiligen Haus. |

![Zwei Häuser mit eigener Solaranlage, eigenem Zähler und eigenen Lastgruppen](/img/konfiguration-multilevel-lastmanagement/05.png)

## Minimaler Ladestrom

Für jede Lastgruppe legst du pro Stunde des Tages einen minimalen Ladestrom fest. Er bestimmt, wie viel Strom die Lastgruppe in dieser Stunde höchstens aus dem Netz bezieht.

Liefert die Solaranlage mehr als diesen Wert, steigt der Ladestrom mit dem Überschuss. Das Stromlimit der Äste gilt in jedem Fall und geht dem minimalen Ladestrom vor.

![Ladestrom über den Tag: Netzanteil dunkelgrün, Solaranteil hellgrün](/img/konfiguration-multilevel-lastmanagement/06.png)

Damit löst du drei Aufgaben:

- **Mehr Solarstrom laden:** tiefer Wert am Tag, hoher Wert in der Nacht
- **Lastspitzen reduzieren:** tiefer Wert zur Mittagszeit oder während der Produktionszeiten
- **Lastgruppen bevorzugen:** höherer Wert für die Gruppe, die zuerst laden soll

### Priorität zwischen Lastgruppen

Reicht der Strom nicht für alle, versorgt das MLM zuerst die Lastgruppe mit dem höheren minimalen Ladestrom.

Beispiel: 26 A pro Phase sind verfügbar.

| Lastgruppe | Minimaler Ladestrom | Erhält |
| --- | ---: | ---: |
| B | 20 A | 20 A |
| A | 10 A | 6 A |

## Verhalten bei Internetausfall

Das MLM rechnet in der Cloud. Verliert eine Lastgruppe die Verbindung, fällt sie auf den Wert "Max. Strom (pro Gruppe)" zurück, der auf den Picos eingestellt ist. Die Stationen teilen diesen Strom unter sich auf die aktiven Ladevorgänge auf.

Das MLM nimmt an, dass die Lastgruppe diesen Wert voll bezieht, und zieht ihn vom verfügbaren Strom ab. Alle Lastgruppen mit Verbindung laden mit dem Rest normal weiter.

Darum akzeptiert das MLM nur Lastgruppen mit der Einstellung "Max. Strom (pro Gruppe)". Die Einstellungen "Keine Aktion" und "Minimal Strom" sind nur ohne MLM möglich.

## Lastabwurf

Energieversorger senden ein Signal, wenn Ladestationen ihre Leistung reduzieren müssen (RSE-Signal). Du kannst dieses Signal auf zwei Arten anschliessen.

| | Eingang der Pico | Eingang eines Zählers (über MLM) |
| --- | --- | --- |
| Wirkt auf | eine Lastgruppe | alle Lastgruppen im MLM |
| Verdrahtung | mindestens eine Pico pro Lastgruppe | ein oder zwei Zähler |
| Höhe der Reduktion | fest vorgegeben | im MLM einstellbar |
| Bei Internetausfall | funktioniert weiter | Lastgruppen fallen auf "Max. Strom (pro Gruppe)" zurück |
| Geeignete Geräte | Pico | Telstar 80A, Telstar CT |

Der Nimbus 100A hat keinen digitalen Eingang. Er eignet sich als Referenzzähler, aber nicht für den Lastabwurf.

So richtest du den Lastabwurf ein:

- [Lastabwurf über das MLM](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren#konfiguration-des-lastabwurfs)
- [Lastabwurf über die Eingänge der Pico](/produkte/pico-ladestation#lastabwurf-externe-eingänge)

## Grenzwerte

| Element | Minimum | Maximum |
| --- | ---: | ---: |
| Picos und Referenzzähler zusammen | | 1000 |
| Referenzpunkte (mit Zähler oder virtuell) | 1 | 50 |
| Referenzpunkte in Serie | | 6 |
| Lastgruppen | | 60 |
| Picos pro Lastgruppe | 1 | 200 |

Beispiele für die Auslegung:

- Kleinste Anlage: 1 Abgang mit 1 bis 200 Ladestationen und 1 Referenzpunkt
- Grosse Überbauung mit ZEV: 60 Abgänge mit je 16 Ladestationen und 8 Referenzpunkten
- Öffentlicher Parkplatz: 6 Abgänge mit je 150 Ladestationen und 50 Referenzpunkten
- Öffentlicher Parkplatz: 4 Abgänge mit je 200 Ladestationen und 50 Referenzpunkten

## Webinar

Das Webinar zeigt das Multilevel Lastmanagement in 50 Minuten.

<Video src="YiiACL00jko" title="YouTube Video, Webinaraufzeichnung Release Multilevel Lastmanagement" />

## Nächster Schritt

[MLM Schritt für Schritt einrichten](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren)
