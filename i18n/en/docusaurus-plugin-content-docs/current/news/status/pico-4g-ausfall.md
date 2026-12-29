---
title: 'Pico communication outage over 4G'
slug: '/news/status/pico-4g-ausfall'
description: 'Status update 16.01.2026 14h45'
sidebar_label: 'Pico communication outage over 4G'
---
## Status update 16.01.2026 14h45

Unfortunately, we have to inform you that some charging stations are still affected by the 1nce SIM outage (card provider). 

Since it is not realistic to expect the external provider to resolve the fault, we have acted proactively to provide you with a reliable solution.

There is a slight possibility that the charging station will be back online overnight, i.e. from 17.01.2025 6h00. How likely this is remains unclear, and based on current knowledge the probability is considered low.

## Solution to the problem

When to apply it

If the station is currently still offline and is not connected to a temporary Wi-Fi network.

Solution 1: Bring the station online via Wi-Fi or hotspot with the Installer App and then carry out a firmware update. 

Solution 2: Bring the station online via Wi-Fi or hotspot without the Installer App and then carry out a firmware update. (Not possible with some smartphone models)

Solution 3: You send the Pico charging station to smart-me AG, RMA-Pico-4G, Riedstrasse 18, 6343 Rotkreuz. We carry out a firmware update and send the Pico back to you. Please add RMA-Pico-4G to the address so that the problem can be resolved more quickly. With this procedure, the configuration data is not lost. If you send us a Pico, please send the postal tracking number to [support@smart-me.com](mailto:support@smart-me.com).

Solution 4: You fill out an RMA and we send you an equivalent Pico in advance. Use the error description "Pico Offline 4G" in the form. [RMA application form](/rma-antragsformular-schweiz). With this procedure, the new Pico has to be configured again.



### Description of solution 1: Bring the station online via Wi-Fi or hotspot with the Installer App and then carry out a firmware update.

Requirements

- We recommend having these steps carried out by a smart-me partner.

- A temporary Wi-Fi network must be set up on site (e.g. Wi-Fi, LTE router or smartphone hotspot).

- A smartphone is required for the installation. If the smartphone is used to create a hotspot for the installation, two smartphones are required.

- The account login details must be known, as the device must be connected using the existing smart-me account.

- The installation must be carried out with the smart-me Installer App. [Installer App instructions](/konfiguration/inbetriebnahme/smart-me-geraete)  

- An RFID card must be available to activate installation mode.

- It must be possible to disconnect the charging station from the power supply, either via the fuses or by briefly unscrewing it.


Procedure

Connect the Pico to the temporary Wi-Fi.

- Provide a temporary Wi-Fi network. The temporary Wi-Fi must not contain characters such as ä,ö,ü and $. Characters such as a to z and A to Z, 0 to 9 ,- ,\_ or a space are permitted without restriction. 

    - Permitted characters: The SSID only supports ASCII characters, excluding the $ character.  [Link to Wikipedia](https://de.wikipedia.org/wiki/American_Standard_Code_for_Information_Interchange) 

    - Info on iOS hotspots: On iOS, the hotspot is created with the name of the smartphone. If the name of the smartphone is changed, the name of the hotspot changes too.

- Before an installation can be carried out, the charging station must be disconnected from the power supply. The connection to the temporary Wi-Fi must then be established within 15 minutes, as otherwise installation mode is no longer active. 

- If the station stays black for at least 5 minutes after being disconnected from the power supply, or gets stuck on HI, an RMA must be filled out. See solution 4.

- Important for the next step: The installation must be carried out in the account in which the Pico is currently offline.

- Carry out the installation with the smart-me Installer App. [Installer App instructions](/konfiguration/inbetriebnahme/smart-me-geraete).

    - If the SSID does not appear in step 5 but e.g. &lt;&lt;unknown>> is shown instead, location services must be activated and the app must be able to access them.

    - If the app does not respond correctly in step 6, the camera must be explicitly enabled under permissions in the settings.

    - If the app has been newly installed, it may sometimes not work the first time. In this case, please close the app and open it again.

- After the installation, the station should be back online.


Carry out the update of the Pico. 

- Log in to the smart-me platform with a browser: [https://portalweb.smart-me.com/Login](https://portalweb.smart-me.com/Login) 

- Open the link [https://webforms.smart-me.com/Connect/DeviceOverview.aspx](https://webforms.smart-me.com/Connect/DeviceOverview.aspx).

- Find the station and run "update communication". Once the latest version is installed, it reads 0.0.36 or 0.0.37

- Leave the window open to follow the progress. 

- Wait until it has finished; this can take up to 30 minutes.

- Once the installations on the Picos have finished, the temporary Wi-Fi can be switched off and the charging stations will reconnect to 4G within 5 minutes


Procedure for several stations at the same location

- Limitation with smartphone hotspots: Most smartphones only support 5 devices connecting to the smartphone at the same time. Installation with a smartphone hotspot is therefore only possible with max. 5 devices at the same time.

- It is best to first connect all stations to the temporary Wi-Fi


- As a second step, for the update of the Pico, it is best to open the link ([https://webforms.smart-me.com/Connect/DeviceOverview.aspx](https://webforms.smart-me.com/Connect/DeviceOverview.aspx)) several times in order to run the updates simultaneously.


### Description of solution 2: Bring the station online via Wi-Fi or hotspot without the Installer App and then carry out a firmware update.

Who is solution 2 better suited to than solution 1?

- It may be somewhat faster for technically experienced people.

- If you are unsure, please use solution 1.


Requirements

- We recommend having these steps carried out by a smart-me partner.

- A temporary Wi-Fi network must be set up on site (e.g. Wi-Fi, LTE router or smartphone hotspot).

- A smartphone is required for the installation. If the smartphone is used to create a hotspot for the installation, two smartphones are required.

- The account login details must be known.

- An RFID card must be available to activate installation mode.

- It must be possible to disconnect the charging station from the power supply, either via the fuses or by briefly unscrewing it.


Procedure

Write the Wi-Fi connection to the Pico.

- Provide a temporary Wi-Fi network. (If only one smartphone is available, this can also be provided at the last step before the update) The temporary Wi-Fi must not contain characters such as ä,ö,ü and $. Characters such as a to z and A to Z, 0 to 9 ,- ,\_ or a space are permitted without restriction. 

    - Permitted characters: The SSID only supports ASCII characters, excluding the $ character.  Link to Wikipedia 

    - Info on iOS hotspots: On iOS, the hotspot is created with the name of the smartphone. If the name of the smartphone is changed, the name of the hotspot changes too.

- Before an installation can be carried out, the charging station must be disconnected from the power supply. The connection to the temporary Wi-Fi must then be established within 15 minutes, as otherwise installation mode is no longer active. 

- If the station stays black for at least 5 minutes after being disconnected from the power supply, or gets stuck on HI, an RMA must be filled out. See solution 4.

- Hold up the RFID card to start installation mode.

- Connect to the Wi-Fi of the Pico, e.g. smart-me\_7002222

- Wait 30 seconds and check whether a pop-up appears on the smartphone asking you to confirm that the connection should be kept even though it has no internet access.

- Go to 192.198.1.1 in the browser.

    - On certain smartphones, 4G must be switched off for this step.

- Enter the SSID and password

- Select Add Profile

- Select Reboot

- After configuration, the station should come back online.


Carry out the update of the Pico. 

- Log in to the smart-me platform with a browser: [https://portalweb.smart-me.com/Login](https://portalweb.smart-me.com/Login) 

- Open the link [https://webforms.smart-me.com/Connect/DeviceOverview.aspx](https://webforms.smart-me.com/Connect/DeviceOverview.aspx).

- Find the station and run "update communication". Once the latest version is installed, it reads 0.0.36 or 0.0.37

- Leave the window open to follow the progress. 

- Wait until it has finished; this can take up to 30 minutes.

- Once the installations on the Picos have finished, the temporary Wi-Fi can be switched off and the charging stations will reconnect to 4G within 5 minutes


Procedure for several stations at the same location

- Limitation with smartphone hotspots: Most smartphones only support 5 devices connecting to the smartphone at the same time. Installation with a smartphone hotspot is therefore only possible with max. 5 devices at the same time.

- It is best to first connect all stations to the temporary Wi-Fi


- As a second step, for the update of the Pico, it is best to open the link ([https://webforms.smart-me.com/Connect/DeviceOverview.aspx](https://webforms.smart-me.com/Connect/DeviceOverview.aspx)) several times in order to run the updates simultaneously.
