---
title: 'Commissioning smart-me devices'
slug: '/konfiguration/inbetriebnahme/smart-me-geraete'
description: 'Requirements, Installer App and step-by-step instructions for commissioning smart-me meters and charging stations.'
sidebar_label: 'smart-me devices'
---
<NurSprache sprache="de">

## Installation videos

Three videos show the commissioning process step by step. They are spoken in German and are therefore only included in the German version of this page.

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

- Ports 80 UDP and 53 UDP/TCP must be open to the outside.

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

At every restart, the device starts an internal access point with the address 192.168.4.1. If the customer's WLAN is in the same range, the device mistakes the router for itself. The connection to the WLAN and the IP assignment via DHCP do work, but DNS requests and data to the cloud do not arrive.

Typical symptoms:

- The device connects to the WLAN, transmits only a few KB and remains offline.

- It comes online via a mobile phone hotspot and then continues to work in the customer's WLAN.

- After a restart or power interruption, it is offline again.

Solution: Assign a different IP range to the WLAN, for example 192.168.20.0/24. The easiest way to do this is with a separate network or VLAN just for the smart-me devices. The workaround via the hotspot only helps until the next restart.

</details>

## smart-me account

We recommend creating an account in advance and separately for each installation. No licenses are required for commissioning.

## Installer App

The free Installer App must be installed on your smartphone and granted the necessary permissions.

IOS: Location, Local Network, Camera

Android: Location, Camera

## Special tools

- Pico: An RFID card (supplied)

- Telstar 80A, CT and M-Bus Gateway: A small screwdriver for pressing the T1 button

![Icon of the smart-me Installer App: a pair of crossed tools on a blue background](/img/konfiguration-inbetriebnahme/01.png)

[App Store](https://apps.apple.com/ch/app/smart-me-installer/id6502614018)

[Play Store](https://play.google.com/store/apps/details?id=smartme.installer&hl=de_CH)

## Installation

## Quick guide

1.  Check the WiFi requirements (see above)

2.  Download the free app for [Android](https://play.google.com/store/apps/details?id=smartme.installer&hl=de_CH) or [iOS](https://apps.apple.com/ch/app/smart-me-installer/id6502614018).

3.  Grant the app permissions

4.  Connect your smartphone or tablet to the WiFi in which you want to install the smart-me device.

5.  Start the app, log in with the relevant account or create an account.

6.  In the menu, use Diagnostics (Diagnose) to check whether the servers are reachable.

7.  Click on “Install device” („Gerät installieren“) (+) at the bottom right

8.  For an installation with WLAN, this can be added at the top.

9.  Click on “Add device” („Gerät hinzufügen“) (+) at the bottom right

10.  Scan the QR code

11.  For Pico, select whether you want to use WLAN or Mobile (4G).

12.  Select "Connect to the device's WLAN" ("Verbinde mit WLAN des Gerätes")

13.  Press T1 or hold up the RFID card. Note: The Pico must be installed within 15 minutes of switching on the power.

14.  Select "WLAN quick connect"

15.  Wait until you are prompted to connect to smart-me\_xxxxxx.

16.  Wait until the installation has been completed successfully.

17.  Assign a name.

18.  Device-specific setting

     - Telstar CT: Set the transformer ratio (select CT / edit / enter transformer ratio)

     - M-Bus: The search must be started via the web portal (gear icon / start search (Suchlauf starten))

     - Kamstrup:  Meter key (three gear icons / meter key (Zählerschlüssel) / save (speichern))

If the installation fails, please follow the detailed instructions including error descriptions.

## Detailed instructions including error descriptions

<div className="row">
<div className="col col--4">

**1. WIFI connection**

Connect the smartphone to the same 2.4 GHz WLAN that the devices will later use.

</div>
<div className="col col--4">

**2. Creation / connection**

<div className="text--center">

![Welcome screen of the Installer App with the buttons LOG IN and Register (Registrieren)](/img/konfiguration-inbetriebnahme/02.jpg)

</div>

</div>
<div className="col col--4">

**3. Creating an account**

<div className="text--center">

![Registration form of the app with email, password and confirmation](/img/konfiguration-inbetriebnahme/04_EN.jpg)

</div>

**Possible problems:** If the email address is already in use, a different one must be used.

</div>
</div>

<div className="row">
<div className="col col--4">

**4. Logging in to the account**

<div className="text--center">

![Login form of the app with email and password](/img/konfiguration-inbetriebnahme/05_EN.jpg)

</div>

**Possible problems:** If you cannot log in, check whether the WLAN has an internet connection and whether the username and password are correct.

</div>
<div className="col col--4">

**5. Diagnostics**

<div className="text--center">

![WLAN check with signal strength, WLAN frequency and server reachability](/img/konfiguration-inbetriebnahme/06.png)

</div>

This step is optional. It is important that “Server reachable” („Server erreichbar") is set to *Yes*.

If the warning about the 5 GHz network appears, a 2.4 GHz network must also be available. The smartphone cannot be forced to use it — which is why this is only a warning.

</div>
<div className="col col--4">

**6. Click on “Add device” („Gerät hinzufügen") (+)**

<div className="text--center">

![Empty device list of the app with the plus button at the bottom right](/img/konfiguration-inbetriebnahme/07_EN.jpg)

</div>

</div>
</div>

<div className="row">
<div className="col col--4">

**7. Click on “Edit” („Editieren")**

<div className="text--center">

![Device list with Edit (Editieren) highlighted in green next to the installation WLAN](/img/konfiguration-inbetriebnahme/08_EN.jpg)

</div>

**Note:** This step does not apply if Picos are commissioned via 4G.

</div>
<div className="col col--4">

**8. Enter the WLAN password**

<div className="text--center">

![Input field for the password of the installation WLAN](/img/konfiguration-inbetriebnahme/09_EN.jpg)

</div>

**Possible problems:** If the SSID shown is `<<unknown>>`, location must be enabled and the smartphone must be connected to a WLAN.

</div>
<div className="col col--4">

**9. Click on “Add device” („Gerät hinzufügen") (+)**

<div className="text--center">

![Device list with the installation WLAN set and the plus button at the bottom right](/img/konfiguration-inbetriebnahme/10.jpg)

</div>

</div>
</div>

<div className="row">
<div className="col col--4">

**10. Scan the QR code**

<div className="text--center">

![QR code scanner of the app over the nameplate of a meter](/img/konfiguration-inbetriebnahme/11.jpg)

</div>

**Possible problems:** If the QR code is not recognised, the serial number can also be entered manually.

</div>
<div className="col col--4">

**11. Connect to the meter's WLAN**

<div className="text--center">

![Device list with the prompt to connect to the device's WLAN](/img/konfiguration-inbetriebnahme/12.jpg)

</div>

</div>
<div className="col col--4">

**12. Pico only: “Select connection type” („Verbindungsart auswählen")**

<div className="text--center">

![Connection type (Verbindungsart) dialog with the buttons WLAN and MOBILE](/img/konfiguration-inbetriebnahme/13.jpg)

</div>

</div>
</div>

<div className="row">
<div className="col col--4">

**13. Press the T1 button or scan the RFID card**

<div className="text--center">

![Instruction with drawing showing how to hold down the T1 button on the device](/img/konfiguration-inbetriebnahme/14_EN.jpg)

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

- Select the CT meter and edit it 

- Enter the transformer ratio 

- The transformer ratio can be locked. This serves as protection against unwanted changes by unauthorised persons. To unlock the transformer ratio,  the device must be installed again with the smart-me app.

</div>
<div className="col col--4 bild--mitte">

![Device details in the app with the transformer factor 200:5 and the switch “Lock transformer factor” („Wandlerfaktor sperren")](/img/konfiguration-inbetriebnahme/16_EN.jpg)

</div>
</div>

### Note:

The transformer ratio does not change any historical data. This step should therefore be carried out immediately after commissioning.

## M-Bus Gateway / Sirius

### Instructions for both M-Bus Gateways

Hardware installation steps:

1.  Install the device (wire the M-Bus, apply voltage)

2.  Complete the installation using the app according to the instructions.
    (Link the hardware to the WLAN and target account. WLAN 2.4GHz)

3.  Under configuration in the app or on the desktop, start the  "automatic search" ("automatischen Suchlauf") to find the devices.

The commissioning of the heat and water meters, on the other hand, continues to be carried out by the supplier (e.g. Neovac, Ista, GWF, Techem etc.). These companies usually connect their own M-Bus master in the plant room for this purpose, so that they can check whether the meters are also arriving on the M-Bus.

A commissioning report is then created, and only after that is our M-Bus Gateway reconnected.

With the associated documents, the respective meters can then be assigned to the correct apartments in the smart-me Cloud and the configuration can be completed.

The necessary information is listed below

- List of all installed meters

- M-Bus address (we only need the secondary address, the primary address is not relevant for us)

- Assignment to the apartment (apartment designation)

- Type of meter (heat, domestic hot water or cold water etc.)

Important: The secondary address must be unique per smart-me account; in addition, for combined heating/cooling meters, the combination of the last 4 digits must be unique in the account. The easiest way is to use the device serial number.

Result of the automatic search

![Result of the search in the portal: status, last connection and a list of 19 meters found with their secondary addresses](/img/konfiguration-inbetriebnahme/17.png)

Automatic meter creation after the search
(takes a few minutes)

![Meter tree of an apartment with the entries cooling (Kälte), electricity (Strom), heat (Wärme) and domestic hot water (Warmwasser)](/img/konfiguration-inbetriebnahme/18.png)

### Numbering for combined meters

The M-Bus Gateway only ever recognises one meter based on the secondary address, which is generally also listed on the acceptance report.

The combined meters are then displayed separately on the portal. For this application, smart-me uses its own numbering logic.

All meters that are not relevant for billing can be [deactivated](/konfiguration/inbetriebnahme/zaehler-loeschen) to save license costs. Deleting them is not effective, as the meter will keep reappearing.

If a meter contains more than 1 meter, these are numbered as follows:

- Main meter = secondary address from the list of the M-Bus Gateway (e.g. 71440145)

- Additional meters = secondary address of the main meter, the first 1 or 2 digits are deleted (e.g. 7) and a number is counted up at the end (e.g. 14401451,14401452).

- Sub-meters = These contain the last four digits of the main meter (e.g. 0145) and a four-digit sequential number at the end (e.g. 01450001)

Note on leading 0s: If a meter has the number 1000017, for example, the leading 0s are not taken into account after truncation, i.e. 000017, and are appended at the end, e.g. 1700001

![Single meter found, “Heat 71440145”, with its addressing](/img/konfiguration-inbetriebnahme/19.png)

![Four meters of a combined meter: Cold twice, Heat once and Water once](/img/konfiguration-inbetriebnahme/20.png)

### Searching for M-Bus Gateway devices

Further configurations must be made in the web portal

Edit

- Change the interval. The M-Bus needs 10 seconds per device for the readout.

Starting the device search on the M-Bus Gateway

1.  Click on the gear icon (settings) at the top right 

2.  Search for devices (Geräte suchen)

3.  Confirm the search with "Yes" ("Ja")

Note: The search can take several minutes.

Gateway does not find all meters

- Start the search  again (1-2x). The meter may not always be found during the first search.

- You can find further causes on the page [M-Bus gateway failures](/stoerungsbehebung/m-bus-gateway-stoerungen) 

Gateway finds more meters than were installed

- Mostly during commissioning: Depending on the M-Bus meter, it can create several sub-meters. These can be recognised by the fact that the serial number is shifted one place to the left, followed by an ascending number. Starting with 1. E.g.: main meter 00200001, sub-meter 02000011

- You can find further causes on the page [M-Bus gateway failures](/stoerungsbehebung/m-bus-gateway-stoerungen) 

![Menu of the M-Bus Gateway in the portal with the button “Search for devices” („Geräte suchen") highlighted in green](/img/konfiguration-inbetriebnahme/21.png)

### Preventing the M-Bus Gateway from detecting new devices

How is the option activated?

- Select the M-Bus Gateway.

- Select the M-Bus Gateway gear icon (top right). Note: Do not select the upper gear icon, which is used for configuring the meters, but the lower one.

- Edit (Bearbeiten)

- Tick the box "Don't allow to add additional meters".

- Save (Speichern)

What does this option do?

- Activating the option "Don't allow to add additional meters" prevents devices that do not yet exist in the cloud from being saved. 

What needs to be considered?

- If new devices are added, this option must be deactivated again before the search.

When is this option recommended?

- If M-Bus devices that do not actually exist keep appearing in the portal.

- As a preventive measure :-)

In which cases can this happen?

- In the event of data transmission errors. This occurs more frequently if the M-Bus cable is too long and the quality of the data transmission drops as a result, or if the cable is too poorly shielded or exposed to external interference.

Technical explanation

- The standardised M-Bus protocol has only 1 byte for the checksum. The checksum is intended to detect certain errors in data transmission. Unfortunately, 1 byte is not much and can repeatedly lead to a faulty data packet being regarded as correct and good. In some installations where M-Bus Gateways are used, this repeatedly results in corrupt packets being classified as correct and good, and these are then recognised as a new M-Bus device in our cloud and added. The account then drops from Professional to Basic, as the license coverage is no longer guaranteed.

![Settings of the M-Bus Gateway with the “Don't allow to add additional meters” checkbox highlighted and the Save (Speichern) button](/img/konfiguration-inbetriebnahme/22.png)

## Pico EV Charger

### Checking the WLAN connection

After installing the Pico, a symbol appears in the top right corner that provides information about the connection type.

If the Pico is to be connected via WLAN, it is advisable to briefly check whether the icon corresponds to a WLAN symbol and not 4G. 

If 4G appears even though the Pico should be connected via WLAN, the Pico must be reinstalled. This can happen if a step was not carried out correctly during installation, e.g. WLAN password.

![Status display of a Pico charging station in the portal with the WLAN symbol highlighted in red](/img/konfiguration-inbetriebnahme/23.png)

### Pico configuration & load management

<Kacheln min="16rem">

<Kachel titel="Pico Konfiguration" href="/konfiguration/inbetriebnahme/pico-konfiguration">

Configure the individual design and behaviour of the Pico and its load group membership.

</Kachel>
<Kachel titel="Multilevel Lastmanagement" href="/konfiguration/multilevel-lastmanagement/mlm-konfigurieren">

Configure the Pico in a higher-level load management system for the entire building or site.

</Kachel>
</Kacheln>


![Status display of a Pico charging station in the portal with the WLAN symbol highlighted in red](/img/konfiguration-inbetriebnahme/23.png)

## Tips and tricks

### Commissioning multiple devices

<div className="row">
<div className="col col--8">

In this step, you have the option of commissioning several meters at the same time in order to speed up commissioning when there are many meters.

</div>
<div className="col col--4 bild--mitte">

![Device list with the installation WLAN set and the plus button at the bottom right](/img/konfiguration-inbetriebnahme/10.jpg)

</div>
</div>

### Logging out

<div className="row">
<div className="col col--4">

1.  Select the three lines at the top left and then Profile (Profil)

2.  Select Log out (Ausloggen) at the bottom

3.  Logged out

</div>
<div className="col col--4 bild--mitte">

![Side menu of the app with the entry User profile (Benutzer Profil) highlighted](/img/konfiguration-inbetriebnahme/26_EN.jpg)

</div>
<div className="col col--4 bild--mitte">

![Profile page of the app with the Log out (Abmelden) button at the bottom](/img/konfiguration-inbetriebnahme/27_EN.jpg)

</div>
</div>

### Installation failed

If the installation fails and you want to try again, please close the app completely and then open it again. This ensures that no cached information is used.


## FAQ

<details id="der-internetanbieter-wird-gewechselt-was-muss-ich-machen">
<summary>The internet provider is being changed, what do I need to do?</summary>

If the meters are connected to a technical WLAN and/or a dedicated access point, the SSID and password generally do not change. In that case, changing the internet provider is generally not a problem.

If the SSID and password of a private WLAN are used, there are two options:

- Solution 1: Set up a guest WLAN on the new router with the same SSID and password as the old one. The meters will then automatically connect to this WLAN, which is identical to the old one.

- Solution 2: Read in each meter individually again so that the new data is stored locally on each meter. The installation is carried out in exactly the same way as a new installation. The  meter must not be deleted under any circumstances, as otherwise all historical data will be lost. When it is installed again, our cloud environment recognises that the serial number already exists in the account and simply adds the new values.

</details>

<details id="wie-kann-ich-ein-gerät-neu-starten-reboot">
<summary>How can I restart a device (reboot)?</summary>

All devices can be restarted by interrupting the power supply.

3-phase meters: Press T1 and T2 simultaneously for 10 seconds.

Pico: In the portal, select the gear icon at the top right, advanced actions (erweiterte Aktionen), restart (Neustart). Only works if the Pico is online.

Kamstrup modules: Remove the module from the meter, wait 10 seconds and plug it back in.

M-Bus Gateway and single phase meters: These devices can only be restarted by interrupting the power supply.

</details>

<details id="kann-ich-mein-gerät-mit-mehreren-wifi-netzwerken-nutzen">
<summary>Can I use my device with multiple WiFi networks?</summary>

Yes, the smart-me device (except [Pico charging station](/produkte/pico-ladestation)) stores up to 3 different WiFi networks. You only have to install it once with each network, and after that the device always automatically selects the network with the best wireless connection.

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

<details id="wie-kann-ich-eine-neues-wifi-hinterlegen-ohne-die-bestehenden-daten-zu-verlieren">
<summary>How can I add a new WiFi without losing the existing data?</summary>

To add another network, the device must be properly installed with the smart-me app. If it is not deleted from the cloud beforehand, energy data and configuration settings are retained.

</details>

<details id="können-die-gespeicherten-wifi-informationen-gelöscht-werden">
<summary>Can the stored WiFi information be deleted?</summary>

The WiFi information is only stored on the device. The data can be deleted as follows:

- Press the button on the smart-me device for 10s. For pico, the RFID card must be held up no later than 15 minutes after the restart (power off).

- Use a smartphone to connect to the smart-me WiFi (the name of the WiFi network is smart-me\_XXXXXX, where the X stands for the serial number of the smart-me device)

- Use a browser to connect to the IP 192.168.1.1.

- Select the unwanted WLAN, press remove and restart the device.

</details>

<details id="wie-finde-ich-die-mac-adresse-meines-smart-me-geräts-raus">
<summary>How do I find out the MAC address of my smart-me device?</summary>

There is no direct way to find out the MAC address. If you have a Professional license, you can activate DNS in the advanced settings of the smart-me device and select the option Internal IP (Interne IP). The IP can be determined by pinging the DNS name; this can then be compared with the IP / MAC table on the router.

</details>

<details id="kann-das-mesh-netzwerk-deaktiviert-werden">
<summary>Can the mesh network be deactivated?</summary>

The 3-phase meters Telstar and Telstar CT create a mesh network. This cannot be deactivated.

</details>

<details id="kann-ich-ein-gerät-von-einem-smart-me-konto-zu-einem-anderen-schieben">
<summary>Can I move a device from one smart-me account to another?</summary>

- The historical data cannot be moved. 

- However, the device can be installed in another account by means of a new installation.

</details>

<details id="mit-welchem-zählerstand-wird-ein-smart-me-zähler-ausgeliefert">
<summary>What is the meter reading of a smart-me meter on delivery?</summary>

0

</details>

<details id="was-passiert-wenn-ich-ein-zähler-deaktiviere">
<summary>What happens if I deactivate a meter?</summary>

All data already stored in the cloud is retained. After deactivation, no further data is stored. No license costs are incurred for deactivated meters.

</details>

<details id="kann-auf-den-smart-me-geräten-ein-proxy-konfiguriert-werden">
<summary>Can a proxy be configured on the smart-me devices?</summary>

No

</details>
