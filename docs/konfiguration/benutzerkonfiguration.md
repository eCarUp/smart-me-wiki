---
title: 'Benutzer erstellen'
slug: '/konfiguration/benutzerkonfiguration'
description: 'Du brauchst ein smart-me Professional Abo um diese Funktion zu nutzen.'
sidebar_label: 'Benutzer erstellen'
naechste_schritte: [konfiguration/visualisierung]
vorheriger_schritt: [konfiguration/billing/rechnung-erstellen, konfiguration/billing-deutschland/rechnung-erstellen]
---
<Menueweg>Konfiguration → Benutzer</Menueweg>

### Voraussetzung

Du brauchst ein smart-me Professional Abo um diese Funktion zu nutzen.

In smart-me kannst du neue Benutzer erstellen und diesen entsprechende Berechtigungen auf Zähler oder Ordner geben. Diese Benutzer haben nur Leserechte.

Damit kannst du den Mietern Zugriff auf ihre Daten geben, solange diese die Liegenschaft bewohnen.


<div className="row">
<div className="col col--8">

Um neue Benutzer zu erstellen, gehe wie folgt vor:

Bitte beachten Sie, dass Sie zuerst [Ordner erstellen](/konfiguration/ordnerkonfiguration) müssen.

1.  Logge dich auf der smart-me [Webseite](https://web.smart-me.com/login/) ein.

2.  Öffne im Menü die Gruppe **Konfiguration**.

3.  Wähle **Benutzer**.

4.  Erstelle einen neuen Benutzer mit einem Klick auf Benutzer hinzufügen.

5.  Ziehe den Benutzer mit der Maus auf den Ordner, der für diesen Benutzer sichtbar sein soll.

</div>
<div className="col col--4 bild--mitte">

![Benutzer erstellen – Abbildung 2](/img/konfiguration-benutzerkonfiguration/02.png)

</div>
</div>

### Berechtigungsstufen

<div className="row">
<div className="col col--4">

Benutzer sind immer nur Lesezugänge. Sie haben keinen Zugriff auf die API und eignen sich deshalb nicht als Zielaccount für den [Ladestation 15-Minuten Import](/schnittstellen/ladestation-15-minuten-import). Dafür brauchst du einen vollständigen smart-me Account.

Goldpartner erstellen vollständige Accounts unter **Konfiguration → Partner → Benutzerverwaltung**.

Es kann entweder nur der explizite Knoten oder inkl. alle Unterknoten freigegeben werden.

Wenn auf dem Knoten eine Visualisierung verwendet wird, welche auf Zählerdaten zugreift, muss der Benutzer berechtigt sein, die Zähler zu sehen.

</div>
<div className="col col--8 bild--mitte">

![Benutzer erstellen – Abbildung 3](/img/konfiguration-benutzerkonfiguration/03.png)

</div>
</div>

Erstelle nun die Visualisierungen für die Mieter oder für den Liegenschaftsbesitzer.

### Ansicht für Mieter

Für die virtuellen Tarife ist eine spezielle Ansicht für Mieter vorhanden. Diese zeigt den aktuellen Energieverbrauch (Elektrizität) und die Herkunft (Solar oder Netz). Ausserdem wird im Balken die aktuelle Strombezugsquelle in der Vergangenheit angezeigt.

Diese muss zusätzlich konfiguriert werden pro Wohnungsknoten.

Die Visualisierung heisst: "Einfache virtuelle Tarife Wohnung"

![Benutzer erstellen – Abbildung 4](/img/konfiguration-benutzerkonfiguration/04.png)

