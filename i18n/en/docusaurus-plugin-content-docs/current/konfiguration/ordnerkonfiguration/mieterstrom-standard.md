---
title: 'Tenant Electricity Standard'
slug: '/konfiguration/ordnerkonfiguration/mieterstrom-standard'
description: 'Folder structure for German tenant electricity when all consumers participate in the tenant electricity scheme (standard metering concept).'
sidebar_label: 'Tenant Electricity Standard'
naechste_schritte: [konfiguration/wenndann-aktionen/alarme]
---
<Menueweg>Setup → Meters and folders</Menueweg>

### All consumers are tenant electricity participants

This structure applies to the [standard metering concept](/planung/standard-messkonzept): only parties that participate in the tenant electricity scheme are connected behind the building connection. If even one party does not participate, you need [Tenant electricity with non-participants](/konfiguration/ordnerkonfiguration/mieterstrom-nicht-teilnehmer) instead.


![smart-me Billing for German Mieterstrom – Figure 1](/img/konfiguration-billing-mieterstrom/01.png)



## Folder structure

Two levels are mandatory — billing is set up at the top level and requires one folder per invoice recipient below it.

- 1 folder for the property (e.g. Hauptstrasse 7 Mieterstrom)

    - 1 subfolder per billing unit, i.e. per apartment or invoice recipient

    - 1 subfolder "General" ("Allgemein") for the stairwell, outdoor lighting and similar outgoing circuits

    - 1 subfolder "Technical meters" ("Technische Zähler") for everything that is later only distributed proportionally

Naming of the billing units:

- One building: apartment designation (e.g. WHG 1.1, WHG 1.2, WHG 2.1)

- Several buildings: building designation and apartment designation (e.g. Hauptstrasse 7 WHG 1.1)

## Assigning the meters

Assign the meters to the nodes by drag and drop.

**Assign directly to the billing unit** — if the invoice recipient pays for the entire consumption of this meter.

**To the "Technical meters" ("Technische Zähler") node** — if a meter supplies several billing units and is later distributed by percentage. Examples: common-area meter, heat pump for several apartments.

### Production and balance

For the standard metering concept, there are two additional roles that do not exist in this form in the Swiss structure:

- **Balance meter** — the building connection meter. It is referenced in the tariff configuration.

- **Production meters** — all meters of the solar installation and, if present, of the battery.

Neither is assigned to an apartment; both remain at property level. 

### Charging stations

Do not assign charging stations directly to an apartment; instead, create a separate billing unit for them. This allows tenant changes to be handled without restructuring.

Charging stations from other manufacturers are not managed directly in smart-me. For these, create a node for the e-mobility outgoing circuit and assign the outgoing circuit meter — this way you at least get the total consumption.

### Finally, create the alarms for a connection failure

This lets you notice early when a meter fails and keeps the gap in the measurement data small.
