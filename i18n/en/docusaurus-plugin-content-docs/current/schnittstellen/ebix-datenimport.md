---
title: 'Ebix Data Import'
slug: '/schnittstellen/ebix-datenimport'
description: 'smart-me offers automatic data import using the Ebix format'
sidebar_label: 'Ebix Data Import'
---
smart-me offers automatic data import using the Ebix format

### Requirements

Only smart-me Gold Partners can use the automatic data import. Further information on this licence model is available from our sales team on request.

## Ebix (SDAT)

The XML files (Ebix) for standardized data exchange in the electricity market can be imported into smart-me.

### Supported schemas

- ValidatedMeteredData\_1p1.xsd

- ValidatedMeteredData\_1p2.xsd

- ValidatedMeteredData\_1p3.xsd

- ValidatedMeteredData\_1p4.xsd

- ValidatedMeteredData\_1p5.xsd

- ValidatedMeteredData\_1p6.xsd

The import works in the same way if the energy supplier delivers the files via Swisseldex, see [Swisseldex SDAT data import](/schnittstellen/swisseldex-sdat-import).

### Supported content

Only metered values (message type `ValidatedMeteredData`) are imported. Other Ebix messages, for example master data, aggregates or requests, are not processed.

| Feature | Supported |
| --- | --- |
| Metering point type | Consumption, production, exchange (consumption/feed-in) |
| Active energy (EAN 8716867000030) | Consumption (OBIS 1-1:1.29.0) or feed-in (OBIS 1-1:2.29.0) |
| Reactive energy (EAN 8716867000047, 8716867000139, 8716867000146) | Inductive (OBIS 1-1:3.29.0) or capacitive (OBIS 1-1:4.29.0), depending on direction |
| Units | kWh, MWh, GWh, kvarh |
| Time resolution | Seconds, minutes, days (typically: 15 minutes) |

Metered values with other energy products are not imported.

### File format

The files can be uploaded as XML, as a ZIP archive (`.xml.zip`) or as a zipped GZIP file (`.xml.gz.zip`). CSV files cannot be imported. Ask the energy supplier for Ebix files in XML format.

### Data upload

The files can be uploaded to the smart-me FTP servers via FTP or via FTPS (TLS):

Server: ftp.smart-me.com

Path: /Ebix/

Username: "Email of a sub-account of the partner"

Password: "The corresponding password"

The file size for the import is limited to 50 megabytes.

### Assignment to a user account

As soon as Ebix files have been uploaded to the servers by a user of the partner, the metering point ID is visible under "Setup->Partner->Data Import" (Konfiguration->Partner->Daten Import):

![Ebix Data Import – Figure 1](/img/schnittstellen-ebix-datenimport/01.jpg)

The metering point can be assigned to another user by clicking on edit (editieren):

![Ebix Data Import – Figure 2](/img/schnittstellen-ebix-datenimport/02.jpg)
