---
title: 'Third-party system and Pico'
slug: '/planung/elektromobilitaet/drittanbieter-zev-und-pico'
description: 'E-mobility with the smart-me Pico charging station without smart-me ZEV'
sidebar_label: 'Third-party system and Pico'
---
E-mobility with the smart-me Pico charging station without smart-me ZEV (association for own consumption) / tenant electricity

### Schematic diagram of a development without smart-me ZEV / tenant electricity

![Third-party ZEV and Pico – Figure 1](/img/planung-elektromobilitaet-drittanbieter-zev-und-pico/01_EN.png)

### Description of the load management solution in the metering concept without ZEV / tenant electricity or with a third-party provider

The load management of the Pico charging station is based on the smart-me meter hardware. This hardware can be used directly as reference points.

If a third-party meter installation is already in place, load management for Picos can also be implemented using third-party software instead of the smart-me multilevel load management.
You can find further information on this here under "advanced information".

Advantages of smart-me load management:

- Same manufacturer for metering hardware and charging station: excellent compatibility and reliability

- Multilevel, dynamically controlled load management: minimal power losses and high availability

- Centrally controlled load shedding of the entire installation

- Solar optimization function optimized for the site or the building

- Charging group prioritization and passive peak load minimization


Functionally required hardware points for overall load management with smart-me hardware (red arrows):

- 2x building meter ([Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) or [Nimbus 100A](/produkte/nimbus-100a))
    \- Solar optimization point and required for distributing capacity within the site.

- Optional 2x e-mobility meter ([Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) or [Nimbus 100A](/produkte/nimbus-100a))
    \- Reference if several charging groups are connected to one outgoing feeder and share the capacity.
    \- Billing measurement for losses and standby energy
    \- Other consumers that are not Pico charging stations can also be taken into account, e.g. garage lighting

- Optional if all buildings are metered: 1x site meter ([Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) or [Nimbus 100A](/produkte/nimbus-100a))
    \- This point can be formed virtually from the two building meters. The prerequisite is that 100% of the loads on the site are measured by the building meters.

Note: Centrally controlled load shedding requires at least one Telstar 80A or Telstar CT, because the Nimbus 100A does not have a digital input. [Learn more](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren#configuring-load-shedding)


### Advanced information on load management of the Pico charging station

[Functional description of smart-me Pico load management](/produkte/pico-ladestation/pico-lastmanagement)

[Compatible third-party load management software](/drittsysteme)

### Billing of e-mobility without ZEV / tenant electricity

Billing can be carried out in various ways, each with its specific advantages and disadvantages:

- Billing in a single-tariff or multi-tariff system within the ZEV with [smart-me Billing](https://web.smart-me.com/energiekostenabrechnung/).

- Billing in a single-tariff system using the post-payment method and the [eCarUp backend](https://web.ecarup.com/referenzen/).

- Billing at a single tariff using highly automated credit card billing and the [eCarUp backend](https://web.ecarup.com/referenzen/).
