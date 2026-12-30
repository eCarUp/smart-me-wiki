---
title: 'Auto Export'
slug: '/schnittstellen/auto-export'
description: 'smart-me lets you export measurement data automatically to another system.'
sidebar_label: 'Auto Export'
---
<Menueweg>Integrations → Auto export</Menueweg>

smart-me lets you export measurement data automatically to another system.

### Requirements

To use Auto Export, you need a smart-me Professional licence.

![Auto Export – Figure 1](/img/schnittstellen-auto-export/01.png)

## Functions for gold partners

If an account is assigned to a gold partner, the user sees the "Upload types" (Upload Arten) and "Export formats" (Export Formate) already defined by the gold partner in addition to their own "Upload types" (Upload Arten) and "Export formats" (Export Formate). This means that the FTP settings, for example, only have to be configured in the partner account and are neither visible to nor editable by the normal user. 

To make them easier to identify, the inherited settings are highlighted in blue.

![Auto Export – Figure 2](/img/schnittstellen-auto-export/02.jpg)

We recommend using only the gold partner's settings. If each account has its own "Upload type" (Upload Art), a changed FTP password, for example, has to be updated in each account individually.

To switch over existing accounts:

1.  In the partner account, check the "Upload type" (Upload Art) and give it a unique name, e.g. with the suffix "Goldpartner".

2.  In the individual accounts, under "Assignment" (Zuordnung), select the gold partner's "Upload type" (Upload Art) highlighted in blue for all measuring points.

3.  Then delete the accounts' own "Upload type" (Upload Art).

You can proceed in the same way for the "Export format" (Export Format).

## Bulk change (trigger export again)

You can use a bulk change to trigger exports again for several devices at the same time.

How the date entry works:

For the change, you must enter the date of the last successful export. The system automatically calculates the next period from there.

Example (daily export):

- You enter the date 03.02.2026.

- The system assumes: the export on 03.02.2026 was OK.

- The system now starts the export for 04.02.2026 (content: data from 03.02.2026 from 00:00 to 23:59).

Note the processing time: regenerating export files takes time. As a guide, allow approx. 45 minutes per individual file.

- Daily export: a whole month (30 days = 30 files) takes about 22 hours.

- Weekly export: a whole month (4 weeks = 4 files) takes about 3 hours.

![Auto Export – Figure 3](/img/schnittstellen-auto-export/03.png)

## Bulk change (replace measuring point ID)

You can use the bulk change to replace existing measuring point IDs with new ones quickly and without errors.

Procedure:

- Create a simple CSV file.

- Each line represents one measuring point.

- The file must contain the old and the new name of the measuring point ID, separated by a semicolon (;). Example: Alte\_ID\_123;Neue\_ID\_456

- Upload the CSV file. The IDs are overwritten directly in the system.


Note: If a measuring point is not listed in the CSV file, it is not changed. This makes it easy to carry out a partial replacement only (e.g. only 5 of 50 measuring points in an account).

![Auto Export – Figure 4](/img/schnittstellen-auto-export/04.png)

## Upload type

<div className="row">
<div className="col col--5">

The upload type defines how the data is to be uploaded to the external system. The following types are currently supported:

FTP: FTP upload (unencrypted)

FTPs: Encrypted FTP upload

- The port can be specified explicitly with a : e.g. ftp.example.com:990

sFTP (with username and password): Encrypted FTP upload.

- Username and password

sFTP (with key file): Encrypted FTP upload. A key file is used instead of a password.

- Example of creating an sFTP key file with openssl

- openssl genrsa -out key.pem 2048

- openssl rsa -in key.pem -DES-EDE3-CBC -traditional -out enc\_key.pem

- Example: [enc\_key.pem](https://drive.google.com/file/d/19ChMy3gsfkBAD14A8Oe0i0lPFXmIGc77/view?usp=sharing)

Note: The password must not contain the following characters (&lt;, >, =)

</div>
<div className="col col--7 bild--mitte">

![Auto Export – Figure 5](/img/schnittstellen-auto-export/05.jpg)

</div>
</div>

## Export format

The export format defines the file format for the export. The following formats are currently supported:

CSV: The format is defined (CSV), but the content is not standardised.

- Basic export to the CSV format. The export of meter values is defined using OBIS codes. For details, see the section below.

IS-E: Export to an innosolv energy system from Innosolv AG

- Meter reading

- Virtual meter reading (if calculated in smart-me and the folder is selected)

IS-E Vorschub / IS-E feed: Export to an innosolv energy system from Innosolv AG

- Consumption

- Virtual consumption (if calculated in smart-me and the folder is selected)

IS-E peak export

- Shows peak power.

- Note: 1) In the assignment, select a folder with virtual tariffs and 2) in the assignment, under measured values to be exported, select "Virtual tariffs (IS-E only)" (Virtuelle Tarife (nur IS-E)) 3) In the export format, specify the virtual tariff numbers (Export Tariffs (peak)) that exist in smart-me Billing.

IS-E Zeitreihen / IS-E Load profile: Export to an innosolv energy system from Innosolv AG

- Time series module (consumption 15 minutes)

    - Only basic data (1 / 0)

        - 1 kWh only

        - 0 kWh and kvar

        - empty kWh and kvar

mscons 2.2e: mscons (Metered Services Consumption report message) in version 2.2e.

Note: Please use this format for encontrol.

- Consumption

mscons 2.4a: mscons (Metered Services Consumption report message) in version 2.4a

- Consumption

![Auto Export – Figure 6](/img/schnittstellen-auto-export/06.jpg)

### Reactive energy with is-e load profile

<div className="row">
<div className="col col--4">

Set "Only basic data" to 0 to export the reactive energy

</div>
<div className="col col--8 bild--mitte">

![Auto Export – Figure 7](/img/schnittstellen-auto-export/07.jpg)

</div>
</div>

## Assignment

The automatic export consists of various configurations:

Measuring point ID (Messpunkt ID): Defines the ID to be assigned to this measuring point. This ID is used in the mscons export format, for example.

Meter or folder (Zähler oder Ordner): The meter or folder to be exported.

Export format (Export Format): Defines the format that can be used for the export. The export format is defined under the menu item "Export format" (Export Format).

Upload type (Upload Art): Specifies how the data is to be uploaded to the external system. The upload type is defined under the menu item "Upload type" (Upload Art).

Export interval (Export Intervall): Specifies the interval at which the data is to be exported.

Export trigger (Export Auslöser): Defines what triggers the export.

- "When all MEASUREMENT DATA is available" (Wenn alle MESSDATEN vorhanden sind) triggers as soon as all data is available. If the data is never complete (e.g. because the start value was before the installation), it will never trigger.

-  "12h after the end date" (12h nach dem Enddatum) triggers 12 hours later, regardless of whether all data is available or not.

- Note: Auto Export starts between 0:00 and 1:00 and can take up to 3h.


Start date of next export (Start Datum nächster Export): The start date for the next export of the data. If the date is in the past, all data up to the current date is exported.

To resend individual days, set this date to a date in the past. For many devices at the same time, use the [bulk change](#bulk-change-trigger-export-again). There you enter the date of the last successful export instead.

Sending by e-mail is not possible. For individual evaluations, create a report as a CSV.

Measured values to be exported (Zu exportierende Messwerte): If you select a folder with virtual tariffs, you can choose whether you want to export the normal measured values or the virtual tariffs.

![Auto Export – Figure 8](/img/schnittstellen-auto-export/08.png)

### Exporting virtual tariffs

If you have set up virtual tariffs in smart-me Billing, you can export them to IS-E. 

Setup

1.  Create the virtual tariffs in smart-me Billing.  Make sure that you set the tariff number of the virtual tariff correctly. It is encoded as the "tariff" in the OBIS code during export. Example: tariff number 3 results in OBIS: (IS-E meter readings) 1-5:1.8.3 (1-5:1.8.&lt;tariff number>), (IS-E feed) 1-5:1.9.3 (1-5:1.9.&lt;tariff number>)

2.  In "Auto export" (Auto Export), under "Assignment" (Zuordnung), select the folder with the virtual tariffs and, under "Measured values to be exported" (Zu exportierende Messwerte), select "Virtual tariffs" (Virtuelle Tarife). 


![Auto Export – Figure 9](/img/schnittstellen-auto-export/09.png)

## Test files

- [mscons 2.2e](https://drive.google.com/file/d/1CJXQ4KrJJd38OFJux7knypvHLiCxJnM0/view?usp=sharing) 

- [IS-E](https://drive.google.com/file/d/1CL8Hamaco2NqkivEQ-jsaTcfyzeGfofX/view?usp=sharing)

- [ISE-Load profile](https://drive.google.com/file/d/1CeIbKSYTFt6OgOmuujFGEvP1s68OjA5h/view?usp=sharing)

- [csv](https://drive.google.com/file/d/1sPDUHu82A8agZ1vW9XXP7htphXfELqXb/view?usp=sharing): The CSV file can be configured individually. The test file was generated with the configuration  «1-0:1.8.0\*255;1-0:1.8.1\*255;1-0:1.8.2\*255;1-0:2.8.0\*255;1-0:2.8.1\*255;1-0:2.8.2\*255;».

- [IS-E Peak export](https://drive.google.com/file/d/1isUBF_2xUpr6h8AeRtkupJvFkuMMSJM4/view?usp=sharing) 


OBIS codes

OBIS codes are used to describe a (meter) value. 

[OBIS codes (Excel)](https://drive.google.com/open?id=1eTs4ZXD9AUagGxNEQSof0IWHkZg54nsK6SyHp4ygDSc&authuser=0)

Tip for decoding: On this [website](https://www.kbr.de/de/obis-kennzeichen/obis-kennzeichen#obis-kennzeichensystem) you can read about how the coding system works. If you click on a medium there, you can see what each digit of the code stands for. 

![Auto Export – Figure 10](/img/schnittstellen-auto-export/10.png)

The csv test file was exported with the above configuration.

## Supported OBIS codes

OBIS codes are used to describe a (meter) value: [OBIS codes (Excel)](https://drive.google.com/open?id=1eTs4ZXD9AUagGxNEQSof0IWHkZg54nsK6SyHp4ygDSc&authuser=0)

Tip for decoding: On this [website](https://www.kbr.de/de/obis-kennzeichen/obis-kennzeichen#obis-kennzeichensystem) you can read about how the coding system works. If you click on a medium there, you can see what each digit of the code stands for. 

### OBIS code IS-E

1-1:1.8.0: Active Energy Total Import

1-1:1.8.1:  Active Energy Tariff 1 Import

1-1:1.8.2:  Active Energy Tariff 2 Import

1-1:2.8.0:  Active Energy Total Export

1-1:2.8.1:  Active Energy Tariff 1 Export

1-1:2.8.2:  Active Energy Tariff 2 Export

1-1:5.8.0:  Reactive Energy Q1

1-1:6.8.0:  Reactive Energy Q2

1-1:7.8.0:  Reactive Energy Q3

1-1:8.8.0:  Reactive Energy Q4

5-1:1.0.0: Cold (energy)

6-1:1.0.0: Heat (energy)

8-1:1.0.0: Cold water (m3)

9-1:1.0.0: Hot water (m3)

### OBIS code mscons

1-1:1.29.0\*255: Active Energy Total Import (load profile)

1-1:2.29.0\*255:  Active Energy Total Export (load profile)

1-1:5.29.0\*255:  Reactive Energy Q1 (load profile)

1-1:6.29.0\*255:  Reactive Energy Q2 (load profile)

1-1:7.29.0\*255:  Reactive Energy Q3 (load profile)

1-1:8.29.0\*255:  Reactive Energy Q4 (load profile)

5-1:1.29.0\*255: Cold (load profile)

6-1:1.29.0\*255: Heat (load profile)

8-1:1.29.0\*255: Cold water (load profile)

9-1:1.29.0\*255: Hot water (load profile)

### OBIS code CSV

1-0:1.8.0\*255: Active Energy Total Import

1-0:1.8.1\*255: Active Energy Tariff 1 Import

1-0:1.8.2\*255: Active Energy Tariff 2 Import

1-0:2.8.0\*255: Active Energy Total Export

1-0:2.8.1\*255: Active Energy Tariff 1 Export

1-0:2.8.2\*255: Active Energy Tariff 2 Export

1-1:5.8.0\*255: Reactive Energy Q1

1-1:6.8.0\*255: Reactive Energy Q2

1-1:7.8.0\*255: Reactive Energy Q3

1-1:8.8.0\*255: Reactive Energy Q4

6-0:1.0.0\*255: Heat Energy

5-0:1.0.0\*255: Cold Energy

8-0:1.0.0\*255: Cold Water Volume

9-0:1.0.0\*255: Hot Water Volume
