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

The following items must be in place before commissioning

## WiFi requirements

- WiFi 802.11 b/g/n 2.4GHz (no 5GHz or combined network with the same SSID)

- Ports 80 UDP and 53 UDP/TCP must be open to the outside. In firewalls, port 80 is often only open for TCP, but the devices need UDP.

- The network requires an internet connection.

- The SSID must not be hidden.

- The SSID only supports ASCII symbols excluding $ (Ä,Ö,Ü do not work)

- MAC address filters must be disabled during installation. (The MAC addresses of the devices can only be read out via ARP)

- The network requires a DHCP server

- The network must not use the IP range 192.168.4.0/24 (router/gateway 192.168.4.1). The device uses this range internally for its own access point.

- SSID max. 28 characters

- Password max. 63 characters

<details id="hinweis-ip-bereich-192-168-4">
<summary>Note on the IP range 192.168.4.0/24</summary>

At every restart, the device starts an internal access point with the address 192.168.4.1. If the customer's WiFi is in the same range, the device mistakes the router for itself. The connection to the WiFi and the IP assignment via DHCP do work, but DNS requests and data to the cloud do not get through.

Typical symptoms:

- The device connects to the WiFi, transmits only a few KB and remains offline.

- Via a mobile phone hotspot it comes online and then continues to run in the customer's WiFi as well.

- After a restart or power interruption it is offline again.

Solution: Assign a different IP range to the WiFi, for example 192.168.20.0/24. The easiest way to do this is with a separate network or VLAN just for the smart-me devices. The workaround via the hotspot only helps until the next restart.

</details>

## smart-me account

We recommend creating an account in advance and separately for each installation. No licenses are required for commissioning.

## Installer App

The free Installer App must be installed on your smartphone and the necessary permissions must be granted.

IOS: Location, Local Network, Camera

Android: Location, Camera

## Special tools

- Pico: An RFID card (included)

- Telstar 80A, CT and M-Bus Gateway: A small screwdriver for pressing the T1 button

![Icon of the smart-me Installer App: a crossed pair of tools on a blue background](/img/konfiguration-inbetriebnahme/01.png)

[App Store](https://apps.apple.com/ch/app/smart-me-installer/id6502614018)

[Play Store](https://play.google.com/store/apps/details?id=smartme.installer&hl=de_CH)

## Installation

## Quick guide

1.  Check the WiFi requirements (see above)

2.  Download the free app for [Android](https://play.google.com/store/apps/details?id=smartme.installer&hl=de_CH) or [iOS](https://apps.apple.com/ch/app/smart-me-installer/id6502614018).

3.  Grant the app's permissions

4.  Connect your smartphone or tablet to the WiFi in which you want to install the smart-me device.

5.  Start the app and log in with the relevant account or create an account.

6.  In the menu, use Diagnostics (Diagnose) to check whether the servers are reachable.

7.  Click "Install device" (Gerät installieren) (+) at the bottom right

8.  For an installation with WiFi, this can be added at the top.

9.  Click "Add device" (Gerät hinzufügen) (+) at the bottom right

10.  Scan the QR code

11.  For Pico, select whether you want to use WiFi or Mobile (4G).

12.  Select "Connect to the device's WiFi" (Verbinde mit WLAN des Gerätes)

13.  Press T1 or hold up the RFID card. Note: The Pico must be installed within 15 minutes of switching on the power.

14.  Select "WLAN quick connect"

15.  Wait until you are prompted to connect to smart-me\_xxxxxx.

16.  Wait until the installation has been completed successfully.

17.  Assign a name.

18.  Device-specific setting

     - Telstar CT: Set the transformer ratio (select CT / edit / enter transformer ratio)

     - M-Bus: The search must be started via the web portal (gear icon / start search)

     - Kamstrup:  Meter key (three gear icons / meter key / save)

If the installation fails, please follow the detailed instructions including error descriptions.

## Detailed instructions including error descriptions

<div className="row">
<div className="col col--4">

**1. WiFi connection**

Connect the smartphone to the same 2.4 GHz WiFi that the devices will later use.

</div>
<div className="col col--4">

**2. Creation / connection**

<div className="text--center">

![Welcome screen of the Installer App with the LOG IN and Register (Registrieren) buttons](/img/konfiguration-inbetriebnahme/02.jpg)

</div>

</div>
<div className="col col--4">

**3. Account creation**

<div className="text--center">

![Registration form of the app with email, password and confirmation](/img/konfiguration-inbetriebnahme/04_EN.jpg)

</div>

**Possible problems:** If the email address is already in use, a different one must be used.

</div>
</div>

<div className="row">
<div className="col col--4">

**4. Account login**

<div className="text--center">

![Login form of the app with email and password](/img/konfiguration-inbetriebnahme/05_EN.jpg)

</div>

**Possible problems:** If you cannot log in, check whether the WiFi has an internet connection and whether the username and password are correct.

</div>
<div className="col col--4">

**5. Diagnostics**

<div className="text--center">

![WiFi check with signal strength, WiFi frequency and server reachability](/img/konfiguration-inbetriebnahme/06.png)

</div>

This step is optional. What matters is that "Server reachable" (Server erreichbar) is set to *Yes*.

If the warning about the 5 GHz network appears, a 2.4 GHz network must also be available. The smartphone cannot be forced to use it — hence only a warning.

</div>
<div className="col col--4">

**6. Click "Add device" (Gerät hinzufügen) (+)**

<div className="text--center">

![Empty device list of the app with the plus button at the bottom right](/img/konfiguration-inbetriebnahme/07_EN.jpg)

</div>

</div>
</div>

<div className="row">
<div className="col col--4">

**7. Click "Edit" (Editieren)**

<div className="text--center">

![Device list with Edit (Editieren) highlighted in green next to the installation WiFi](/img/konfiguration-inbetriebnahme/08_EN.jpg)

</div>

**Note:** This step does not apply if Picos are commissioned via 4G.

</div>
<div className="col col--4">

**8. Enter the WiFi password**

<div className="text--center">

![Input field for the password of the installation WiFi](/img/konfiguration-inbetriebnahme/09_EN.jpg)

</div>

**Possible problems:** If the SSID is shown as `<<unknown>>`, location must be enabled and the smartphone must be connected to a WiFi.

</div>
<div className="col col--4">

**9. Click "Add device" (Gerät hinzufügen) (+)**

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

**Possible problems:** If the QR code is not recognized, the serial number can also be entered manually.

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

![Connection type dialog with the WLAN and MOBILE buttons](/img/konfiguration-inbetriebnahme/13.jpg)

</div>

</div>
</div>

<div className="row">
<div className="col col--4">

**13. Press the T1 button or scan RFID**

<div className="text--center">

![Instructions with a drawing showing how to hold down the T1 button on the device](/img/konfiguration-inbetriebnahme/14_EN.jpg)

</div>

**Note for Pico:** You have 15 minutes per Pico to complete the installation. After that, the Pico must be restarted and the process begun again from the start.

</div>
<div className="col col--4">

**14. Wait until the connection is established**

<div className="text--center">

![Device list with the green message Successful (Erfolgreich)](/img/konfiguration-inbetriebnahme/15.jpg)

</div>

</div>
</div>

## Device-specific setting

## Telstar CT

### Setting the transformer ratio

<div className="row">
<div className="col col--8">

- Select and edit the CT meter 

- Enter the transformer ratio 

- The transformer ratio can be locked. This serves as protection against unwanted changes by unauthorized persons. To unlock the transformer ratio,  the device must be installed again with the smart-me Installer App.

</div>
<div className="col col--4 bild--mitte">

![Device details in the app with the transformer factor 200:5 and the switch "Lock transformer factor" (Wandlerfaktor sperren)](/img/konfiguration-inbetriebnahme/16_EN.jpg)

</div>
</div>

### Note:

The transformer ratio does not change any historical data. This step should therefore be carried out immediately after commissioning.

## M-Bus Gateway / Sirius

### Instructions for both M-Bus Gateways

Hardware installation steps:

1.  Install the device (wire the M-Bus, apply voltage)

2.  Use the app to complete the installation according to the instructions.
    (Link the hardware to the WiFi and target account. WiFi 2.4GHz)

3.  Under Configuration (Konfiguration) in the app or on the desktop, start the "automatic search" (automatischen Suchlauf) to find the devices.

The commissioning of the heat and water meters, on the other hand, is still carried out by the supplier (e.g. Neovac, Ista, GWF, Techem etc.). In most cases, these companies connect their own M-Bus master in the technical room for this purpose so that they can check whether the meters are also reaching the M-Bus.

A commissioning report is then drawn up, and only after that is our M-Bus Gateway connected again.

With the corresponding documents, the respective meters can then be assigned to the correct apartments in the smart-me Cloud and the configuration can be completed.

Below is the necessary information

- List of all installed meters

- M-Bus address (we only need the secondary address, the primary address is not relevant for us)

- Assignment to the apartment (apartment name)

- Type of meter (heat, domestic hot water or cold water etc.)

Important: The secondary address must be unique per smart-me account. In addition, for combined heating/cooling meters, the number combination of the last 4 digits must be unique in the account. The easiest option is to use the device serial number.

Result of the automatic search

![Result of the search in the portal: status, last connection and a list of 19 meters found with their secondary address](/img/konfiguration-inbetriebnahme/17.png)

Automatic meter creation after the search
(takes a few minutes)

![Meter tree of an apartment with the entries cooling, electricity, heat and domestic hot water](/img/konfiguration-inbetriebnahme/18.png)

### Numbering of combined meters

The M-Bus Gateway only ever recognizes one meter based on the secondary address, which is usually also listed on the acceptance report.

The combined meters are then displayed separately on the portal. smart-me uses its own numbering logic for this application.

All meters that are not relevant for billing can be [deactivated](/konfiguration/inbetriebnahme/zaehler-loeschen) to save license costs. Deleting them does not serve the purpose, as the meter will keep reappearing.

If a meter contains more than 1 meter, these are numbered as follows:

- Main meter = secondary address from the list of the M-Bus Gateway (e.g. 71440145)

- Further meters = secondary address of the main meter, the first 1 or 2 digits are deleted (e.g. 7) and a number is incremented at the end (e.g. 14401451,14401452).

- Submeters = these contain the last four digits of the main meter (e.g. 0145) and a four-digit sequence number at the end (e.g. 01450001)

Note on leading 0s: If a meter has the number 1000017, for example, the leading 0s are not taken into account after truncation, i.e. 000017, and are appended at the end, e.g. 1700001

![Single meter found "Heat 71440145" with its addressing](/img/konfiguration-inbetriebnahme/19.png)

![Four meters of a combined meter: twice Cold, once Heat and once Water](/img/konfiguration-inbetriebnahme/20.png)

### Searching for M-Bus Gateway devices

Further configurations must be made in the web portal

Edit

- Change the interval. The M-Bus needs 10 seconds per device for reading.

Start the device search on the M-Bus Gateway

1.  Click the gear icon (settings) at the top right 

2.  Search for devices (Geräte suchen)

3.  Confirm the search with "Yes" (Ja)

Note: The search can take several minutes.

Gateway does not find all meters

- Start the search  again (1-2x). The meter may not always be found during the first search.

- You can find further causes on the page [M-Bus gateway failures](/stoerungsbehebung/m-bus-gateway-stoerungen) 

Gateway finds more meters than were installed

- Mostly during commissioning: Depending on the M-Bus meter, it may create several submeters. You can recognize these by the fact that the serial number is shifted one place to the left, followed by an ascending number. Starting with 1. E.g.: main meter 00200001, submeter 02000011

- You can find further causes on the page [M-Bus gateway failures](/stoerungsbehebung/m-bus-gateway-stoerungen) 

![Menu of the M-Bus Gateway in the portal with the button "Search for devices" (Geräte suchen) highlighted in green](/img/konfiguration-inbetriebnahme/21.png)

### Preventing the M-Bus Gateway from detecting new devices

How is the option activated?

- Select the M-Bus Gateway.

- Select the M-Bus Gateway gear icon (top right). Note: Do not select the upper gear icon, which is used for configuring the meters, but the lower one.

- Edit (Bearbeiten)

- Tick the checkbox "Don't allow to add additional meters".

- Save (Speichern)

What does this option do?

- Activating the option "Don't allow to add additional meters" prevents devices that do not yet exist in the cloud from being saved. 

What needs to be considered?

- If new devices are added, this option must be deactivated again before the search.

When is this option recommended?

- If M-Bus devices that do not exist at all keep appearing in the portal.

- As a preventive measure :-)

In which cases can this happen?

- In the event of errors in data transmission. This occurs more frequently if the M-Bus cable is too long and the quality of the data transmission decreases as a result, or if the cable is too poorly shielded or exposed to external interference.

Technical explanation

- The standardized M-Bus protocol has only 1 byte for the checksum. The checksum is intended to detect certain errors in data transmission. Unfortunately, 1 byte is not much and can repeatedly lead to a faulty data packet being regarded as correct and good. In some installations where M-Bus Gateways are used, this repeatedly leads to corrupt packets being classified as correct and good, and these are then detected as a new M-Bus device in our cloud and added. The account then drops from Professional to Basic, as license coverage is no longer guaranteed.

![Settings of the M-Bus Gateway with the checkbox "Don't allow to add additional meters" highlighted and the Save (Speichern) button](/img/konfiguration-inbetriebnahme/22.png)

## Pico EV Charger

### Checking the WiFi connection

After installing the Pico, a symbol appears in the top right corner which indicates the type of connection.

If the Pico is to be connected via WiFi, it is advisable to check briefly whether the icon is a WiFi symbol and not 4G. 

If 4G appears even though the Pico should be connected via WiFi, the Pico must be reinstalled. This can happen if a step was not carried out correctly during installation, e.g. the WiFi password.

![Status display of a Pico charging station in the portal with the WiFi symbol marked in red](/img/konfiguration-inbetriebnahme/23.png)

### Pico Configuration & load management

<Kacheln min="16rem">

<Kachel titel="Pico Konfiguration" href="/konfiguration/inbetriebnahme/pico-konfiguration">

Configure the individual design and behavior of the Pico and its load group membership.

</Kachel>
<Kachel titel="Multilevel Lastmanagement" href="/konfiguration/multilevel-lastmanagement/mlm-konfigurieren">

Configure the Pico in a higher-level load management system for the entire building or site.

</Kachel>
</Kacheln>


![Status display of a Pico charging station in the portal with the WiFi symbol marked in red](/img/konfiguration-inbetriebnahme/23.png)

## Tips and tricks

### Commissioning several devices

<div className="row">
<div className="col col--8">

In this step, you have the option of commissioning several meters at the same time to speed up commissioning when there are many meters.

</div>
<div className="col col--4 bild--mitte">

![Device list with the installation WiFi set and the plus button at the bottom right](/img/konfiguration-inbetriebnahme/10.jpg)

</div>
</div>

### Logging out

<div className="row">
<div className="col col--4">

1.  Click the three lines at the top left and select Profile (Profil)

2.  Select Log out (Ausloggen) at the bottom

3.  Logged out

</div>
<div className="col col--4 bild--mitte">

![Side menu of the app with the entry User profile (Benutzer Profil) highlighted](/img/konfiguration-inbetriebnahme/26_EN.jpg)

</div>
<div className="col col--4 bild--mitte">

![Profile page of the app with the Log out (Abmelden) button at the bottom edge](/img/konfiguration-inbetriebnahme/27_EN.jpg)

</div>
</div>

### Installation failed

If the installation fails and you want to try again, please close the app completely and then reopen it. This ensures that no cached information is used.


## FAQ

<details id="der-internetanbieter-wird-gewechselt-was-muss-ich-machen">
<summary>The internet provider is being changed, what do I need to do?</summary>

If the meters are connected to a technical WiFi and/or a dedicated access point, the SSID and password usually do not change. In that case, changing the internet provider is usually not a problem.

If the SSID and password of a private WiFi are used, there are two options:

- Solution 1: Set up a guest WiFi on the new router that has the same SSID and password as the old one. The meters then automatically connect to this WiFi, which is identical to the old one.

- Solution 2: Read in each meter individually again so that the new data is stored locally on each meter. The installation is carried out in exactly the same way as a new installation. The  meter must not be deleted under any circumstances, as otherwise all historical data will be lost. When a meter is installed again, our cloud environment recognizes that the serial number already exists in the account and simply adds the new values.

</details>

<details id="wie-kann-ich-ein-gerät-neu-starten-reboot">
<summary>How can I restart (reboot) a device?</summary>

All devices can be restarted by interrupting the power supply.

3-phase meter: Press T1 and T2 simultaneously for 10 seconds.

Pico: In the portal, select the gear icon at the top right, advanced actions (erweiterte Aktionen), restart (Neustart). This only works if the Pico is online.

Kamstrup modules: Remove the module from the meter, wait 10 seconds and plug it back in.

M-Bus Gateway and single phase meter: These devices can only be restarted by interrupting the power supply.

</details>

<details id="muessen-alle-geraete-im-selben-wlan-sein">
<summary>Do all devices in a property have to be in the same WiFi?</summary>

No. Each device connects itself to the smart-me Cloud via the internet. The devices in a property may therefore be in different WiFi networks with different SSIDs, for example in a housing development with a separate WiFi for each building.

- Each WiFi must meet the [WiFi requirements](#wifi-requirements).

- During installation, always connect the smartphone to the WiFi that the device is to use.

The Picos in a load group do not have to be in the same WiFi either. However, they must be able to reach each other via the MESH: [Pico load management](/produkte/pico-ladestation/pico-lastmanagement)

</details>

<details id="kann-ich-mein-gerät-mit-mehreren-wifi-netzwerken-nutzen">
<summary>Can I use my device with several WiFi networks?</summary>

Yes, the smart-me device stores up to 3 different WiFi networks. Exception: The [Pico charging station](/produkte/pico-ladestation) stores only 1 network. You only have to install it once for each network, and after that the device always automatically selects the network with the best wireless connection.

</details>

<details id="kann-ich-den-zählerstand-auf-null-zurücksetzten">
<summary>Can I reset the meter reading to zero?</summary>

No, as our meters are used for billing, it is not possible to reset them.

</details>

<details id="wo-wird-das-wifi-passwort-gespeichert">
<summary>Where is the WiFi password stored?</summary>

The WiFi password is stored exclusively on the smart-me device and is never transmitted to a server. 

</details>

<details id="werden-die-einstellungen-und-zählerstände-gespeichert-falls-der-strom-ausfällt">
<summary>Are the settings and meter readings saved if the power fails?</summary>

Yes, the device saves all settings and values in the event of a power failure. As soon as the power supply is restored, the device automatically connects to the WiFi and returns to the state it was in before the failure. 

</details>

<details id="daten-vor-der-installation">
<summary>Why does a new meter show data from before the installation?</summary>

This is not a defect. The values were only measured after mounting, but were saved with an incorrect date.

The meter has no battery to keep the clock running without power. After production, it is disconnected from the power, and its clock stops at that point. As soon as the meter has power again, the clock continues from there. The meter obtains the correct date via the internet. Without an internet connection, it therefore measures and saves with the old date. It delivers these values later, as soon as it is connected to the smart-me Cloud.

Example:

- 1 August: The meter is produced and then disconnected from the power. The clock stops.

- 1 September: The meter is mounted and has power, but no WiFi yet. It saves the values starting from 1 August.

- 6 September: The meter is connected to the WiFi. The clock is correct from now on, and the values of the first five days appear in the load profile at the beginning of August.

How to avoid this: Connect the meter to the WiFi as soon as possible after mounting. Values with an incorrect date can be neither corrected nor deleted afterwards, not even by Support.

</details>

<details id="wie-kann-ich-eine-neues-wifi-hinterlegen-ohne-die-bestehenden-daten-zu-verlieren">
<summary>How can I add a new WiFi without losing the existing data?</summary>

To add another network, the device must be properly installed with the smart-me Installer App. If it is not deleted from the cloud beforehand, energy data and configuration settings are retained.

</details>

<details id="können-die-gespeicherten-wifi-informationen-gelöscht-werden">
<summary>Can the stored WiFi information be deleted?</summary>

The WiFi information is only stored on the device. The data can be deleted as follows:

- Press the button on the smart-me device for 10s. For pico, the RFID card must be held up no later than 15 minutes after the restart (power off).

- Use a smartphone to connect to the smart-me WiFi (the name of the WiFi network is smart-me\_XXXXXX, where the X stands for the serial number of the smart-me device)

- Use a browser to connect to the IP 192.168.1.1.

- Select the unwanted WiFi, press remove and restart the device.

</details>

<details id="wie-finde-ich-die-mac-adresse-meines-smart-me-geräts-raus">
<summary>How do I find out the MAC address of my smart-me device?</summary>

There is no direct way to find out the MAC address. If you have a Professional license, you can activate DNS in the advanced settings of the smart-me device and select the option Internal IP (Interne IP). The IP can be determined by pinging the DNS name, and it can then be compared with the IP / MAC table on the router.

</details>

<details id="kann-das-mesh-netzwerk-deaktiviert-werden">
<summary>Can the mesh network be deactivated?</summary>

The 3-Phase Meters Telstar and Telstar CT create a mesh network. This cannot be deactivated.

</details>

<details id="kann-ich-ein-gerät-von-einem-smart-me-konto-zu-einem-anderen-schieben">
<summary>Can I move a device from one smart-me account to another?</summary>

Yes, with a new installation. This also helps if a device was accidentally installed in the wrong account.

- Log in to the Installer App with the correct account and carry out a normal [installation](#quick-guide). This is only possible on site at the device, not in the portal on a PC.

- The device does not have to be deleted beforehand. The most recent installation determines which account the device sends its data to.

- The historical data cannot be moved.

</details>

<details id="mit-welchem-zählerstand-wird-ein-smart-me-zähler-ausgeliefert">
<summary>With what meter reading is a smart-me meter delivered?</summary>

0

</details>

<details id="was-passiert-wenn-ich-ein-zähler-deaktiviere">
<summary>What happens if I deactivate a meter?</summary>

All data already stored in the cloud is retained. After deactivation, no further data is saved. No license costs are incurred for deactivated meters.

</details>

<details id="kann-auf-den-smart-me-geräten-ein-proxy-konfiguriert-werden">
<summary>Can a proxy be configured on the smart-me devices?</summary>

No

</details>
