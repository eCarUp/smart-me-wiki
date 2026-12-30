---
title: 'Ebix Datenimport'
slug: '/schnittstellen/ebix-datenimport'
description: 'smart-me bietet die Möglichkeit eines automatischen Datenimports mit dem Ebix Format'
sidebar_label: 'Ebix Datenimport'
---
smart-me bietet die Möglichkeit eines automatischen Datenimports mit dem Ebix Format

### Voraussetzungen

Nur smart-me Goldpartner können den automatischen Datenimport nutzen. Weitere Infos zu diesem Lizenzmodell können über den Verkauf verlangt werden.

## Ebix (SDAT)

Die XML Dateien (Ebix) für den standardisierten Datenaustausch für den Strommarkt können in smart-me importiert werden.

### Unterstützte Schemas

- ValidatedMeteredData\_1p1.xsd

- ValidatedMeteredData\_1p2.xsd

- ValidatedMeteredData\_1p3.xsd

- ValidatedMeteredData\_1p4.xsd

- ValidatedMeteredData\_1p5.xsd

- ValidatedMeteredData\_1p6.xsd

Der Import funktioniert gleich, wenn der Energieversorger die Dateien über Swisseldex liefert, siehe [VZEV-Swisseldex (SDAT) Import](/schnittstellen/swisseldex-sdat-import).

### Unterstützte Inhalte

Importiert werden ausschliesslich Messwerte (Nachrichtentyp `ValidatedMeteredData`). Andere Ebix Nachrichten, zum Beispiel Stammdaten, Aggregate oder Anfragen, werden nicht verarbeitet.

| Merkmal | Unterstützt |
| --- | --- |
| Messpunkt-Typ | Verbrauch, Produktion, Austausch (Bezug/Einspeisung) |
| Wirkenergie (EAN 8716867000030) | Bezug (OBIS 1-1:1.29.0) bzw. Einspeisung (OBIS 1-1:2.29.0) |
| Blindenergie (EAN 8716867000047, 8716867000139, 8716867000146) | Induktiv (OBIS 1-1:3.29.0) bzw. kapazitiv (OBIS 1-1:4.29.0), je nach Richtung |
| Einheiten | kWh, MWh, GWh, kvarh |
| Zeitliche Auflösung | Sekunden, Minuten, Tage (üblich: 15 Minuten) |

Messwerte mit anderen Energieprodukten werden nicht importiert.

### Dateiformat

Die Dateien können als XML, als ZIP-Archiv (`.xml.zip`) oder als gezippte GZIP-Datei (`.xml.gz.zip`) hochgeladen werden. CSV-Dateien können nicht importiert werden. Verlange beim Energieversorger Ebix-Dateien im XML-Format.

### Daten Upload

Die Dateien können per FTP oder per FTPS (TLS) auf die smart-me FTP Server geladen werden:

Server: ftp.smart-me.com

Pfad: /Ebix/

Benutzername: "Email eines Unteraccounts des Partners"

Passwort: "Das zugehörige Passwort"

Die Dateigrösse für den Import ist auf 50 Megabyte beschränkt.

### Zuordnung zu einem Benutzeraccount

Sobald Ebix Dateien von einem Benutzer des Partners auf die Server geladen wurden, ist die Messpunkt ID unter "Konfiguration->Partner->Daten Import" ersichtlich:

![Ebix Datenimport – Abbildung 1](/img/schnittstellen-ebix-datenimport/01.jpg)

Der Messpunkt kann durch einen Klick auf editieren einem anderen Benutzer zugeordnet werden:

![Ebix Datenimport – Abbildung 2](/img/schnittstellen-ebix-datenimport/02.jpg)
