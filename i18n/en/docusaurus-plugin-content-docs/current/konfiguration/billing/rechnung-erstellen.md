---
title: 'Create invoice'
slug: '/konfiguration/billing/rechnung-erstellen'
description: 'Create a test invoice and real invoices – the last step of the billing configuration.'
sidebar_label: 'Create invoice'
naechste_schritte: [konfiguration/benutzerkonfiguration]
vorheriger_schritt: konfiguration/billing/vewa-abrechnung
---
<Menueweg>Billing → New invoice</Menueweg>

<div className="row">
<div className="col col--5">

When the blue box for the virtual tariffs has reached today's date, you can create a test invoice.

- Enter the date

- Create invoice preview (Rechnungsvorschau erstellen)

If you are happy with the preview, go back and create the real invoices.

This page describes the most common error messages and possible solutions: [Billing error messages](/stoerungsbehebung/billing-fehlermeldungen)

</div>
<div className="col col--7 bild--mitte">

![“Create invoice” dialog with billing period, invoice number and the buttons Invoice preview, Create invoice and Export](/img/konfiguration-billing/14_EN.png)

</div>
</div>

## Reading the invoice overview

At the top, the invoice preview shows three key figures: the number of recipient invoices, the electricity consumption across all recipients and the expected grand total, split into net amount and VAT.

Below that, the revenue is broken down by source:

- **Grid electricity (including additional services) (Netzstrom (einschliesslich Zusatzleistung))** — quantity, average price and revenue per tariff, for example peak tariff and off-peak tariff

- **Peak load tariffs (Spitzenlasttarife)** — for each billing month, the measured grid peak, the price per kW and the resulting costs for the property

- **Local electricity (Lokaler Strom)** — the quantity from your own production, for example via the solar tariff

- **Other costs (Weitere Kosten)** — whatever is stored under [Other costs](/konfiguration/billing/sonstige-kosten), for example a basic fee or a grid connection fee

<div className="bild--voll">

![Electricity invoice overview: at the top the key figures for recipient invoices, electricity consumption and expected grand total, below them the sections Grid electricity, Peak load tariffs, Local electricity and Other costs with their subtotals](/img/konfiguration-billing/15.png)

</div>

Together, the four subtotals add up to the net amount of the expected grand total.

## Checking against the energy supplier's invoice

To make the check quick, add up these three items:

**Grid electricity + Peak load tariffs + Other costs**

The sum must cover the energy supplier's invoices for the same period. If it does not, something is missing in the configuration — usually a tariff that is set too low, or a fee that has not yet been entered under Other costs.

Local electricity is deliberately left out of this calculation. This energy comes from your own production and does not appear on any invoice from the energy supplier.

## Heat and water with VEWA

If [VEWA billing](/konfiguration/billing/vewa-abrechnung) is set up, a toggle between **Electricity (Elektrizität)** and **Heat (Wärme)** appears above the recipient list. Under Heat you will find the VEWA cost distribution across heating, cooling, domestic hot water and cold water, as well as the quantities and average prices for heat, water and gas.

The recipient list itself can be viewed in two ways:

- **Consumption and costs (Verbrauch und Kosten)** — the measured quantities per recipient and the resulting costs

- **Per mille and costs (Promille und Kosten)** — the allocation keys in per mille, split by floor area and consumption, together with the allocated costs

<div className="bild--voll">

![Heat invoice overview: the VEWA cost distribution across heating, cooling, domestic hot water and cold water, below it the quantities per category and the recipient list in the Per mille and costs view](/img/konfiguration-billing/16.png)

</div>

### Saving a view as a PDF

You can select either view with the mouse and print it with **Ctrl + P** (on a Mac **Cmd + P**). In the print dialog, choose **Selection only** under the additional settings, so that exactly the selected area ends up in the PDF rather than the whole page.
