---
title: 'Virtual meter error'
slug: '/stoerungsbehebung/virtueller-zaehler-fehler'
description: 'This page explains the known errors that can occur with virtual meters.'
sidebar_label: 'Virtual meter error'
---
This page explains the known errors that can occur with virtual meters. 

Error: "Invalid formula" ("Formel ungültig")

If you want to create a virtual meter and receive the following error message.

- Check whether the meter you want to add is offline.

- The formula may be too long. With a very large number of meters, you will reach the maximum length. In this case, read out the values via the [API](/schnittstellen/api) and add them up yourself.


![Virtual meter error – Figure 1](/img/stoerungsbehebung-virtueller-zaehler-fehler/01.png)

<div className="row">
<div className="col col--7">

A meter that is offline looks like this in the folder structure.

If this is the case, go to the following page:

[Meter offline](/stoerungsbehebung/zaehler-offline)

If you no longer need the meter, remove it from the formula and save the virtual meter again. The meter itself does not have to be deleted for this.

The problem should then be resolved.

</div>
<div className="col col--5 bild--mitte">

![Virtual meter error – Figure 2](/img/stoerungsbehebung-virtueller-zaehler-fehler/02.png)

</div>
</div>
