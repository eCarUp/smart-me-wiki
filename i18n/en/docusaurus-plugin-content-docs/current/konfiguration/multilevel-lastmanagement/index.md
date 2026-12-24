---
title: 'Multilevel load management: Theory'
slug: '/konfiguration/multilevel-lastmanagement'
description: 'How multilevel load management (MLM) works: tree, reference meters, solar optimization, priority, internet outage, load shedding and limits.'
sidebar_label: 'Multilevel load management: Theory'
---

This page explains how multilevel load management (MLM) works. Do you want to set up an MLM? Then go straight to the step-by-step guide: [Configure multilevel load management](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren).

## What the MLM does

The MLM distributes the available current across several Pico load groups. It continuously measures how much current is still free at a connection and passes this free current on to the charging stations behind it. This way, no fuse is overloaded, even when cooking, heating and charging all take place in the building at the same time.

The MLM can also:

- distribute surplus solar power to the charging stations
- reduce load peaks
- give preference to individual load groups
- reduce the charging power when the energy supplier sends a signal (load shedding)

A single load group that does not need to take other consumers into account does not need an MLM. The static [Pico load management](/produkte/pico-ladestation/pico-lastmanagement) is sufficient for this.

## Structure as a tree

The MLM represents the electrical installation as a tree. The current flows from top to bottom.

| Term | What it is in the installation | Examples |
| --- | --- | --- |
| Trunk | topmost connection point | building connection, site connection |
| Branch | outgoing circuit with its own fuse | building connection within the site, sub-distribution board, garage circuit |
| Leaf | Pico load group | charging stations on a flat ribbon cable |

![Tree of an MLM with a site connection, three buildings and several load groups](/img/konfiguration-multilevel-lastmanagement/01.png)

The trunk and the branches each have a current limit. It corresponds to the fuse rating of the supply line in amperes per phase and is the absolute upper limit. The MLM complies with the limit at every point of the tree.

## Unmeasured loads and reference meters

The MLM knows the consumption of the Pico charging stations. Everything else must be measured by a meter: apartments, heat pump, lighting, solar installation or battery storage. In the MLM, these consumers and producers are called "Unmeasured loads" (Nicht gemessene Lasten).

This results in two types of branches.

### Branch with reference meter

In addition to the load groups, other consumers or producers are connected to the branch. A reference meter measures the total current at this point.

Typical cases:

- Building connection with apartments, solar installation, battery storage and outdoor lighting
- Sub-distribution board that supplies several buildings
- E-mobility circuit to which the garage lighting is also connected

Suitable reference meters are [Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) and [Nimbus 100A](/produkte/nimbus-100a).

Without a reference meter, the MLM does not know these loads. You can then only limit the branch statically: set the current limit low enough that there is always room for the base load of the other consumers.

### Virtual branch without meter

Only load groups or branches that are themselves measured are connected to the branch. The MLM adds up these values and therefore knows the total current. A separate meter is not necessary.

Typical cases:

- Limiting a site when every building has a reference meter. The site meter is not needed.
- Protecting several flat ribbon cables that branch off from a shared fused circuit.

![Virtual branch (purple) above two load groups and one measured branch](/img/konfiguration-multilevel-lastmanagement/03.png)

### Example of a housing development

In this housing development, the four buildings and the e-mobility circuits each have a reference meter. The branches "Nord" and "Süd" as well as the trunk "Areal" are virtual and calculate with the sum of the buildings.

![Housing development with virtual branches (purple) and branches with reference meters](/img/konfiguration-multilevel-lastmanagement/04.png)

## Solar optimization

With solar optimization, the load groups receive the surplus solar power that arises at a point of the tree. This requires at least one branch with a reference meter.

From top to bottom, you activate solar optimization on one level only. Branches that lie side by side may have it active at the same time.

| Active on | Effect |
| --- | --- |
| Site connection (trunk) | All buildings share the surplus. The charging stations in building A also charge with solar power from building B. |
| Building connection (branches) | The surplus stays in the respective building. |

![Two buildings, each with its own solar installation, its own meter and its own load groups](/img/konfiguration-multilevel-lastmanagement/05.png)

## Minimum charging current

For each load group, you define a minimum charging current for every hour of the day. It determines the maximum current the load group draws from the grid during this hour.

If the solar installation supplies more than this value, the charging current rises with the surplus. The current limit of the branches applies in all cases and takes precedence over the minimum charging current.

![Charging current over the day: grid share dark green, solar share light green](/img/konfiguration-multilevel-lastmanagement/06.png)

This lets you solve three tasks:

- **Charge more solar power:** low value during the day, high value at night
- **Reduce load peaks:** low value at midday or during production hours
- **Give preference to load groups:** higher value for the group that should charge first

### Priority between load groups

If there is not enough current for all of them, the MLM first supplies the load group with the higher minimum charging current.

Example: 26 A per phase are available.

| Load group | Minimum charging current | Receives |
| --- | ---: | ---: |
| B | 20 A | 20 A |
| A | 10 A | 6 A |

## Behavior during an internet outage

The MLM performs its calculations in the cloud. If a load group loses its connection, it falls back to the value "Max. current (per group)" (Max. Strom (pro Gruppe)) that is set on the Picos. The stations divide this current among the active charging sessions.

The MLM assumes that the load group draws this value in full and deducts it from the available current. All load groups with a connection continue to charge normally with the remainder.

For this reason, the MLM only accepts load groups with the setting "Max. current (per group)" (Max. Strom (pro Gruppe)). The settings "No action" (Keine Aktion) and "Minimum current" (Minimal Strom) are only possible without an MLM.

## Load shedding

Energy suppliers send a signal when charging stations have to reduce their power (RSE signal). You can connect this signal in two ways.

| | Input of the Pico | Input of a meter (via MLM) |
| --- | --- | --- |
| Acts on | one load group | all load groups in the MLM |
| Wiring | at least one Pico per load group | one or two meters |
| Amount of reduction | fixed | adjustable in the MLM |
| During an internet outage | continues to work | load groups fall back to "Max. current (per group)" (Max. Strom (pro Gruppe)) |
| Suitable devices | Pico | Telstar 80A, Telstar CT |

The Nimbus 100A has no digital input. It is suitable as a reference meter, but not for load shedding.

How to set up load shedding:

- [Load shedding via the MLM](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren#configuring-load-shedding)
- [Load shedding via the inputs of the Pico](/produkte/pico-ladestation#load-shedding-external-inputs)

## Limits

| Element | Minimum | Maximum |
| --- | ---: | ---: |
| Picos and reference meters combined | | 1000 |
| Reference points (with meter or virtual) | 1 | 50 |
| Reference points in series | | 6 |
| Load groups | | 60 |
| Picos per load group | 1 | 200 |

Sizing examples:

- Smallest installation: 1 circuit with 1 to 200 charging stations and 1 reference point
- Large housing development with ZEV: 60 circuits with 16 charging stations each and 8 reference points
- Public parking lot: 6 circuits with 150 charging stations each and 50 reference points
- Public parking lot: 4 circuits with 200 charging stations each and 50 reference points

## Webinar

The webinar presents multilevel load management in 50 minutes.

<Video src="YiiACL00jko" title="YouTube video, webinar recording of the multilevel load management release" />

## Next step

[Set up the MLM step by step](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren)
