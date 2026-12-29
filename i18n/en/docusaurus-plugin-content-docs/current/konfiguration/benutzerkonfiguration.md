---
title: 'Creating users'
slug: '/konfiguration/benutzerkonfiguration'
description: 'You need a smart-me Professional subscription to use this function.'
sidebar_label: 'Creating users'
naechste_schritte: [konfiguration/visualisierung]
vorheriger_schritt: [konfiguration/billing/rechnung-erstellen, konfiguration/billing-deutschland/rechnung-erstellen]
---
<Menueweg>Setup → Users</Menueweg>

### Requirement

You need a smart-me Professional subscription to use this function.

In smart-me you can create new users and give them the corresponding permissions for meters or folders. These users have read-only rights.

This allows you to give tenants access to their data for as long as they live in the property.


<div className="row">
<div className="col col--8">

To create new users, proceed as follows:

Please note that you must first [create folders](/konfiguration/ordnerkonfiguration).

1.  Log in to the smart-me [website](https://web.smart-me.com/login/).

2.  Open the **Setup** (Konfiguration) group in the menu.

3.  Select **Users** (Benutzer).

4.  Create a new user by clicking Add user (Benutzer hinzufügen).

5.  Use the mouse to drag the user onto the folder that should be visible to this user.

</div>
<div className="col col--4 bild--mitte">

![Creating users – Figure 2](/img/konfiguration-benutzerkonfiguration/02.png)

</div>
</div>

### Permission levels

<div className="row">
<div className="col col--4">

Users are always read-only logins. They have no access to the API and are therefore not suitable as the target account for the [charging station 15-minute import](/schnittstellen/ladestation-15-minuten-import). For this you need a full smart-me account.

Gold partners create full accounts under **Setup → Partner → User management** (Konfiguration → Partner → Benutzerverwaltung).

You can share either only the explicit node or the node including all subnodes.

If a visualization that accesses meter data is used on the node, the user must be authorized to see the meters.

</div>
<div className="col col--8 bild--mitte">

![Creating users – Figure 3](/img/konfiguration-benutzerkonfiguration/03_EN.png)

</div>
</div>

Now create the visualizations for the tenants or for the property owner.

### View for tenants

A special view for tenants is available for the virtual tariffs. It shows the current energy consumption (electricity) and its origin (solar or grid). In addition, the bar shows the current source of the electricity consumed in the past.

This must additionally be configured for each apartment node.

The visualization is called: "Simple virtual tariffs apartment" (Einfache virtuelle Tarife Wohnung)

![Creating users – Figure 4](/img/konfiguration-benutzerkonfiguration/04.png)
