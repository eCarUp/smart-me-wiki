---
title: 'Create invoice'
slug: '/konfiguration/billing-deutschland/rechnung-erstellen'
description: 'Create a test invoice and real invoices for tenant electricity – the last step of the configuration.'
sidebar_label: 'Create invoice'
naechste_schritte: [konfiguration/benutzerkonfiguration]
vorheriger_schritt: konfiguration/billing-deutschland/sonstige-kosten
---
<Menueweg>Billing → New invoice</Menueweg>

<div className="row">
<div className="col col--5">

Once the blue box for the virtual tariffs is on today's date, you can create a test invoice.

- Enter the date

- Create an invoice preview (Rechnungsvorschau erstellen)

If you are happy with the preview, you can go back and create the real invoices.

Congratulations, you made it! When you now generate invoices in the smart-me Billing tool, you will get an invoice document with all the required details and the visual representations.

This page describes the most common error messages and possible solutions: [Billing error messages](/stoerungsbehebung/billing-fehlermeldungen)

</div>
<div className="col col--7 bild--mitte">

![“Create invoice” dialog with billing period, invoice number and the buttons Invoice preview, Create invoice and Export](/img/konfiguration-billing/14_EN.png)

</div>
</div>

## Reading the invoice overview

At the top, the invoice preview shows three key figures: the number of recipient invoices, the electricity consumption across all recipients and the expected grand total, split into net amount and VAT.

Below that, the revenue is broken down by source:

- **Grid electricity (including additional services) (Netzstrom (einschliesslich Zusatzleistung))** — quantity, average price and revenue per tariff, for example peak and off-peak tariff

- **Peak load tariffs (Spitzenlasttarife)** — for each billing month, the measured grid peak, the price per kW and the resulting costs for the property

- **Local electricity (Lokaler Strom)** — the quantity from the property's own production, for example via the solar tariff

- **Additional costs (Weitere Kosten)** — whatever is stored under [Other costs](/konfiguration/billing-deutschland/sonstige-kosten), for example a basic fee or a grid connection fee

<div className="bild--voll">

![Electricity invoice overview: at the top, the key figures for recipient invoices, electricity consumption and expected grand total; below, the sections Grid electricity, Peak load tariffs, Local electricity and Additional costs with their subtotals](/img/konfiguration-billing/15.png)

</div>

Together, the four subtotals make up the net amount of the expected grand total.

## Checking against the energy supplier's invoice

To make the check quick, add up these three items:

**Grid electricity + Peak load tariffs + Additional costs**

The sum must cover the energy supplier's invoices for the same period. If it does not, something is missing from the configuration — usually a tariff that is set too low, or a fee that has not yet been entered under Other costs.

Local electricity is deliberately left out of this calculation. This energy comes from the property's own production and does not appear on any of the energy supplier's invoices.
