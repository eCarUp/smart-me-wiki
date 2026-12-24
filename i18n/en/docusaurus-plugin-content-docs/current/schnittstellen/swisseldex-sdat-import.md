---
title: 'Swisseldex SDAT data import'
slug: '/schnittstellen/swisseldex-sdat-import'
description: 'Import the grid operator''s measured values into smart-me via Swisseldex (SDAT) for ZEV, vZEV and LEC.'
sidebar_label: 'Swisseldex SDAT data import'
---
<Menueweg>Integrations → Swisseldex import</Menueweg>

This interface applies to Switzerland. The grid operator delivers the measured values of its meters to smart-me via Swisseldex, and smart-me creates them as devices in your account. This lets you set up a ZEV (association for own consumption), a vZEV (virtual ZEV) or an LEC (local electricity community) without installing your own meters.

## Prerequisite

You need one smart-me Professional subscription per metering point to use the import.

## Energy supplier data export

The energy supplier sends the data to the Swisseldex server, and smart-me then processes it. To set this up with the energy supplier, use the following details for the recipient smart-me:

| Item | Value |
| --- | --- |
| Contact email address | [support@smart-me.com](mailto:support@smart-me.com) |
| Contact phone number | +41 41 511 09 70 |
| Language | German |
| Data format | Ebix — smart-me currently supports only this format for the import |

smart-me is registered on Swisseldex in two roles. Which one the energy supplier chooses depends on whether the registered datahub partner that sends us the data has a licence:

| Role | Name | EIC | When |
| --- | --- | --- | --- |
| Supplier | ST\_SMART\_ME | 12X-00000020BN-B | Datahub partner has a licence |
| End consumer | CO\_SMART\_ME | 12X-00000020BN-B | Datahub partner has no licence |

For the End consumer role, the registered market partner with the distribution grid operator role must also fill in a routing slip from Swisseldex: [Communication partner routing slip (smart-me, 10.04.2025)](https://drive.google.com/uc?export=download&id=1shPYq-W8ziGMPIbz4d43oensDkoSjLRb)

## Set up the import in the target account

First, ask the energy supplier to release the relevant metering points. The energy supplier makes them available to smart-me AG on Swisseldex and transmits each metering point with its unique metering point ID. It consists of «CH» and 31 further characters, for example `CH637482974368378932BKL7389576492`.

<div className="row">
<div className="col col--7">

1. Log in to your ZEV, vZEV or LEC account at [www.smart-me.com](https://www.smart-me.com).
2. Open the import area via [https://ftp.portal.smart-me.com/](https://ftp.portal.smart-me.com/).
3. Accept the access permissions.
4. Switch to the **Metering points (Messpunkte)** area.
5. Select **Add (Hinzufügen)** and enter each metering point as described below.

</div>
<div className="col col--5 text--center">

![Metering points area in the import portal with the Add button](/img/schnittstellen-swisseldex-sdat-import/01.png)

</div>
</div>

As soon as the first data of a metering point has been imported, it appears under [Setup → Meters and folders](/konfiguration/ordnerkonfiguration) and can be added to the folder structure.

## Enter a metering point

<div className="row">
<div className="col col--7">

| Field | Meaning |
| --- | --- |
| **Name** | Mandatory. The device appears in smart-me under this name. |
| **Metering point ID 1 (Messpunkt-ID 1)** | Mandatory. The energy supplier's metering point ID. |
| **Metering point ID 2 (Messpunkt-ID 2)** | Optional. Only needed if consumption and production are delivered under separate metering point IDs. |
| **Type (Typ)** | **ZEV/vZEV** (default) or **LEC (LEG)** — see below. |

</div>
<div className="col col--5 text--center">

![Dialog for entering a metering point with name, two metering point IDs and the choice between ZEV/vZEV and LEC](/img/schnittstellen-swisseldex-sdat-import/02.png)

</div>
</div>

### Two metering point IDs for one meter

Some energy suppliers deliver the consumption and production of a meter under two separate metering point IDs. In this case, enter both in the same metering point. smart-me combines them into **one** device that shows consumption and production together — just like a meter you installed yourself.

### Type: ZEV/vZEV or LEC

The type determines what the delivered data represents:

| Type | What smart-me displays |
| --- | --- |
| **ZEV/vZEV** | Total consumption and total feed-in of the meter. This is the default. |
| **LEC (LEG)** | The production that goes into the LEC, or the consumption from the LEC. |

Support for LEC files in Ebix format is a basic function: the values are displayed in the smart-me Cloud.

### Device name in smart-me

smart-me appends the type to the name: the name «Apartment 3» becomes the device **Apartment 3 (ZEV/vZEV)** or **Apartment 3 (LEG)**. Existing metering points keep their previous name and only receive the suffix.

## How data processing and data replacement work

### Data upload and tariff calculation

The data from Swisseldex is imported automatically as soon as it is available and assigned to the matching metering point (device).

The virtual tariffs of a ZEV or vZEV are calculated automatically as soon as data is available for all relevant metering points.

### Value replacement

To replace incorrect data, the energy supplier uploads the import file again via Swisseldex. smart-me imports the data automatically and overwrites the old values.

Then recalculate the virtual tariffs from the replacement date onwards.
