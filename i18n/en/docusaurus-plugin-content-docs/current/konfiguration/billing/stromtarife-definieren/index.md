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



You can now also use our online electricity tariff calculator, which helps you along and is based on this explanation.

[smart-me electricity tariff calculator](/konfiguration/billing/stromtarife-definieren/stromtarif-rechner)

<Video src="ju7m6Bs8U_M" title="YouTube video, smart-me Billing - setting prices for a ZEV" />

smart-me Billing: setting prices for a ZEV, explained by Guy.

Attention: The video was recorded with an old version of the Excel file. That version still contains an error in the formulas. The Excel file has been corrected.

[Beispiel Preise im ZEV festlegen.xlsx](https://drive.google.com/uc?export=download&id=1cGOAL1UIo4ZmvW55drHcfdPw0v4vnJ9Z) 

## Configuring electricity tariffs

In smart-me Billing, you can work either with the electricity tariffs or with virtual tariffs. The solution with electricity tariffs is suitable exclusively for pure grid power systems. In all other cases, the virtual tariffs must be used.

### 1.Get the tariff sheet from your energy supplier

Your energy supplier's tariff sheet is available online on its website months before the new tariff period begins.

Also find out exactly which tariff you purchase from your energy supplier: 

- Green, blue, grey or other versions

- Single tariff, dual tariff or dynamic.


Reading the tariff sheet:

The relevant information is sometimes somewhat scattered. The tariff sheet itself usually consists of 4 sections:

- Energy prices

- Grid usage prices

- Metering charges

- Public levies


The public levies in particular are not fully listed on the tariff sheet. The municipal levies differ from municipality to municipality and are set out in a separate tariff sheet. In 99% of cases, the link can be found in the footnote of the tariff sheet.

Obtain this value for your tariff calculation via the link printed on the tariff sheet.

It is usually also a value in Rp. / kWh, but can also be stated as a % of grid usage (components vary).

![Define electrical tariffs – Figure 2](/img/konfiguration-billing-stromtarife-definieren/02.png)

### 2\. Choose the solar tariff calculation to use for your (v)ZEV

You can choose between two basic approaches:

- Flat-rate method based on 80% of the standard grid product
    It is important here that the flat-rate method automatically covers all other costs. No costs may be charged for metering, billing and management of the ZEV (association for own consumption) electricity sales.

    No costs may be charged here for metering the ZEV or for the administration and billing of the ZEV.
    The energy supplier's meter fee for the main meter of the ZEV may not be charged separately in addition here.

    - -   Variant 1: Grid electricity billed 1:1, solar electricity at 80% of the basic costs and 80% of the grid electricity purchase price
            This variant is suitable for optimising profit within the ZEV as long as occupancy of the rental units is high.
            This method is not suitable if there are large industrial consumers in the same building and a multi-tariff system is in place.
            Best solution for multi-tariff systems.

        - Variant 2: Grid electricity 1:1, solar electricity at 80% of the ElCom reference price (use with dynamic tariffs from the energy supplier)
            This variant is suitable for all ZEVs without large industrial consumers and is the easiest to implement.
            Better option where vacancies are frequent.
            If this variant is used in connection with industry and a multi-tariff (dual tariff), the industrial consumer may end up paying more through the higher solar tariff than outside the ZEV!

- Effective costs (production cost calculation)
    With this method, costs for metering, billing and management can be charged in addition to the calculated value of the solar electricity. You can find details on this in the VEWA (consumption-based energy and water cost billing) manual. 

    - -   This method is suitable if 80% of the grid electricity price might not cover the costs of your solar installation. This is very rarely the case.

        - This method must be proven with the calculation year after year and increases the administrative effort.


### 3\. Calculate your tariffs for the tariff period

The easiest way to do the calculation is to use our tariff calculator. Depending on the method you choose, it tells you which entries you need to make in smart-me.

For a dynamic tariff: Choose the 80% ElCom method and look up the H4 tariff for your region and energy supplier in the calculator as a reference.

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

[Defining tariff times](/konfiguration/wenndann-aktionen/tarifzeiten-definieren)

</div>
</div>


<div className="row">
<div className="col col--6">

![Define electrical tariffs – Figure 4](/img/konfiguration-billing-stromtarife-definieren/04.png)

Example of a single tariff with the 80% flat-rate method:

Now create a grid tariff with the stated price:

- Grid tariff 2026 : 0.19707 CHF / kWh

![Define electrical tariffs – Figure 5](/img/konfiguration-billing-stromtarife-definieren/05.png)

</div>
<div className="col col--6">

![Define electrical tariffs – Figure 6](/img/konfiguration-billing-stromtarife-definieren/06.png)

Example of a dual tariff with the 80% flat-rate method:

Now create two grid tariffs with the stated prices:

- Grid tariff HT 2026: 0.22409 CHF / kWh

- Grid tariff NT 2026: 0.17007 CHF / kWh

For dual tariffs, the timing must first be created using [IF/THEN](/konfiguration/wenndann-aktionen) actions. These actions can then be linked with the "Additional condition" ("Zusätzliche Bedingung") to control the validity throughout the week.

![Define electrical tariffs – Figure 7](/img/konfiguration-billing-stromtarife-definieren/07.png)

![Define electrical tariffs – Figure 8](/img/konfiguration-billing-stromtarife-definieren/08.png)

</div>
</div>

**Now create the matching solar tariff**

**Note:**
There are various solar tariffs and battery tariffs with different capabilities and requirements.

In general, the **solar tariff vZEV (Solartarif vZEV)** is the best and most universal choice.

What it cannot do is define different tariffs for battery and solar energy. For that, the alternative tariff must be used.

You can find details below in the section "All details".

In this example, the solar tariff vZEV is used.

Measurements:

All solar tariffs require relevant metering points, which must be linked.

Simplest option: 

- "Solar meter" field ("Solarzähler"): Select all generation meters (solar and battery).

- "Balance meter" field ("Bilanzzähler"): Select the balancing meters (1 building: house connection meter; site: site meter or several house connection meters)


Alternative option: 

- "Solar meter" field ("Solarzähler"): Select all generation meters (solar and battery).

- "Balance meter" field ("Bilanzzähler"): Select all consumption meters and production meters.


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

When virtual tariffs are used, you must click Recalculate (Neu berechnen) at the end of the configuration (and after any later configuration changes), ideally from 1.1.2018. This recalculates all previous values.

Before an invoice can be created, you must wait until the last calculated value shows "Today" ("Heute") and no error message appears.

Error messages caused by a configuration problem are usually displayed within one minute. It is therefore worth clicking "Recalculate" ("Neu berechnen") and waiting briefly to see whether an error message appears.

Tip: For price or tenant changes (addresses, move-in or move-out date), a recalculation is not required; in all other cases, a recalculation is always required.

![Define electrical tariffs – Figure 12](/img/konfiguration-billing-stromtarife-definieren/12.png)

### Entering the power tariff

![Define electrical tariffs – Figure 13](/img/konfiguration-billing-stromtarife-definieren/13.png)

Peak demand tariffs can be used to cover extended or new electricity models from energy suppliers. 

On the tariff sheet, it can be recognised by its unit. It is usually stated as e.g. 1.50.- / kW / month

In our example, we enter the calculated price.

Peak demand costs can be recorded using one of two methods:

- Consumption measurement: automatically via your own balance measurement

- Cost entry: later entry of costs per month after receiving the invoice


Validity period:
The validity period of a peak demand tariff is limited to 1 year; it can be created multiple times for several years.

Peak tariffs are based either on the costs incurred monthly (energy supplier invoice) or depend on the stored tariff and the active measurement of the main metering point.

![Define electrical tariffs – Figure 14](/img/konfiguration-billing-stromtarife-definieren/14.png)

### Entering the 80% basic fee (if the 80% method with basic fee was chosen)

In this example, we use the 80% method with basic fee. Accordingly, these costs still have to be entered under "Other" ("Sonstiges")

![Define electrical tariffs – Figure 15](/img/konfiguration-billing-stromtarife-definieren/15.png)

The basic fee costs apply to all billing units, so it can be stored globally with the tariffs for the year 2026.

![Define electrical tariffs – Figure 16](/img/konfiguration-billing-stromtarife-definieren/16.png)

## All details on the tariffs and functions

From here on, the page is a reference: the sections are collapsible so that you only open what you currently need.

### Virtual tariff configuration (grid, solar, battery tariffs)

Virtual tariffs allow you to define your own dynamic tariff model for billing energy. This can be used, for example, in a ZEV (association for own consumption) or for tenant electricity to distinguish whether a tenant draws electricity from a solar installation or from the grid. 

Please note that all normal electricity tariffs must be deleted.

Under Virtual tariffs (Virtuelle Tarife), you can see all virtual tariffs already created. Click Add (Hinzufügen) and now create all virtual tariffs.

Name (Name): The name of the tariff is also displayed to the user (tenant).

Tariff type (Tarif Type) 

- Solar tariff vZEV (new) (Solartarif vZEV (neu)):
    This allows a global solar tariff to be created in a ZEV or a vZEV.
    The solar energy is distributed evenly across all consumers and is based on the sum of the building balances (ZEV) and the sum of the productions (solar meters and/or battery meters). With this tariff, it is not necessary to measure 100% of the loads if a house connection meter is physically present. Virtual sum meters are no longer needed with this tariff.

- Solar tariff (legacy) (Solartarif (legacy)):
    This allows the energy of a solar installation to be billed within a ZEV.
    It allows ZEVs to be implemented with or without a balance meter (DSO). The tariff requires a virtual sum meter of all relevant loads (100% measurement).

- Battery tariff (legacy) (Batterietarif (legacy)):
    This allows the energy of an AC-coupled battery to be distributed within a ZEV. This tariff is only compatible with the solar tariff (legacy). The tariff requires a virtual sum meter of all relevant loads (100% measurement).

- Grid tariff (normal tariff or dynamic tariff) (Netztarif (normaler Tarif oder dynamischer Tarif)):
    This is used to bill grid electricity. If required, it can additionally be split into peak and off-peak tariff times or dynamically.

- Additional condition (Zusätzliche Bedingung)
    You can use an additional condition to specify when this tariff is valid. This can be a time period (e.g. for peak/off-peak tariff) or any other condition. The condition must have been defined beforehand as an [if/then action](/konfiguration/wenndann-aktionen).


General information on the tariffs

For each tariff, a price / consumption unit and a validity can be stored.

Price / kWh (Preis / kWh): The price for this tariff

Valid from (Gültig von): The date from which this tariff should be valid. See note.

Valid until (Gültig bis): The date until which this tariff should be valid. See note.

Notes: 

- We recommend setting the validity from 1.1.2000 to 31.12.2099. The condition for this approach is that invoices are sent at the same frequency as by the local energy supplier. In this case, the price can be set before the invoice is created. If only the price is changed in smart-me Billing, it is not necessary to press the "Recalculate" ("neu rechnen") button. For all other changes, however, recalculation is necessary.

- Once you have defined all tariffs, you must click "Recalculate" ("Neu berechnen"). This calculates and activates all virtual tariffs. This process can take several hours.

- If one or more conditions are saved, all tariffs together must cover the 24 hours of the day. If a normal tariff without conditions is stored, it automatically captures all energy quantities that cannot be assigned and thus covers the 24 hours. Alternatively, you must make sure that the times of the conditions are configured correctly (see example above).


![Define electrical tariffs – Figure 17](/img/konfiguration-billing-stromtarife-definieren/17.png)

<Video src="7iLDy1YZDyY" title="YouTube video, virtual tariffs" />

<details id="netztarif">
<summary>Grid tariff</summary>

The grid tariff can be set up as the following tariffs:

- Single tariff (static or dynamic)

- Dual tariff

- Multi-tariff




Single tariff (static and dynamic)

The single tariff can be set up either as static (fixed tariff) or dynamic.

Fixed tariff

The fixed tariff applies the defined price / kWh of grid electricity.



Dynamic tariff

The dynamic tariff, on the other hand, uses an external API and queries the available provider for the currently valid price for each hour.

The price is then applied per hour.

Please note that the dynamic prices do not transfer all relevant costs and additional entries must be made.

- Additional fees such as municipal concession fees
    (Enter as an additional fixed price)

- Monthly connection fees (Other (Sonstiges) section)


Calculating invoices with a dynamic tariff takes noticeably longer than with the other methods (data transfer and application)



Dual tariff and multi-tariffs

A separate tariff (grid tariff) is created for each different tariff. These are then linked to a timing using the conditions.

The timing is defined via the [IF/THEN](/konfiguration/wenndann-aktionen) actions.



![Define electrical tariffs – Figure 18](/img/konfiguration-billing-stromtarife-definieren/18.png)

</details>

<details id="solartarif-vzev-konfigurieren">
<summary>Configuring the solar tariff vZEV</summary>

The solar tariff vZEV enables ZEV and vZEV solutions to be implemented. 

The vZEV solar tariff configuration calculates the effective surplus of a virtual ZEV and the effective grid consumption based on several solar production meters and house connection meters. 

The calculation takes into account the individual surpluses of a building and at the same time the demand of other buildings for this surplus.

If there is demand, the surplus is made available to the neighbouring building. If there is none, the surplus is identified as grid feed-in.



The solution supports the following implementations:

- Implementation of a
    \- ZEV with balance meter and solar (balance + production)
    \- ZEV with balance and total consumption (consumption + balance)
    \- ZEV with solar and total consumption (production + consumption)

- vZEV: Several smart-me ZEVs with house connection meters

- vZEV: Combination of smart-me ZEVs with buildings that have consumers only

- vZEV: Combination of smart-me ZEVs with single-family homes with solar installations 

- vZEV: Several smart-me ZEVs in combination with former DSO (VNB) practice models


Note:
The battery cannot be tariffed separately with this tariff system.

![Define electrical tariffs – Figure 19](/img/konfiguration-billing-stromtarife-definieren/19.png)

Tariffing a ZEV

- House connection meter 

- Production measurement (PV + battery)


![Define electrical tariffs – Figure 20](/img/konfiguration-billing-stromtarife-definieren/20.png)

Tariffing a ZEV without a balance meter

- Production measurement (as production and balance)

- All consumers (100%) 


![Define electrical tariffs – Figure 21](/img/konfiguration-billing-stromtarife-definieren/21.png)

Legend 

The coloured dot indicates how the respective meter must be stored in the tariff

![Define electrical tariffs – Figure 22](/img/konfiguration-billing-stromtarife-definieren/22.png)

Tariffing an extended vZEV with various combinations of metering concepts

![Define electrical tariffs – Figure 23](/img/konfiguration-billing-stromtarife-definieren/23.png)

Tariffing terraced houses as a vZEV

![Define electrical tariffs – Figure 24](/img/konfiguration-billing-stromtarife-definieren/24.png)

</details>

<details id="solar-und-batterietarif-konfigurieren">
<summary>Configuring the solar and battery tariff</summary>

The solar tariffs and battery tariffs of the legacy series enable a ZEV to be implemented with or without a balance meter.

Using this tariff group enables the following:

- ZEV with or without balance meter

- Different tariffing for battery and solar electricity


Requirements for use:

- Use of a 100% metering concept; all measured consumers must correspond to 100% of the load.

- Requires a virtual sum meter of all loads.


Solar or battery meter (Solar- oder Batteriezähler)
For the solar and battery tariff, you must specify the meter that measures the battery or the solar installation. 

Total consumption (Gesamtverbrauch)
For the solar and battery tariff, you must specify a meter that measures all consumers to which this energy is to be distributed. This is usually a virtual meter that totals all consumers (attention: virtual meters then require an additional licence).

Balance meter (Bilanzzähler)
For the solar tariff and battery tariff, a balance meter can optionally be specified. If the balance meter is specified, the energy fed into the grid is taken into account when calculating the solar tariff. This means that per 15 minutes, only the solar energy that was actually consumed in the building is distributed (energy available = PV production - grid feed-in).

Attention:
If the physical balance meter is omitted, deviations of 10-15% in the allocation of the tariffs are not unusual.

Virtual sum meters

- The virtual sum meter (total consumption) is necessary to form the reference for the tariff allocation. It is formed from all load meters and is subject to a charge (1x Professional licence)

    The sum of the meters must be exactly 100% of the load. If you have meters connected in series, only the meter closer to the sub-distribution / house connection is relevant.
    Solar meters, battery meters and house connection meters must be excluded.

- If there are several solar installations in the system and they cannot be measured together, an additional licence is required for total production.

    More information: [Virtual Meters](/konfiguration/virtuelle-zaehler)


![Define electrical tariffs – Figure 25](/img/konfiguration-billing-stromtarife-definieren/17.png)

Tariffing a ZEV with legacy tariffs (1 building)

![Define electrical tariffs – Figure 26](/img/konfiguration-billing-stromtarife-definieren/26.png)

![Define electrical tariffs – Figure 27](/img/konfiguration-billing-stromtarife-definieren/27.png)

Tariffing a ZEV with legacy tariffs (several buildings )

![Define electrical tariffs – Figure 28](/img/konfiguration-billing-stromtarife-definieren/28.png)

![Define electrical tariffs – Figure 29](/img/konfiguration-billing-stromtarife-definieren/29.png)

</details>

### Peak demand tariffs

Peak demand tariffs can be used to cover extended or new electricity models from energy suppliers. 

- Dual tariff for base consumption + peak demand
    (Virtual tariffs in combination with the peak tariff)

- Single tariff for base consumption + peak demand
    (Virtual tariffs in combination with the peak tariff)

- Peak tariff only, without base tariffs


Validity period:
The validity period of a peak demand tariff is limited to 1 year; it can be created multiple times for several years.

Peak tariffs are based either on the costs incurred monthly (energy supplier invoice) or depend on the stored tariff and the active measurement of the main metering point.

![Define electrical tariffs – Figure 30](/img/konfiguration-billing-stromtarife-definieren/30.png)

Example of an entered electricity tariff on a cost basis (cost entry)

General functionality:

The entered peak tariff costs, or the costs calculated automatically from the measurement and the stored tariff, are allocated to the consumers when the invoice is created, in the selected calculation interval. 

The basis is the power peak caused (grid consumption only) by each individual consumer in the billing period and in the selected calculation interval.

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

Depending on your energy supplier's tariff model, the configuration looks different. Expand the setup that matches your case.

<details id="einheitstarif-ohne-solar">
<summary>Single tariff without solar</summary>

- In this case, we recommend not using virtual tariffs. Electricity tariffs (all) (Elektrizitätstarife (Alle)) are more efficient in this case. It is possible to switch from electricity tariffs to virtual tariffs at any time.


Logic: The meter readings are queried and used for billing. No calculation is required.

</details>

<details id="einheitstarif-mit-solar">
<summary>Single tariff with solar</summary>

- Solar electricity single tariff: Define a solar tariff without an if action

- Grid electricity single tariff: Define a normal tariff without an if action


Logic: First, the available solar electricity is distributed. If too little or none is available, the normal tariff is used.

</details>

<details id="hoch-und-niedertarif-netzstrom-einheitstarif-solar">
<summary>Peak and off-peak tariff for grid electricity and single tariff for solar electricity</summary>

- Solar electricity single tariff: Define a solar tariff without an if action

- Grid electricity peak tariff: Define a normal tariff with an if action

    - Example: Mon to Fri 7h00 to 22h00 or Sat 7h00 to 13h00 

- Grid electricity off-peak tariff: Define a normal tariff without an if action


Logic: First, the available solar electricity is distributed. If too little or none is available, the normal tariff that meets a condition is used. Finally, the tariff without a condition is applied to the remaining electricity.

</details>

<details id="hoch-und-niedertarif-netz-und-solarstrom">
<summary>Peak and off-peak tariff for grid and solar electricity</summary>

- Solar electricity peak tariff: Define a solar tariff with an if action

    - Example: Mon to Fri 7h00 to 22h00 or Sat 7h00 to 13h00 

- Solar electricity off-peak tariff: Define a solar tariff with an if action

    - Example: Mon to Fri 22h00 to 7h00 or Sat 13h00 to 7h00 or Sun 0h00 to 0h00

- Grid electricity peak tariff: Define a normal tariff with an if action

    - Use the same if action as for the solar electricity peak tariff 

- Grid electricity off-peak tariff: Define a normal tariff with an if action

    - Use the same if action as for the solar electricity off-peak tariff 


Logic: First, the available solar electricity with the valid condition is used. If too little or none is available, the normal tariff with the valid condition is used. In this use case, it is important that 24h/day is covered by an if condition.

</details>

<details id="sommer-winter-netzstrom-einheitstarif-solar">
<summary>Summer and winter with peak and off-peak tariff for grid electricity and single tariff for solar electricity</summary>

- Solar electricity peak tariff: Define a solar tariff without an if action

- Grid electricity peak tariff summer: Define a normal tariff with an if action

    - Example: Time span every day: Mon to Sun 7h00 to 22h00 and time span every year from 1 / 04 / 00:00 to 1 / 10 / 00:00.

- Grid electricity off-peak tariff summer: Define a normal tariff with an if action

    - Example: Time span every day: Mon to Sun 22h00 to 07h00 and time span every year from 1 / 04 / 00:00 to 1 / 10 / 00:00.

- Grid electricity peak tariff winter: Define a normal tariff with an if action

    - Example: Time span every day: Mon to Sun 7h00 to 22h00 and time span every year from 1 / 10 / 00:00 to 1 / 4 / 00:00.

- Grid electricity off-peak tariff winter: Define a normal tariff with an if action

    - Example: Time span every day: Mon to Sun 22h00 to 07h00 and time span every year from 1 / 10 / 00:00 to 1 / 4 / 00:00.


Logic: First, the available solar electricity is used. If too little or none is available, the normal tariff with the valid condition is used. In this use case, it is important that 24h/day is covered by an if condition.

</details>

<details id="sommer-winter-mit-mittagsniedertarif-im-winter">
<summary>Summer and winter with peak and off-peak tariff for grid electricity, single tariff for solar electricity and off-peak tariff over midday in winter only (e.g. EWS/EBS)</summary>

Example

- Grid and solar electricity off-peak tariff winter 

    - Example: Winter NT 22h00 to 07h00 between 1.10 and 1.4.

    - If-then action with AND link

        - Time span every day: Mon to Sun 22h00 to 07h00 

        - Time span every year from 1 / 10 / 00:00 to 1 / 04 / 00:00.

- Grid and solar electricity peak tariff winter 

    - Example: Winter HT 07h00 to 22h00 between 1.10 and 1.4.

    - If-then action with AND link

        - Time span every day: Mon to Sun 7h00 to 22h00 

        - Time span every year from 1 / 10 / 00:00 to 1 / 04 / 00:00.

- Grid and solar electricity off-peak tariff summer

    - Example: Summer NT 00h00 to 06h00 and 12h00 to 15h00 between 1.4 and 1.10

    - If-then action with AND link

        - Time span every day: Mon to Sun 12h00 to 06h00 

        - Time span every day: Mon to Sun 00h00 to 15h00 

        - Time span every year from 1 / 4 / 00:00 to 1 / 10 / 00:00.

- Grid and solar electricity peak tariff summer 

    - Example: Summer HT 06h00 to 12h00 and 15h00 to 00h00 between 1.4 and 1.10

    - If-then action with AND link

        - Time span every day: Mon to Sun 06h00 to 00h00 

        - Time span every day: Mon to Sun 15h00 to 12h00 

        - Time span every year from 1 / 4 / 00:00 to 1 / 10 / 00:00.


Logic: First, the available solar electricity is used. If too little or none is available, the normal tariff with the valid condition is used. In this use case, it is important that 24h/day is covered by an if condition.

</details>

<details id="sommer-winter-tagsueber-wechselnd-energie-uri">
<summary>Summer and winter with peak and off-peak tariff for grid and solar electricity, off-peak tariff during the day in summer and peak tariff in winter (e.g. Energie Uri from 1.10.2025)</summary>

Description: Here you have to work in two steps: once with if-then and once with the times in the virtual tariffs

First, the if actions must be defined.

- Grid and solar electricity summer NT

    - Example: Summer NT Mon to Fri 06h00 to 22h00 Mon to Fri and Sat and Sun always

    - Name: Uri Summer NT

    - If-then action with OR link

        - Time span Mon to Fri: 6h00 to 22h00 

        - Time span Sat and Sun: 00h00 to 00h00




- Grid and solar electricity summer HT

    - Example: Summer HT Mon to Fri 22h00 to 06h00

    - Name: Uri Summer HT

    - If-then action

        - Time span Mon to Fri: 22h00 to 06h00 




- Grid and solar electricity winter NT

    - Example: Winter NT Mon to Fri 22h00 to 06h00 Mon to Fri and Sat and Sun always

    - Name: Uri Winter NT

    - If-then action with OR link

        - Time span Mon to Fri: 22h00 to 06h00 

        - Time span Sat and Sun: 00h00 to 00h00




- Grid and solar electricity winter HT

    - Example: Winter HT Mon to Fri 06h00 to 22h00

    - Name: Uri Winter HT

    - If-then action with OR link

        - Time span Mon to Fri: 06h00 to 22h00 


Then the prices per time period must be defined.

In this case, the periods or durations must be stored. This tariff model requires a combination of if-then and period.

- Name: Uri Summer HT Grid

    - Type: Grid tariff (Netztarif)

    - Duration: 1.4.2026 to 30.9.2026

    - Additional condition (Zusätzliche Bedingung): Uri Summer HT

- Name: Uri Summer HT Solar


- Type: Solar tariff incl. vZEV (Solartarif inkl. vZEV) 

- Duration: 1.4.2026 to 30.9.2026

- Additional condition (Zusätzliche Bedingung): Uri Summer HT


- Name: Uri Summer NT Grid

    - Type: Grid tariff (Netztarif)

    - Duration: 1.4.2026 to 30.9.2026

    - Additional condition (Zusätzliche Bedingung): Uri Summer NT

- Name: Uri Summer NT Solar

    - Type: Solar tariff incl. vZEV, balance/productions (Solartarif inkl. vZEV (Bilanz/Produktionen))

    - Duration: 1.4.2026 to 30.9.2026

    - Additional condition (Zusätzliche Bedingung): Uri Summer NT

- Name: Uri Winter HT Grid

    - Type: Grid tariff (Netztarif)

    - Duration: 1.10.2025 to 31.3.2026

    - Additional condition (Zusätzliche Bedingung): Uri Winter HT 

- Name: Uri Winter HT Solar

    - Type: Solar tariff incl. vZEV, balance/productions (Solartarif inkl. vZEV (Bilanz/Produktionen))

    - Duration: 1.10.2025 to 31.3.2026

    - Additional condition (Zusätzliche Bedingung): Uri Winter HT

- Name: Uri Winter NT Grid

    - Type: Grid tariff (Netztarif)

    - Duration: 1.10.2025 to 31.3.2026

    - Additional condition (Zusätzliche Bedingung): Uri Winter NT

- Name: Uri Winter NT Solar

    - Type: Solar tariff incl. vZEV, balance/productions (Solartarif inkl. vZEV (Bilanz/Produktionen))

    - Duration: 1.10.2025 to 31.3.2026

    - Additional condition (Zusätzliche Bedingung): Uri Winter NT 


<Embed src="https://drive.google.com/file/d/1qFuisQkiLisSbWTh8Avhrf7gIXOfxjjn/preview" aspect="1.350" title="Drive, Wiki Tarife Enerige Uri Tarife 2026.mp4" />

Wiki Tarife Enerige Uri Tarife 2026.mp4

</details>

## Pure grid tariff systems (external signal solution)

Electricity tariffs (only supported if the VEWA function is not used)

To access the electricity tariff settings, click the property on the left and scroll to the green Electricity tariffs (Tarife Elektrizität) window. The two tariffs T1 and T2 are displayed here. Select one of the tariffs and click Edit (Editieren) to change its properties (e.g. name, price etc.)

To be able to work with the electricity tariffs, the utility's tariff signal must be connected to the tariff input of the corresponding meters.

![Define electrical tariffs – Figure 35](/img/konfiguration-billing-stromtarife-definieren/35.png)
