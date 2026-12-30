---
title: 'Visualization and public links'
slug: '/konfiguration/visualisierung'
description: 'You need a smart-me Limited or Professional subscription to use this function.'
sidebar_label: 'Visualization and public links'
naechste_schritte: [konfiguration/billing/index, konfiguration/billing-deutschland/index]
---
<Menueweg>Setup → Meters and folders → Select node → Edit visualization</Menueweg> (Konfiguration → Zähler und Ordner → Knoten wählen → Visualisierung editieren)

### Requirement

You need a smart-me Limited or Professional subscription to use this function.

## Configuring visualizations

A visualization is created on a folder. When you click on the folder in the app or on the web, the corresponding visualization is displayed. 


### Creating visualizations

Proceed as follows to create a visualization:

1.  Log in to the [smart-me website](https://web.smart-me.com/).

2.  Open **Setup → Meters and folders** (Konfiguration → Zähler und Ordner).

3.  Select the folder on which the visualization is to be created.

4.  Click edit (editieren) next to Visualization (Visualisierung). 

5.  Select the desired visualization and insert the corresponding meters. 


![Visualization and public links – Figure 2](/img/konfiguration-visualisierung/02.png)

![Visualization and public links – Figure 3](/img/konfiguration-visualisierung/03.png)

## View for tenants

A special view for tenants is available for the virtual tariffs. It shows the current energy consumption (electricity) and its origin (solar or grid). In addition, the bar shows the current source of electricity in the past.

This must be configured additionally for each apartment node.

The visualization is called: "Simple virtual tariffs apartment" (Einfache virtuelle Tarife Wohnung)

Caution: The relevant folder of the apartment must be selected here, not the meters inside it!



Optional:
Energy flow of the building

The energy flow of the building can optionally be visualized. 

- To do this, the tenant must additionally be given access to the balance, production and battery metering points. The reference meters are selected automatically based on their names.

    Add the user account, for example, to the technical meters folder that contains the metering points mentioned.


![Visualization and public links – Figure 4](/img/konfiguration-visualisierung/04.png)

Automatic name recognition details

Deutsch

Bilanzzähler:
Bilan… (Bilanz, Bilanzmessung) · Netz… (Netzbezug, Netzanschluss) · Bezug · Einspeis… · Hauptz… (Hauptzähler) · HAK · Anschluss (auch Hausanschluss) · Zählpunkt / Zaehlpunkt · Messpunkt · Übergabe / Uebergabe · Transformat… (Transformator) · Trafo
Solarzähler:
Solar… (Solar, Solaranlage) · PV · PVA · Photovolta… (Photovoltaik) · Fotovolta… · Produktion
Batteriezähler:
Batteri… (Batterie) · Akkumul… (Akkumulator) · Akku · Speicher · Powerwall

English

Balance meter (grid):
Balance · Grid · Mains · Connection · Injection · Transformat… (Transformer) · Trafo
Solar meter:
Solar… (Solar) · PV · PVA · Photovolta… (Photovoltaic) · Production
Battery meter:
Battery · Storage · Accumul… (Accumulator) · Powerwall

Français

Compteur de bilan (réseau) :
Bilan… (Bilan) · Réseau / Reseau · Soutirage · Injection · Raccordement · Point de mesure / de raccordement / de livraison · Transformat… (Transformateur) · Trafo
Compteur solaire :
Solair… (Solaire, solaires) · PV · PVA · Photovolta… (Photovoltaïque) · Production
Compteur de batterie :
Batteri… (Batterie) · Stockage · Accumul… (Accumulateur) · Powerwall

Italiano

Contatore di bilancio (rete):
Bilan… (Bilancio) · Rete · Prelievo · Immissione · Allacciamento · Punto di misura / di consegna / di prelievo · Trasformat… (Trasformatore) · Trafo
Contatore solare:
Solar… (Solare) · PV · PVA · Fotovolta… (Fotovoltaico) · Produzione
Contatore batteria:
Batteri… (Batteria) · Accumul… (Accumulatore) · Powerwall

Hrvatski / Srpski / Bosanski

Bilančno brojilo (mreža):
Bilan… (Bilans) · Mreža / Mreza · Priključak / Prikljucak · Merno mesto / Mjerno mjesto · Transformat… (Transformator) · Trafo
Solarno brojilo:
Solar… (Solarni) · PV · PVA · Fotonapon… · Proizvodnja
Brojilo baterije:
Bateri… (Baterija) · Akumul… (Akumulator) · Skladište / Skladiste · Powerwall

## Various visualizations for the entire property

This is a selection of the various visualizations available. The list is not exhaustive.

Empty nodes can be created in order to create as many visualizations as desired.

## Visualizations for ZEV

![Visualization and public links – Figure 5](/img/konfiguration-visualisierung/05.png)

![Visualization and public links – Figure 6](/img/konfiguration-visualisierung/06.png)

![Visualization and public links – Figure 7](/img/konfiguration-visualisierung/07.png)

![Visualization and public links – Figure 8](/img/konfiguration-visualisierung/08.png)

### ZEV performance overview

All relevant data about your ZEV (association for own consumption) at a glance:

- Production and yield overview

- Peak power values

- Battery

- Energy flow charts

- Solar heat map


![Visualization and public links – Figure 9](/img/konfiguration-visualisierung/09.png)

### Simple energy flow

Shows the energy flow for a solar system, grid consumption and the house consumption.

Two of these three meters must be specified; the third is calculated automatically. If all three meters are specified, incorrect values may be displayed. We always recommend specifying direct measurements where possible, and not virtual meters.

![Visualization and public links – Figure 10](/img/konfiguration-visualisierung/10.png)

### House with several consumers and producers

Up to ten consumers or producers can be visualized for one house.

You can choose to display either the power values (now) or the consumption values of the last 30 or 365 days.

## Visualizations for ZEV and vZEV

![Visualization and public links – Figure 11](/img/konfiguration-visualisierung/11.png)

### Consumption and production monitoring

Shows where the energy produced is consumed 

ZEV: 

- Local consumption in the house 

- Fed into the grid


For this, the production system and the house connection meter (physical) must be defined.

vZEV: 

- Local consumption

- delivered to neighbours

- fed into the grid


For this, the production systems of the vZEV (virtual ZEV) and the house connection meters (physical) of the vZEV participants must be defined.

![Visualization and public links – Figure 12](/img/konfiguration-visualisierung/12.png)

### Self-consumption rate and degree of self-sufficiency

The self-consumption rate and degree of self-sufficiency of a building are displayed. The values are calculated from the PV meters and the balance meter(s).

Self-consumption rate: How much of the solar energy is consumed directly in the house.

Degree of self-sufficiency: How much of the total consumption is produced by the solar system.

Caution: The main meter must not be a virtual meter!

![Visualization and public links – Figure 13](/img/konfiguration-visualisierung/13.png)

### Pico group monitoring

All relevant data about your charging stations at a glance:

- Occupied / Charging / Available

- Load management and released currents

- Online status

- Load shedding activity


## Special visualizations

![Visualization and public links – Figure 14](/img/konfiguration-visualisierung/14.jpg)

### Consumption of an apartment compared with a reference apartment

The current power values of an apartment (electricity, heat and water) are displayed.

For the historical consumption values, a comparison with a reference apartment is also displayed (e.g. "10% less electricity consumed than the average").

## Further options (optional)

To finish, you can now also activate interfaces or implement control functions.

You will find the instructions in the navigation on the left under:

Setup (Konfiguration) or Integrations (Schnittstellen).

## Public links

With the Limited or Professional subscription from smart-me, you can use a public link to display the power and/or the meter reading of any metering point or folder from your smart-me metering infrastructure in real time on a homepage of your choice.

To do this, click Setup (Konfiguration) at the top right of the smart-me portal and then select the Public links (Public Links) tile.

In the interface that now appears, you can use the Add (Hinzufügen) button to define the name of your public link and select the desired metering point and the form of display. The HTML code for embedding on the homepage of your choice is then created for you. Insert it using copy and paste.

![Visualization and public links – Figure 15](/img/konfiguration-visualisierung/15.png)
