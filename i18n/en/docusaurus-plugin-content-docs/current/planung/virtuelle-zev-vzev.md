---
title: 'Virtual ZEV (vZEV)'
slug: '/planung/virtuelle-zev-vzev'
description: '0:00 Introduction to the vZEV webinar'
sidebar_label: 'Virtual ZEV (vZEV)'
symbol: 'gemeinschaft'
---


## The virtual association for own consumption - vZEV

A vZEV (virtual ZEV) is an association for own consumption that includes the grid. Unlike a conventional ZEV (association for own consumption), where all buildings must share one and the same grid connection, a vZEV makes it possible to combine several grid connections on one and the same low-voltage transformer (&lt; 1kV).

In addition to this basic requirement, further points need to be clarified to determine whether, and with whom in the neighbourhood, a vZEV can be set up.

These include:

- actual grid topology

- connection types (cable joint networks or distribution cabinets)

<Video src="cTF9C7b3QwU" title="YouTube video, webinar recording «Implementing a virtual ZEV (vZEV) with smart-me»" />

[0:00](https://www.youtube.com/watch?v=cTF9C7b3QwU&t=0s) Introduction to the vZEV webinar

[03:47](https://www.youtube.com/watch?v=cTF9C7b3QwU&t=227s) Metering infrastructure that can be used for vZEV

[16:00](https://www.youtube.com/watch?v=cTF9C7b3QwU&t=960s) Self-consumption models

[28:33](https://www.youtube.com/watch?v=cTF9C7b3QwU&t=1713s) smart-me vZEV

[30:19](https://www.youtube.com/watch?v=cTF9C7b3QwU&t=1819s) Live demo

[35:18](https://www.youtube.com/watch?v=cTF9C7b3QwU&t=2118s) FAQ 

### Step 1: Initial vZEV clarification

The initial clarification of these topics is requested directly from the distribution grid operator.

It will then be clear whether a vZEV is possible and, if so, with which participants.

This information must be provided by the grid operator within 14 days at the latest, with a positive or negative response and a justification.

### Step 2: Determine participants and apply for the vZEV

In a second step, the level of interest must be clarified. You notify the potential participants of the opportunity to take part in the vZEV.
Both this information and the positive replies should be recorded in writing, with signatures confirming participation.
These will be needed later for the data transmission approval, and as an enclosure to contracts and other documents.

At this point, an official vZEV registration with all interested parties must be submitted to the grid operator. Within 3 months, further points concerning the vZEV are checked and completed.

- The production capacity must be at least 10% of the consumption capacity.

- Are all participants located behind the same connection point at low-voltage level?

- Are smart meters already installed at all locations or not? (If not, they must be retrofitted)

- Is further hardware available for local reading of the metering points and/or has an application been made for SDAT transmission via Swisseldex?

Once all the above points have been fulfilled and around 3 months have passed, the vZEV can start operating.

![Virtual ZEV (vZEV) – Figure 1](/img/planung-virtuelle-zev-vzev/01_EN.png)

## Previous model landscape

![Virtual ZEV (vZEV) – Figure 2](/img/planung-virtuelle-zev-vzev/02_EN.png)

## vZEV models

### Single-building vZEV (virtually balanced ZEV)

A building shares a common house connection.

Switching from the grid operator model to a vZEV is easy.

In principle, the previous grid operator model is simply managed and billed privately as a vZEV and is therefore independent of the grid operator's services.

![Virtual ZEV (vZEV) – Figure 3](/img/planung-virtuelle-zev-vzev/03_EN.png)

### Multi-building vZEV (extended vZEV)

Several ZEVs or buildings with their own grid connection share the same low-voltage connection (&lt;1kV)

They are now allowed to use the connecting lines between the buildings to transmit solar power.

This means that the energy produced in the buildings on the left is also made available to the apartment buildings on the right.

However, it is not available to the single-family house, as this is located outside the approved topology of a vZEV.

The topology requirements for eligible participation in the vZEV are defined in more detail below.

![Virtual ZEV (vZEV) – Figure 4](/img/planung-virtuelle-zev-vzev/04_EN.png)

### Grid topologies for creating an extended vZEV

![Virtual ZEV (vZEV) – Figure 5](/img/planung-virtuelle-zev-vzev/05_EN.png)

![Virtual ZEV (vZEV) – Figure 6](/img/planung-virtuelle-zev-vzev/06_EN.png)

![Virtual ZEV (vZEV) – Figure 7](/img/planung-virtuelle-zev-vzev/07_EN.png)

## Possible members of a vZEV and metering technology

In a vZEV, different infrastructures from the grid operator and from the private sphere can come together. The metering of the various buildings can be provided in different ways and is combined in the vZEV into a uniform tariff model.

- Former practice model (grid operator)

- ZEV with private metering (balance meter from the grid operator)

- Single-family houses with solar production

- Individual apartments and houses without solar production, with private metering or grid operator metering.

![Virtual ZEV (vZEV) – Figure 8](/img/planung-virtuelle-zev-vzev/08_EN.png)

## Meter infrastructure for the vZEV tariff model

The tariff structure of a vZEV is based on equal treatment of the participants. All participants are equally entitled to the solar power currently being produced.

For the tariffs of the different models to work together, selected meter units are required so that they can be stored as a reference in our tariff.

The following image shows all relevant metering points required for correct balancing and tariff calculation for each infrastructure.

![Virtual ZEV (vZEV) – Figure 9](/img/planung-virtuelle-zev-vzev/09_EN.png)

### Former practice model (privatised former grid operator model converted to a vZEV)

In this model, there is no metering point serving as a balance meter, neither from the energy supplier nor privately. This ZEV is therefore balanced virtually.
This requires metering of all producers and all consumers. The model works as a single building, but also as part of an extended vZEV.

### Private ZEV (with balance meter)

In this model, there is at least one metering point of the energy supplier at the main connection point of the ZEV. The data from this metering point can be imported into smart-me either via private submetering or via the energy supplier's data hub.

Private submetering enables efficient real-time control of the ZEV, which is only possible to a limited extent with the energy supplier's meter.

**Advantages of private submetering:**

- **Optimise consumption:** Private smart-me meters deliver real-time data. This makes it possible, for example, to switch on boilers, heat pumps and charging stations when solar power is currently available. The energy supplier's data, by contrast, only arrives about every 24 hours as 15-minute values. That is sufficient for billing, but not for control.

- **Live visualization:** [Visualizations](/konfiguration/visualisierung) with live values, for example for the participants, also need the real-time data from private smart-me meters. With the energy supplier's data, the display is only updated about once a day.

- **Save on meter rental:** If the energy supplier meters each apartment individually, its meter rental is charged for each of these meters. With private metering, it only needs the meter at the house connection, so the rental is only charged once per house connection and is shared among all participants. On the other hand, there are the costs for the private meters and their [licenses](/planung/cloud-lizenzen).

Note: Whether you may charge the meter rental for the house connection separately depends on the selected [solar tariff calculation](/konfiguration/billing/stromtarife-definieren). With the flat-rate method (80%), it is already covered.

[More on the metering concept of private ZEVs](/planung/zev-zusammenschluss-zum-eigenverbrauch)

### House with solar production (single-family house)

In this model, there is at least one metering point of the energy supplier at the main connection point and, in some cases, also production metering.
Tariff calculation for a terraced house is possible without a solar production meter. Ideally, however, the solar production of the terraced house is also metered, either by the grid operator or privately.
This data can be collected by metering with a smart-me Telstar as private metering or as a data hub import via Swisseldex.

### House or apartment without solar production (single-family house)

In this model, there is at least one metering point of the energy supplier at the house connection. The data of these consumers can be collected as a data hub import via Swisseldex.

An apartment building without a solar system, but with private metering, follows the metering infrastructure of the ZEV without production.

[Details on configuring vZEV tariffs](/konfiguration/billing/stromtarife-definieren)

## Plan your project now with our configurator

Based on your information, the project configurator creates the bill of materials from all smart-me products, the number of metering points and a visual diagram for checking.

Ideal for planners and electrical professionals.

[Projektkonfigurator](/planung/projektkonfigurator)

## Metering data import for the energy suppliers' metering points

The metering data of the relevant metering points can be imported via the Swisseldex data hub.
Smart-me is listed with Swisseldex as a recipient of this data. 

After a request and approval, the data is sent by the energy suppliers via Swisseldex to the smart-me import data hub. The data can then be managed, visualized and billed in the respective smart-me account.

Properties of the energy suppliers' data:

- EBIX, SDAT data format

- 15-minute resolution

- Provided approx. every 24h, unverified

- Provided approx. every 30 days, verified

Detailed instructions on the data import can be found here: [Details on the Swisseldex import](/schnittstellen/swisseldex-sdat-import)

You can also bill a vZEV entirely without your own meters. You need one Professional license per metering point. smart-me does not charge a fee for the activation. Ask your energy supplier whether they charge anything for supplying the data.

![Virtual ZEV (vZEV) – Figure 10](/img/planung-virtuelle-zev-vzev/10_EN.png)

## FAQ

<details id="kann-ein-vzev-in-einem-muffennetz-entstehen">
<summary>Can a vZEV be created in a cable joint network?</summary>

Yes, it is possible, but the requirements for this are only very rarely met.

For a vZEV to be created in a cable joint network, all buildings must share exactly the same cable joint. Otherwise, the public grid between one joint and the next is included, which no longer complies with the vZEV regulations.

</details>

<details id="kann-ein-gebäude-ohne-solaranlage-einem-vzev-beitreten-und-die-vnb-zähler-durch-privatzähler-ersetzen">
<summary>Can a building without a solar system join a vZEV and replace the grid operator's meters with private meters?</summary>

Yes, for the production and consumption metering inside the building.
Within the established vZEV, the vZEV operator is independently responsible for metering and billing. This also implies that the vZEV operator can use the metering equipment of their choice for the entire vZEV.

However, the distribution grid operator naturally also needs its own metering points for check metering and balancing of the vZEV. It must install these accordingly.

If an apartment building without a solar system now wants to join the vZEV, one private meter can be installed for each billing unit. The distribution grid operator must then install a metering point at the house connection accordingly.

</details>

<details id="ist-eine-verschachtelung-von-mehreren-zev-in-einer-vzev-möglich">
<summary>Is it possible to nest several ZEVs in one vZEV?</summary>

Yes and no.

It is possible to establish a vZEV from two existing ZEVs on the same transformer connection.
However, it is not possible for the two ZEVs to continue to exist individually in legal terms.
From a legal point of view, these two ZEVs become a single (v)ZEV.

The two ZEVs are therefore legally dissolved and replaced by one (v)ZEV.

</details>

<details id="kann-die-interne-tarifierung-und-der-strompreis-des-zev-oder-vzevs-frei-gewählt-werden">
<summary>Can the internal tariff structure and the electricity price of the ZEV or vZEV be freely chosen?</summary>

Yes and no.

The rules are exactly the same as for the ZEV.

The tariff structure within a ZEV or a vZEV may be regulated independently under private law and may differ from the distribution grid operator's offering.
However, the legal basis of the ZEV with regard to pricing must still be applied.

Example:
If the grid electricity is regulated as a flat tariff with a power tariff, it may also be decided within the ZEV or vZEV to offer only a flat tariff or a dual tariff.
However, it must be ensured that, regardless of the chosen tariff structure, no more money is collected than the grid electricity actually cost.

The internal solar power must also follow the rules and, depending on the rule applied, may not cost more than 80% up to max. 100% of the equivalent grid electricity.

</details>
