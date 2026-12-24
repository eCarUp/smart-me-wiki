---
title: 'Konfiguration Multilevel Lastmanagement'
slug: '/konfiguration/multilevel-lastmanagement/mlm-konfigurieren'
description: 'Multilevel Lastmanagement (MLM) in sechs Schritten einrichten, aktivieren und den Lastabwurf konfigurieren.'
sidebar_label: 'Konfiguration Multilevel Lastmanagement'
---
<Menueweg>Automation → Lastmanagement</Menueweg>

Mit dieser Anleitung richtest du ein Multilevel Lastmanagement (MLM) in sechs Schritten ein. Wie das MLM arbeitet, liest du auf der Seite [Multilevel Lastmanagement: Theorie](/konfiguration/multilevel-lastmanagement).

## Voraussetzungen

Prüfe diese Punkte, bevor du beginnst. Fehlt einer davon, lässt sich das MLM nicht aktivieren oder arbeitet falsch.

- Jede Pico hat die Firmware 0.0.25 oder höher: [Firmware Update](/konfiguration/firmware-update)
- Jede Pico gehört zu einer Lastgruppe: [Lastgruppe erstellen](/konfiguration/inbetriebnahme/pico-konfiguration#statisches-lastmanagement-stationsgruppe)
- Jede Lastgruppe steht beim Verbindungsausfall auf "Max. Strom (pro Gruppe)". Du findest die Einstellung in der Konfiguration der Pico unter "Lastmanagement (Level 1)".
- Alle Wenn/Dann-Regelungen mit Picos sind gelöscht. Sie senden sonst Befehle, die dem MLM widersprechen.
- Als Referenzzähler ist ein [Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) oder [Nimbus 100A](/produkte/nimbus-100a) eingebaut.
- Alle Picos und Referenzzähler sind online.

![Lastgruppe einer Pico mit der Aktion "Max. Strom (pro Gruppe)" beim Verbindungsausfall](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/06.png)

Halte zudem die Absicherung in Ampere pro Phase bereit: für den Hausanschluss oder Arealanschluss, für jeden Abgang und für jede Lastgruppe.

## MLM einrichten

### Schritt 1: Lastmanagement öffnen

Öffne im Portal "Automation" und dann "Lastmanagement".

### Schritt 2: Stamm einrichten

Der Stamm ist der Hausanschluss oder der Arealanschluss.

1. Wähle den Stamm aus. Es öffnet sich die Astkonfiguration.
2. Gib einen Namen ein. Ohne Namen lässt sich das MLM nicht speichern.
3. Trage unter "Ast Stromlimit setzen" die Absicherung in Ampere pro Phase ein.
4. Entscheide anhand der Tabelle, ob du "Nicht gemessene Lasten vorhanden" aktivierst.
5. Hast du die Option aktiviert, wähle den Referenz-Zähler, der an diesem Punkt misst.

| Was hängt an diesem Punkt? | Nicht gemessene Lasten |
| --- | --- |
| Wohnungen, Wärmepumpe, Beleuchtung, Solaranlage oder Batterie ohne eigenen Ast | aktivieren und Referenz-Zähler wählen |
| nur Lastgruppen oder Äste mit eigenem Referenz-Zähler | ausgeschaltet lassen |

![Astkonfiguration mit Name, Stromlimit, Solarstrom Optimierung und Referenz-Zähler](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/16.png)

### Schritt 3: Äste hinzufügen

Lege für jeden Abgang mit eigener Absicherung einen Ast an, zum Beispiel für den E-Mobilitätsabgang. Hängen die Lastgruppen direkt am Hausanschluss, überspringst du diesen Schritt.

1. Wähle den Stamm oder den Ast, von dem der Abgang abzweigt.
2. Klicke auf "Ast hinzufügen".
3. Stelle Name, Stromlimit und "Nicht gemessene Lasten vorhanden" ein wie in Schritt 2.

![Lastmanagement-Baum mit der Schaltfläche zum Hinzufügen eines Astes](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/04.png)

### Schritt 4: Lastgruppen zuweisen

Rechts siehst du unter "Nicht zugewiesene Gruppen" alle Lastgruppen, die noch frei sind. Ziehe jede Lastgruppe per Drag & Drop auf den Ast, an dem sie angeschlossen ist.

Fehlt eine Lastgruppe in der Liste, prüfe ihre Einstellung beim Verbindungsausfall. Sie muss auf "Max. Strom (pro Gruppe)" stehen.

![Liste der nicht zugewiesenen Lastgruppen](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/05.png)

### Schritt 5: Ladestrom und Solaroptimierung einstellen

Wähle eine Lastgruppe aus. In der Gruppenkonfiguration stellst du unter "Zeitlicher Minimaler Ladestrom" für jede Stunde ein, wie viel Strom die Lastgruppe höchstens aus dem Netz bezieht.

**Ohne Solaroptimierung:** Setze alle Stunden auf die Absicherung der Lastgruppe.

**Mit Solaroptimierung:**

1. Aktiviere "Solarstrom Optimierung" auf dem Stamm oder auf den Hausanschlüssen, aber nie auf zwei Ebenen übereinander. Auf dem Stamm teilt das ganze Areal den Überschuss. Auf den Hausanschlüssen bleibt er im jeweiligen Haus.
2. Senke den minimalen Ladestrom der Lastgruppen für die Stunden mit Sonne. Lässt du ihn auf dem Maximum, laden die Stationen mit Netzstrom und die Solaroptimierung bleibt ohne Wirkung.

Mit 0 A laden die Stationen in dieser Stunde nur mit Solarüberschuss.

![Gruppenkonfiguration mit 15 A am Tag und 63 A in der Nacht](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/08.png)

### Schritt 6: Aktivieren und speichern

1. Klicke oben auf das Zahnrad.
2. Setze den "Baum-Modus" auf aktiv.
3. Speichere die Änderungen.

Deine Änderungen sind erst gespeichert, wenn die Aktivierung geklappt hat. Ist der Baum-Modus nicht aktiv, erhalten die Lastgruppen nur den Strom, der für den Internetausfall eingestellt ist.

![Menü hinter dem Zahnrad mit dem Baum-Modus](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/14.png)

## Aktivierung schlägt fehl

Prüfe diese Punkte der Reihe nach:

1. Sind alle Picos und Referenzzähler online?
2. Steht jede Lastgruppe beim Verbindungsausfall auf "Max. Strom (pro Gruppe)"?
3. Hat jede Pico die Firmware 0.0.25 oder höher?
4. Haben der Stamm und alle Äste einen Namen?

Die einzelnen Meldungen erklärt die Seite [Multilevel Lastmanagement Fehlermeldung](/stoerungsbehebung/multilevel-lastmanagement-fehlermeldung).

## Konfiguration des Lastabwurfs

Diesen Teil brauchst du nur, wenn dein Energieversorger ein Signal für den Lastabwurf vorgibt. Das MLM reduziert dann die Ladeleistung aller Lastgruppen.

Beachte vorher:

- Es braucht einen Telstar 80A oder Telstar CT in der Nähe des Signals. Der Nimbus 100A hat keinen digitalen Eingang.
- Die Funktion braucht eine Internetverbindung. Bei einem Ausfall gilt der Wert "Max. Strom (pro Gruppe)".
- Signale, die direkt an einer Pico verdrahtet sind, übersteuert das MLM nicht.

### Lastabwurf einrichten

1. Verdrahte das Signal auf den Eingang E1 des Zählers. Gibt es zwei Signale, verdrahte das zweite auf E1 eines zweiten Zählers.
2. Stelle in den Zählereinstellungen E1 auf "Digitaler Eingang": [Beschaltung und Konfiguration Zählereingänge](/schnittstellen/ein-und-ausgaenge)
3. Klicke im MLM auf das Zahnrad und öffne den Lastabwurf.
4. Aktiviere den Lastabwurf und wähle einen oder zwei Zähler.
5. Stelle die Signalinterpretation ein.
6. Stelle die Reduktion in Prozent nach den Angaben deines Energieversorgers ein.
7. Bestätige die Einstellungen und speichere das MLM.

<div className="row">
<div className="col col--7 bild--mitte">

![Menü hinter dem Zahnrad mit dem Eintrag für den Lastabwurf](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/12.png)

</div>
<div className="col col--5 bild--mitte">

![Einstellungen des Lastabwurfs mit einem Zählereingang und 90 Prozent Reduktion](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/13.png)

</div>
</div>

### Signalinterpretation

| Bei Lastabwurf | Einstellung |
| --- | --- |
| Der Energieversorger entfernt die Spannung (230 V → 0 V) | Low-Aktiv |
| Der Energieversorger legt Spannung an (0 V → 230 V) | High-Aktiv |

### Stufen der Reduktion

Mit einem Signal gibt es zwei Zustände: keine Reduktion oder eine Reduktion von 10 bis 100 %.

Mit zwei Signalen gibt es bis zu vier Zustände. Ein Beispiel:

| Aktives Signal | Reduktion |
| --- | ---: |
| keines | 0 % |
| nur Zähler 2 | 10 % |
| nur Zähler 1 | 50 % |
| beide | 100 % |

Die beiden mittleren Werte sind frei wählbar. Gibst du beiden denselben Wert, erhältst du drei Stufen.

### Werte für § 14a EnWG in Deutschland

Diese Reduktion entspricht der zugesicherten Minimalleistung von 4200 W pro Gerät:

| Anlage | Reduktion |
| --- | ---: |
| 22 kW | 82 % |
| 11 kW | 73 % |

## MLM ändern, deaktivieren oder löschen

### Ast verschieben oder löschen

Äste und Lastgruppen verschiebst du per Drag & Drop. Löschst du einen Ast, löschst du auch alle Äste darunter. Willst du diese behalten, ziehe sie vorher an einen anderen Ast.

### Lastgruppe entfernen

Entferne eine Lastgruppe immer zuerst aus dem MLM und lösche sie danach auf den Picos. In der umgekehrten Reihenfolge wird das MLM ungültig und du musst es neu konfigurieren.

### MLM deaktivieren

Setze den "Baum-Modus" auf inaktiv und speichere. Das MLM verteilt dann keinen Strom mehr. Jede Lastgruppe lädt mit dem Wert, der für den Internetausfall eingestellt ist. Du aktivierst das MLM jederzeit wieder.

### MLM löschen

Klicke auf das Zahnrad und wähle den Eintrag zum Löschen des Baums. Das entfernt den ganzen Baum und lässt sich nicht rückgängig machen.

![Menü hinter dem Zahnrad mit dem Eintrag zum Löschen des Baums](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/10.png)

## Beispiel: Haus mit Solaranlage und Garage

Ein Haus mit 100 A Anschluss hat eine Solaranlage und einen E-Mobilitätsabgang mit 63 A. Am Abgang hängt auch die Garagenbeleuchtung.

<div className="row">
<div className="col col--3 bild--mitte">

![Baum mit Hausanschluss, E-Mobilitätsabgang und einer Lastgruppe](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/17.png)

</div>
<div className="col col--9">

| | Stamm: Hausanschluss | Ast: E-Mobilitätsabgang |
| --- | --- | --- |
| Stromlimit | 100 A | 63 A |
| Solarstrom Optimierung | an | aus |
| Nicht gemessene Lasten | an | an |
| Grund | Wohnungen und Solaranlage | Garagenbeleuchtung |
| Referenz-Zähler | Telstar 80A am Hausanschluss | Telstar 80A am Abgang |

</div>
</div>

Damit die Solaroptimierung wirkt, ist der minimale Ladestrom der Lastgruppe am Tag reduziert:

| Zeit | Minimaler Ladestrom | Wirkung |
| --- | ---: | --- |
| 07:00 bis 18:00 | 15 A | wenig Netzbezug, dazu Solarüberschuss |
| 12:00 bis 13:00 | 0 A | nur Solarüberschuss, glättet die Mittagsspitze |
| 18:00 bis 22:00 | 30 A | rund halbe Leistung |
| 22:00 bis 07:00 | 63 A | volle Leistung, zum Beispiel im Niedertarif |

![Gruppenkonfiguration der Lastgruppe mit den Stundenwerten aus der Tabelle](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/20.png)

## Beispiel: Areal mit drei Häusern

Ein ZEV-Areal hat drei Häuser mit je einer Tiefgarage. Zwei Häuser haben eine Solaranlage. Die Solaroptimierung liegt auf dem Areal, damit auch das dritte Haus Solarstrom erhält.

![Baum mit Arealanschluss, drei Hausanschlüssen, drei E-Mobilitätsabgängen und sieben Lastgruppen](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/21.png)

| | Stamm: Areal | Ast: Hausanschluss HAK TG1 | Ast: E-Mobilitätsabgang TG1 |
| --- | --- | --- | --- |
| Stromlimit | 300 A | 180 A | 63 A |
| Solarstrom Optimierung | an | aus | aus |
| Nicht gemessene Lasten | aus | an | an |
| Grund | alle Häuser sind gemessen | Wohnungen, Heizung, Beleuchtung, Solaranlage | Garagenbeleuchtung und Lüftung |
| Referenz-Zähler | keiner (virtuell) | Zähler am Hausanschluss | Zähler am Abgang |

Die Häuser 2 und 3 sind gleich aufgebaut.

In der Tiefgarage 1 gibt es zwei Lastgruppen mit unterschiedlicher Priorität:

| | Besucherparkplätze | Mieterparkplätze |
| --- | --- | --- |
| Absicherung | 63 A | 32 A |
| Ziel | immer viel Strom, hohe Priorität | am Tag vor allem Solarstrom |
| Minimaler Ladestrom am Tag | 63 A | 16 A |
| Minimaler Ladestrom 12:00 bis 13:00 | 23 A | 0 A |
| Minimaler Ladestrom in der Nacht | 63 A | 32 A |

<div className="row">
<div className="col col--6 bild--mitte">

![Gruppenkonfiguration der Besucherparkplätze](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/29.png)

</div>
<div className="col col--6 bild--mitte">

![Gruppenkonfiguration der Mieterparkplätze](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/31.png)

</div>
</div>

Die vier Lastgruppen in der Tiefgarage 3 sind ähnlich eingestellt wie die Mieterparkplätze. Jede Lastgruppe darf eigene Werte haben, auch für den Internetausfall.
