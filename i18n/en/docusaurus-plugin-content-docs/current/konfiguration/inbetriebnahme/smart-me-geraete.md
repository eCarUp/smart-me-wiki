---
title: 'Commissioning smart-me devices'
slug: '/konfiguration/inbetriebnahme/smart-me-geraete'
description: 'Requirements, Installer App and step-by-step instructions for commissioning smart-me meters and charging stations.'
sidebar_label: 'smart-me devices'
---
<NurSprache sprache="de">

## Installation videos

Three videos show the commissioning step by step. They are spoken in German and are therefore only available in the German version of this page.

<div className="row">
<div className="col col--4">

**M-Bus Gateway and Sirius**

<Video src="p_IjROYj34c" title="YouTube video, bringing the M-Bus Gateway and Sirius online – explained in 8 steps" />

</div>
<div className="col col--4">

**Pico charging station**

<Video src="OQXx0WGF1G4" title="YouTube video, commissioning the Pico charging station – online in 8 steps" />

</div>
<div className="col col--4">

**Telstar 80A and CT**

<Video src="3WTB4MQY-gY" title="YouTube video, installing the Telstar 80A / CT and bringing it online" />

</div>
</div>

</NurSprache>

## Preparation

The following must be in place before commissioning

## WiFi requirements

- WiFi 802.11 b/g/n 2.4GHz (no 5GHz or combined network with the same SSID)

- Port 80 UDP and 53 UDP/TCP must be open to the outside. In firewalls, port 80 is often only enabled for TCP, but the devices need UDP.

- The network requires an internet connection.

- The SSID must not be hidden.

- The SSID only supports ASCII characters, excluding $ (Ä, Ö, Ü do not work)

- MAC address filters must be disabled during installation. (The MAC addresses of the devices can only be read via ARP)

- The network requires a DHCP server

- The network must not use the IP range 192.168.4.0/24 (router/gateway 192.168.4.1). The device uses this range internally for its own access point.

- SSID max. 28 characters

- Password max. 63 characters

<details id="hinweis-ip-bereich-192-168-4">
<summary>Note on the IP range 192.168.4.0/24</summary>

Every time it restarts, the device starts an internal access point with the address 192.168.4.1. If the customer's WiFi is in the same range, the device mistakes the router for itself. Connecting to the WiFi and obtaining an IP address via DHCP do work, but DNS requests and data to the cloud do not get through.

Typical symptoms:

- The device connects to the WiFi, transfers only a few KB and stays offline.

- Via a mobile hotspot it comes online and then keeps running on the customer's WiFi as well.

- After a restart or power interruption it is offline again.

Solution: Assign a different IP range to the WiFi, for example 192.168.20.0/24. The easiest way to do this is with a separate network or VLAN just for the smart-me devices. The detour via the hotspot only helps until the next restart.

</details>

## smart-me account

We recommend creating an account in advance and a separate one for each installation. No licences are required for commissioning.

## Installer App

The free Installer App must be installed on your smartphone and the necessary permissions must be granted.

iOS: Location, Local Network, Camera

Android: Location, Camera

## Special tools

- Pico: An RFID card (supplied)

- Telstar 80A, CT and M-Bus Gateway: A small screwdriver to press the T1 button

![Icon of the smart-me Installer App: a pair of crossed tools on a blue background](/img/konfiguration-inbetriebnahme/01.png)

[App Store](https://apps.apple.com/ch/app/smart-me-installer/id6502614018)

[Play Store](https://play.google.com/store/apps/details?id=smartme.installer&hl=de_CH)

## Installation

## Quick guide

1.  Check the WiFi requirements (see above)

2.  Download the free app for [Android](https://play.google.com/store/apps/details?id=smartme.installer&hl=de_CH) or [iOS](https://apps.apple.com/ch/app/smart-me-installer/id6502614018).

3.  Grant the app permissions

4.  Connect your smartphone or tablet to the WiFi in which you want to install the smart-me device.

5.  Start the app and log in with the corresponding account or create an account.

6.  In the menu, use Diagnosis (Diagnose) to check whether the servers can be reached.

7.  Tap "Install device" (Gerät installieren) (+) at the bottom right

8.  For an installation with WiFi, it can be added at the top.

9.  Tap "Add device" (Gerät hinzufügen) (+) at the bottom right

10.  Scan the QR code

11.  For Pico, choose whether you want to use WiFi or mobile (4G).

12.  Select "Connect to the device's WiFi" (Verbinde mit WLAN des Gerätes)

13.  Press T1 or hold up the RFID card. Note: The Pico must be installed within 15 minutes of switching on the power.

14.  Select "WiFi quick connect" (WLAN quick connect)

15.  Wait until you are prompted to connect to smart-me\_xxxxxx.

16.  Wait until the installation has completed successfully.

17.  Assign a name.

18.  Device-specific setting

     - Telstar CT: Set the transformer ratio (select CT / edit / enter transformer ratio)

     - M-Bus: The scan must be started via the web portal (gear icon / start scan)

     - Kamstrup:  Meter key (three gear icons / meter key / save)

If the installation fails, please follow the detailed instructions including the error descriptions.

## Detailed instructions including error descriptions

<div className="row">
<div className="col col--4">

**1. WiFi connection**

Connect the smartphone to the same 2.4 GHz WiFi that the devices are to use later.

</div>
<div className="col col--4">

**2. Creation / connection**

<div className="text--center">

![Welcome screen of the Installer App with the LOG IN and Register buttons](/img/konfiguration-inbetriebnahme/02.jpg)

</div>

</div>
<div className="col col--4">

**3. Account creation**

<div className="text--center">

![Registration form of the app with email, password and confirmation](/img/konfiguration-inbetriebnahme/04.jpg)

</div>

**Possible problems:** If the email address is already in use, a different one must be used.

</div>
</div>

<div className="row">
<div className="col col--4">

**4. Account login**

<div className="text--center">

![Login form of the app with email and password](/img/konfiguration-inbetriebnahme/05.jpg)

</div>

**Possible problems:** If you cannot log in, check whether the WiFi has an internet connection and whether the username and password are correct.

</div>
<div className="col col--4">

**5. Diagnosis**

<div className="text--center">

![WiFi check with signal strength, WiFi frequency and server reachability](/img/konfiguration-inbetriebnahme/06.png)

</div>

This step is optional. What matters is that "Server reachable" (Server erreichbar) is set to *Yes*.

If the warning about the 5 GHz network appears, a 2.4 GHz network must also be available. The smartphone cannot be forced to use it — which is why this is only a warning.

</div>
<div className="col col--4">

**6. Tap "Add device" (Gerät hinzufügen) (+)**

<div className="text--center">

![Empty device list of the app with the plus button at the bottom right](/img/konfiguration-inbetriebnahme/07.jpg)

</div>

</div>
</div>

<div className="row">
<div className="col col--4">

**7. Tap "Edit" (Editieren)**

<div className="text--center">

![Device list with Edit highlighted in green next to the installation WiFi](/img/konfiguration-inbetriebnahme/08.jpg)

</div>

**Note:** This step is not required if Picos are commissioned via 4G.

</div>
<div className="col col--4">

**8. Enter the WiFi password**

<div className="text--center">

![Input field for the password of the installation WiFi](/img/konfiguration-inbetriebnahme/09.jpg)

</div>

**Possible problems:** If the SSID shows `<<unknown>>`, location must be enabled and the smartphone must be connected to a WiFi network.

</div>
<div className="col col--4">

**9. Tap "Add device" (Gerät hinzufügen) (+)**

<div className="text--center">

![Device list with the installation WiFi set and the plus button at the bottom right](/img/konfiguration-inbetriebnahme/10.jpg)

</div>

</div>
</div>

<div className="row">
<div className="col col--4">

**10. Scan the QR code**

<div className="text--center">

![QR code scanner of the app over the type plate of a meter](/img/konfiguration-inbetriebnahme/11.jpg)

</div>

**Possible problems:** If the QR code is not recognised, the serial number can also be entered manually.

</div>
<div className="col col--4">

**11. Connect to the meter's WiFi**

<div className="text--center">

![Device list with the prompt to connect to the device's WiFi](/img/konfiguration-inbetriebnahme/12.jpg)

</div>

</div>
<div className="col col--4">

**12. Pico only: "Select connection type" (Verbindungsart auswählen)**

<div className="text--center">

![Connection type dialog with the WiFi and MOBILE buttons](/img/konfiguration-inbetriebnahme/13.jpg)

</div>

</div>
</div>

<div className="row">
<div className="col col--4">

**13. Press the T1 button or scan RFID**

<div className="text--center">

![Instructions with a drawing showing how to hold down the T1 button on the device](/img/konfiguration-inbetriebnahme/14.jpg)

</div>

**Note for Pico:** You have 15 minutes per Pico to complete the installation. After that, the Pico must be restarted and the process started again from the beginning.

</div>
<div className="col col--4">

**14. Wait until the connection is established**

<div className="text--center">

![Device list with the green message Successful](/img/konfiguration-inbetriebnahme/15.jpg)

</div>

</div>
</div>

## Device-specific setting

## Telstar CT

### Setting the transformer ratio

<div className="row">
<div className="col col--8">

- Select the CT meter and edit it 

- Enter the transformer ratio 

- The transformer ratio can be locked. This protects against unwanted changes by unauthorised persons. To unlock the transformer ratio,  the device must be installed again with the smart-me app.

</div>
<div className="col col--4 bild--mitte">

![Device details in the app with the transformer factor 200:5 and the "Lock transformer factor" (Wandlerfaktor sperren) switch](/img/konfiguration-inbetriebnahme/16.jpg)

</div>
</div>

### Note:

The transformer ratio does not change historical data. This step should therefore be carried out immediately after commissioning.

## M-Bus Gateway / Sirius

### Instructions for both M-Bus Gateways

Hardware installation steps:

1.  Install the device (wire the M-Bus, apply voltage)

2.  Complete the installation with the app according to the instructions.
    (Link the hardware to the WiFi and the target account. WiFi 2.4GHz)

3.  Under configuration in the app or on the desktop, start the  "automatic scan" (automatischer Suchlauf) to find the devices.

The commissioning of the heat and water meters, on the other hand, is still carried out by the supplier (e.g. Neovac, Ista, GWF, Techem etc.). In most cases, these companies connect their own M-Bus master in the technical room so that they can check whether the meters actually reach the M-Bus.

A commissioning report is then created, and only after that is our M-Bus Gateway reconnected.

With the corresponding documents, the individual meters can then be assigned to the correct apartments in the smart-me Cloud and the configuration can be completed.

The required information

- List of all installed meters

- M-Bus address (we only need the secondary address, the primary address is not relevant for us)

- Assignment to the apartment (apartment designation)

- Type of meter (heat, domestic hot water or cold water etc.)

Important: The secondary address must be unique per smart-me account; in addition, for combined heat/cooling meters, the combination of the last 4 digits must be unique in the account. The easiest way is to use the device serial number.

Result of the automatic scan

![Result of the scan in the portal: status, last connection and a list of 19 found meters with their secondary address](/img/konfiguration-inbetriebnahme/17.png)

Automatic meter creation after the scan
(takes a few minutes)

![Meter tree of an apartment with the entries cooling, electricity, heat and domestic hot water](/img/konfiguration-inbetriebnahme/18.png)

### Numbering for combined meters

The M-Bus Gateway only ever recognises one meter by its secondary address, which is usually also listed on the acceptance report.

The combined meters are then displayed separately in the portal. For this application, smart-me uses its own numbering logic.

All meters not relevant for billing can be [deactivated](/konfiguration/inbetriebnahme/zaehler-loeschen) to save licence costs. Deleting them does not help, as the meter keeps reappearing.

If a meter contains more than 1 meter, they are numbered as follows:

- Main meter = secondary address from the list of the M-Bus Gateway (e.g. 71440145)

- Additional meters = secondary address of the main meter, the first 1 or 2 digits are removed (e.g. 7) and a number is counted up at the end (e.g. 14401451,14401452).

- Sub-meters = these contain the last four digits of the main meter (e.g. 0145) and a four-digit sequence number at the end (e.g. 01450001)

Note on leading zeros: If a meter has, for example, the number 1000017, the leading zeros are not taken into account after truncation, i.e. e.g. 000017, and are appended at the end, e.g. 1700001

![Single found meter "Heat 71440145" with its addressing](/img/konfiguration-inbetriebnahme/19.png)

![Four meters of a combined meter: Cold twice, Heat once and Water once](/img/konfiguration-inbetriebnahme/20.png)

### Searching for devices with the M-Bus Gateway

Further configuration must be done in the web portal

Edit

- Change the interval. The M-Bus needs 10 seconds per device for reading.

Starting the device scan on the M-Bus Gateway

1.  At the top right, click the gear icon (settings) 

2.  Search devices (Geräte suchen)

3.  Confirm the search with "Yes" (Ja)

Note: The search can take several minutes.

Gateway does not find all meters

- Run the scan again  (1–2 times). A meter may not always be found in the first scan.

- You can find further causes on the page [M-Bus gateway failures](/stoerungsbehebung/m-bus-gateway-stoerungen) 

Gateway finds more meters than were installed

- Mostly during commissioning: Depending on the M-Bus meter, it may create several sub-meters. You can recognise them by the serial number being shifted one digit to the left, followed by an increasing number, starting with 1. Example: main meter 00200001, sub-meter 02000011

- You can find further causes on the page [M-Bus gateway failures](/stoerungsbehebung/m-bus-gateway-stoerungen) 

![Menu of the M-Bus Gateway in the portal with the "Search devices" (Geräte suchen) button highlighted in green](/img/konfiguration-inbetriebnahme/21.png)

### Preventing the M-Bus Gateway from detecting new devices

How is the option activated?

- Select the M-Bus Gateway.

- Select the M-Bus Gateway gear icon (top right). Note: Do not select the upper gear icon, which is used for configuring the meters, but the lower one.

- Edit

- Tick "Don't allow to add additional meters".

- Save

What does this option do?

- Activating the option "Don't allow to add additional meters" prevents devices that do not yet exist in the cloud from being saved. 

What should be considered?

- When new devices are added, this option must be deactivated again before the search.

When is this option recommended?

- When M-Bus devices that do not exist keep appearing in the portal.

- For preventive reasons :-)

In which cases can this happen?

- In the event of errors in data transmission. This happens more often when the M-Bus cable is too long and the quality of the data transmission decreases as a result, or when the cable is poorly shielded or exposed to external interference.

Technical explanation

- The standardised M-Bus protocol has only 1 byte for the checksum. The checksum is intended to detect certain errors in data transmission. Unfortunately, 1 byte is not much and can repeatedly lead to a faulty data packet being regarded as correct and valid. In some installations using M-Bus Gateways, this repeatedly results in corrupt packets being classified as correct and valid, which are then detected and added to our cloud as a new M-Bus device. The account then drops from Professional to Basic, as licence coverage is no longer ensured.

![Settings of the M-Bus Gateway with the "Don't allow to add additional meters" checkbox and the Save button highlighted](/img/konfiguration-inbetriebnahme/22.png)

## Pico EV Charger

### Checking the WiFi connection

After the Pico has been installed, an icon appears in the top right corner indicating the connection type.

If the Pico is to be connected via WiFi, it is advisable to briefly check whether the icon shows a WiFi symbol and not 4G. 

If 4G appears even though the Pico should be connected via WiFi, the Pico must be reinstalled. This can happen if a step during installation was not carried out correctly, e.g. the WiFi password.

![Status display of a Pico charging station in the portal with the WiFi symbol highlighted in red](/img/konfiguration-inbetriebnahme/23.png)

### Pico configuration & load management

<Kacheln min="16rem">

<Kachel titel="Pico Configuration" href="/konfiguration/inbetriebnahme/pico-konfiguration">

Configure the individual design and behaviour of the Pico and its load group membership.

</Kachel>
<Kachel titel="Multilevel load management" href="/konfiguration/multilevel-lastmanagement/mlm-konfigurieren">

Configure the Pico in a higher-level load management for the entire building or site.

</Kachel>
</Kacheln>


![Status display of a Pico charging station in the portal with the WiFi symbol highlighted in red](/img/konfiguration-inbetriebnahme/23.png)

## Tips and tricks

### Commissioning several devices

<div className="row">
<div className="col col--8">

In this step you can commission several meters at the same time to speed up commissioning when there are many meters.

</div>
<div className="col col--4 bild--mitte">

![Device list with the installation WiFi set and the plus button at the bottom right](/img/konfiguration-inbetriebnahme/10.jpg)

</div>
</div>

### Logging out

<div className="row">
<div className="col col--4">

1.  At the top left, tap the three lines and select Profile (Profil)

2.  At the bottom, select Log out (Ausloggen)

3.  Logged out

</div>
<div className="col col--4 bild--mitte">

![Side menu of the app with the User Profile entry highlighted](/img/konfiguration-inbetriebnahme/26.jpg)

</div>
<div className="col col--4 bild--mitte">

![Profile page of the app with the Log out button at the bottom](/img/konfiguration-inbetriebnahme/27.jpg)

</div>
</div>

### Installation failed

If the installation fails and you want to try again, please close the app completely and then reopen it. This ensures that no cached information is used.


## FAQ

<details id="der-internetanbieter-wird-gewechselt-was-muss-ich-machen">
<summary>The internet provider is changing, what do I need to do?</summary>

If the meters are connected to a technical WiFi and/or a dedicated access point, the SSID and password usually do not change. In that case, changing the internet provider is usually not a problem.

If the SSID and password of a private WiFi are used, there are two options:

- Solution 1: Set up a guest WiFi on the new router with the same SSID and password as the old one. The meters will then automatically connect to this WiFi, which is identical to the old one.

- Solution 2: Re-register each meter individually so that the new data is stored locally on each meter. The installation is carried out exactly like a new installation. The  meter must under no circumstances be deleted, as otherwise all historical data will be lost. During a reinstallation, our cloud environment recognises that the serial number already exists in the account and simply adds the new values.

</details>

<details id="wie-kann-ich-ein-gerät-neu-starten-reboot">
<summary>How can I restart (reboot) a device?</summary>

All devices can be restarted with a power interruption.

3-phase meters: Press T1 and T2 simultaneously for 10 seconds.

Pico: In the portal, select the gear icon at the top right, advanced actions, restart. Only works if the Pico is online.

Kamstrup modules: Remove the module from the meter, wait 10 seconds and plug it back in.

M-Bus Gateway and single-phase meters: These devices can only be restarted with a power interruption.

</details>

<details id="kann-ich-mein-gerät-mit-mehreren-wifi-netzwerken-nutzen">
<summary>Can I use my device with several WiFi networks?</summary>

Yes, the smart-me device (except the [Pico charging station](/produkte/pico-ladestation)) stores up to 3 different WiFi networks. You only need to install it once on each network, and the device will then always automatically select the network with the best radio connection.

</details>

<details id="kann-ich-den-zählerstand-auf-null-zurücksetzten">
<summary>Can I reset the meter reading to zero?</summary>

No, since our meters are used for billing, it is not possible to reset them.

</details>

<details id="wo-wird-das-wifi-passwort-gespeichert">
<summary>Where is the WiFi password stored?</summary>

The WiFi password is stored exclusively on the smart-me device and is never transmitted to a server. 

</details>

<details id="werden-die-einstellungen-und-zählerstände-gespeichert-falls-der-strom-ausfällt">
<summary>Are the settings and meter readings saved in the event of a power failure?</summary>

Yes, the device saves all settings and values in the event of a power failure. As soon as the power supply is restored, the device automatically connects to the WiFi and returns to the state it was in before the failure. 

</details>

<details id="wie-kann-ich-eine-neues-wifi-hinterlegen-ohne-die-bestehenden-daten-zu-verlieren">
<summary>How can I add a new WiFi without losing the existing data?</summary>

To add another network, the device must be properly installed with the smart-me app. If it has not previously been deleted from the cloud, energy data and configuration settings are retained.

</details>

<details id="können-die-gespeicherten-wifi-informationen-gelöscht-werden">
<summary>Can the stored WiFi information be deleted?</summary>

The WiFi information is only stored on the device. The data can be deleted as follows:

- Press the button on the smart-me device for 10 s. For Pico, the RFID card must be held up no later than 15 minutes after the restart (power off).

- Use a smartphone to connect to the smart-me WiFi (the name of the WiFi network is smart-me\_XXXXXX, where X stands for the serial number of the smart-me device)

- Use a browser to connect to the IP 192.168.1.1.

- Select the unwanted WiFi, press remove and restart the device.

</details>

<details id="wie-finde-ich-die-mac-adresse-meines-smart-me-geräts-raus">
<summary>How do I find out the MAC address of my smart-me device?</summary>

There is no direct way to find out the MAC\-address. If you have a Professional licence, you can enable DNS in the advanced settings of the smart-me device and select the Internal IP option. The IP can be determined by pinging the DNS name; it can then be compared with the IP / MAC table on the router.

</details>

<details id="kann-das-mesh-netzwerk-deaktiviert-werden">
<summary>Can the mesh network be deactivated?</summary>

The 3-phase meters Telstar and Telstar CT create a mesh network. It cannot be deactivated.

</details>

<details id="kann-ich-ein-gerät-von-einem-smart-me-konto-zu-einem-anderen-schieben">
<summary>Can I move a device from one smart-me account to another?</summary>

- The historical data cannot be moved. 

- However, the device can be installed in another account with a new installation.

</details>

<details id="mit-welchem-zählerstand-wird-ein-smart-me-zähler-ausgeliefert">
<summary>What meter reading does a smart-me meter have on delivery?</summary>

0

</details>

<details id="was-passiert-wenn-ich-ein-zähler-deaktiviere">
<summary>What happens when I deactivate a meter?</summary>

All data already stored in the cloud is retained. After deactivation, no further data is stored. No licence costs are incurred for deactivated meters.

</details>

<details id="kann-auf-den-smart-me-geräten-ein-proxy-konfiguriert-werden">
<summary>Can a proxy be configured on the smart-me devices?</summary>

No

</details>
