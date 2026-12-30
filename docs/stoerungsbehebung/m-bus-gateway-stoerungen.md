---
title: 'M-Bus Gateway Störungen'
slug: '/stoerungsbehebung/m-bus-gateway-stoerungen'
description: 'Auf dieser Seite werden die häufigsten Fehler rund um das M-Bus Gateway behandelt'
sidebar_label: 'M-Bus Gateway Störungen'
---
Auf dieser Seite werden die häufigsten Fehler rund um das M-Bus Gateway behandelt

<details id="nicht-alle-zaehler-gefunden">
<summary>Gateway findet nicht alle Zähler</summary>

Viele M-Bus Zähler beziehen ihren Strom vom Gateway. Das M-Bus Gateway unterstützt 50 Standardlasten, das Sirius 250.

Das Gateway kann dabei auch diese Meldung zeigen: «Zu viele Auslesefehler. Möglicherweise zu viele Geräte oder M-BUS Lasten». 

- Starte noch 1-2x einen Suchdurchlauf. Es kann sein, dass der Zähler sich nicht immer beim ersten Suchdurchlauf meldet.

- Überprüfe, ob die Summe der Lasten den Wert deines Gateways nicht überschreitet.

- Prüfe Verdrahtung und Anschlüsse. Zu lange oder zu dünne Leitungen führen zu Verlusten.

- Am gleichen Bus darf nur ein Master angeschlossen sein. Trenne ein zweites Auslesegerät.

- Nicht jeder M-Bus Zähler ist kompatibel mit unserem Gateway. Die Liste an kompatiblen Zählern findest du auf der [M-Bus Gateway Produktseite](/produkte/m-bus-gateway)

</details>

<details id="nur-ordner-statt-zaehler">
<summary>Im Portal erscheinen nur Ordner statt M-Bus Zähler</summary>

Das Gateway findet die Zähler, im Portal erscheinen aber nur Ordner ohne Zählerwerte. Andere Zähler am gleichen Gateway funktionieren normal.

Grund: Die Zähler wurden zu häufig abgefragt. Manche Zähler, zum Beispiel Wasserzähler von ista, erlauben nur eine begrenzte Anzahl Auslesungen und liefern danach keine Werte mehr.

Lösung:

1. Erhöhe den Ausleseintervall auf dem M-Bus Gateway auf 6 oder 12 Stunden, damit die Zähler danach nicht wieder zu oft abgefragt werden.

2. Nimm die betroffenen Zähler vom Strom und frage sie 24 Stunden lang nicht ab.

3. Schliesse die Zähler wieder an und starte einen neuen Suchdurchlauf.

</details>

<details id="zu-viele-zaehler-inbetriebnahme">
<summary>Gateway findet mehr Zähler als verbaut wurden (Bei der Inbetriebnahme)</summary>

Grund: Nummerierung bei Kombizähler

Das M-Bus-Gateway erkennt jeweils nur einen Zähler anhand der Sekundäradresse, die in der Regel auch auf dem Abnahmeprotokoll aufgeführt ist.

Die Kombizähler werden dann auf dem Portal separat angezeigt. Für diese Anwendung verwendet smart-me eine eigene Nummerierungslogik.

Alle nicht abrechnungsrelevanten Zähler können [deaktiviert](/konfiguration/inbetriebnahme/zaehler-loeschen) werden, um Lizenzkosten zu sparen. Das Löschen ist nicht zielführend, da der Zähler immer wieder erscheint.

Enthält ein Zähler mehr als 1 Zähler, werden diese jeweils wie folgt nummeriert:

- Hauptzähler = Sekundäradresse von der Liste des M-Bus Gateways (z.B. 71440145)

- Weitere Zähler = Nebenadresse des Hauptzählers, die erste Zahl wird gelöscht (z.B. 7) und am Ende wird eine Zahl hochgezählt (z.B. 14401451,14401452).

- Subzähler = Diese enthalten die letzten vier Ziffern des Hauptzählers (z.B. 0145) und eine vierstellige Aufzählungsnummer am Ende (z.B. 01450001)

![M-Bus Gateway Störungen – Abbildung 1](/img/stoerungsbehebung-m-bus-gateway-stoerungen/01.png)

![M-Bus Gateway Störungen – Abbildung 2](/img/stoerungsbehebung-m-bus-gateway-stoerungen/02.png)

</details>

<details id="zu-viele-zaehler-betrieb">
<summary>Gateway findet mehr Zähler als verbaut wurden (während dem Betrieb)</summary>

Eine instabile Verbindung kann zu fehlerhafter Übertragung der Seriennummer führen. 

- -   Lösung 1: Diese Zähler können deaktiviert werden, so wird verhindert, dass dieser eine Lizenz bezieht.

    - Lösung 2: Erkennung von neuen Geräten unterbinden


Wie wird das Erkennen von neuen Geräten unterbunden

- M-Bus Gateway auswählen.


- Wähle das M-Bus Gateway Zahnrad (oben rechts). Hinweis: Wähle nicht das obere Zahnrad, das für die Konfiguration der Zähler verwendet wird, sondern das untere.

- Bearbeiten

- Häkchen bei "Don't allow to add additional meters" setzen.

- Speichern


Was bewirkt diese Option?

- Durch das Aktivieren der Option "Don't allow to add additional meters" wird verhindert, dass Geräte, die noch nicht in der Cloud vorhanden sind, gespeichert werden. 


Was ist zu beachten?

- Wenn neue Geräte hinzugefügt werden, muss diese Option vor der Suche wieder deaktiviert werden.


Wann wird diese Option empfohlen?

- Wenn immer wieder M-Bus Geräte im Portal auftauchen, die gar nicht existieren.

- Aus präventiven Gründen :-)


In welchen Fällen kann das passieren?

- Bei Fehlern in der Datenübertragung. Dies kommt häufiger vor, wenn das M-Bus Kabel zu lang ist und dadurch die Qualität der Datenübertragung sinkt, oder wenn das Kabel zu schlecht abgeschirmt oder externen Störungen ausgesetzt ist.


Technische Erklärung

- Das standardisierte M-Bus Protokoll hat nur 1 byte für die Prüfsumme. Die Prüfsumme ist dazu gedacht, bestimmte Fehler in der Datenübermittlung zu erkennen. Leider ist 1 byte wenig und kann immer wieder dazu führen, dass ein fehlerhaftes Datenpaket als korrekt und gut angesehen wird. Dies führt bei einigen Installationen, bei denen M-Bus Gateways eingesetzt werden, immer wieder dazu, dass korrupte Pakete als korrekt und gut eingestuft werden und diese dann als neues M-Bus Gerät in unserer Cloud erkannt und hinzugefügt werden. Das Konto fällt dann von Professional auf Basic, da die Lizenzabdeckung nicht mehr gewährleistet ist.


![M-Bus Gateway Störungen – Abbildung 3](/img/stoerungsbehebung-m-bus-gateway-stoerungen/03.png)

</details>

<details id="zaehler-offline">
<summary>M-Bus Zähler ist offline</summary>

- Zähler fallen unregelmässig aus, es sind nicht immer die gleichen Zähler.

    - Die Zähler benötigen etwa 10 Sekunden zum Antworten. Ist der Ausleseintervall zu klein eingestellt, haben diese keine Möglichkeit dazu. 

        - Lösung: Auf dem M-Bus Gateway kann der Ausleseintervall erhöht werden. Empfohlen sind 10 Sekunden pro Gerät.




- Zähler verlieren immer um dieselbe Tageszeit (Stunde und Minute) die Verbindung. 

    - In diesem Fall kann es sein, dass Zähler batteriegestützt sind und zur Schonung der Batterie nur eine bestimmte Anzahl Auslesungen pro Tag erlauben. 

        - Lösung: Hier kann der Ausleseintervall auf 6 oder 12 Stunden erhöht werden.




- Zähler fallen unregelmässig aus, es sind mehrheitlich die gleichen Zähler.

    - Externe Störungen auf den Leitungen, vor allem bei längeren Leitungen, können zu fehlerhaften Übertragungen führen.

        - Lösung: Zählerverdrahtung kurz halten.




- Es sind nur Zähler eines bestimmten Typs betroffen.

    - Einzelne Zählertypen brauchen für die Auslesung eine andere M-Bus Einstellung. 

        - Lösung: Suche deinen Zähler in der [Kompatibilitätsliste](/produkte/m-bus-gateway#kompatible-elektro--wärme--wasser--und-gaszähler) und übernimm die Einstellung aus der Spalte „Spezielle Bemerkungen" bei jedem betroffenen Zähler.

</details>

<details id="werte-stimmen-nicht">
<summary>Zählerwerte stimmen nicht mit physischem Zähler überein</summary>

- Überprüfe die Einstellungen unter **Konfiguration → Zähler und Ordner**.

- Prüfe die Verdrahtung zwischen Zähler und Gateway.

- Nicht jeder M-Bus Zähler ist kompatibel mit unserem Gateway. Die Liste an kompatiblen Zählern findest du auf der [M-Bus Gateway Produktseite](/produkte/m-bus-gateway)

</details>

<details id="gateway-austauschen">
<summary>M-Bus Gateway austauschen</summary>

- Neues M-Bus Gateway verbauen und die Verdrahtung auf das neue Gateway legen.

- M-Bus in Betrieb nehmen.

- Auf dem Portal das Ausleseintervall setzen.

- Geräte suchen.

- Prüfen, ob alle M-Bus Zähler aktuelle Werte geliefert haben.


Hinweis: Es muss in der smart-me Konfiguration und im Billing nichts an den bestehenden M-Bus Zählern geändert werden.

</details>
