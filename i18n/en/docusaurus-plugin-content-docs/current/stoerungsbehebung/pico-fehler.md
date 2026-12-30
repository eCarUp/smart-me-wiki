---
title: 'Pico errors'
slug: '/stoerungsbehebung/pico-fehler'
description: 'This page explains the known Pico errors.'
sidebar_label: 'Pico errors'
---
This page explains the known Pico errors.

### RFID is not recognized.

Meaning: 

- When the RFID is scanned, neither the QR code nor the RFID logo is displayed.




Possible causes:

- RFID card is defective

- Pico has an error




Action:

- Restart the Pico. If the restart solved the problem, we would appreciate an email to [support@smart-me.com](mailto:support@smart-me.com). Please state the date of the incident and the serial number of the Pico.

- Try with a new RFID card

### Reduced charging power

If the Pico delivers less power than it should, a phase may not be connected correctly or a fuse may have tripped. By clicking on "Normal", you can view the voltages and currents, similar to the electricity meters.

Check the voltage of the three phases there: around 230 V is normal. If a phase shows 0 V, it has no power. In this case, have the fuse and the connection checked by a qualified electrician.

### Black screen (no display)

<div className="row">
<div className="col col--8">

Meaning: 

- The Pico screen does not show anything. 

Possible causes:

- Pico has no power

- RCD has tripped

- Pico has an error in the local software

Action:

- If the Pico is offline

    - Step 1: Disconnect it from the power supply and switch it on again.

    - Step 2: Check whether it has Application Version 1.xx ([Check hardware version](https://webforms.smart-me.com/connect/deviceoverview.aspx)),  if so, [fill in the RMA](/rma-antragsformular-schweiz) with the error description: Black screen with Application Version 1.xx

    - Step 3: If this does not help, contact support.

- If the Pico is online, it can be restarted via the smart-me portal. (Select Pico / gear icon at the top right / Advanced actions (Erweiterte Aktionen) / Restart (Neustart))

- If the RCD trips, it may be an isolated case. If it occurs more frequently, please contact us. The exceptions are the "IONIQ 5" and "Zoé": with these cars, the RCD trips in isolated cases at the end of the charging session, and as a manufacturer of charging stations we cannot do anything about this.

</div>
<div className="col col--4 bild--voll">

![Pico errors – Figure 1](/img/stoerungsbehebung-pico-fehler/01.png)

</div>
</div>

### Car is plugged in and the charging station does not respond

When a car is plugged in, the following should normally happen with 

- Authentication None 

    - The standby image should disappear and a sequence with a charging start should appear

- Authentication eCarUp Backend 

    - the image with "Auth RFID App" should appear.


If this is not the case, please proceed as follows

- Check on the car whether the cable is plugged in correctly.

- On the Pico, make sure that the cable is inserted as far as it will go.


If it still does not respond, the station operator must check whether a cable is permanently attached to the station.

- If this is the case, please make sure that the option "Cable always firmly locked" ("Kabel immer fest verriegelt") is activated in the smart-me portal. 

- If this is not the case, please do so.

### Warn RDC

<div className="row">
<div className="col col--8">

Cable or car (usually)



Meaning: 

- Problem with the RDC sensor (residual current device). An RCD is a personal protection device in the electrical installation.




Possible causes:

- A damp charging cable that is permanently connected.

- A charging cable that froze overnight and thawed again.

- Defect in the cable or car. This can be tested by charging another car at the station or by charging the car that causes the error at another Pico.

- Defect in the Pico electronics, e.g. water damage.




Action:

- If the error has been triggered, the station must be restarted to reset the error.

</div>
<div className="col col--4 bild--voll">

![Pico errors – Figure 2](/img/stoerungsbehebung-pico-fehler/02.png)

</div>
</div>

### Cable Lock Error

<div className="row">
<div className="col col--8">

Meaning: 

- This error occurs when the cable cannot be locked (e.g. if the plug is not inserted correctly).


Action: 

- Restart the  Pico once, either via the cloud or locally. This recalibrates the sensor for the cable lock.

- In most cases, it is also sufficient to plug the cable in properly (with a little force) and try again.


Display in the portal

- Cable lock failed (Kabelverriegelung fehlgeschlagen)

</div>
<div className="col col--4 bild--voll">

![Pico errors – Figure 3](/img/stoerungsbehebung-pico-fehler/03_EN.png)

</div>
</div>

![Pico errors – Figure 4](/img/stoerungsbehebung-pico-fehler/04.png)

### Error 1

<div className="row">
<div className="col col--8">

Meaning: 

- No WiFi module was found




Action: 

- If a restart does not bring the desired result, an RMA must be filled in. Error description: Error 1

</div>
<div className="col col--4 bild--voll">

![Pico errors – Figure 5](/img/stoerungsbehebung-pico-fehler/05.png)

</div>
</div>

### Error 2

<div className="row">
<div className="col col--8">

Meaning:  

- Internal communication error




Action: 

- If a restart does not bring the desired result, an RMA must be filled in. Error description: Error 2

</div>
<div className="col col--4 bild--voll">

![Pico errors – Figure 6](/img/stoerungsbehebung-pico-fehler/06.png)

</div>
</div>

### Error 3

<div className="row">
<div className="col col--8">

Meaning:  

- An error with the MID electricity measuring device




Action: 

- If a restart does not bring the desired result, an RMA must be filled in. Error description: Error 3

</div>
<div className="col col--4 bild--voll">

![Pico errors – Figure 7](/img/stoerungsbehebung-pico-fehler/07.png)

</div>
</div>

### Error 4

<div className="row">
<div className="col col--8">

Meaning:  

- The RCD test on the Pico has failed.




Action:

- See WARN RDC

</div>
<div className="col col--4 bild--voll">

![Pico errors – Figure 8](/img/stoerungsbehebung-pico-fehler/08.png)

</div>
</div>

### P-Limit

<div className="row">
<div className="col col--8">

Meaning:

- Voltage too low &lt;200V

- Load shedding active: power limited

</div>
<div className="col col--4 bild--voll">

![Pico errors – Figure 9](/img/stoerungsbehebung-pico-fehler/09.png)

</div>
</div>

### Diode Error

<div className="row">
<div className="col col--8">

Possible causes:

- The charging cable is defective


Action:

- Replace / check the charging cable

- No action is required on the Pico. It can be used normally again after 30 seconds.

- Check whether at least version 0.0.42 is installed on the Pico. [Firmware update](/konfiguration/firmware-update) 

</div>
<div className="col col--4 bild--voll">

![Pico errors – Figure 10](/img/stoerungsbehebung-pico-fehler/10_EN.png)

</div>
</div>

### Car does not charge (bar is only one pixel wide and red)

<div className="row">
<div className="col col--8">

Display:

- The lower bar is only one pixel wide and red


Meaning: 

- The charging station does not release any current.


Possible causes:

- The charging management cannot release any current to the station because a Pico is overloaded.

- The Pico in the charging group cannot communicate via the mesh with other Picos in the same charging group.


Actions:

- Check whether the nodes have sufficient current.

- For a more detailed analysis, please call support.

</div>
<div className="col col--4 bild--voll">

![Pico errors – Figure 11](/img/stoerungsbehebung-pico-fehler/11.png)

</div>
</div>

### High temperature

High temperature



Meaning: 

- The high internal temperature of the Pico causes the maximum charging power to be throttled.




Possible causes:

- Direct sunlight: The device may be exposed to direct sunlight, which leads to excessive heat build-up.




Action:

- Perform a firmware update if the version is lower than 0.0.29.

- The display brightness of the Pico should be set to the minimum. This has the greatest effect, as less energy is then generated directly in the housing.


Car-specific problems

- Hyundai Ioniq 5: In isolated cases, this car trips the RCD at the end of the charging session, and as a manufacturer of charging stations we cannot do anything about this, since the RCD is tripped independently of the charging station.

- Zoé: The older models must be configured with a starting current of 10A, as they do not start charging at 6A. A test has shown that with a single-phase charging cable, charging starts even if only 6A starting current is available. In isolated cases, this car trips the RCD at the end of the charging session, and as a manufacturer of charging stations we cannot do anything about this, since the RCD is tripped independently of the charging station.

- Renault Kangoo Electric: Only starts charging from 8A

- Skoda Enyaq: It can sometimes take up to 1min 30sec for the charging session to start. Alternatively, deactivate the Car-ID: in the smart-me portal under Pico → gear icon → Advanced settings (Erweiterte Einstellungen) → Automatic car detection (Automatische Auto Erkennung). This is not possible in the app. Then start charging with the eCarUp app or an RFID card.

- Audi Q4: Charging does not start. 

    - Solution 1: According to initial experience on 23.01.2026, the problem could also be solved with the latest Audi software. 

    - Solution 2: Install at least version 0.0.33 on the Pico and deactivate car-id.

- Dacia Spring: Charging does not start. Solution: Install version 0.0.33 and deactivate car-id on the Pico.

- Hyundai Ioniq: The car only starts if the RFID card is held up first and charging is then started. Alternatively, the Car-ID must be deactivated.

- Leapmotor / T03: Cannot cope with phase switching. If charging is interrupted by the car after one  minute, the car door must be opened and closed again several times.

- Subaru Solterra: Only starts charging from 8A and with Car-ID deactivated

- Mazda MX-30: Only starts charging if the Car-ID is deactivated.

- Honda E:ny1: Only starts charging from 8A.

- dongfeng box: Cannot cope with phase switching. If charging is interrupted by the car after one minute, the car door must be unlocked after 7 minutes, and the car then starts charging again.
