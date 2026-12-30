---
title: 'M-Bus gateway failures'
slug: '/stoerungsbehebung/m-bus-gateway-stoerungen'
description: 'This page covers the most common errors relating to the M-Bus gateway'
sidebar_label: 'M-Bus gateway failures'
---
This page covers the most common errors relating to the M-Bus gateway

<details id="nicht-alle-zaehler-gefunden">
<summary>Gateway does not find all meters</summary>

Many M-Bus meters draw their power from the gateway. The M-Bus gateway supports 50 standard loads, the Sirius 250.

The gateway may also display this message: “Too many readout errors. Possibly too many devices or M-BUS loads” («Zu viele Auslesefehler. Möglicherweise zu viele Geräte oder M-BUS Lasten»). 

- Start the search run another 1-2 times. The meter may not always respond during the first search run.

- Check that the sum of the loads does not exceed the value of your gateway.

- Check the wiring and connections. Cables that are too long or too thin lead to losses.

- Only one master may be connected to the same bus. Disconnect any second readout device.

- Not every M-Bus meter is compatible with our gateway. You can find the list of compatible meters on the [M-Bus gateway product page](/produkte/m-bus-gateway)

</details>

<details id="nur-ordner-statt-zaehler">
<summary>Only folders appear in the portal instead of M-Bus meters</summary>

The gateway finds the meters, but only folders without meter values appear in the portal. Other meters on the same gateway work normally.

Reason: The meters were queried too frequently. Some meters, for example water meters from ista, only allow a limited number of readouts and stop delivering values after that.

Solution:

1. Increase the readout interval on the M-Bus gateway to 6 or 12 hours so that the meters are not queried too often again afterwards.

2. Disconnect the affected meters from the power supply and do not query them for 24 hours.

3. Reconnect the meters and start a new search run.

</details>

<details id="zu-viele-zaehler-inbetriebnahme">
<summary>Gateway finds more meters than were installed (during commissioning)</summary>

Reason: Numbering of combined meters

The M-Bus gateway only ever recognises one meter based on the secondary address, which is usually also listed on the acceptance report.

The combined meters are then displayed separately on the portal. For this application, smart-me uses its own numbering logic.

All meters that are not relevant for billing can be [deactivated](/konfiguration/inbetriebnahme/zaehler-loeschen) to save licence costs. Deleting them does not help, as the meter keeps reappearing.

If a meter contains more than 1 meter, these are numbered as follows:

- Main meter = secondary address from the list of the M-Bus gateway (e.g. 71440145)

- Additional meters = secondary address of the main meter, the first digit is deleted (e.g. 7) and a number is counted up at the end (e.g. 14401451,14401452).

- Submeters = These contain the last four digits of the main meter (e.g. 0145) and a four-digit sequential number at the end (e.g. 01450001)

![M-Bus gateway failures – Figure 1](/img/stoerungsbehebung-m-bus-gateway-stoerungen/01.png)

![M-Bus gateway failures – Figure 2](/img/stoerungsbehebung-m-bus-gateway-stoerungen/02.png)

</details>

<details id="zu-viele-zaehler-betrieb">
<summary>Gateway finds more meters than were installed (during operation)</summary>

An unstable connection can lead to incorrect transmission of the serial number. 

- -   Solution 1: These meters can be deactivated, which prevents them from using a licence.

    - Solution 2: Prevent the detection of new devices


How to prevent the detection of new devices

- Select the M-Bus gateway.


- Select the M-Bus gateway gear icon (top right). Note: Do not select the upper gear icon, which is used to configure the meters, but the lower one.

- Edit (Bearbeiten)

- Tick the "Don't allow to add additional meters" checkbox.

- Save (Speichern)


What does this option do?

- Activating the "Don't allow to add additional meters" option prevents devices that do not yet exist in the cloud from being saved. 


What needs to be considered?

- If new devices are added, this option must be deactivated again before the search.


When is this option recommended?

- If M-Bus devices that do not actually exist keep appearing in the portal.

- As a preventive measure :-)


In which cases can this happen?

- In the event of data transmission errors. This occurs more frequently if the M-Bus cable is too long, which reduces the quality of the data transmission, or if the cable is too poorly shielded or exposed to external interference.


Technical explanation

- The standardised M-Bus protocol only has 1 byte for the checksum. The checksum is intended to detect certain errors in the data transmission. Unfortunately, 1 byte is not much and can repeatedly lead to a faulty data packet being regarded as correct and good. In some installations where M-Bus gateways are used, this repeatedly leads to corrupt packets being classified as correct and good, and these are then detected as a new M-Bus device in our cloud and added. The account then drops from Professional to Basic, as the licence coverage is no longer guaranteed.


![M-Bus gateway failures – Figure 3](/img/stoerungsbehebung-m-bus-gateway-stoerungen/03.png)

</details>

<details id="zaehler-offline">
<summary>M-Bus meter is offline</summary>

- Meters drop out irregularly, and it is not always the same meters.

    - The meters need around 10 seconds to respond. If the readout interval is set too short, they have no chance to do so. 

        - Solution: The readout interval can be increased on the M-Bus gateway. 10 seconds per device is recommended.




- Meters always lose the connection at the same time of day (hour and minute). 

    - In this case, the meters may be battery-powered and only allow a certain number of readouts per day in order to preserve the battery. 

        - Solution: The readout interval can be increased to 6 or 12 hours here.




- Meters drop out irregularly, and it is mostly the same meters.

    - External interference on the cables, especially with longer cables, can lead to faulty transmissions.

        - Solution: Keep the meter wiring short.




- Only meters of a certain type are affected.

    - Some meter types need a different M-Bus setting for the readout. 

        - Solution: Look for your meter in the [compatibility list](/produkte/m-bus-gateway#compatible-electricity-heat-water-and-gas-meters) and apply the setting from the “Special remarks” column to each affected meter.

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

- Set the readout interval on the portal.

- Search for devices.

- Check whether all M-Bus meters have delivered current values.


Note: Nothing needs to be changed on the existing M-Bus meters in the smart-me configuration or in Billing.

</details>
