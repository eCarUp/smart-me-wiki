---
title: 'VZEV-Swisseldex (SDAT) Import'
slug: '/schnittstellen/swisseldex-sdat-import'
description: 'Messwerte des Netzbetreibers über Swisseldex (SDAT) für ZEV, vZEV und LEG in smart-me importieren.'
sidebar_label: 'VZEV-Swisseldex (SDAT) Import'
---
<Menueweg>Schnittstellen → Swisseldex-Import</Menueweg>

Diese Schnittstelle gilt für die Schweiz. Der Netzbetreiber liefert die Messwerte seiner Zähler über Swisseldex an smart-me, und smart-me legt sie als Geräte in deinem Account an. So lassen sich ZEV, vZEV und LEG abbilden, ohne eigene Zähler zu installieren.

## Voraussetzung

Du brauchst ein smart-me Professional Abo pro Messpunkt, um den Import zu nutzen.

## Datenexport Energieversorger

Der Energieversorger sendet die Daten an den Swisseldex-Server, anschliessend verarbeitet smart-me sie. Für die Einrichtung beim Energieversorger gelten folgende Angaben zum Empfänger smart-me:

| Angabe | Wert |
| --- | --- |
| Kontakt E-Mail-Adresse | [support@smart-me.com](mailto:support@smart-me.com) |
| Kontakt Telefonnummer | +41 41 511 09 70 |
| Sprache | Deutsch |
| Datenformat | Ebix — smart-me unterstützt für den Import derzeit nur dieses Format |

smart-me ist auf Swisseldex in zwei Rollen registriert. Welche der Energieversorger wählt, hängt davon ab, ob der registrierte Datahub-Partner, der uns die Daten sendet, eine Lizenz hat:

| Rolle | Name | EIC | Wann |
| --- | --- | --- | --- |
| Lieferant | ST\_SMART\_ME | 12X-00000020BN-B | Datahub-Partner hat eine Lizenz |
| Endverbraucher | CO\_SMART\_ME | 12X-00000020BN-B | Datahub-Partner hat keine Lizenz |

Bei der Rolle Endverbraucher muss der registrierte Marktpartner mit der Rolle Verteilnetzbetreiber zusätzlich ein Laufblatt von Swisseldex ausfüllen: [Laufblatt Kommunikationspartner (smart-me, 10.04.2025)](https://drive.google.com/uc?export=download&id=1shPYq-W8ziGMPIbz4d43oensDkoSjLRb)

## Import in den Zielaccount aufsetzen

Beantrage zuerst beim Energieversorger die Freigabe der relevanten Messpunkte. Er stellt sie der smart-me AG auf Swisseldex zur Verfügung und übermittelt jeden Messpunkt mit seiner eindeutigen Messpunkt-ID. Sie besteht aus «CH» und 31 weiteren Zeichen, zum Beispiel `CH637482974368378932BKL7389576492`.

<div className="row">
<div className="col col--7">

1. Logge dich auf [www.smart-me.com](https://www.smart-me.com) in deinen ZEV-, vZEV- oder LEG-Account ein.
2. Öffne den Importbereich über [https://ftp.portal.smart-me.com/](https://ftp.portal.smart-me.com/).
3. Akzeptiere die Zugriffsberechtigungen.
4. Wechsle zum Bereich **Messpunkte**.
5. Wähle **Hinzufügen** und erfasse jeden Messpunkt wie unten beschrieben.

</div>
<div className="col col--5 text--center">

![Bereich Messpunkte im Importportal mit der Schaltfläche Hinzufügen](/img/schnittstellen-swisseldex-sdat-import/01.png)

</div>
</div>

Sobald die ersten Daten eines Messpunkts importiert sind, erscheint er unter [Konfiguration → Zähler und Ordner](/konfiguration/ordnerkonfiguration) und kann der Ordnerstruktur hinzugefügt werden.

## Messpunkt erfassen

<div className="row">
<div className="col col--7">

| Feld | Bedeutung |
| --- | --- |
| **Name** | Pflichtfeld. Unter diesem Namen erscheint das Gerät in smart-me. |
| **Messpunkt-ID 1** | Pflichtfeld. Die Messpunkt-ID des Energieversorgers. |
| **Messpunkt-ID 2** | Optional. Nur nötig, wenn Bezug und Produktion unter getrennten Messpunkt-IDs geliefert werden. |
| **Typ** | **ZEV/vZEV** (Standard) oder **LEG** — siehe unten. |

</div>
<div className="col col--5 text--center">

![Dialog zum Erfassen eines Messpunkts mit Name, zwei Messpunkt-IDs und der Wahl zwischen ZEV/vZEV und LEG](/img/schnittstellen-swisseldex-sdat-import/02.png)

</div>
</div>

### Zwei Messpunkt-IDs für einen Zähler

Manche Energieversorger liefern Bezug und Produktion eines Zählers unter zwei getrennten Messpunkt-IDs. Trage in diesem Fall beide im selben Messpunkt ein. smart-me fasst sie zu **einem** Gerät zusammen, das Bezug und Produktion gemeinsam zeigt — so wie bei einem selbst installierten Zähler.

### Typ: ZEV/vZEV oder LEG

Der Typ legt fest, wofür die gelieferten Daten stehen:

| Typ | Was smart-me anzeigt |
| --- | --- |
| **ZEV/vZEV** | Gesamtbezug und Gesamteinspeisung des Zählers. Das ist die Vorgabe. |
| **LEG** | Die Produktion, die in die LEG geht, oder der Bezug aus der LEG. |

Die Unterstützung für LEG-Dateien im Ebix-Format ist eine Grundfunktion: Die Werte werden in der smart-me Cloud angezeigt.

### Gerätename in smart-me

smart-me hängt den Typ an den Namen an: Aus dem Namen «Wohnung 3» wird das Gerät **Wohnung 3 (ZEV/vZEV)** oder **Wohnung 3 (LEG)**. Bereits bestehende Messpunkte behalten ihren bisherigen Namen und erhalten nur den Zusatz.

## Funktionsweise der Datenverarbeitung und Datenersatz

### Datenupload und Tarifberechnung

Die Daten aus Swisseldex werden automatisch importiert, sobald sie verfügbar sind, und dem passenden Messpunkt (Gerät) zugeordnet.

Die virtuellen Tarife eines ZEV oder vZEV werden automatisch berechnet, sobald für alle relevanten Messpunkte Daten vorliegen.

### Werteersatz

Um fehlerhafte Daten zu ersetzen, lädt der Energieversorger das Importfile über Swisseldex erneut hoch. smart-me importiert die Daten automatisch und überschreibt die alten Werte.

Berechne danach die virtuellen Tarife ab dem Ersatzdatum neu.

## Häufige Fragen

<details id="messpunkt-already-exists">
<summary>Der Messpunkt lässt sich nicht verbinden («already exists»)</summary>

Er ist noch mit einem anderen Konto verbunden. Lösche die Verbindung zuerst dort.

</details>

<details id="importierter-zaehler-offline">
<summary>Warum wird der importierte Zähler als offline angezeigt?</summary>

Das ist normal. Der Energieversorger sendet die Daten nur einmal täglich, der letzte Wert stammt meist vom Vortag.

</details>
