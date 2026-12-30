---
title: 'Energy Billing (Switzerland)'
slug: '/konfiguration/billing'
description: 'You need a smart-me Professional subscription to create energy cost bills.'
sidebar_label: 'Billing'
naechste_schritte: [konfiguration/billing/einstellungen]
vorheriger_schritt: konfiguration/wenndann-aktionen/alarme
---
<Menueweg>Billing</Menueweg>

<Knopf href="/konfiguration/billing-deutschland">Go to billing for Germany</Knopf>

### Requirement

You need a smart-me Professional subscription to create energy cost bills. 

## Configuring billing step by step

**Tip:** The Setup Assistant guides you through the configuration. You can find it in the [AppLAB](/konfiguration/applab) under “Billing configuration” (Billing-Konfiguration).

These step-by-step instructions are intended to help you configure your billing. Please note that this is only an example that you can use as a guide. Depending on how your property is set up, there will be differences from our example. 

Each step has its own page. You can work through them in order — at the bottom of each page you will see what comes next — or jump directly from here to the step you are currently at.

<Ablauf land="ch" bis="konfiguration/billing/rechnung-erstellen" />

## Tools

[smart-me electricity tariff calculator](/konfiguration/billing/stromtarife-definieren/stromtarif-rechner)

## Webinar smart-me Billing from A-Z

Our webinar explains step by step how to create energy cost bills with the billing tool:

<div className="row">
<div className="col col--6">

<Video src="0AvKOogoW5Q" title="YouTube video, smart-me Billing for advanced users" />

</div>
<div className="col col--6">

<Video src="mK1HYLRtBUI" title="YouTube video, smart-me Billing - changing virtual tariffs, peak power, meter rental" />

Video content

- Configuration from peak and off-peak tariff to a single tariff

- Price adjustment of the virtual tariffs

- Peak power

- Meter rental

</div>
</div>

## smart-me Billing sample invoices

<div className="row">
<div className="col col--6 bild--mitte">

<Embed src="https://drive.google.com/file/d/1vVJ5y0_sV8l2NgH8Pf-gJCn36MmDXWfe/preview" height="340px" title="Drive, sample energy cost bill.pdf" />

[Example: electricity billing (.pdf)](https://drive.google.com/file/d/1vVJ5y0_sV8l2NgH8Pf-gJCn36MmDXWfe/view?usp=sharing)

</div>
<div className="col col--6 bild--mitte">

<Embed src="https://drive.google.com/file/d/1-YR543M1bawFrKgrj-MsQR5Es_wKFzRu/preview" height="340px" title="Drive, sample invoice VEWA heating costs.pdf" />

[Example: VEWA billing (.pdf)](https://drive.google.com/file/d/1-YR543M1bawFrKgrj-MsQR5Es_wKFzRu/view?usp=sharing)

</div>
</div>

## Helpful notes on the tariff data

### Visualization

<div className="row">
<div className="col col--7">

A new tile is now displayed in the standard view of the billing unit's folder (e.g. an apartment). It shows the meter readings for the virtual tariffs. Clicking on this tile displays the load profile for the virtual tariffs. 

</div>
<div className="col col--5 bild--mitte">

![Energy Billing – Figure 12](/img/konfiguration-billing/12.jpg)

</div>
</div>

### How is the solar power distributed

For the vZEV solar tariff, the smart-me platform uses the production meter (PV meter) and the balance meter at the building connection. From these it calculates the consumption and the percentage share of solar power.

You only need a virtual total consumption meter for the solar tariff (legacy) and the battery tariff (legacy).

Each electricity meter (tenant) is therefore entitled to the same share of solar power per 15 minutes, e.g. 40% of its consumption in kWh. It is not possible to give priority to individual participants, e.g. to the house with the solar system.

Example of the allocation of solar power

- Total consumption 10kWh

- Solar power 6kWh (60% solar / 40% grid)

- Tenant 1 consumption 6kWh (3.6kWh solar / 2.4kWh grid)

- Tenant 2 consumption 4kWh (2.4kWh solar / 1.6 kWh grid)

Accuracy can be improved by configuring the balance meter for the solar tariff.

<div className="bild--voll">

![Energy Billing – Figure 13](/img/konfiguration-billing/13.png)

</div>
