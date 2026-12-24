---
title: 'M-Bus gateway failures'
slug: '/stoerungsbehebung/m-bus-gateway-stoerungen'
description: 'This page covers the most common errors related to the M-Bus gateway'
sidebar_label: 'M-Bus gateway failures'
---
This page covers the most common errors related to the M-Bus gateway

<details id="nicht-alle-zaehler-gefunden">
<summary>Gateway does not find all meters</summary>

Many M-Bus meters draw their power from the gateway. Our gateway supports 50 standard loads. 

- Run the search 1-2 more times. A meter does not always respond during the first search.

- Check that the sum of the loads does not exceed 50.

- Cables that are too long or meters that are too thin cause losses on the lines.

- Not every M-Bus meter is compatible with our gateway. You can find the list of compatible meters on the [M-Bus gateway product page](/produkte/m-bus-gateway)

</details>

<details id="zu-viele-zaehler-inbetriebnahme">
<summary>Gateway finds more meters than were installed (during commissioning)</summary>

Reason: numbering of combination meters

The M-Bus gateway detects only one meter at a time based on the secondary address, which is usually also listed on the acceptance report.

The combination meters are then displayed separately in the portal. smart-me uses its own numbering logic for this application.

All meters that are not relevant for billing can be [deactivated](/konfiguration/inbetriebnahme/zaehler-loeschen) to save license costs. Deleting them does not help, as the meter keeps reappearing.

If a meter contains more than 1 meter, they are numbered as follows:

- Main meter = secondary address from the list of the M-Bus gateway (e.g. 71440145)

- Additional meters = secondary address of the main meter, the first digit is removed (e.g. 7) and a number is incremented at the end (e.g. 14401451,14401452).

- Submeters = these contain the last four digits of the main meter (e.g. 0145) and a four-digit sequence number at the end (e.g. 01450001)

![M-Bus gateway failures – Figure 1](/img/stoerungsbehebung-m-bus-gateway-stoerungen/01.png)

![M-Bus gateway failures – Figure 2](/img/stoerungsbehebung-m-bus-gateway-stoerungen/02.png)

</details>

<details id="zu-viele-zaehler-betrieb">
<summary>Gateway finds more meters than were installed (during operation)</summary>

An unstable connection can lead to incorrect transmission of the serial number. 

- -   Solution 1: These meters can be deactivated, which prevents them from using a license.

    - Solution 2: Prevent the detection of new devices


How to prevent the detection of new devices

- Select the M-Bus gateway.


- Select the M-Bus gateway gear icon (top right). Note: Do not select the upper gear icon, which is used to configure the meters, but the lower one.

- Edit (Bearbeiten)

- Tick "Don't allow to add additional meters".

- Save (Speichern)


What does this option do?

- Activating the option "Don't allow to add additional meters" prevents devices that do not yet exist in the cloud from being saved. 


What do I need to keep in mind?

- When adding new devices, this option must be deactivated again before the search.


When is this option recommended?

- When M-Bus devices that do not exist keep appearing in the portal.

- As a preventive measure :-)


In which cases can this happen?

- When errors occur in the data transmission. This happens more often when the M-Bus cable is too long and the quality of the data transmission therefore drops, or when the cable is poorly shielded or exposed to external interference.


Technical explanation

- The standardized M-Bus protocol has only 1 byte for the checksum. The checksum is intended to detect certain errors in the data transmission. Unfortunately, 1 byte is not much and can repeatedly lead to a faulty data packet being considered correct and valid. In some installations where M-Bus gateways are used, this repeatedly causes corrupt packets to be classified as correct and valid, which are then detected and added as a new M-Bus device in our cloud. The account then drops from Professional to Basic, as license coverage is no longer ensured.


![M-Bus gateway failures – Figure 3](/img/stoerungsbehebung-m-bus-gateway-stoerungen/03.png)

</details>

<details id="zaehler-offline">
<summary>M-Bus meter is offline</summary>

- Meters drop out irregularly, and it is not always the same meters.

    - The meters need about 10 seconds to respond. If the readout interval is set too short, they have no chance to do so. 

        - Solution: The readout interval can be increased on the M-Bus gateway. 10 seconds per device are recommended.




- Meters always lose the connection at the same time of day (hour and minute). 

    - In this case, the meters may be battery-powered and only allow a certain number of readouts per day to preserve the battery. 

        - Solution: Here the readout interval can be increased to 6 or 12 hours.




- Meters drop out irregularly, and it is mostly the same meters.

    - External interference on the lines, especially with longer lines, can lead to faulty transmissions.

        - Solution: Keep the meter wiring short.

</details>

<details id="werte-stimmen-nicht">
<summary>Meter values do not match the physical meter</summary>

- Check the settings under **Setup → Meters and folders** (Konfiguration → Zähler und Ordner).

- Check the wiring between the meter and the gateway.

- Not every M-Bus meter is compatible with our gateway. You can find the list of compatible meters on the [M-Bus gateway product page](/produkte/m-bus-gateway)

</details>

<details id="gateway-austauschen">
<summary>Replacing the M-Bus gateway</summary>

- Install the new M-Bus gateway and move the wiring to the new gateway.

- Commission the M-Bus.

- Set the readout interval in the portal.

- Search for devices.

- Check whether all M-Bus meters have delivered current values.


Note: Nothing needs to be changed for the existing M-Bus meters in the smart-me configuration or in Billing.

</details>
