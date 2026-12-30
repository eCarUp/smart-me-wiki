---
title: 'Define tariff times'
slug: '/konfiguration/wenndann-aktionen/tarifzeiten-definieren'
description: 'Structure of the if action for virtual tariffs'
sidebar_label: 'Define tariff times'
naechste_schritte: [konfiguration/billing/stromtarife-definieren/index]
---
<Menueweg>Automation → If-then actions</Menueweg>

## Structure of the if action for virtual tariffs

<div className="row">
<div className="col col--6">

You can use an additional condition to define when this tariff should apply. This can be a time span (e.g. for peak / off-peak tariff) or any other condition. The condition must first have been defined as an [if/then action](/konfiguration/wenndann-aktionen). The most common examples are described below.

Notes:

- Once you have defined all tariffs, you must click Recalculate (Neu rechnen). This ensures that all virtual tariffs are calculated correctly. This process can take several hours.

</div>
<div className="col col--6">

<Video src="0LTDpKKA3-k" title="YouTube video, Billing solar at peak and off-peak tariffs" />

</div>
</div>

### If / then interface

![Define tariff times – Figure 2](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/02.png)

## Create a dual tariff step by step

Check the tariff sheet for the relevant peak tariff times. In our example, the situation is as follows:

<div className="row">
<div className="col col--6">

**Peak tariff time:**

Mon-Fri: 7:00 to 22:00

Sat: 7:00 to 13:00

</div>
<div className="col col--6">

**Off-peak tariff time:**

Mon-Fri: 22:00 to 7:00

Sat: 13:00 to 00:00

Sun: All day

</div>
</div>

### Create the peak tariff time

<div className="row">
<div className="col col--6">

Click the "+" to create a new timing.

Select the OR (Oder) operator

OR (ODER) function:

If one of the IF (WENN) conditions is met, it is peak tariff time.

Under IF events (WENN Ereignisse), click the "+" to create the peak tariff time for Mon-Fri.

</div>
<div className="col col--6 bild--mitte">

![Define tariff times – Figure 3](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/03.png)

</div>
</div>

#### Peak tariff time Mon-Fri

![Date & time](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/04.png)

<div className="row">
<div className="col col--6">

Select Date & time (Datum & Uhrzeit)

Define the times for Mon-Fri

7:00 to 22:00

and save the setting.

</div>
<div className="col col--6 bild--mitte">

![Define tariff times – Figure 5](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/05.png)

</div>
</div>

#### Peak tariff time Saturday

![Date & time](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/04.png)

<div className="row">
<div className="col col--6">

Under the IF events (WENN Ereignisse), click "+" again to define Saturday.

Select Date & time (Datum & Uhrzeit)

Define the times for Saturday

7:00 to 13:00

and save the setting.

The peak tariff time is now defined.

</div>
<div className="col col--6 bild--mitte">

![Define tariff times – Figure 6](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/06.png)

![Define tariff times – Figure 8](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/08.png)

![Define tariff times – Figure 9](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/09.png)

</div>
</div>

### Create the off-peak tariff time

<div className="row">
<div className="col col--6">

Click the "+" to create a new timing.

Click "+" to add another action for the off-peak tariff time

</div>
<div className="col col--6 bild--mitte">

![Define tariff times – Figure 10](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/10.png)

![Define tariff times – Figure 11](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/11.png)

</div>
</div>

#### Off-peak tariff time Mon-Fri

![Date & time](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/04.png)

<div className="row">
<div className="col col--6">

Select Date & time (Datum & Uhrzeit)

Define the off-peak tariff time for Mon-Fri

In this case, it corresponds to the time from 22:00 to 7:00

Save the setting.

</div>
<div className="col col--6 bild--mitte">

![Define tariff times – Figure 13](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/13.png)

</div>
</div>

#### Off-peak tariff time Saturday

![Date & time](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/04.png)

<div className="row">
<div className="col col--6">

Click "+" to define Saturday

Select Date & time (Datum & Uhrzeit)

Saturday is defined as follows:

13:00 to 00:00 of that day

Save the setting.

</div>
<div className="col col--6 bild--mitte">

![Define tariff times – Figure 14](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/14.png)

![Define tariff times – Figure 16](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/16.png)

</div>
</div>

#### Off-peak tariff time Sunday

![Date & time](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/04.png)

<div className="row">
<div className="col col--6">

Click "+" to define Sunday, which is still missing

Select Date & time (Datum & Uhrzeit)

For an all-day off-peak tariff on Sunday, enter 00:00 to 00:00 for Sunday.

Save the setting

</div>
<div className="col col--6 bild--mitte">

![Define tariff times – Figure 17](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/17.png)

![Define tariff times – Figure 19](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/19.png)

</div>
</div>

### Assign the timings to the tariffs

<div className="row">
<div className="col col--6">

Now that you have defined the relevant tariff times, return to the tariff definition to assign the timings to the tariffs.

</div>
<div className="col col--6 bild--mitte">

![Define tariff times – Figure 20](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/20.png)

</div>
</div>

## Other examples

The if action looks different depending on your energy supplier's tariff model. Expand the structure that matches your case.

<details id="hoch-und-niedertarif-netzstrom-einheitstarif-solar">
<summary>Peak and off-peak tariff for grid electricity and flat tariff for solar electricity</summary>

- Solar electricity flat tariff: Define solar tariff without if action

- Grid electricity peak tariff: Define normal tariff with if action

    - Example: Mon to Fri 7h00 to 22h00 or Sat 7h00 to 13h00

- Grid electricity off-peak tariff: Define normal tariff without if action


Logic: First, the available solar electricity is distributed. If too little or none is available, the normal tariff that meets a condition is used. Finally, the tariff without a condition is used for the remaining electricity.

</details>

<details id="hoch-und-niedertarif-netz-und-solarstrom">
<summary>Peak and off-peak tariff for grid and solar electricity</summary>

- Solar electricity peak tariff: Define solar tariff with if action

    - Example: Mon to Fri 7h00 to 22h00 or Sat 7h00 to 13h00

- Solar electricity off-peak tariff: Define solar tariff with if action

    - Example: Mon to Fri 22h00 to 7h00 or Sat 13h00 to 7h00 or Sun 0h00 to 0h00

- Grid electricity peak tariff: Define normal tariff with if action

    - Use the same if action as for the solar electricity peak tariff

- Grid electricity off-peak tariff: Define normal tariff with if action

    - Use the same if action as for the solar electricity off-peak tariff


Logic: First, the available solar electricity with the valid condition is used. If too little or none is available, the normal tariff with the valid condition is used. In this use case, it is important that 24h/day is covered by an if condition.

</details>

<details id="sommer-winter-netzstrom-einheitstarif-solar">
<summary>Summer and winter with peak and off-peak tariff for grid electricity and flat tariff for solar electricity</summary>

- Solar electricity flat tariff: Define solar tariff without if action

- Grid electricity peak tariff summer: Define normal tariff with if action

    - Example: Time span Every day (Jeden Tag): Mon to Sun 7h00 to 22h00 and time span Every year (Jedes Jahr) from 1 / 04 / 00:00 to 1 / 10 / 00:00.

- Grid electricity off-peak tariff summer: Define normal tariff with if action

    - Example: Time span Every day (Jeden Tag): Mon to Sun 22h00 to 07h00 and time span Every year (Jedes Jahr) from 1 / 04 / 00:00 to 1 / 10 / 00:00.

- Grid electricity peak tariff winter: Define normal tariff with if action

    - Example: Time span Every day (Jeden Tag): Mon to Sun 7h00 to 22h00 and time span Every year (Jedes Jahr) from 1 / 10 / 00:00 to 1 / 4 / 00:00.

- Grid electricity off-peak tariff winter: Define normal tariff with if action

    - Example: Time span Every day (Jeden Tag): Mon to Sun 22h00 to 07h00 and time span Every year (Jedes Jahr) from 1 / 10 / 00:00 to 1 / 4 / 00:00.


Logic: First, the available solar electricity is used. If too little or none is available, the normal tariff with the valid condition is used. In this use case, it is important that 24h/day is covered by an if condition.

</details>

<details id="sommer-winter-mit-mittagsniedertarif-im-winter">
<summary>Summer and winter with peak and off-peak tariff for grid electricity and flat tariff for solar electricity and off-peak tariff over midday in summer only (e.g. EWS/EBS)</summary>

Example

- Grid and solar electricity off-peak tariff winter

    - Example: Winter off-peak tariff 22h00 to 07h00 between 1.10 and 1.4.

    - If/then action with AND (UND) operator

        - Time span Every day (Jeden Tag): Mon to Sun 22h00 to 07h00

        - Time span Every year (Jedes Jahr) from 1 / 10 / 00:00 to 1 / 04 / 00:00.

- Grid and solar electricity peak tariff winter

    - Example: Winter peak tariff 07h00 to 22h00 between 1.10 and 1.4.

    - If/then action with AND (UND) operator

        - Time span Every day (Jeden Tag): Mon to Sun 7h00 to 22h00

        - Time span Every year (Jedes Jahr) from 1 / 10 / 00:00 to 1 / 04 / 00:00.

- Grid and solar electricity off-peak tariff summer

    - Example: Summer off-peak tariff 00h00 to 06h00 and 12h00 to 15h00 between 1.4 and 1.10

    - If/then action with AND (UND) operator

        - Time span Every day (Jeden Tag): Mon to Sun 12h00 to 06h00

        - Time span Every day (Jeden Tag): Mon to Sun 00h00 to 15h00

        - Time span Every year (Jedes Jahr) from 1 / 4 / 00:00 to 1 / 10 / 00:00.

- Grid and solar electricity peak tariff summer

    - Example: Summer peak tariff 06h00 to 12h00 and 15h00 to 00h00 between 1.4 and 1.10

    - If/then action with AND (UND) operator

        - Time span Every day (Jeden Tag): Mon to Sun 06h00 to 00h00

        - Time span Every day (Jeden Tag): Mon to Sun 15h00 to 12h00

        - Time span Every year (Jedes Jahr) from 1 / 4 / 00:00 to 1 / 10 / 00:00.


Logic: First, the available solar electricity is used. If too little or none is available, the normal tariff with the valid condition is used. In this use case, it is important that 24h/day is covered by an if condition.

</details>

<details id="sommer-winter-tagsueber-wechselnd-energie-uri">
<summary>Summer and winter with peak and off-peak tariff for grid electricity and solar electricity, daytime off-peak tariff in summer and peak tariff in winter (e.g. Energie Uri from 1.10.2025)</summary>

Description: This requires two steps. Once with if/then and once with the times in the virtual tariffs

First, the if actions must be defined.

- Grid and solar electricity summer off-peak tariff

    - Example: Summer off-peak tariff Mon to Fri 06h00 to 22h00 Mon to Fri and Sat and Sun always

    - Name: Uri summer off-peak

    - If/then action with OR (ODER) operator

        - Time span Mon to Fri: 6h00 to 22h00

        - Time span Sat and Sun: 00h00 to 00h00




- Grid and solar electricity summer peak tariff

    - Example: Summer peak tariff Mon to Fri 22h00 to 06h00

    - Name: Uri summer peak

    - If/then action

        - Time span Mon to Fri: 22h00 to 06h00




- Grid and solar electricity winter off-peak tariff

    - Example: Winter off-peak tariff Mon to Fri 22h00 to 06h00 Mon to Fri and Sat and Sun always

    - Name: Uri winter off-peak

    - If/then action with OR (ODER) operator

        - Time span Mon to Fri: 22h00 to 06h00

        - Time span Sat and Sun: 00h00 to 00h00




- Grid and solar electricity winter peak tariff

    - Example: Winter peak tariff Mon to Fri 06h00 to 22h00

    - Name: Uri winter peak

    - If/then action with OR (ODER) operator

        - Time span Mon to Fri: 06h00 to 22h00


Then the prices must be defined for each time period.

In this case, the periods or durations must be entered. This tariff model requires a combination of if/then and period.

- Name: Uri summer peak grid

    - Type: Grid tariff (Netztarif)

    - Duration (Dauer): 1.4.2026 to 30.9.2026

    - Additional condition (Zusätzliche Bedingung): Uri summer peak

- Name: Uri summer peak solar


- Type: Solar tariff incl. vZEV (Solartarif inkl. vZEV)

- Duration (Dauer): 1.4.2026 to 30.9.2026

- Additional condition (Zusätzliche Bedingung): Uri summer peak


- Name: Uri summer off-peak grid

    - Type: Grid tariff (Netztarif)

    - Duration (Dauer): 1.4.2026 to 30.9.2026

    - Additional condition (Zusätzliche Bedingung): Uri summer off-peak

- Name: Uri summer off-peak solar

    - Type: Solar tariff incl. vZEV (balance/productions) (Solartarif inkl. vZEV (Bilanz/Produktionen))

    - Duration (Dauer): 1.4.2026 to 30.9.2026

    - Additional condition (Zusätzliche Bedingung): Uri summer off-peak

- Name: Uri winter peak grid

    - Type: Grid tariff (Netztarif)

    - Duration (Dauer): 1.10.2025 to 31.3.2026

    - Additional condition (Zusätzliche Bedingung): Uri winter peak

- Name: Uri winter peak solar

    - Type: Solar tariff incl. vZEV (balance/productions) (Solartarif inkl. vZEV (Bilanz/Produktionen))

    - Duration (Dauer): 1.10.2025 to 31.3.2026

    - Additional condition (Zusätzliche Bedingung): Uri winter peak

- Name: Uri winter off-peak grid

    - Type: Grid tariff (Netztarif)

    - Duration (Dauer): 1.10.2025 to 31.3.2026

    - Additional condition (Zusätzliche Bedingung): Uri winter off-peak

- Name: Uri winter off-peak solar

    - Type: Solar tariff incl. vZEV (balance/productions) (Solartarif inkl. vZEV (Bilanz/Produktionen))

    - Duration (Dauer): 1.10.2025 to 31.3.2026

    - Additional condition (Zusätzliche Bedingung): Uri winter off-peak


<Embed src="https://drive.google.com/file/d/1qFuisQkiLisSbWTh8Avhrf7gIXOfxjjn/preview" aspect="1.350" title="Drive, Wiki Tarife Enerige Uri Tarife 2026.mp4" />

Wiki Tarife Enerige Uri Tarife 2026.mp4

</details>
