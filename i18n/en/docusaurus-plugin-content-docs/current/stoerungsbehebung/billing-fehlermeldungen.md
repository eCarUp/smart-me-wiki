---
title: 'Billing error messages'
slug: '/stoerungsbehebung/billing-fehlermeldungen'
description: 'This section deals methodically with the error messages in Billing.'
sidebar_label: 'Billing error messages'
---
This section deals methodically with the error messages in Billing.

## General

The configuration of smart-me Billing is described here: [Billing](/konfiguration/billing) 

In smart-me Billing, error messages are displayed in two places:

- When calculating the virtual tariffs (if configured)

- When creating invoices


Calculation of the virtual tariffs

Where can I find the error messages for the calculation of the virtual tariffs?
Log in to the portal:
Billing --> Properties and tariffs --> Property --> Virtual tariffs --> Blue box (Abrechnung --> Liegenschaften und Tarife --> Liegenschaft --> Virtuelle Tarife --> Blauer Kasten)

![Billing error messages – Figure 1](/img/stoerungsbehebung-billing-fehlermeldungen/01.png)

Created invoices

Where can I find the error messages and warnings when creating invoices?
Log in to the portal:
Billing --> Properties and tariffs --> Property --> Invoices --> Invoices --> Orange field with warnings (Abrechnung --> Liegenschaften und Tarife --> Liegenschaft --> Rechnungen --> Rechnungen --> Oranges Feld mit Warnungen)
(Only appears if there is an error)

![Billing error messages – Figure 2](/img/stoerungsbehebung-billing-fehlermeldungen/02.png)

## List of error messages

## Errors when calculating the virtual tariffs

![Billing error messages – Figure 3](/img/stoerungsbehebung-billing-fehlermeldungen/03.png)

<details id="berechnung-startet-bald">
<summary>Calculation will start soon ... (Berechnung startet bald ...)</summary>

This message is displayed if no virtual tariffs have been calculated. This can have the following causes:

Billing has only just been set up

- -   Cause: If Billing has only just been created, recalculate must be pressed manually the first time

    - Solution: Press recalculate (neu rechnen)


Another error message is shown below the message

- -   Cause: The tariffs cannot be calculated if there are problems.

    - Solution: Deal with the error message below.


Recalculate has only just been pressed

- -   Cause: It takes some time (1-2min) for the calculation to start.

    - Solution: Wait 1-2min


No tariffs are stored for the current year

- -   Cause: Billing requires valid tariffs for the complete billing period

    - Solution: Define tariffs from 2000 to 2099, or at least from commissioning until the end of the current year


Not the entire period is defined with a tariff. E.g. there is no tariff for 2019, the year in which the meter was commissioned.

- -   Cause: Billing requires valid tariffs for the complete billing period

    - Solution: Define tariffs from 2000 to 2099, or at least from commissioning until the end of the current year


The solar meter or total consumption meter has not been added to the solar or battery tariff.

- -   Cause: To calculate the split between grid and solar, solar tariffs require certain meters.

    - Solution: Check whether all solar and battery tariffs have the necessary meters stored.


The folder structure of the property has one level (billing units only), but should have two levels (property and billing units).

- -   Cause: The Billing structure has two levels and requires at least one billing unit.

    - Solution: Check the folder structure

</details>

<details id="evt001">
<summary>EVT001: There must be at least one normal virtual tariff active, but for ValuePeriod &#123; ... &#125; there is none</summary>

This message is displayed if there is not at least one valid grid tariff for the entire billing period. The curly brackets contain a point in time at which no grid tariff is valid (given in UTC). 

- Solution 1: Define tariffs for the first transmitted value. E.g. from 5.8.2022 or earlier 1.1.2000, then press "recalculate" (neu rechnen).

- Solution 2: Define tariffs for the current year (e.g. until 31.12.2027), then press "recalculate" (neu rechnen).

- Solution 3: For peak/off-peak tariffs: Check whether they cover 24h. [Define tariff times](/konfiguration/wenndann-aktionen/tarifzeiten-definieren)

- Solution 4: Press "recalculate" (neu rechnen) and only enter the date from which a valid tariff is configured.

</details>

<details id="evt002">
<summary>EVT002: Not more than one unconditional normal virtual tariff must be active at a time, but for ValuePeriod ... there are the following ones: - ...</summary>

This message is displayed if more than one grid tariff is valid at the same time. As a result, Billing cannot decide which tariff the consumption must be charged to.

- Solution 1: The tariffs have overlapping start and end dates for their validity.

- Solution 2: For peak/off-peak tariffs: No condition is set for either tariff. At least one of the two tariffs must have a condition (e.g. peak tariff).

- Solution 3: The if/then actions were configured incorrectly. This occurs mainly when peak and off-peak tariffs are configured for grid and solar electricity.

</details>

<details id="evt003">
<summary>EVT003: For ValuePeriod ... the following virtual tariffs are active but erroneous: - Solar tariff ... is invalid because of: Solar Meter: Meter with id ....' does not exist</summary>

This message is displayed if there is a problem with a meter stored in a solar tariff.

- Solution 1: No meter was stored -> store a meter

- Solution 2: An old meter was stored which has since been deleted -> store a new meter

</details>

<details id="evt004">
<summary>EVT004: The following residential commercial units are defective: - '....': the following assignments are defective: - Meter with id '....' does not exist</summary>

One of the billing units contains a deleted meter.

- Select the billing unit specified in the error message, delete the deleted meter "not found" and, if necessary, store a new meter

</details>

<details id="evt005">
<summary>EVT005: There is no residential commercial unit.</summary>

This error message appears if no billing unit was found.

- Cause: The two-level folder structure is missing. On the left under the property, there is only one folder for the property and no subordinate billing unit 

- Solution 1:  Check the folder structure. [Folder and Meter Configuration](/konfiguration/ordnerkonfiguration)

- Solution 2: Create the property again. To do this, click on add property again under Configuration in Billing and select the same node. No data is lost in the process.


No billing units are listed under the external keys (at the end of the page).

- -   Cause: The billing units were added to the property subsequently via drag and drop.

    - Solution: The billing units must be created again. It is important to select the property folder each time and then choose "Add node" ("Knoten hinzufügen"). The name of the property folder must be displayed under "Parent folder" ("Übergeordneter Ordner").

</details>

<details id="evt006">
<summary>EVT006: Failed to load meters of folder '...': - Erroneous virtual meter '....: - Meter with id '....' does not exist</summary>

<div className="row">
<div className="col col--5">

The virtual meter consists of meters that have been deleted.

</div>
<div className="col col--7 bild--mitte">

![Billing error messages – Figure 4](/img/stoerungsbehebung-billing-fehlermeldungen/04.png)

</div>
</div>

</details>

<details id="evt007">
<summary>EVT007: Not all meters in the configuration may have the load profile or meter reading profile certification required by law for virtual tariffs. (Möglicherweise verfügen nicht alle Zähler in der Konfiguration über die für virtuelle Tarife gesetzlich vorgeschriebene Lastgang- oder Zählerstandgang-Zertifizierung.)</summary>

This notice is purely informative and is displayed if third-party devices or meters not certified by smart-me are used. It has no influence on the calculation.

With this notice, we want to ensure that the invoice issuer is aware that the [conformity of measuring devices](/planung/zertifizierungen-schweiz) is their own responsibility. This applies to all third-party devices and the smart-me single phase meter.

Note: This message cannot be deactivated.

</details>

<details id="evt020">
<summary>EVT020: Waiting for meter values of .... Last values at.... (UTC))</summary>

This message appears if not all the load profile data needed to continue calculating the tariffs is available.

- All meters must be online. [Meter offline](/stoerungsbehebung/zaehler-offline)

- Removed meters must be [deactivated](/konfiguration/inbetriebnahme/zaehler-loeschen). Do not delete them, otherwise the data will be lost.

- With vZEVs, the data is only sent daily. This message is therefore always displayed until the next transmission. If the date is today's, this can be ignored.

- Meters must send load profile data. In the event of a defect, only live data may be sent, which is not suitable for billing. (15min load profile data is required.)

</details>

<details id="ebc010">
<summary>EBC010: The costs of the battery price component do not match the virtual tariff costs (Die Kosten der Batteriepreiskomponente stimmen nicht mit den virtuellen Tarifkosten überein)</summary>

This message only appears if tenant electricity is activated. It occurs if the tariff structure has been changed but the price components under Other items (Sonstige Positionen) have not yet been updated.

</details>

<details id="ebc011">
<summary>EBC011: The costs of the grid or solar price components do not match the virtual tariff costs (Die Kosten der Netz- oder Solar-Preiskomponenten stimmen nicht mit den virtuellen Tarifkosten überein)</summary>

This message only appears if tenant electricity is activated. It occurs if the tariff structure has been changed but the price components under Other items (Sonstige Positionen) have not yet been updated.

</details>

<details id="ebc012">
<summary>EBC012: The costs of the solar price components do not match the virtual tariff costs. (Die Kosten der Solar-Preiskomponenten stimmen nicht mit den virtuellen Tarifkosten überein.)</summary>

This message only appears if tenant electricity is activated. It occurs if the tariff structure has been changed but the price components under Other items (Sonstige Positionen) have not yet been updated.

</details>

## Errors in created invoices

![Billing error messages – Figure 5](/img/stoerungsbehebung-billing-fehlermeldungen/05.png)

<details id="ebc001">
<summary>EBC001: Consumption of the virtual tariffs does not match the consumption. (Verbräuche der virtuellen Tarife stimmen nicht mit dem Verbrauch überein.)</summary>

This message is displayed if the sum of the virtual tariffs does not correspond to the consumption of the meters. This problem arises if the virtual tariffs are not assigned correctly. 

Possible causes:

The tariffs were not calculated for the entire billing period

- Cause: The calculation of the virtual tariffs has stopped due to an error message.

- Solution: Check the virtual tariffs in the configuration of the property in Billing. If an error message is displayed in the blue box, it must be resolved. If no message is displayed but the date "Last calculated value" ("Letzter berechneter Wert") is within the billing period, the calculation is still running and you need to be patient.
    Important: the calculation can take several hours, depending on the number of tariffs and meters.


The billing period includes the day of installation

- Cause: Our Billing works with complete days.

- Solution: The day of installation must not be within the billing period. You can cross-check this by creating a report of the meters and checking whether it contains measured values for the entire period.


The billing period includes today or a future day.

- Cause: Our Billing works with complete days and calculates the virtual tariffs continuously.

- Solution: Not all values are available for today (the day is still in progress), and no data is available for the future. As a result, no virtual tariffs can be calculated.


The invoice is created empty

- Cause: The folder structure is not correct or no virtual tariffs were calculated for the entire billing period.

- Solution: Check the virtual tariffs in the configuration of the property in Billing. If an error message is displayed in the blue box, it must be resolved. If the recalculation was started from a later date (e.g. billing is created for 2025; recalculation was from 2026), no tariffs were calculated for the period. You must recalculate again, including the billing period.


A meter was offline for more than 2 months

- Cause: No virtual tariffs can be calculated if there is a gap.

- Solution: Check whether all data is available; if it is, you must recalculate. If data is not available, no invoice can be created for this period.


The configuration has changed (folder structure, meter assignment, tariff structure/times)

- Cause: No recalculation was carried out

- Solution: You must recalculate. If changed tariffs are still not applied, open each tariff with "Edit" ("Bearbeiten"), save it and recalculate again.

A meter was offline and has delivered its values subsequently

- Cause: The virtual tariffs were calculated before the subsequent delivery. The invoice is empty or too low.

- Solution: Recalculate from the start of the gap. Wait until the calculation is complete and then create the invoice.


More or less than 100% of a meter is charged.

- Cause: A meter (e.g. the communal meter) was distributed by percentage, but the total does not add up to 100%

- Solution: 100% of the meter must be charged. Note: If a meter is distributed across three units, one of the units must have 33.34%. (3x 33.33% is only 99.99%)


vZEV data has been updated

- Causes: With the vZEV, the energy supplier sends corrected data every month.

- Solution: You must recalculate.

</details>

<details id="ebc002-ebc003">
<summary>EBC002/EBC003: No values found for the start date or end date. (Keine Werte zum Startdatum oder Enddatum gefunden.)</summary>

This message concerns multi-energy meters.

Possible causes:

- A meter relevant to billing is offline.

- The billing period (From) corresponds to the day of installation and/or the billing period (To) is set to today.

- The billing period (From) is before the day of installation and/or the billing period (To) is in the future.

- A meter was offline for longer than 2 months and the billing period starts or ends in the period for which the data is no longer available. (Gap)

- The selected year is incorrect.

</details>

<details id="ebc004">
<summary>EBC004: Invoices are generated empty or not at all.</summary>

**Possible causes:**

- No valid billing address was stored for the relevant billing unit (note the period) →  otherwise our system assumes that no tenant lives in the apartment and accordingly does not generate an invoice. 

- No meters for billing were assigned to the billing unit. 

- The folder structure is incorrect (see [2\. Create folder structure and assign meters](/konfiguration/ordnerkonfiguration))

- For virtual tariffs: The tariffs are not valid in the desired invoice period (adjust the period of the tariffs if necessary).

- No billing address is stored for the period. 

</details>

<details id="ebc005">
<summary>EBC005: The added or subtracted value results in an un-representable DateTime. Parameter name: value Index was outside the bounds of the array.</summary>

Your bexio login is no longer valid. You must log in again.

</details>

<details id="qr-bill-waehrung">
<summary>QR bill data is invalid: currency should be "CHF" or "EUR" (currency\_not\_chf\_or\_eur)</summary>

The currency is not set to CHF or EUR. 

Login → Billing → Settings → Change currency and set to "CHF" --> Save (Login → Abrechnung → Einstellungen → Währung ändern und auf "CHF" setzen --> Speichern).

</details>

<details id="qr-bill-betrag">
<summary>QR bill data is invalid: amount should be between 0.01 and 999 999 999.99 (amount\_outside\_valid\_range)</summary>

The amount to be charged is negative. This can happen with Other items (Sonstige Positionen), e.g. refunds.

This cannot be circumvented. The invoice is still created (without a QR code).

</details>

## Error messages specific to peak consumption tariffs

<details id="epk001">
<summary>EPK001: Meter for grid electricity has not been configured (Zähler für Netzstrom wurde nicht konfiguriert)</summary>

**Possible causes:**

- The balance meter was not stored in the peak consumption tariff in smart-me Billing.




Solving the problem: 

- Billing --> Properties and tariffs --> Peak consumption tariffs --> Edit --> Add balance meter --> Save (Abrechnung --> Liegenschaften und Tarife --> Spitzenverbrauch Tarife --> Editieren --> Bilanzzähler hinzufügen --> Speichern).

</details>

<details id="epk002">
<summary>EPK002: Peak load cost entries are missing for the billing period (Spitzenlastkosteneinträge fehlen für den Abrechnungszeitraum)</summary>

The costs of the peak consumption tariff were not stored in smart-me Billing.

Solution: Billing --> Properties and tariffs --> Peak consumption tariffs --> Add costs --> Add price / kW --> Save (Abrechnung --> Liegenschaften und Tarife --> Spitzenverbrauch Tarife --> Kosten hinzufügen --> Preis / kW hinzufügen --> Speichern).

</details>

<details id="epk003">
<summary>EPK003: The grid consumption in the billing period could not be determined. (Der Netzverbrauch im Abrechnungszeitraum konnte nicht ermittelt werden.)</summary>

The balance meter has not delivered any data.

- Cause: Without a balance meter, the peaks cannot be calculated if the type is set to "Consumption measurement" ("Verbrauchsmessung")

- Solution: Check whether the values are available.


The balance meter has not delivered data for an entire month.

- Cause: Values for the entire month are required in order to charge peaks.

- Solution: Only configure the peak consumption tariff from one month later. For the month with the gap, a peak consumption with "Allocated costs" ("Zugewiesenen Kosten") can be created. 

</details>

<details id="epk004">
<summary>EPK004: At least one billing unit must have consumption in the billing period. (Mindestens eine Abrechnungseinheit muss einen Verbrauch im Abrechnungszeitraum haben.)</summary>

Only the solar tariff is charged

- Cause: Peak consumption is only applied to the grid tariff. 

- Solution: Check whether the solar tariff has been configured correctly.


No consumption was measured

- Cause: The meters did not measure any consumption for the period

- Solution 1: Check when the meters were commissioned and whether data is available for the entire period.

</details>

## VEWA-specific error messages

<details id="werte-fehlen-auf-der-rechnung">
<summary>The values are not shown on the invoice at all or are shown as 0kWh, even though there was consumption.</summary>

A tariff (placeholder) must be stored for each of the respective energy types. Heat, domestic hot water, etc.

Login → Billing → Properties and tariffs → Edit property → Store tariffs for heat / domestic hot water / etc. with 0 CHF --> Save (Login → Abrechnung → Liegenschaften und Tarife → Liegenschaft editieren → Tarife für Wärme / Warmwasser / etc. mit 0 CHF hinterlegen. --> Speichern).

</details>

<details id="word-und-excel-leer">
<summary>Word & Excel files are created empty (0 bytes)</summary>

These files can only be used outside VEWA. If VEWA is activated, the buttons for them remain visible but only output empty files.

</details>

<details id="ersatzwerte">
<summary>No values for meter. Substitute values are used. (Keine Werte für Zähler. Es werden Ersatzwerte verwendet.)</summary>

This error can occur and is not critical in every case. However, you should pay attention to how far the substitute value deviates from the requested value.

The error message appears after a deviation of 48h at the latest.

Note: If necessary, check that the readout interval of the M-Bus gateway is more frequent than every 2 days, to rule out the error occurring systematically.

</details>

<details id="evw001">
<summary>EVW001: Missing tenancy or vacancy! (Fehlendes Mietverhältnis oder Leerstand!)</summary>

Please add the missing tenancy or vacancy.

Without this addition, the costs are charged in full to the contracts entered, and the reference total energy is also formed only from these contracts. (Less energy than actually consumed)

</details>

<details id="evw002">
<summary>EVW002: Double occupancy of the billing unit! (Doppelbelegung der Abrechnungseinheit!)</summary>

Check the vacancies and tenancies for double occupancies.

Without the correction, the costs are charged in full to the contracts entered, and the reference total energy is formed from too many contracts. (More energy than actually consumed)

</details>

## Address cannot be maintained

<details id="adresse-externe-schluessel">
<summary>ID Address Email Description Valid from Valid to Valid to (ISO) Valid from (ISO)Third party key</summary>

Possible causes:

- smart-me Billing was set up with 3 levels.

- A folder was moved subsequently and still has old configurations saved.


Solution: See EVT005

</details>

## Topics explained in more detail:

Why does the virtual tariff produce a difference if the meter did not deliver any data at the start (From) or end (To) of the billing period?

Possible reasons:

- Commissioning was not completed

- Meter was offline and did not deliver the load profile data subsequently

- Meter was defective


Data basis for identifying the error:

smart-me Billing carries out a check when an invoice is created. The sum of the virtual tariffs (e.g. peak, off-peak, solar tariff) is compared with the electricity consumption. If there is a difference, an error message is displayed. 

![Billing error messages – Figure 6](/img/stoerungsbehebung-billing-fehlermeldungen/06.png)

Display of meter readings

When an invoice is created in smart-me Billing, the determination of the meter readings is not displayed with a time. To check whether the meter delivered data at the desired time, a report must be created.

For the report, the property can be selected and a detailed consumption report PDF generated. The data of all billing units (apartments) is exported at once. 

Select property --> Select Report at the top right --> Report type --> Detailed consumption report (PDF) (Liegenschaft auswählen --> Rechts oben Report auswählen --> Reporttyp --> Verbrauchsreport detailliert (PDF))

You can now check whether the period of the report deviates from the period of the reference quantity, the sum of one or more meters. If this is the case, no load profile data is available for the selected period.

![Billing error messages – Figure 7](/img/stoerungsbehebung-billing-fehlermeldungen/07.png)

Display of virtual tariffs

When an invoice is created in smart-me Billing, the determination of the virtual tariffs is displayed in the tariffs.

![Billing error messages – Figure 8](/img/stoerungsbehebung-billing-fehlermeldungen/08.png)

Different handling of meter readings and virtual tariffs:

Meter readings: For electricity consumption, smart-me Billing uses the physical meter readings generated on the meter. If no meter reading is available at the start or end of the billing period, smart-me Billing uses the meter reading closest to the desired date.

Virtual tariffs: smart-me Billing calculates the virtual tariffs on the basis of the load profile data (physical meter readings). If no load profile data is available, e.g. for 1 week, it is interpolated. This means that our system takes the meter readings and assumes that consumption is constant every 15 minutes (load profile data). The virtual consumption is then calculated from this.

Simplified calculation example with correct data:

Apartment 1 sent a meter reading (load profile data) on 01.10.2023 00:00 and on 31.10.2023 00:00

- Meter reading on 1.10.2023 00:00: 5200 kWh

- Meter reading on 31.10.2023 00:00: 5250 kWh

- The meter reading is determined. 5250-5200 = 50 kWh


The virtual consumption is calculated. The split between peak, off-peak and solar tariff is 50 kWh 

Simplified calculation example with missing data:

Apartment 1 sent a meter reading (load profile data) on 01.10.2023 00:00, and this continued up to and including 25.10.2023 00:00. No load profile data is available from 25.10.2023 00:00 until 15.11.2023 00:00.

- Meter reading on 1.10.2023 00:00: 851 kWh

- Meter reading on 25.10.2023 00:00: 902 kWh

- Meter reading on 15.11.2023 00:00: 950 kWh


The meter reading for 31.10.2023 00:00 is not available. The meter reading closest to the date is that of 25.10.2023 00:00, so this is used for the display and calculation in smart-me Billing.

The meter reading is determined. 902-851 = 51 kWh (The consumption of 51 kWh is shown on the invoice under "Your share" ("Ihr Anteil"))

The virtual consumption is calculated. Between 1.10.2023 00:00 and 25.10.2023 00:00, a consumption of 51 kWh is split between peak, off-peak and solar tariff. As data is missing from this point on, the missing load profile data is interpolated. The outage lasts 21 days. During this time, 950-902 = 48 kWh were consumed. With interpolation, this results in 2,29 kWh per day. In smart-me Billing, a further 6 days at 2.29 kWh each are therefore charged in addition to the 51 kWh, which results in 51 + 13.71 = 64.71 kWh.

There is now a difference between the meter reading of 51 kWh and the virtual tariff of 64.71 kWh in smart-me Billing. This leads to the error message.
