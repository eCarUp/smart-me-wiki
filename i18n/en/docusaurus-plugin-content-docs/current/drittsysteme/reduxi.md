---
title: 'Reduxi'
slug: '/drittsysteme/reduxi'
description: 'The AI-powered energy management system Reduxi reads smart-me meters and charging stations directly via Modbus TCP.'
sidebar_label: 'Reduxi'
---
<div className="row">
<div className="col col--7">

The AI-powered energy management system Reduxi reads smart-me meters and charging stations directly via Modbus TCP.

Reduxi is a European energy technology company headquartered in Vienna with development in Slovenia and further offices in Sweden and Germany. The Reduxi Controller coordinates photovoltaic systems, battery storage, heat pumps and charging stations; the Reduxi App shows the values in real time. For an additional fee, the AI Energy Manager takes over control using consumption forecasts instead of fixed rules. According to the company, Reduxi is in use in more than 20 European countries and supports more than 2500 device types.

</div>
<div className="col col--5 bild--mitte">

![Reduxi logo: a turquoise lightning bolt next to the reduxi lettering](/img/drittsysteme-reduxi/logo.png)

</div>
</div>

**Target group:**

- Single-family home

- Multi-family building

- Commercial and industrial


**Connection type:**

Direct integration via Modbus TCP for local communication.


**Requirement:**

- smart-me Professional subscription. [Learn more](/planung/cloud-lizenzen)

## Integrated devices

These devices are available in Reduxi as a standard integration via Modbus TCP:

- [smart-me 3-Phase Meter Telstar](/produkte/telstar-80a)

- [3-Phase Meter Telstar CT](/produkte/telstar-ct)

- [Pico charging station](/produkte/pico-ladestation)

## Quick guide

1.  [Enable Modbus TCP on the smart-me device](/schnittstellen/modbus-tcp#activating-modbus-tcp).

2.  Note the IP address or hostname of the device. Both are shown in the portal under **Device → Configuration → Advanced Settings** (Gerät → Konfiguration → Erweiterte Einstellungen). Other ways to determine the address are described under [Finding the address of the device](/schnittstellen/modbus-tcp#finding-the-device-address).

3.  When adding the device in Reduxi, search for the manufacturer **smart-me** and select the matching model.

4.  Enter the IP address or hostname and save.

For the Pico, load management imposes restrictions: only a single device or the master of a group can be reached via Modbus TCP. The details are described under [Pico and Modbus TCP specifics](/schnittstellen/modbus-tcp#pico-specific-notes-on-modbus-tcp).

## Contact

<Kacheln min="20rem">

<Kachel titel="Reduxi FlexCo">

Manufacturer of the Reduxi Controller and the platform.

Europaplatz 2, A-1150 Vienna

+43 676 3246681 · [info@reduxi.eu](mailto:info@reduxi.eu) · [www.reduxi.eu](https://www.reduxi.eu/du/)

</Kachel>

<Kachel titel="Where to buy">

Reduxi sells through distributors. No distributor is currently listed for Switzerland — enquiries go directly to Reduxi.

[Overview of distributors](https://www.reduxi.eu/du/wo-zu-kaufen/)

</Kachel>

</Kacheln>
