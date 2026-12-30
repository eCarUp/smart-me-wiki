---
title: 'VEWA - Billing'
slug: '/konfiguration/billing/vewa-abrechnung'
description: 'Introduction to smart-me from 2min 20sec'
sidebar_label: 'VEWA - Billing'
naechste_schritte: [konfiguration/billing/rechnung-erstellen]
vorheriger_schritt: konfiguration/billing/sonstige-kosten
---

<Menueweg>Billing → Properties and tariffs → VEWA</Menueweg>

## Billing heat and water — two ways

There are essentially two configuration options for the tariffing and billing of multiple energy types:

**Billing without the VEWA function**

- Billing by means of an externally calculated energy tariff per energy type. It is managed with a price per CHF/m3 or CHF/kWh in the property under the virtual tariffs.

**Billing with the VEWA function (recommended)**

- Costs for heat / water accruing over the year can be recorded. The tariff is then calculated over the period and distributed to the billing units using distribution keys.

This page describes the recommended way using the VEWA function.

## VEWA webinar

<Video src="nrziX2lLI0s" title="YouTube video" />

- [Introduction to smart-me](https://youtu.be/nrziX2lLI0s?si=ufIjxwLFavDER5VH&t=140) from 2min 20sec 

- [VEWA](https://youtu.be/nrziX2lLI0s?si=O-Q5qFbhTNm4v4s-&t=770) from 12min 50sec

- [Live demo](https://youtu.be/nrziX2lLI0s?si=CYljDSjMHWwKagCu&t=1498) from 24min 58sec 

- [Questions](https://youtu.be/nrziX2lLI0s?si=sr3GAi-mrt6gyLyQ&t=2432) from 40min 32sec 


## General information about VEWA

VEWA stands for consumption-based energy and water cost billing (Verbrauchsabhängige Energie- und Wasserkosten Abrechnung). It provides a guideline for the fair billing of all types of energy costs and covers:

- Heat

- Cooling

- Domestic hot water

- Cold water 

- Electricity (can also be handled separately)


VEWA is the successor to the well-known VHKA billing and supports additional energy sources and simplified procedures.

VEWA handles the cost distribution for separate or combined heating systems based on meter readings and distributes the costs as fairly as possible.

For heat, cooling and domestic hot water, special procedures are applied to compensate for inequalities in apartment location, losses in pipes or other differences between consumers.

The following forms of cost allocation exist:

Separate cost centres

- Each type of energy comes from a different source


<div className="bild--voll">

![VEWA - Billing – Figure 2](/img/konfiguration-billing-vewa-abrechnung/02.png)

</div>

Combined heat and domestic hot water

- Heating of any kind with a connected domestic hot water tank


<div className="bild--voll">

![VEWA - Billing – Figure 3](/img/konfiguration-billing-vewa-abrechnung/03.png)

</div>

Combined heat + cooling and domestic hot water

- Heat pump with free cooling


<div className="bild--voll">

![VEWA - Billing – Figure 4](/img/konfiguration-billing-vewa-abrechnung/04.png)

</div>

## Scope of functions

### Which systems can be billed with smart-me VEWA?

- separate heating and water systems (heat, cooling, domestic hot water, cold water)

- combined heating and domestic hot water systems (heat + domestic hot water, cooling, cold water)

- combined heating, domestic hot water and cooling systems (heat + cooling + domestic hot water, cold water)


The prerequisite for successfully billing an energy type is that consumption meters are available in the units for each energy type.

Note: 

- Heat cost allocators are not supported

- When billing with total generation meters, the costs can be distributed to the residential units as percentages.


<div className="bild--voll">

![VEWA - Billing – Figure 5](/img/konfiguration-billing-vewa-abrechnung/05.png)

</div>

Common areas:

It is possible to distribute collections of meters in folders to billing units as percentages at a later stage (Billing).

This is supported for both of the above system variants.

### How many systems can be configured in one account?

One VEWA system can be billed per property. If there are several heating systems, several properties are created in the same account.

These can then be billed individually with different billing periods.

### General way of working with smart-me VEWA

- VEWA can be applied to any property. Make sure that all consumption meters of the same heating system are located in the same property.
    If several buildings share the same heating system, the buildings must be merged into one.

- When using VEWA, all tenancy agreements and also vacancies must be recorded correctly in the tenant list. Either in smart-me Billing or in the external real estate software when using DTA-VKA files.


## Configuring VEWA

### 1. Activate VEWA and configure cost allocations.


Select the heating system:

- Heat, cooling and domestic hot water combined

- Heat, domestic hot water combined

- Separate systems


Whether combined or not depends on how the heat is generated. If, for example, a heat pump is used for heating, cooling and domestic hot water production, combined billing is the obvious choice, as the input for all three energies is the same, namely electricity.

However, if heating is provided by an oil heating system but the domestic hot water is produced purely electrically without support from the oil heating system, non-combined billing is the right choice.

Cost allocation

The cost allocation divides the total costs into fixed costs (basic costs) and variable costs (consumption-based costs).

Basic costs

The basic costs take into account any pipe losses, circulation losses, the preferential location of an apartment with more sunshine, etc. and distribute a share of the costs to all tenants according to their share of the total floor area of the property.

Variable costs

The variable costs are applied directly to the recorded amounts of energy consumed. They correspond to the individual consumption of each tenant.

Domestic hot water production

So that the energy used for domestic hot water production can be estimated on the basis of m3 values, the following standard formula is applied:

Domestic hot water energy in kWh =
Total domestic hot water consumption values \[m3\] \* 1.163 \* Temperature difference \[K\] \* 1,25

The temperature difference can be selected and refers to the temperature difference of the cold water from when it enters the building (usually +10°C) until it has been heated to the average temperature of the boiler (usually +52°C).

According to this example, the difference is: 

Temperature difference = target temperature - inlet temperature = 52°C - 10°C = 42 K

![VEWA - Billing – Figure 6](/img/konfiguration-billing-vewa-abrechnung/06.png)

Guide values for configuring basic costs and variable costs:

New buildings (everything from 2018 onwards): 

- Basic costs 30%, variable costs 70%


Renovated older buildings (insulation improved to new-build standard):

- Basic costs 40%, variable costs 60%


Non-renovated older buildings (before 2018):

- Basic costs of 40%\-50%, variable costs of 50-60%

- In addition, a location adjustment must be calculated for each apartment. Either the measured value of the apartment meter is reduced or the distribution percentages of the total meter are weighted. 
    (Details in chapter 10 of the VEWA document under further literature)


The measured values of the apartment meters can be adjusted here to carry out the location adjustment: [Meter/folder configuration](/konfiguration/ordnerkonfiguration)  

- If a meter has to reduce its measured value by 20%: 
    Value correction (Wertkorrektur) is changed from 100% to 80%.


### 2\. Recording a billing period

The costs can be recorded as full costs per energy type.
For combined systems, the individual costs of the individual energy sources are added together.

![VEWA - Billing – Figure 7](/img/konfiguration-billing-vewa-abrechnung/07.png)

### 3\. Creating billing periods and defining the content of the billing period

<div className="row">
<div className="col col--4">

1.  Create the billing period

2.  Activate or deactivate content

If electricity and the heating and ancillary costs are billed at different intervals, several periods are recorded.

e.g.:

- Electricity period Q1 2024 (electricity and other only)

- Electricity period Q2 2024 (electricity and other only)

- Electricity period Q3 2024 (electricity and other only)

- Electricity period Q4 2024 (electricity and other only)

- Heat and water period 2024 (heat, cooling, domestic hot water and cold water only)

</div>
<div className="col col--8 bild--mitte">

![VEWA - Billing – Figure 8](/img/konfiguration-billing-vewa-abrechnung/08.png)

</div>
</div>

### 4\. Recording the costs of the billing period

Note on exporting to real estate software with DTA-VHKA files:
If you want to use VEWA but export the data to another system in per mille or consumption values, you do not need to record any costs. However, the billing period must be created beforehand.

The costs that may be recorded are roughly divided into the following costs:

Energy costs

Costs for the purchased energy source, e.g.: 

- 1000 litres of oil for 2000 CHF

- 500kWh of electricity for 200 CHF

- 10 m3 of cold water for 50 CHF


Ancillary energy costs

Costs for operation and maintenance

- Costs of the periodic servicing of the heating system

- Costs for the meter reading service (e.g. amortization of the smart-me licence costs for the devices)

- Administrative work in connection with the heating system

- Chimney sweep costs

- Waste disposal, if the heating system gives rise to such costs.


What is not part of the ancillary energy costs

- Metering infrastructure (this is handled via a rent increase)


Note on the domestic hot water costs:

The costs for domestic hot water only include the costs of heating the domestic hot water. The amount of cold water used for domestic hot water production is automatically transferred to the cold water part. 

- If a total cold water meter is divided among several apartments as percentages, the entire amount of cold water is calculated from this shared meter.

- If there are cold water and domestic hot water meters in the apartments and they are applied with 100% of the consumption, the total for cold water is the sum of all domestic hot water and cold water meters.


These can be entered per energy type and are added up.

![VEWA - Billing – Figure 9](/img/konfiguration-billing-vewa-abrechnung/09.png)

### 5\. Charging meter rental costs

Unlike in the ZEV, in VEWA costs for the amortization of heat and water meters may be charged to the consumers.

However, this must be done by increasing the rents, not via the ancillary costs.

The hardware costs and the installation of a meter may be passed on.

The amortization period is 10 years.

The rules for passing on costs are described in Art. 269d OR and Art. 19 and 20 VMWG

Details on the calculation can be found in the official VEWA document under 2.2 FORMELLE ÜBERWÄLZUNGSREGELN 

### 6\. Recording an always valid tariff for each energy source

- This tariff is entered without a price (0) and with unlimited validity (2099).

- Each energy source with a valid tariff is shown on the invoice.




![VEWA - Billing – Figure 10](/img/konfiguration-billing-vewa-abrechnung/10.png)

### 7\. Entering apartment floor areas

The apartment floor areas must be known for the VEWA calculation and the allocation of the basic costs. These can be specified in the respective billing unit. They are then added up to give the relevant total area.

Note: To report the relevant total area correctly, all premises must be recorded as a billing unit, even if they have no meters assigned to them and are handled externally at a flat rate.
Only whole numbers are possible.

![VEWA - Billing – Figure 11](/img/konfiguration-billing-vewa-abrechnung/11.png)

## Invoice content and breakdown

### Overview

The overview contains all costs at a glance, including any applied taxes and rounding differences.

![VEWA - Billing – Figure 12](/img/konfiguration-billing-vewa-abrechnung/12.png)

### Heat

The heat section shows the total costs for the heat cost centre and the distribution keys and reference values applied.

- Basic cost share in % (here 30%)

- Consumption cost share in % (here 70%)

- Total consumption of the property in kWh (here 700 kWh)

- Total living area of the property in m2 (here 300 m2)


The calculated tariffs are then applied to the respective apartment (blue block) based on the measured meter values of the apartment.

- Living area of the apartment in m2 (here 100 m2)

- Occupancy days (here 91 of 91, 100% occupancy)

- Measured meter value of the respective apartment (here 500kWh)






![VEWA - Billing – Figure 13](/img/konfiguration-billing-vewa-abrechnung/13.png)

### Domestic hot water

The domestic hot water section shows the total costs for the domestic hot water cost centre and the distribution keys and reference values applied.

- Basic cost share in % (here 30%)

- Consumption cost share in % (here 70%)

- Total consumption of the property in m3 (here 5 m3)

- Total living area of the property in m2 (here 300 m2) 


These costs consist exclusively of the costs required to produce domestic hot water, but not the cold water used for this purpose.
More on the costs in the cost centre overview section.

The calculated tariffs are then applied to the respective apartment (blue block) based on the measured meter values of the apartment.

- Living area of the apartment in m2 (here 100 m2)

- Occupancy days (here 91 of 91, 100% occupancy)

- Measured meter value of the respective apartment in m3 (here 3 m3)


![VEWA - Billing – Figure 14](/img/konfiguration-billing-vewa-abrechnung/14.png)

### Cold water

The cold water section shows the total costs for the cold water cost centre and the distribution keys and reference values applied.

- Basic cost share in % (here 20%)

- Consumption cost share in % (here 80%)

- Total consumption of the property in m3 (here 13 m3)

- Total living area of the property in m2 (here 300 m2) 


The calculated tariffs are then applied to the respective apartment (blue block) based on the measured meter values of the apartment.

- Living area of the apartment in m2 (here 100 m2)

- Occupancy days (here 91 of 91, 100% occupancy)

- Measured meter value of the respective apartment in m3 of domestic hot water
    (here 3 m3)

- Measured meter value of the respective apartment in m3 of cold water
    (here 5 m3)


Note:

Depending on the system, either only cold water meters or a mix of cold water and domestic hot water meters may be listed here; the detection of these systems is automated.

- If there is a main meter for cold water and none in the apartments, or only domestic hot water meters in the apartments, only a cold water meter with a % share would be listed here.

- If there are apartment meters for domestic hot water and cold water, both meters are always listed here for each apartment; the sum gives the total water consumption.


![VEWA - Billing – Figure 15](/img/konfiguration-billing-vewa-abrechnung/15.png)

### Cost centre overview

Separate cost centres

Every invoice includes the cost centre overview. It contains all cost items entered for the individual cost centres.

- Under heat, all costs relating to the heating system are listed.

- Under domestic hot water, only the costs relating to heating the domestic hot water are listed, but not those for the amount of cold water used.

- Under cold water, all costs relating to cold water and waste water are entered.


Combined cost centres

The appearance of the cost centre overview may change when systems are combined.

It is common, for example, to combine heat and domestic hot water, since part of the energy for domestic hot water production comes from the heating system. (Domestic hot water tank coupled to the heating system)

In this case, the costs are shown combined.

A special feature here is that the conversion formula used to split the total energy into heating energy and domestic hot water production energy is shown.

Cost overview for separate cost centres

![VEWA - Billing – Figure 16](/img/konfiguration-billing-vewa-abrechnung/16.png)

Combined cost centre overview for heat + domestic hot water
(conversion formula below the cost overview)

![VEWA - Billing – Figure 17](/img/konfiguration-billing-vewa-abrechnung/17.png)

## Using VEWA with a real estate software interface

[Data exchange with VEWA and DTA-VHKA files](/schnittstellen/dta-vhka-files)

## Troubleshooting VEWA and Billing

[Problems in connection with VEWA](/stoerungsbehebung/billing-fehlermeldungen)

## Literature and further documents on VEWA (current legal situation)

[VEWA billing model details and guidelines](https://www.admin.ch/gov/de/start/dokumentation/medienmitteilungen.msg-id-67271.html)

[Continue to the VHKA interface](/schnittstellen/dta-vhka-files)
