---
title: 'Meter Transactions'
slug: '/informationssicherheit/zaehlertransaktionen'
description: 'Beta: Meter transactions are time-limited and digitally signed consumptions of measured values that can be billed individually.'
sidebar_label: 'Meter Transactions'
---
Beta: Meter transactions are time-limited and digitally signed consumptions of measured values that can be billed individually. An ideal use case is charging sessions for e-mobility.

You can find more information on public key signing [here](/informationssicherheit/public-key-signature). 

## Use in EV charging stations

The smart-me meter (version 2) is installed in the charging station. The digital output of the meter is connected directly to the charge controller and can thus start and stop charging. The display of the meter, as well as the calibration mark, is visible on the front of the charging station.

### Charging session sequence

![Meter Transactions – Figure 1](/img/informationssicherheit-zaehlertransaktionen/01.jpg)

1\. The charging session is started (e.g. via an app). The "Start Transaction" command is sent to the meter. It starts a new transaction and activates the charging station. The display switches from the rolling display of the meter readings to the display of the transaction. The consumption of the transaction starts at 0 kWh and counts up according to the consumption. 

![Meter Transactions – Figure 2](/img/informationssicherheit-zaehlertransaktionen/02.jpg)

2\. The user sees the current charging power and the energy already consumed on the display.

![Meter Transactions – Figure 3](/img/informationssicherheit-zaehlertransaktionen/03.jpg)

3\. The charging session is ended (e.g. via the app). The "End Transaction" command is sent to the meter. It ends the transaction, signs it and sends the transaction data and the digital signature to the cloud. The display shows the user for 5min that the charging session has ended.

### Verifying a charging session afterwards

The customer can verify the billed amount of energy at any time after the charging session. To do so, they enter the relevant transaction in the app or on the web and verify it with the public key of the meter. The public keys of all smart-me meters are publicly available in the smart-me Cloud (or via API).

The transaction data can be verified online with the signature and the public key.

![Meter Transactions – Figure 4](/img/informationssicherheit-zaehlertransaktionen/04.jpg)

## Validating Pico meter data with transparency software



With the help of transparency software, you can verify digital signatures. 

Depending on its technical design, a charging station creates digitally signed measured values in connection with a charging session that you carry out at this charging station. These digital signatures allow you to verify the measured values at a later time, so that you can be sure that nobody has manipulated the values during transmission up to your invoice.



The use of the transparency software is free of charge for consumers, mobility providers and charging station operators. 



Download transparency software: [https://www.safe-ev.de/de/transparenzsoftware.php](https://www.safe-ev.de/de/transparenzsoftware.php) 




### Validating meter readings

The signed meter reading series can be retrieved in the smart-me Cloud as follows:

1\. Log in at [www.smart-me.com](http://www.smart-me.com) 

2\. Select the desired meter or charging station

3\. Click the arrow in the menu at the top right and select “Signed meter readings” (Signierte Zählerstände)

4\. The signatures (OCMF format) are displayed under “Meter data” (Zählerdaten).



The OCMF message can be validated with the transparency software:

- Meter reading 1: active energy consumption (1-b:1.8.0)

- Meter reading 2: active energy supply (1-b:2.8.0)






### Validating transactions

The signed transactions can be retrieved in the smart-me Cloud as follows:
5\. Log in at [www.smart-me.com
](http://www.smart-me.com)6\. Select the desired meter or charging station
7\. Click the arrow in the menu at the top right and select “Signed transactions” (Signierte Transaktionen)
8\. The signatures (OCMF format) are displayed under “Meter data” (Zählerdaten):



The OCMF message can be validated with the transparency software.



![Meter Transactions – Figure 5](/img/informationssicherheit-zaehlertransaktionen/05.png)

![Meter Transactions – Figure 6](/img/informationssicherheit-zaehlertransaktionen/06.png)

![Meter Transactions – Figure 7](/img/informationssicherheit-zaehlertransaktionen/07.png)

### Activating the MID mode of the Pico (display of relevant data)

If the user wants to trigger the display of the MID-relevant data (meter readings, versions, checksums), three options are available:

- Starting or restarting the station 

- Via the brightness sensor

- In the portal with the advanced action «Show meter reading on display» (Zählerstand auf Display anzeigen)


Displaying relevant data via the brightness sensor

Using a torch, the user can "flash in" the following code:

Dark - Light - Dark - Light - Dark

Each state must last between 1 and 5 seconds.
