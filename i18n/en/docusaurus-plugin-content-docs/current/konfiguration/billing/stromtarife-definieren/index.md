---
title: 'Define electrical tariffs'
slug: '/konfiguration/billing/stromtarife-definieren'
description: 'In the video on the right, Guy explains the basics of how electricity prices are generally made up.'
sidebar_label: 'Define electrical tariffs'
naechste_schritte: [konfiguration/billing/sonstige-kosten]
optionale_schritte: [konfiguration/wenndann-aktionen/tarifzeiten-definieren]
vorheriger_schritt: konfiguration/billing/mieterspiegel-erfassen
---
<Menueweg>Billing → Properties and tariffs</Menueweg>

## Setting the electricity price

In the video on the right, Guy explains the basics of how electricity prices are generally made up. 



You can now also use our online electricity tariff calculator, which gives you a helping hand and is based on the explanation.

[smart-me electricity tariff calculator](/konfiguration/billing/stromtarife-definieren/stromtarif-rechner)

<Video src="ju7m6Bs8U_M" title="YouTube video, smart-me Billing - Setting ZEV prices" />

smart-me Billing: setting ZEV prices, explained by Guy.

Attention: The video was recorded with an old version of the Excel file. That version still contains an error in the formulas. The Excel file has been corrected.

[Example of setting prices in the ZEV.xlsx](https://drive.google.com/uc?export=download&id=1cGOAL1UIo4ZmvW55drHcfdPw0v4vnJ9Z) 

## Configuring electricity tariffs

In smart-me Billing, you can work either with the electricity tariffs or with virtual tariffs. The solution with electricity tariffs is only suitable for implementing pure grid electricity systems. In all other cases, the virtual tariffs must be used.

### 1.Obtain the tariff sheet from your energy supplier

Your energy supplier's tariff sheet is available online on its website months before the start of the new tariff period.

Also find out exactly which tariff you purchase from the energy supplier: 

- Green, blue, grey or other versions

- Single tariff, dual tariff or dynamic.


Reading the tariff sheet:

The relevant information is sometimes a little scattered. The tariff sheet itself usually consists of 4 sections:

- Energy prices

- Grid usage prices

- Metering charges

- Public levies


The public levies in particular are not fully listed on the tariff sheet. The municipal levies differ from municipality to municipality and are recorded in an external tariff sheet. In 99% of cases, the link is located in the footnote of the tariff sheet.

Obtain this value for your tariff setup via the link printed on the tariff sheet.

It is usually also a Rp. / kWh value, but can also be specified as a % of the grid usage (components vary).

![Define electrical tariffs – Figure 2](/img/konfiguration-billing-stromtarife-definieren/02.png)

### 2\. Choose the solar tariff calculation to be used for your (v)ZEV

You can choose between two basic approaches:

- Flat-rate method based on 80% of the standard grid product
    It is important to note that the flat-rate method automatically covers all other costs. No costs may be charged for the metering, billing and management of the ZEV electricity sales.

    No costs may be charged here for the metering of the ZEV or for the administration and billing of the ZEV.
    The energy supplier's meter fee for the main meter of the ZEV may not be charged separately in addition here.

    - -   Variant 1: Grid electricity charged 1:1, solar electricity at 80% of the basic costs and 80% of the grid electricity purchase price
            This variant is suitable for optimising profit within the ZEV, as long as the occupancy rate of the rental units is high.
            This method is not suitable if there are large industrial consumers in the same building and a multi-tariff system is in place.
            Best solution for multi-tariff systems.

        - Variant 2: Grid electricity 1:1, solar electricity at 80% of the Elcom reference price (use if the energy supplier has dynamic tariffs)
            This variant is suitable for all ZEVs without large industrial consumers and is the easiest to implement.
            Better option in the case of frequent vacancies.
            If this variant is used in connection with industry and multi-tariff (dual tariff), the industrial consumer may end up paying more due to the higher solar tariff than outside the ZEV!

- Effective costs (production cost calculation)
    With this method, costs for metering, billing and management can be charged in addition to the calculated value of the solar electricity. You can find details on this in the VEWA manual. 

    - -   This method is suitable if 80% of the grid electricity price might not cover the costs of your solar installation. This is very rarely the case.

        - This method must be substantiated with the calculation year after year and increases the administrative effort.


### 3\. Calculate your tariffs for the tariff period

The easiest way to do the calculation is to use our tariff calculator. Depending on the method selected, it tells you which entries you need to make in smart-me.

For the dynamic tariff: Select the 80% Elcom method and look up the H4 tariff of your region and energy supplier in the calculator as a reference.

[smart-me electricity tariff calculator](/konfiguration/billing/stromtarife-definieren/stromtarif-rechner)

### 4\. Configure your tariffs

Now navigate back to the property configuration.

<Menueweg>Billing → Properties and tariffs → Property → Virtual tariffs</Menueweg>


![Define electrical tariffs – Figure 3](/img/konfiguration-billing-stromtarife-definieren/03.png)

Now create the grid tariffs for your tariff period

<div className="row">
<div className="col col--6">

### Example: Single tariff

</div>
<div className="col col--6">

### Example: Dual tariff

You map the timing of the tariff in the if actions:

[Define tariff times](/konfiguration/wenndann-aktionen/tarifzeiten-definieren)

</div>
</div>


<div className="row">
<div className="col col--6">

![Define electrical tariffs – Figure 4](/img/konfiguration-billing-stromtarife-definieren/04.png)

Example of a single tariff with the 80% flat-rate method:

Now create a grid tariff with the specified price:

- Grid tariff 2026 : 0.19707 CHF / kWh

![Define electrical tariffs – Figure 5](/img/konfiguration-billing-stromtarife-definieren/05.png)

</div>
<div className="col col--6">

![Define electrical tariffs – Figure 6](/img/konfiguration-billing-stromtarife-definieren/06.png)

Example of a dual tariff with the 80% flat-rate method:

Now create two grid tariffs with the specified prices:

- Grid tariff HT 2026: 0.22409 CHF / kWh

- Grid tariff NT 2026: 0.17007 CHF / kWh

For dual tariffs, the timing must be created first using [IF/THEN](/konfiguration/wenndann-aktionen) actions. These actions can then be linked with the "Additional condition" (Zusätzliche Bedingung) to control the validity throughout the week.

![Define electrical tariffs – Figure 7](/img/konfiguration-billing-stromtarife-definieren/07.png)

![Define electrical tariffs – Figure 8](/img/konfiguration-billing-stromtarife-definieren/08.png)

</div>
</div>

**Now create the corresponding solar tariff**

**Note:**
There are various solar tariffs and battery tariffs with different capabilities and requirements.

In general, the **Solar tariff vZEV** (Solartarif vZEV) is the best and most universal choice.

What it cannot do is define different tariffs for battery and solar energy. For this, the alternative tariff must be used.

You can find details below in the section "All details".

In this example, the solar tariff vZEV is used.

Measurements:

All solar tariffs require relevant metering points, which must be linked.

Simplest option: 

- "Solar meter" (Solarzähler) field: Select all generation meters (solar and battery).

- "Balance meter" (Bilanzzähler) field: Select the balancing meters (1 building: building connection meter, site: site meter or several building connection meters)


Alternative option: 

- "Solar meter" (Solarzähler) field: Select all generation meters (solar and battery).

- "Balance meter" (Bilanzzähler) field: Select all consumption meters and production meters.


<div className="row">
<div className="col col--6">

**Solar single tariff**

![Define electrical tariffs – Figure 9](/img/konfiguration-billing-stromtarife-definieren/09.png)

</div>
<div className="col col--6">

**Solar dual tariff**

![Define electrical tariffs – Figure 10](/img/konfiguration-billing-stromtarife-definieren/10.png)

![Define electrical tariffs – Figure 11](/img/konfiguration-billing-stromtarife-definieren/11.png)

</div>
</div>

### Starting the recalculation of the electricity tariffs

If the virtual tariffs are used, you must click Recalculate (Neu berechnen) at the end of the configuration (and after any later configuration changes), ideally from 1.1.2018. This recalculates all previous values.

Before an invoice can be created, you must wait until the last calculated value is set to "Today" (Heute) and no error message appears.

Error messages that are due to a configuration problem are usually displayed within one minute. It is therefore worth clicking "Recalculate" (Neu berechnen) and waiting briefly to see whether an error message appears or not.

Tip: Recalculation is not required for price or tenant changes (addresses, move-in or move-out date); in all other cases, recalculation is always required.

![Define electrical tariffs – Figure 12](/img/konfiguration-billing-stromtarife-definieren/12.png)

### Entering the power tariff

![Define electrical tariffs – Figure 13](/img/konfiguration-billing-stromtarife-definieren/13.png)

The peak power tariffs can be used to cover extended or novel electricity models from energy suppliers. 

On the tariff sheet, this tariff can be recognised by its unit. It is usually specified as e.g. 1.50.- / kW / month

In our example, we enter the calculated price.

The peak power costs can be recorded using one of two methods:

- Consumption measurement: Automatically through your own balance measurement

- Cost entry: Subsequent cost entry per month after receipt of the invoice


Validity period:
The validity period of a peak power tariff is limited to 1 year; it can be created multiple times for several years.

Peak tariffs are either based on the costs incurred monthly (energy supplier's invoice) or depend on the stored tariff and the active measurement of the main metering point.

![Define electrical tariffs – Figure 14](/img/konfiguration-billing-stromtarife-definieren/14.png)

### Entering the 80% basic fee (if the 80% method with basic fee was selected)

In this example, we use the 80% method with basic fee. These costs must therefore still be entered under "Other" (Sonstiges)

![Define electrical tariffs – Figure 15](/img/konfiguration-billing-stromtarife-definieren/15.png)

The costs of the basic fee are incurred for all billing units, so it can be stored globally in the tariffs for the year 2026.

![Define electrical tariffs – Figure 16](/img/konfiguration-billing-stromtarife-definieren/16.png)

## All details on the tariffs and functions

From here on, the page is a reference work: The sections are expandable so that you only open what you need at the moment.

### Virtual tariff configuration (grid, solar, battery tariffs)

Virtual tariffs allow you to define your own dynamic tariff model for charging for energy. This can be used, for example, in an association for own consumption (ZEV or tenant electricity) to distinguish whether a tenant draws electricity from a solar installation or from the grid. 

Please note that all normal tariffs for electricity must be deleted.

Under Virtual tariffs (Virtuelle Tarife) you can see all virtual tariffs already recorded. Click Add (Hinzufügen) and now enter all virtual tariffs.

Name: The name of the tariff is also displayed to the user (tenant).

Tariff type (Tarif Type) 

- Solar tariff vZEV (new) (Solartarif vZEV (neu)):
    This allows a global solar tariff to be created in a ZEV or a vZEV.
    The solar energy is distributed evenly among all consumers and is based on the sum of the building balances (ZEV) and the sum of the productions (solar meters and/or battery meters). With this tariff, it is not necessary to measure 100% of the loads if a building connection meter is physically present. This tariff eliminates the need for virtual sum meters.

- Solar tariff (legacy) (Solartarif (legacy)):
    This allows the energy of a solar installation to be charged within a ZEV.
    It can be used to implement ZEVs with or without a balance meter (DSO). The tariff requires a virtual sum meter of all relevant loads (100% measurement).

- Battery tariff (legacy) (Batterietarif (legacy)):
    This allows the energy of an AC-coupled battery to be distributed within a ZEV. This tariff is only compatible with the solar tariff (legacy). The tariff requires a virtual sum meter of all relevant loads (100% measurement).

- Grid tariff (normal tariff or dynamic tariff) (Netztarif (normaler Tarif oder dynamischer Tarif)):
    This is used to charge for grid electricity. If required, it can also be split into peak and off-peak tariff times or dynamically.

- Additional condition (Zusätzliche Bedingung)
    You can use an additional condition to specify when this tariff is valid. This can be a time period (e.g. for peak/off-peak tariff) or any other condition. The condition must have been defined beforehand as an [if/then action](/konfiguration/wenndann-aktionen).


General information on the tariffs

For each tariff, a price / consumption unit and a validity can be stored.

Price / kWh (Preis / kWh): The price for this tariff

Valid from (Gültig von): The date from which this tariff should be valid. See note.

Valid until (Gültig bis): The date until which this tariff should be valid. See note.

Notes: 

- We recommend setting the validity from 1.1.2000 to 31.12.2099. The condition for this approach is that the invoices are sent at the same intervals as those of the local energy supplier. In this case, the price can be set before the invoice is created. If only the price is changed in smart-me Billing, it is not necessary to press the "Recalculate" (Neu berechnen) button. For all other adjustments, however, recalculation is necessary.

- Once you have defined all tariffs, you must click "Recalculate" (Neu berechnen). This calculates and activates all virtual tariffs. This process can take several hours.

- If one or more conditions are stored, all tariffs together must cover the 24 hours of the day. If a normal tariff without conditions is stored, it automatically catches all energy quantities that cannot be assigned and thus covers the 24 hours. Alternatively, care must be taken to ensure that the times of the conditions are configured correctly (see example above).


![Define electrical tariffs – Figure 17](/img/konfiguration-billing-stromtarife-definieren/17.png)

<Video src="7iLDy1YZDyY" title="YouTube video, Virtual tariffs" />

<details id="netztarif">
<summary>Grid tariff</summary>

The grid tariff can be entered as the following tariffs:

- Single tariff (static or dynamic)

- Dual tariff

- Multi-tariff




Single tariff (static and dynamic)

The single tariff can be created as either static (fixed tariff) or dynamic.

Fixed tariff

The fixed tariff applies the defined price / kWh of grid electricity.



Dynamic tariff

The dynamic tariff, on the other hand, uses an external API and queries the available provider for the currently valid price for each hour.

The price is then applied per hour.

Please note that the dynamic prices do not transmit all relevant costs and additional entries must be made.

- Additional fees such as municipal concession fees
    (Enter as an additional fixed price)

- Monthly connection fees (Other (Sonstiges) section)


Calculating invoices with a dynamic tariff takes noticeably longer than the other methods (data transfer and application)



Dual tariff and multi-tariffs

A tariff (grid tariff) is created for each different tariff. These are then linked to a timing using the conditions.

The timing is defined via the [IF/THEN](/konfiguration/wenndann-aktionen) actions.



![Define electrical tariffs – Figure 18](/img/konfiguration-billing-stromtarife-definieren/18.png)

</details>

<details id="solartarif-vzev-konfigurieren">
<summary>Configuring the solar tariff vZEV</summary>

The solar tariff vZEV enables the implementation of ZEV and vZEV solutions. 

The vZEV solar tariff configuration calculates the effective surplus of a virtual ZEV and the effective grid consumption based on several solar production meters and building connection meters. 

The calculation takes into account the individual surpluses of a building and, at the same time, the demand of other buildings for this surplus.

If there is demand, the surplus is made available to the neighbouring building. If there is none, the surplus is identified as grid feed-in.



The solution supports the following implementations:

- Implementation of a
    \- ZEV with balance meter and solar (balance + production)
    \- ZEV with balance and total consumption (consumption + balance)
    \- ZEV with solar and total consumption (production + consumption)

- vZEV: Several smart-me ZEVs with building connection meters

- vZEV: Combination of smart-me ZEVs with buildings with consumers only

- vZEV: Combination of smart-me ZEVs with single-family houses with solar installations 

- vZEV: Several smart-me ZEVs in combination with former DSO practice models


Note:
The battery cannot be charged at a separate tariff with this tariff system.

![Define electrical tariffs – Figure 19](/img/konfiguration-billing-stromtarife-definieren/19.png)

Setting tariffs for a ZEV

- Building connection meter 

- Production measurement (PV + battery)


![Define electrical tariffs – Figure 20](/img/konfiguration-billing-stromtarife-definieren/20.png)

Setting tariffs for a ZEV without a balance meter

- Production measurement (as production and balance)

- All consumers (100%) 


![Define electrical tariffs – Figure 21](/img/konfiguration-billing-stromtarife-definieren/21.png)

Legend 

The coloured dot indicates how the respective meter must be stored in the tariff

![Define electrical tariffs – Figure 22](/img/konfiguration-billing-stromtarife-definieren/22.png)

Setting tariffs for an extended vZEV with various combinations of metering concepts

![Define electrical tariffs – Figure 23](/img/konfiguration-billing-stromtarife-definieren/23.png)

Setting tariffs for terraced houses as a vZEV

![Define electrical tariffs – Figure 24](/img/konfiguration-billing-stromtarife-definieren/24.png)

</details>

<details id="solar-und-batterietarif-konfigurieren">
<summary>Configuring the solar and battery tariff</summary>

The solar tariffs and battery tariffs of the legacy series enable the implementation of a ZEV with or without a balance meter.

Using this tariff group enables the following:

- ZEV with or without a balance meter

- Different tariffs for battery and solar electricity


Requirements for use:

- Application of a 100% metering concept; all measured consumers must correspond to 100% of the load.

- Requires a virtual sum meter of all loads.


Solar or battery meter
For the solar and battery tariff, you must specify the meter that measures the battery or the solar installation. 

Total consumption
For the solar and battery tariff, you must specify a meter that measures all consumers to which this energy is to be distributed. This is usually a virtual meter that adds up all consumers (attention: virtual meters then require an additional licence).

Balance meter
For the solar tariff and battery tariff, a balance meter can optionally be specified. If the balance meter is listed, the energy fed into the grid is taken into account when calculating the solar tariff. This means that, per 15 minutes, only the solar energy that was actually consumed in the building is distributed (energy available = PV production - grid feed-in).

Attention:
If the physical balance meter is omitted, deviations of around 10-15% in the allocation of the tariffs are not unusual.

Virtual sum meters

- The virtual sum meter (total consumption) is necessary to form the reference for the tariff allocation. It is made up of all load meters and is subject to a charge (1x Professional licence)

    The sum of the meters must be exactly 100% of the load. If you have meters connected in series, only the meter closer to the sub-distribution / building connection is relevant.
    Solar meters, battery meters and building connection meters must be excluded.

- If there are several solar installations in the system and they cannot be measured together, a further licence is necessary for the total production.

    More information: [Virtual Meters](/konfiguration/virtuelle-zaehler)


![Define electrical tariffs – Figure 25](/img/konfiguration-billing-stromtarife-definieren/17.png)

Setting tariffs for a ZEV with legacy tariffs (1 building)

![Define electrical tariffs – Figure 26](/img/konfiguration-billing-stromtarife-definieren/26.png)

![Define electrical tariffs – Figure 27](/img/konfiguration-billing-stromtarife-definieren/27.png)

Setting tariffs for a ZEV with legacy tariffs (several buildings)

![Define electrical tariffs – Figure 28](/img/konfiguration-billing-stromtarife-definieren/28.png)

![Define electrical tariffs – Figure 29](/img/konfiguration-billing-stromtarife-definieren/29.png)

</details>

### Peak power tariffs

The peak power tariffs can be used to cover extended or novel electricity models from energy suppliers. 

- Dual tariff for the basic consumption + peak power
    (Virtual tariffs in combination with the peak power tariff)

- Single tariff for the basic consumption + peak power
    (Virtual tariffs in combination with the peak power tariff)

- Peak power tariff only, without basic tariffs


Validity period:
The validity period of a peak power tariff is limited to 1 year; it can be created multiple times for several years.

Peak tariffs are either based on the costs incurred monthly (energy supplier's invoice) or depend on the stored tariff and the active measurement of the main metering point.

![Define electrical tariffs – Figure 30](/img/konfiguration-billing-stromtarife-definieren/30.png)

Example of a recorded electricity tariff with cost basis (cost entry)

General functionality:

The recorded peak tariff costs, or the costs calculated automatically on the basis of the measurement and the stored tariff, are divided among the consumers in the selected calculation interval when the invoice is created. 

The basis is the respective power peak caused (grid consumption only) by each individual consumer in the billing period and the calculation interval selected in each case.

The consumers' peaks do not have to occur simultaneously. Example: Apartment A has a peak of 6 kW, apartment B one of 4 kW. A bears 60% of the costs, B 40%.

![Define electrical tariffs – Figure 31](/img/konfiguration-billing-stromtarife-definieren/31.png)

<details id="spitzentarife-ohne-aktive-hauptmessung">
<summary>Peak tariffs without active main measurement (manual cost entry)</summary>

Suitable for all systems that do not have a reference measurement. 

![Define electrical tariffs – Figure 32](/img/konfiguration-billing-stromtarife-definieren/32.png)

![Define electrical tariffs – Figure 33](/img/konfiguration-billing-stromtarife-definieren/33.png)

</details>

<details id="spitzentarife-mit-aktiver-hauptmessung">
<summary>Peak tariffs with active main measurement (automatic cost calculation)</summary>

Suitable for all systems that have a direct balance measurement.

![Define electrical tariffs – Figure 34](/img/konfiguration-billing-stromtarife-definieren/34.png)

</details>

## FAQ

The configuration looks different depending on your energy supplier's tariff model. Expand the setup that matches your case.

<details id="einheitstarif-ohne-solar">
<summary>Single tariff without solar</summary>

- In this case, we recommend not using virtual tariffs. Electricity tariffs (all) are more efficient in this case. It is possible to switch from electricity tariffs to virtual tariffs at any time.


Logic: The meter readings are queried and used for the billing. No calculation is necessary.

</details>

<details id="einheitstarif-mit-solar">
<summary>Single tariff with solar</summary>

- Solar electricity single tariff: Define solar tariff without if action

- Grid electricity single tariff: Define normal tariff without if action


Logic: First, the available solar electricity is distributed. If too little or none is available, the normal tariff is used.

</details>

<details id="hoch-und-niedertarif-netzstrom-einheitstarif-solar">
<summary>Peak and off-peak tariff for grid electricity and single tariff for solar electricity</summary>

- Solar electricity single tariff: Define solar tariff without if action

- Grid electricity peak tariff: Define normal tariff with if action

    - Example. Mon to Fri 7h00 to 22h00 or Sat 7h00 to 13h00 

- Grid electricity off-peak tariff: Define normal tariff without if action


Logic: First, the available solar electricity is distributed. If too little or none is available, the normal tariff that fulfils a condition is used. Finally, the tariff without a condition is used for the remaining electricity.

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


Logic: First, the available solar electricity with the valid condition is used. If too little or none is available, the normal tariff with the valid condition is used. In this use case, it is important that 24h/day are covered by an if condition.

</details>

<details id="sommer-winter-netzstrom-einheitstarif-solar">
<summary>Summer and winter with peak and off-peak tariff for grid electricity and single tariff for solar electricity</summary>

- Solar electricity single tariff: Define solar tariff without if action

- Grid electricity peak tariff summer: Define normal tariff with if action

    - Example: Time span every day: Mon to Sun 7h00 to 22h00 and time span every year from 1 / 04 / 00:00 to 1 / 10 / 00:00.

- Grid electricity off-peak tariff summer: Define normal tariff with if action

    - Example: Time span every day: Mon to Sun 22h00 to 07h00 and time span every year from 1 / 04 / 00:00 to 1 / 10 / 00:00.

- Grid electricity peak tariff winter: Define normal tariff with if action

    - Example: Time span every day: Mon to Sun 7h00 to 22h00 and time span every year from 1 / 10 / 00:00 to 1 / 4 / 00:00.

- Grid electricity off-peak tariff winter: Define normal tariff with if action

    - Example: Time span every day: Mon to Sun 22h00 to 07h00 and time span every year from 1 / 10 / 00:00 to 1 / 4 / 00:00.


Logic: First, the available solar electricity is used. If too little or none is available, the normal tariff with the valid condition is used. In this use case, it is important that 24h/day are covered by an if condition.

</details>

<details id="sommer-winter-mit-mittagsniedertarif-im-winter">
<summary>Summer and winter with peak and off-peak tariff for grid electricity and single tariff for solar electricity and off-peak tariff over midday only in summer (e.g. EWS/EBS)</summary>

Example

- Grid and solar electricity off-peak tariff winter 

    - Example: Winter NT 22h00 to 07h00 between 1.10 and 1.4.

    - If/then action with AND operator

        - Time span every day: Mon to Sun 22h00 to 07h00 

        - Time span every year from 1 / 10 / 00:00 to 1 / 04 / 00:00.

- Grid and solar electricity peak tariff winter 

    - Example: Winter HT 07h00 to 22h00 between 1.10 and 1.4.

    - If/then action with AND operator

        - Time span every day: Mon to Sun 7h00 to 22h00 

        - Time span every year from 1 / 10 / 00:00 to 1 / 04 / 00:00.

- Grid and solar electricity off-peak tariff summer

    - Example: Summer NT 00h00 to 06h00 and 12h00 to 15h00 between 1.4 and 1.10

    - If/then action with AND operator

        - Time span every day: Mon to Sun 12h00 to 06h00 

        - Time span every day: Mon to Sun 00h00 to 15h00 

        - Time span every year from 1 / 4 / 00:00 to 1 / 10 / 00:00.

- Grid and solar electricity peak tariff summer 

    - Example: Summer HT 06h00 to 12h00 and 15h00 to 00h00 between 1.4 and 1.10

    - If/then action with AND operator

        - Time span every day: Mon to Sun 06h00 to 00h00 

        - Time span every day: Mon to Sun 15h00 to 12h00 

        - Time span every year from 1 / 4 / 00:00 to 1 / 10 / 00:00.


Logic: First, the available solar electricity is used. If too little or none is available, the normal tariff with the valid condition is used. In this use case, it is important that 24h/day are covered by an if condition.

</details>

<details id="sommer-winter-tagsueber-wechselnd-energie-uri">
<summary>Summer and winter with peak and off-peak tariff for grid electricity and solar electricity, daytime off-peak tariff in summer and peak tariff in winter (e.g. Energie Uri from 1.10.2025)</summary>

Description: Here you need to work in two steps. 1x if/then and 1x with the times in the virtual tariffs

First, the if actions must be defined.

- Grid and solar electricity summer NT

    - Example: Summer NT Mon to Fri 06h00 to 22h00 Mon to Fri and Sat and Sun always

    - Name: Uri Sommer NT

    - If/then action with OR operator

        - Time span Mon to Fri: 6h00 to 22h00 

        - Time span Sat and Sun: 00h00 to 00h00




- Grid and solar electricity summer HT

    - Example: Summer HT Mon to Fri 22h00 to 06h00

    - Name: Uri Sommer HT

    - If/then action

        - Time span Mon to Fri: 22h00 to 06h00 




- Grid and solar electricity winter NT

    - Example: Winter NT Mon to Fri 22h00 to 06h00 Mon to Fri and Sat and Sun always

    - Name: Uri Winter NT

    - If/then action with OR operator

        - Time span Mon to Fri: 22h00 to 06h00 

        - Time span Sat and Sun: 00h00 to 00h00




- Grid and solar electricity winter HT

    - Example: Winter HT Mon to Fri 06h00 to 22h00

    - Name: Uri Winter HT

    - If/then action with OR operator

        - Time span Mon to Fri: 06h00 to 22h00 


Then the prices must be defined per time period.

The periods or durations must be stored in this case. With this tariff model, a combination of if/then and period is necessary.

- Name: Uri Sommer HT Netz

    - Type: Grid tariff (Netztarif)

    - Duration: 1.4.2026 to 30.9.2026

    - Additional condition (Zusätzliche Bedingung): Uri Sommer HT

- Name: Uri Sommer HT Solar


- Type: Solar tariff incl. vZEV (Solartarif inkl. vZEV) 

- Duration: 1.4.2026 to 30.9.2026

- Additional condition (Zusätzliche Bedingung): Uri Sommer HT


- Name: Uri Sommer NT Netz

    - Type: Grid tariff (Netztarif)

    - Duration: 1.4.2026 to 30.9.2026

    - Additional condition (Zusätzliche Bedingung): Uri Sommer NT

- Name: Uri Sommer NT Solar

    - Type: Solar tariff incl. vZEV (balance/productions) (Solartarif inkl. vZEV (Bilanz/Produktionen))

    - Duration: 1.4.2026 to 30.9.2026

    - Additional condition (Zusätzliche Bedingung): Uri Sommer NT

- Name: Uri Winter HT Netz

    - Type: Grid tariff (Netztarif)

    - Duration: 1.10.2025 to 31.3.2026

    - Additional condition (Zusätzliche Bedingung): Uri Winter HT 

- Name: Uri Winter HT Solar

    - Type: Solar tariff incl. vZEV (balance/productions) (Solartarif inkl. vZEV (Bilanz/Produktionen))

    - Duration: 1.10.2025 to 31.3.2026

    - Additional condition (Zusätzliche Bedingung): Uri Winter HT

- Name: Uri Winter NT Netz

    - Type: Grid tariff (Netztarif)

    - Duration: 1.10.2025 to 31.3.2026

    - Additional condition (Zusätzliche Bedingung): Uri Winter NT

- Name: Uri Winter NT Solar

    - Type: Solar tariff incl. vZEV (balance/productions) (Solartarif inkl. vZEV (Bilanz/Produktionen))

    - Duration: 1.10.2025 to 31.3.2026

    - Additional condition (Zusätzliche Bedingung): Uri Winter NT 


<Embed src="https://drive.google.com/file/d/1qFuisQkiLisSbWTh8Avhrf7gIXOfxjjn/preview" aspect="1.350" title="Drive, Wiki tariffs Energie Uri tariffs 2026.mp4" />

Wiki Tarife Enerige Uri Tarife 2026.mp4

</details>

## Pure grid tariff systems (external signal solution)

Electricity tariffs (only supported if the VEWA function is not used)

To access the settings for the electricity tariffs, click on the property on the left and scroll to the green window Electricity tariffs (Tarife Elektrizität). The two tariffs T1 and T2 are displayed here. Select one of the tariffs and click Edit (Editieren) to make changes to its properties (e.g. name, price etc.)

To be able to work with the electricity tariffs, the utility's tariff signal must be connected to the tariff input of the corresponding meters.

![Define electrical tariffs – Figure 35](/img/konfiguration-billing-stromtarife-definieren/35.png)
