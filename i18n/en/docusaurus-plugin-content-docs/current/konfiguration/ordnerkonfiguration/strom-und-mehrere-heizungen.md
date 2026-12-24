---
title: 'Electricity and multiple heating systems'
slug: '/konfiguration/ordnerkonfiguration/strom-und-mehrere-heizungen'
description: 'Configuration without automatic electricity billing'
sidebar_label: 'Electricity and multiple heating systems'
naechste_schritte: [konfiguration/wenndann-aktionen/alarme]
---
<Menueweg>Setup → Meters and folders</Menueweg>

## Configuration without automatic electricity billing

Advantage:

- No need to enter tenant contracts twice


Disadvantage:

- No automatic billing for electricity

- Electricity tariffs must be entered multiple times (per property)


### Electricity with or without e-mobility and multi-energy with multiple buildings and individual heating systems. (Housing development)

Relevant for ZEVs (associations for own consumption) with electricity meters, multi-energy meters, multiple buildings and optional charging stations.

For sites with multiple buildings and individual heating systems, create one property per heating system. So if three buildings have different heating systems, the configuration must be carried out according to 3c.

Note:
If only one building has an individual heating system and the other two share a central heating system, two properties that group the consumers accordingly are sufficient.

Example:
Three buildings named Altgasse 13, Altgasse 15+17, Altgasse 19.
Each has its own heat pump for heating and domestic hot water preparation.

3c. Basic structure

![Electricity and multiple heating systems – Figure 1](/img/konfiguration-ordnerkonfiguration-strom-und-mehrere-heizungen/01.png)

### Assigning the meters

Use drag and drop to add the relevant meters to the nodes.

Important information on assignment:

Electricity / heat / water

Only assign metering points directly to billing units if the invoice recipient will later have to pay 100% of the consumption.

If you only want to assign a meter partially to an individual billing unit, move the meter into a node within the "Technical meters" ("Technische Zähler") node.

Later, such a meter can be distributed by percentage in Billing.

Examples:

- Common area meter

- Heat meter of a floor that serves 4 billing units


Charging stations with smart-me Pico / Zaptec / Easee

Do not assign charging stations directly to apartments; instead, create a separate billing unit for the charging station. This makes tenant changes easier to handle.

Charging stations from other manufacturers

Charging stations from other manufacturers are not directly managed or billed in smart-me. In this case, create a node for the e-mobility feeder and assign the feeder meter to the node. This gives you the total consumption of all charging stations.



3c. Detailed structure with meters

![Electricity and multiple heating systems – Figure 2](/img/konfiguration-ordnerkonfiguration-strom-und-mehrere-heizungen/02.png)

### Finally, create the alarms for a connection failure.

This way you notice early when a meter fails and minimise the resulting gap in the measurement data. 


## Configuration with automatic electricity billing

<div className="row">
<div className="col col--7">

Advantage:

- Automatic billing for electricity

- No duplicate entry of electricity tariffs

Disadvantage:

- Tenant contracts must be entered multiple times

For this configuration, an additional property must be created for electricity only, containing all apartments of the three buildings.

Only the electricity meters are assigned in this property.

</div>
<div className="col col--5 bild--mitte">

![Electricity and multiple heating systems – Figure 3](/img/konfiguration-ordnerkonfiguration-strom-und-mehrere-heizungen/03.png)

</div>
</div>

### Finally, create the alarms for a connection failure.

This way you notice early when a meter fails and minimise the resulting gap in the measurement data.
