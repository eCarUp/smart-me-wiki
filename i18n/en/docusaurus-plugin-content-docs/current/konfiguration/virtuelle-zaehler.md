---
title: 'Virtual Meters'
slug: '/konfiguration/virtuelle-zaehler'
description: 'Virtual meters can be used to perform mathematical operations across several physical meters.'
sidebar_label: 'Virtual Meters'
---
<Menueweg>Setup → Virtual Meters</Menueweg>

Virtual meters can be used to perform mathematical operations across several physical meters. They are mostly used in connection with smart-me Billing.

## Requirement

You need Professional licenses both for the real meters from which you create the virtual meter and for the virtual meter itself.

## Intended use

For the solar tariff vZEV in [Billing](/konfiguration/billing), you do not need a virtual total consumption meter. Balance and production meters are sufficient.

You need a virtual meter in Billing in the following cases:

- Several solar systems or several building connections of a property are measured separately: create the sum.

- You use the solar tariff (legacy) or the battery tariff (legacy): create the sum of all consumers (total consumption).


Visualizations

- If the balance meter has not been installed in a property, it may be necessary to calculate the total consumption for individual [visualizations](/konfiguration/visualisierung).

- If a property has separately measured solar systems and a visualization with solar is required.


### Restriction

Virtual meters cannot be assigned to a billing unit in Billing.

- Although virtual meters can be used for the virtual tariff structures in Billing, it is not permitted to bill using virtually calculated meters. For this reason, Billing does not offer the option of selecting a virtual meter.


## Creating a virtual meter

To create a virtual meter, proceed as follows:

- Log in to the smart-me [website](https://web.smart-me.com/login/).

- Click Setup (Konfiguration)

- Select Virtual Meters (Virtuelle Zähler)

- Click Add (Hinzufügen)

- Enter a name for the virtual meter.

- Clicking in the formula text field displays all available meters.

- An operator must then be inserted and confirmed with Enter (e.g. "+")

- Add all the required meters and complete them with a corresponding operator.


Note: If the virtual meter is created as a total consumption meter for Billing, we recommend naming it Total consumption (Gesamtverbrauch).

![Virtual Meters – Figure 1](/img/konfiguration-virtuelle-zaehler/01.png)

### Supported operators

- () Parentheses

- + Plus

- − Minus

- \* Multiplication

- / Division

- abs() Absolute value


## Creating a total consumption meter for the solar tariff and battery tariff

The function Sum all electricity meters (Summiere alle Stromzähler) is helpful in an environment with many meters. It can be used to create the sum of all meters.

- Enter a name for the virtual meter.

- Under Formula (Formel), select the down arrow on the right.

- Select Sum all electricity meters (Summieren alle Stromzähler).

- If meters (e.g. solar or balance) are not needed, they must be removed. The meters and the associated "+" must be removed.


![Virtual Meters – Figure 2](/img/konfiguration-virtuelle-zaehler/02.png)

### Adding the correct meters to the virtual total consumption

This only applies to the solar tariff (legacy) and the battery tariff (legacy).

- Make sure that the sum of the meters covers exactly 100% of the power consumed.

- For devices in series, only the devices closer to the sub-distribution board or the building connection are relevant. (Example: e-mobility)
    Make sure that, if the outgoing feeder is referenced, the charging stations located behind it are removed from the sum.


![Virtual Meters – Figure 3](/img/konfiguration-virtuelle-zaehler/03.png)
