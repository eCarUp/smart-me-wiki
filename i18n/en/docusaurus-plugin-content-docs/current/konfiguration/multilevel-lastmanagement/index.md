---
title: 'Multilevel load management'
slug: '/konfiguration/multilevel-lastmanagement'
description: 'Webinar multilevel load management (50 min)'
sidebar_label: 'Multilevel load management'
---
<Menueweg>Automation → Load management</Menueweg>

<Video src="YiiACL00jko" title="YouTube video, webinar recording of the multilevel load management release" />

Webinar multilevel load management (50 min)

### Technical requirements for using multilevel load management

- Pico firmware version 0.0.25 or higher --> [Perform a firmware upgrade](/konfiguration/firmware-update)

- All if/then rules involving Pico have been deleted so that no commands contradicting the MLM are sent.

- Suitable reference meters for current measurement are the [Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) and [Nimbus 100A](/produkte/nimbus-100a).

- Load shedding via the MLM only works with the Telstar 80A or Telstar CT, because the energy supplier's signal is applied to the meter's digital input (E1). The Nimbus 100A has no digital input. Alternatively, the signal can be wired directly to the Picos.


## Dynamic multilevel load management

Dynamic multilevel load management coordinates the limiting and dynamic capabilities of the individual load groups at building connection and site level.

Its task is to make the remaining free current capacity at each reference point available to the subordinate load groups, thereby protecting the branch points from overload.

Examples of important branch points:

- Site connection

- Building connection

- Sub-distribution feeder

- Garage feeder

At the same time, multilevel load management enables solar optimization and offers functions for peak load smoothing.

Limits of dynamic multilevel load management:

- Max. 1000 devices (charging stations + reference meters)

- Max. 50 branches (reference points)

![Multilevel load management – figure 1](/img/konfiguration-multilevel-lastmanagement/01.png)

### Overload protection of the branch points (site connection, sub-distributions, building connection)

Maximum current values can be defined for all branches created in multilevel load management. These act as an absolute upper limit for current consumption and correspond to the fuse rating of the feeders.

A branch can only exist according to the following scheme:

- Branch with "unmeasured loads":
    There are other consumers or producers behind this branch that are not exclusively Pico groups. A reference meter is required to determine them.

- Branch without "unmeasured loads", virtual:
    The downstream consumers consist exclusively of Pico load groups or of "branches with unmeasured loads" with a corresponding reference meter.
    The total current can therefore be formed from the sum of these available measurements and corresponds to 100% of the current to be controlled.

    Fields of application:
    \- Limiting the total site current by means of measured sub-distributions (saving a site meter)
    \- Protecting several branching flat cables from one fused feeder


![Multilevel load management – figure 2](/img/konfiguration-multilevel-lastmanagement/02.png)

![Multilevel load management – figure 3](/img/konfiguration-multilevel-lastmanagement/03.png)

Virtual branch (purple) limits on the basis of a branch with unmeasured loads and Pico groups.

### Example setup of a housing development with MLM

![Multilevel load management – figure 4](/img/konfiguration-multilevel-lastmanagement/04.png)

### Solar optimization

Solar optimization enables efficient allocation of surplus electricity to the subordinate Pico charging groups. This requires at least one "branch with unmeasured loads" and a corresponding reference meter.

The optimization can only take place once in series (tree from top to bottom) or several times in parallel branches.

This means solar optimization can be implemented for the entire site or just for individual buildings.

Example:

- Site optimization: solar optimization active on the branch, referenced to the site meter or to a virtually created branch based on the measured sub-branches.

- Building optimization: solar optimization active on several branches, referenced to the respective building meters.


With solar optimization on the site connection, surplus produced in building B is also available to the charging infrastructure in building A.

![Multilevel load management – figure 5](/img/konfiguration-multilevel-lastmanagement/05.png)

### Minimum charging current: indirect prioritization and peak load smoothing

<div className="row">
<div className="col col--6">

Each individual Pico load group can be assigned a time-dependent minimum charging current.

The setting is made flexibly for each hour of the day.

This function makes it possible to provide a minimum charging current independently of other parallel optimizations.

Only an exceeded current limit of a branch would have the opposite effect on it.

As long as the minimum charging current can be guaranteed, it limits direct grid consumption to the set level. 

If solar optimization is present, however, the available charging current can rise above the set minimum and is increased accordingly.

Example of use:

Reduce the charging current during production times to reduce load peaks.

Reduce the charging current at midday to reduce load peaks.

Reduce the charging current during the day to achieve a higher prioritization of solar power.

Giving preference to outdoor parking groups over underground car park spaces (group prioritization)

Prioritization

Setting the available minimum current of a group implies a certain priority over the other charging station groups. The charging station group with the higher available minimum current at the given time is always given preference by the algorithm.

Example:

26 A per phase are currently available for distribution in the MLM:
Charging group A: minimum current = 10A
Charging group B: minimum current = 20A

Charging group B is supplied with 20A first and charging group A receives the rest.

</div>
<div className="col col--6 bild--mitte">

![Multilevel load management – figure 6](/img/konfiguration-multilevel-lastmanagement/06.png)

![Multilevel load management – figure 7](/img/konfiguration-multilevel-lastmanagement/07.png)

</div>
</div>

### Behavior of multilevel load management during an internet outage

All Pico charging stations must be set to the connection loss setting "Max. current (per group)" ("Max. Strom (pro Gruppe)"). The other two modes are only permitted for standalone operation.

Function:
Charging groups affected by internet loss are regulated back to the level defined for the group. The current is distributed automatically by the charging manager, taking the active charging sessions into account.
Multilevel load management assumes that the lost branches draw the defined group current and deducts this from the available remaining current.

The functioning part of the installation with an active internet connection continues to operate in normal mode with this defined restriction.

![Multilevel load management – figure 8](/img/konfiguration-multilevel-lastmanagement/08.png)

### Load shedding with MLM

Load shedding can be implemented in various ways using the
ripple control signal of the energy supplier.

- Pico hardware inputs on the back for transmission to a Pico group.

- Signal on the digital input (E1) of a Telstar 80A or Telstar CT and transmission via MLM to all load groups.


More on this under 

[Configuring load shedding with MLM](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren#configuring-load-shedding)

[Configuring load shedding via external inputs](/produkte/pico-ladestation#load-shedding-external-inputs)

![Multilevel load management – figure 9](/img/konfiguration-multilevel-lastmanagement/09.png)

Pico hardware inputs

![Multilevel load management – figure 10](/img/konfiguration-multilevel-lastmanagement/10.png)

Cloud-based load shedding (MLM)

### Limits of multilevel load management

Maximum number of Picos and reference meter points: 1000 units

Maximum number of virtual and hardware reference points: 50 units, 6 units in series

Maximum size of an individual charging station group: 200 charging stations

Minimum number of Picos per charging station group: 1 unit

Minimum number of reference points in the MLM: 1 unit (hardware or virtual)

Maximum number of charging groups: 60 groups


Examples of minimum designs:

- 1 feeder with 1–200 charging stations incl. 1 reference point


Examples of a typical maximum design:

- 60 feeders with 16 charging stations each incl. 8 reference points can be created. (Large housing developments with ZEV (association for own consumption))


- 6 feeders with 150 stations each incl. 50 reference points (public parking complexes)

- 4 feeders with 200 stations each incl. 50 reference points (public parking complexes)


## Configuring the MLM

[Learn more](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren)
