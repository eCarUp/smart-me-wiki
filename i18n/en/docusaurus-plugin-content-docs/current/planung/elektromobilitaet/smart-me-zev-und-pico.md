---
title: 'smart-me system and Pico'
slug: '/planung/elektromobilitaet/smart-me-zev-und-pico'
description: 'E-mobility in the smart-me ZEV with the Pico charging station hardware'
sidebar_label: 'smart-me system and Pico'
---
E-mobility in the smart-me ZEV (association for own consumption) / tenant electricity with the Pico charging station hardware

### Schematic diagram of a development in the ZEV / tenant electricity model

<div className="bild--voll">

![smart-me ZEV and Pico – Figure 1](/img/planung-elektromobilitaet-smart-me-zev-und-pico/01_EN.png)

</div>

### Description of the load management solution in the metering concept of a ZEV / tenant electricity property

The load management of the Pico charging station is based on the smart-me meter hardware. This hardware can be used directly as reference points.

If a third-party meter installation is already in place, load management for Picos can also be implemented using third-party software instead of the smart-me multilevel load management.
You can find more information on this here under "Further information".

Advantages of smart-me load management:

- No additional metering hardware required

- Same manufacturer for metering hardware and charging station: top compatibility and reliability

- Multilevel, dynamically controlled load management: minimal power losses and high availability

- Centrally controlled load shedding of the entire installation

- Solar optimization function optimized for the site or the building

- Charging group prioritization and passive peak load minimization


Hardware points functionally required for overall load management in the ZEV / tenant electricity model with smart-me hardware (red arrows):

- 2x building meters ([Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) or [Nimbus 100A](/produkte/nimbus-100a))
    \- Solar optimization point and required for capacity distribution within the site.

- Optional but recommended: 2x e-mobility meters ([Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) or [Nimbus 100A](/produkte/nimbus-100a))
    \- Reference if several charging groups are connected to one outgoing circuit and share the capacity.
    \- Billing measurement for losses and standby energy
    \- Other consumers that are not Pico charging stations can also be taken into account, e.g. garage lighting, sockets, etc.

- Optional but strongly recommended: 1x site meter ([Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) or [Nimbus 100A](/produkte/nimbus-100a))
    \- If already present in the ZEV, this point can be taken into account. If there is no site meter, it can be represented virtually.

Note: Centrally controlled load shedding requires at least one Telstar 80A or Telstar CT, because the Nimbus 100A has no digital input. [Learn more](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren#configuring-load-shedding)


### Further information on the load management of the Pico charging station

[Functional description of Pico load management](/produkte/pico-ladestation/pico-lastmanagement)

[Compatible third-party load management software](/drittsysteme)

[Pico general installation planning: outgoing circuits and fuse protection.](/produkte/pico-ladestation/installationsplanung)

### Billing of e-mobility in the ZEV / tenant electricity model

Billing can be carried out in various ways, each with its specific advantages and disadvantages:

- Billing in a single-tariff or multi-tariff system in the ZEV with [smart-me Billing](https://web.smart-me.com/energiekostenabrechnung/), separately or together with the apartment consumption.

- Billing in a single-tariff system using the post-payment method and the [eCarUp backend](https://web.ecarup.com/referenzen/).

- Billing at a single tariff using highly automated credit card billing via the [eCarUp backend](https://web.ecarup.com/referenzen/).
