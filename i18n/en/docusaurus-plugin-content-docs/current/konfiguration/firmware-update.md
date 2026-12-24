---
title: 'Firmware Update'
slug: '/konfiguration/firmware-update'
description: 'Performing a firmware update'
sidebar_label: 'Firmware Update'
---
<Menueweg>System → Firmware</Menueweg>

## Performing a firmware update

smart-me products receive improvements and new features throughout their product life cycle.
You can install these updates yourself.

ⓘ Note: Install a firmware update mainly when you have noticed a fault or want to use a new feature that the previous firmware did not support. Products whose features change quickly, such as the Pico charging station, should be updated regularly.

Open the following website from the portal or use this link:
[Firmware update website](https://webforms.smart-me.com/Connect/DeviceOverview.aspx) 

## Procedure

### 1\. Select the device you want to update:

"Update" or "Update Communication"

- Update: the device firmware

- Update Communication: an update of the communication module


Note:
To run several updates at the same time, right-click each link and open it in a new tab.

![Firmware update – figure 2](/img/konfiguration-firmware-update/02.png)

### 2\. Select "Update firmware" ("Firmware aktualisieren")

<div className="row">
<div className="col col--5">

Time until the update starts: 

- For Telstar (CT) and Pico, it can take up to 5 minutes.

- For the M-Bus Gateway, it depends on the upload interval.

</div>
<div className="col col--7 bild--mitte">

![Firmware update – figure 3](/img/konfiguration-firmware-update/03.png)

</div>
</div>

### 3\. Wait until the update is complete, then confirm with "OK"

<div className="row">
<div className="col col--4">

ⓘ Note: Once the update has started (> 1%), you can close the browser.

Time until the update is complete: 

- For Telstar (CT), about 5 minutes.

- For Pico, it can take up to one day. See below for how to speed up the firmware update.

- For the M-Bus Gateway, it depends on the upload interval.

</div>
<div className="col col--8 bild--mitte">

![Firmware update – figure 4](/img/konfiguration-firmware-update/04.png)

![Firmware update – figure 5](/img/konfiguration-firmware-update/05.png)

</div>
</div>

### Speeding up the firmware update

The update usually continues even when you are not actively monitoring it and the browser is closed.

If you actively monitor the update, you can speed it up as follows:

- Select the meter or the Pico in a second browser tab.

- Select the normal view.

- Keep the browser tab open and active. The meter or the Pico then communicates with the smart-me Cloud more often, so it can exchange more data packets and finish the update faster.

- You can check whether communication is active by watching the voltage. The voltage always fluctuates slightly, so you can easily see whether the device is now sending data every 1-2 seconds.


![Firmware update – figure 6](/img/konfiguration-firmware-update/06.png)

## Firmware Release Notes

[Firmware Release Notes](/news/firmware-release-notes)
