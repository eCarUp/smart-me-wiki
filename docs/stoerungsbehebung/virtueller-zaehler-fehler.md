---
title: 'Virtueller Zähler Fehler'
slug: '/stoerungsbehebung/virtueller-zaehler-fehler'
description: 'Auf dieser Seite werden die Fehler erläutert, welche bei virtuellen Zählern bekannt sind.'
sidebar_label: 'Virtueller Zähler Fehler'
---
Auf dieser Seite werden die Fehler erläutert, welche bei virtuellen Zählern bekannt sind. 

Fehler: "Formel ungültig"

Wenn man einen virtuellen Zähler erstellen möchte und folgende Fehlermeldung bekommt.

- Kontrolliere, ob der Zähler, den man hinzufügen möchte, offline ist.

- Die Formel kann zu lang sein. Bei sehr vielen Zählern erreichst du die maximale Länge. Lies die Werte in diesem Fall über die [API](/schnittstellen/api) aus und summiere sie selbst.


![Virtueller Zähler Fehler – Abbildung 1](/img/stoerungsbehebung-virtueller-zaehler-fehler/01.png)

<div className="row">
<div className="col col--7">

Ein Zähler, welcher offline ist, sieht wie folgt in der Ordnerstruktur aus.

Falls dies der Fall ist, gehe auf folgende Seite:

[Zähler Offline](/stoerungsbehebung/zaehler-offline)

Brauchst du den Zähler nicht mehr, entferne ihn aus der Formel und speichere den virtuellen Zähler neu. Der Zähler selbst muss dafür nicht gelöscht werden.

Das Problem sollte sich dann behoben haben.

</div>
<div className="col col--5 bild--mitte">

![Virtueller Zähler Fehler – Abbildung 2](/img/stoerungsbehebung-virtueller-zaehler-fehler/02.png)

</div>
</div>
