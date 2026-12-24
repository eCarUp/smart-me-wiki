---
title: 'Configure multilevel load management'
slug: '/konfiguration/multilevel-lastmanagement/mlm-konfigurieren'
description: 'Set up multilevel load management (MLM) in six steps, activate it and configure load shedding.'
sidebar_label: 'Configure multilevel load management'
---
<Menueweg>Automation → Load management</Menueweg>

These instructions show you how to set up multilevel load management (MLM) in six steps. To find out how MLM works, see the page [Multilevel load management: theory](/konfiguration/multilevel-lastmanagement).

## Requirements

Check these points before you start. If one of them is not met, MLM cannot be activated or will not work correctly.

- Every Pico has firmware 0.0.25 or higher: [Firmware update](/konfiguration/firmware-update)
- Every Pico belongs to a load group: [Create a load group](/konfiguration/inbetriebnahme/pico-konfiguration#static-load-management-station-group)
- Every load group is set to "Max. current (per group)" (Max. Strom (pro Gruppe)) for connection loss. You will find this setting in the Pico configuration under "Load management (Level 1)" (Lastmanagement (Level 1)).
- All if/then rules involving Picos have been deleted. Otherwise they send commands that conflict with MLM.
- A [Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) or [Nimbus 100A](/produkte/nimbus-100a) is installed as the reference meter.
- All Picos and reference meters are online.

![Load group of a Pico with the action "Max. current (per group)" (Max. Strom (pro Gruppe)) for connection loss](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/06.png)

Also have the fuse ratings in amperes per phase ready: for the building connection or site connection, for each outgoing circuit and for each load group.

## Set up MLM

### Step 1: Open load management

In the portal, open "Automation" (Automation) and then "Load management" (Lastmanagement).

### Step 2: Set up the trunk

The trunk is the building connection or the site connection.

1. Select the trunk. The branch configuration opens.
2. Enter a name. MLM cannot be saved without a name.
3. Under "Set branch current limit" (Ast Stromlimit setzen), enter the fuse rating in amperes per phase.
4. Use the table to decide whether to activate "Unmeasured loads present" (Nicht gemessene Lasten vorhanden).
5. If you have activated the option, select the reference meter that measures at this point.

| What is connected at this point? | Unmeasured loads |
| --- | --- |
| Apartments, heat pump, lighting, solar system or battery without a branch of its own | activate and select a reference meter |
| only load groups or branches with their own reference meter | leave switched off |

![Branch configuration with name, current limit, solar power optimization and reference meter](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/16.png)

### Step 3: Add branches

Create a branch for each outgoing circuit with its own fuse, for example for the e-mobility circuit. If the load groups are connected directly to the building connection, skip this step.

1. Select the trunk or the branch from which the outgoing circuit branches off.
2. Click "Add branch" (Ast hinzufügen).
3. Set the name, current limit and "Unmeasured loads present" (Nicht gemessene Lasten vorhanden) as in step 2.

![Load management tree with the button for adding a branch](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/04.png)

### Step 4: Assign load groups

On the right, under "Unassigned groups" (Nicht zugewiesene Gruppen), you can see all load groups that are still available. Drag and drop each load group onto the branch to which it is connected.

If a load group is missing from the list, check its setting for connection loss. It must be set to "Max. current (per group)" (Max. Strom (pro Gruppe)).

![List of unassigned load groups](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/05.png)

### Step 5: Set the charging current and solar optimization

Select a load group. In the group configuration, under "Minimum charging current over time" (Zeitlicher Minimaler Ladestrom), you set the maximum current the load group draws from the grid for each hour.

**Without solar optimization:** Set all hours to the fuse rating of the load group.

**With solar optimization:**

1. Activate "Solar power optimization" (Solarstrom Optimierung) on the trunk or on the building connections, but never on two levels one above the other. On the trunk, the entire site shares the surplus. On the building connections, it stays within the respective building.
2. Lower the minimum charging current of the load groups for the hours with sunshine. If you leave it at the maximum, the stations charge with grid electricity and solar optimization has no effect.

At 0 A, the stations charge only with surplus solar power during that hour.

![Group configuration with 15 A during the day and 63 A at night](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/08.png)

### Step 6: Activate and save

1. Click the gear icon at the top.
2. Set the "Tree mode" (Baum-Modus) to active.
3. Save the changes.

Your changes are only saved once activation has succeeded. If tree mode is not active, the load groups only receive the current that is set for an internet outage.

![Menu behind the gear icon with the tree mode](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/14.png)

## Activation fails

Check these points in order:

1. Are all Picos and reference meters online?
2. Is every load group set to "Max. current (per group)" (Max. Strom (pro Gruppe)) for connection loss?
3. Does every Pico have firmware 0.0.25 or higher?
4. Do the trunk and all branches have a name?

The individual messages are explained on the page [Multilevel load management error message](/stoerungsbehebung/multilevel-lastmanagement-fehlermeldung).

## Configuring load shedding

You only need this part if your energy supplier specifies a signal for load shedding. MLM then reduces the charging power of all load groups.

Note beforehand:

- A Telstar 80A or Telstar CT is required near the signal. The Nimbus 100A has no digital input.
- The function requires an internet connection. In the event of an outage, the value "Max. current (per group)" (Max. Strom (pro Gruppe)) applies.
- MLM does not override signals that are wired directly to a Pico.

### Set up load shedding

1. Wire the signal to input E1 of the meter. If there are two signals, wire the second one to E1 of a second meter.
2. In the meter settings, set E1 to "Digital input" (Digitaler Eingang): [Wiring and configuration of meter inputs](/schnittstellen/ein-und-ausgaenge)
3. In MLM, click the gear icon and open load shedding.
4. Activate load shedding and select one or two meters.
5. Set the signal interpretation.
6. Set the reduction in percent as specified by your energy supplier.
7. Confirm the settings and save the MLM.

<div className="row">
<div className="col col--7 bild--mitte">

![Menu behind the gear icon with the entry for load shedding](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/12.png)

</div>
<div className="col col--5 bild--mitte">

![Load shedding settings with one meter input and 90 percent reduction](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/13.png)

</div>
</div>

### Signal interpretation

| During load shedding | Setting |
| --- | --- |
| The energy supplier removes the voltage (230 V → 0 V) | Active low (Low-Aktiv) |
| The energy supplier applies voltage (0 V → 230 V) | Active high (High-Aktiv) |

### Reduction levels

With one signal, there are two states: no reduction or a reduction of 10 to 100 %.

With two signals, there are up to four states. An example:

| Active signal | Reduction |
| --- | ---: |
| none | 0 % |
| meter 2 only | 10 % |
| meter 1 only | 50 % |
| both | 100 % |

The two middle values can be freely selected. If you give both the same value, you get three levels.

### Values for § 14a EnWG in Germany

This reduction corresponds to the guaranteed minimum power of 4200 W per device:

| Installation | Reduction |
| --- | ---: |
| 22 kW | 82 % |
| 11 kW | 73 % |

## Change, deactivate or delete MLM

### Move or delete a branch

You move branches and load groups by drag and drop. If you delete a branch, you also delete all branches below it. If you want to keep them, drag them to another branch first.

### Remove a load group

Always remove a load group from the MLM first and then delete it on the Picos. If you do it in the reverse order, the MLM becomes invalid and you have to configure it again.

### Deactivate MLM

Set the "Tree mode" (Baum-Modus) to inactive and save. MLM then no longer distributes any current. Each load group charges with the value that is set for an internet outage. You can reactivate MLM at any time.

### Delete MLM

Click the gear icon and select the entry for deleting the tree. This removes the entire tree and cannot be undone.

![Menu behind the gear icon with the entry for deleting the tree](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/10.png)

## Example: building with solar system and garage

A building with a 100 A connection has a solar system and an e-mobility circuit with 63 A. The garage lighting is also connected to this circuit.

<div className="row">
<div className="col col--3 bild--mitte">

![Tree with building connection, e-mobility circuit and one load group](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/17.png)

</div>
<div className="col col--9">

| | Trunk: building connection | Branch: e-mobility circuit |
| --- | --- | --- |
| Current limit | 100 A | 63 A |
| Solar power optimization | on | off |
| Unmeasured loads | on | on |
| Reason | Apartments and solar system | Garage lighting |
| Reference meter | Telstar 80A at the building connection | Telstar 80A at the outgoing circuit |

</div>
</div>

For solar optimization to take effect, the minimum charging current of the load group is reduced during the day:

| Time | Minimum charging current | Effect |
| --- | ---: | --- |
| 07:00 to 18:00 | 15 A | low grid consumption, plus surplus solar power |
| 12:00 to 13:00 | 0 A | surplus solar power only, smooths the midday peak |
| 18:00 to 22:00 | 30 A | around half power |
| 22:00 to 07:00 | 63 A | full power, for example during the off-peak tariff |

![Group configuration of the load group with the hourly values from the table](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/20.png)

## Example: site with three buildings

A ZEV (association for own consumption) site has three buildings, each with an underground garage. Two buildings have a solar system. Solar optimization is set at site level so that the third building also receives solar power.

![Tree with site connection, three building connections, three e-mobility circuits and seven load groups](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/21.png)

| | Trunk: site | Branch: building connection HAK TG1 | Branch: e-mobility circuit TG1 |
| --- | --- | --- | --- |
| Current limit | 300 A | 180 A | 63 A |
| Solar power optimization | on | off | off |
| Unmeasured loads | off | on | on |
| Reason | all buildings are measured | Apartments, heating, lighting, solar system | Garage lighting and ventilation |
| Reference meter | none (virtual) | Meter at the building connection | Meter at the outgoing circuit |

Buildings 2 and 3 are set up in the same way.

In underground garage 1, there are two load groups with different priorities:

| | Visitor parking spaces | Tenant parking spaces |
| --- | --- | --- |
| Fuse rating | 63 A | 32 A |
| Goal | always plenty of current, high priority | mainly solar power during the day |
| Minimum charging current during the day | 63 A | 16 A |
| Minimum charging current 12:00 to 13:00 | 23 A | 0 A |
| Minimum charging current at night | 63 A | 32 A |

<div className="row">
<div className="col col--6 bild--mitte">

![Group configuration of the visitor parking spaces](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/29.png)

</div>
<div className="col col--6 bild--mitte">

![Group configuration of the tenant parking spaces](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/31.png)

</div>
</div>

The four load groups in underground garage 3 are set up similarly to the tenant parking spaces. Each load group may have its own values, including for an internet outage.
