---
title: 'Folder and Meter Configuration'
slug: '/konfiguration/ordnerkonfiguration'
description: 'Video guide: creating folders and assigning meters'
sidebar_label: 'Folder configuration'
naechste_schritte: [konfiguration/ordnerkonfiguration/nur-strom, konfiguration/ordnerkonfiguration/strom-und-eine-heizung, konfiguration/ordnerkonfiguration/strom-und-mehrere-heizungen, konfiguration/ordnerkonfiguration/mieterstrom-standard, konfiguration/ordnerkonfiguration/mieterstrom-nicht-teilnehmer]
---
<Menueweg>Setup → Meters and folders</Menueweg>

<div className="row">
<div className="col col--6">

## Node functions

![Folder and Meter Configuration – Figure 2](/img/konfiguration-ordnerkonfiguration/02.png)

### Add node:

Adds a node with a name and a freely selectable symbol.

The name affects the order in which the node is displayed in the tree. 

1.  Sorted by number

2.  Sorted alphabetically


### Edit folder node 

Allows changes to the node name, symbol and subordination.

</div>
<div className="col col--6 text--center">

<Embed src="https://player.vimeo.com/video/661999827" aspect="1.291" title="Folder configuration" />
Video guide: creating folders and assigning meters

</div>
</div>

### Edit meter node

Name (Name):  Define the name of the meter.
Description (Beschreibung):
Optionally add a description for the meter.
Value correction (Wert Korrektur): 
Corrects the measured value of the meter in the cloud. (Position calculations)
Parent folder value correction (Überordner Wert Korrektur):
Defines as a percentage how much of the measured value is to be summed in the parent folder.
Meter active (Zähler aktiv):
Activate or deactivate a meter to save licenses. Deactivated meters no longer show any data. Further information on deactivated meters can be found in our FAQ under [How do I deactivate my meter?](/faq#wie-deaktiviere-ich-meinen-zähler)

To activate or deactivate several meters at the same time, you can move them into a folder under **Setup → Meters and folders** (Konfiguration → Zähler und Ordner), right-click the folder and select a bulk action. 

![Deactivate meters](/img/konfiguration-ordnerkonfiguration/03.jpg)

### Delete node

Deletes the selected node or metering point from the tree. 

Meters then return to the left-hand side as unassigned meters.

![Folder and Meter Configuration – Figure 4](/img/konfiguration-ordnerkonfiguration/04.png)

## Labelling meters

<div className="row">
<div className="col col--8">

- All meters must be installed in the corresponding account. [Commissioning](/konfiguration/inbetriebnahme) 

- All meters must be labelled. Our suggestions for the meter names 

    - Unit Meter number (e.g. Apt 1 6352415)

    - Medium Unit Meter number (e.g. Heat Apt 1)

</div>
<div className="col col--4 bild--mitte">

![Folder and Meter Configuration – Figure 5](/img/konfiguration-ordnerkonfiguration/05.png)

</div>
</div>

## Converting cold water meters to domestic hot water meters

<div className="row">
<div className="col col--7">

Certain M-Bus meter manufacturers indicate during data transmission that the device is a cold water meter, even though it should be a domestic hot water meter. In this case, the meter type must be overridden in smart-me.

- Navigate to the dashboard

- Select the meter in the Dashboard menu

- Select the gear icon at the top right

- Advanced settings (Erweiterte Einstellungen)

- Change the device type (Geräte Type).

- Save (Speichern)

Note: This adjustment provides support in smart-me Billing. It does not change the Auto Export for energy suppliers.

Note: For technical reasons, this manipulation is not possible with heat and cooling meters.

</div>
<div className="col col--5 bild--mitte">

![Folder and Meter Configuration – Figure 6](/img/konfiguration-ordnerkonfiguration/06.png)

</div>
</div>

## Folder structures and their influence on downstream processes

The current system allows automated billing of electricity. For this to work, heat and water must remain separate from electricity. Mixed systems are nevertheless possible in order to save effort with the tenant lists, but unfortunately this means that the automation of invoice creation is lost.

For systems with several heating systems, however, a separation into several properties is unavoidable.

Each individually created property is in principle able to represent 1x electricity and 1x heat/water.

<Embed src="/embeds/konfiguration-ordnerkonfiguration-02.html" aspect="2.308" title="Folder configuration" />

## Basics of the tree structure and creating nodes

To prepare a building for billing, the appropriate properties and billing units must be created.

Basic folder structure of each individual property

The basic structure for each form of energy and each building consists of two basic nodes and multiple subnodes:

- Property (later configuration of a billing)

    - -   Billing unit 1 of the property (apartment or rooms)

            - -   Apartment meter (100% share)

        - Billing unit 2 of the property (apartment or rooms)

        - ...

- Technical meters (collection of metering points that are not billed directly)

    Any number of subfolders may be created here for structuring. 

    - -   -   Balance meters

            - Solar system meters

            - General meters that are distributed to billing units by percentage

            - Heat meters that are distributed to billing units by percentage

            - Water meters that are distributed to billing units by percentage

![Folder and Meter Configuration – Figure 7](/img/konfiguration-ordnerkonfiguration/07.png)

## Create the structure for your project

Now choose, based on your project, which guide you would like to follow at the end of the page.


## CSV upload of folder structures

<details id="ordner-mit-csv-erstellen">
<summary>Automatic creation of folders with CSV files</summary>

### Automatic creation of folders with CSV files

smart-me offers the option of automating the creation of folders, assignments and the renaming of meters by means of a CSV file. A smart-me Professional subscription is required for this function.

CSV files contain tabular data stored in text form. They can be edited with a text editor (e.g. notepad++).

Caution: existing folders are deleted when this function is used. This means that all functions that were used with these folders will no longer work (e.g. if/then actions, smart-me billing configurations, etc.). 



<Video src="YQVcTxPgdzM" title="YouTube video, creating folders using a csv file" />

![Folder and Meter Configuration – Figure 8](/img/konfiguration-ordnerkonfiguration/08.png)

The following columns (do not change the order) are contained in a configuration CSV file:

<Embed src="https://docs.google.com/spreadsheets/d/1Ft_fg6mxKZCpPND-i5ZoWN6kAKacnDXD8rJGeOB40KM/htmlembed?gid=0" height="252px" title="Spreadsheet, wiki 2.0 tables" />

wiki 2.0 tables

The separators ";" and "//" must not be used in names. They are reserved for separating columns and folders in paths.

If the 4 columns "MeterPointId", "ExportFormat", "UploadType" and "ExportInterval" are present, the meter is additionally registered for the Auto Export.

An example configuration without Auto Export:

```
MeterSerialNumber;MeterName;FolderPath
102177;Büro 100;Wohnung 1. Stock Links // Büro
636731327420929937;Wohnzimmer 101;Wohnung 1. Stock Links // Wohnzimmer
101163;Schlafzimmer 102;Wohnung 1. Stock Links // Schlafzimmer
```

An example configuration with Auto Export:

```
MeterSerialNumber;MeterName;FolderPath;MeterPointId;ExportFormat;UploadType;ExportInterval
102177;Büro 100;Wohnung 1. Stock Links // Büro;CH100;CSV_1;FTP_2;Weekly
636731327420929937;Wohnzimmer 101;Wohnung 1. Stock Links // Wohnzimmer;CH101;CSV_1;FTP_2;Daily
101163;Schlafzimmer 102;Wohnung 1. Stock Links // Schlafzimmer;CH102;CSV_1;FTP_2;Monthly
```

### Editing CSV files in Excel

Excel also supports editing CSV files. There are two points to bear in mind:

1.  Excel must be prevented from rounding the meter serial number or displaying it in exponential form (e.g. by treating numbers as text in Excel.)

2.  The CSV file must be in the UTF-8 character set. Excel does not display umlauts correctly in this case. In a text editor (e.g. notepad++), however, these characters are displayed correctly.


![Folder and Meter Configuration – Figure 9](/img/konfiguration-ordnerkonfiguration/09.png)

The recommended workflow is as follows:

1.  Log in to the [smart-me website](https://web.smart-me.com/login/).

2.  Open **Setup → Meters and folders** (Konfiguration → Zähler und Ordner)

3.  Click on Node configuration via CSV (Knoten Konfiguration über CSV)

4.  Click on Download node configuration (Download Knoten Konfiguration) to download the current configuration as a CSV file

6.  Edit the configuration

7.  Check the configuration in a text editor with support for the UTF-8 character set to see whether meter serial numbers and names are displayed correctly

8.  Click on Browse (Durchsuchen) and select the edited CSV file

9.  Click on Upload node configuration (Upload Knoten Konfiguration) to apply the configuration
    Caution: the resulting changes cannot be undone

</details>
