---
title: 'Inbetriebnahme smart-me Geräte'
slug: '/konfiguration/inbetriebnahme/smart-me-geraete'
description: 'Voraussetzungen, Installer App und Schritt-für-Schritt-Anleitung für die Inbetriebnahme von smart-me Zählern und Ladestationen.'
sidebar_label: 'smart-me Geräte'
---
<NurSprache sprache="de">

## Installationsvideos

Drei Videos zeigen die Inbetriebnahme Schritt für Schritt. Sie sind auf Deutsch gesprochen und stehen deshalb nur in der deutschen Fassung dieser Seite.

<div className="row">
<div className="col col--4">

**M-Bus Gateway und Sirius**

<Video src="p_IjROYj34c" title="YouTube Video, M-Bus Gateway und Sirius online bringen – in 8 Schritten erklärt" />

</div>
<div className="col col--4">

**Pico Ladestation**

<Video src="OQXx0WGF1G4" title="YouTube Video, Pico Ladestation in Betrieb nehmen – in 8 Schritten online" />

</div>
<div className="col col--4">

**Telstar 80A und CT**

<Video src="3WTB4MQY-gY" title="YouTube Video, Telstar 80A / CT installieren und online bringen" />

</div>
</div>

</NurSprache>

## Vorbereitung

Folgende Punkte müssen vor der Inbetriebnahme vorhanden sein

## WiFi Voraussetzungen

- WiFi 802.11 b/g/n 2.4GHz (Kein 5GHz oder Kombi-Netz mit selber SSID)

- Port 80 UDP und 53 UDP/TCP müssen nach aussen offen sein. Port 80 ist in Firewalls oft nur für TCP freigegeben, die Geräte brauchen aber UDP.

- Das Netzwerk benötigt eine Internetverbindung.

- Die SSID darf nicht versteckt sein.

- Die SSID unterstützt nur ASCII Symbole exklusive $ (Ä,Ö,Ü funktionieren nicht)

- MAC-Adressen-Filter müssen bei der Installation deaktiviert sein. (Die MAC Adressen der Geräte können nur durch ARP ausgelesen werden)

- Das Netzwerk benötigt einen DHCP-Server

- Das Netzwerk darf nicht den IP-Bereich 192.168.4.0/24 verwenden (Router/Gateway 192.168.4.1). Diesen Bereich nutzt das Gerät intern für seinen eigenen Access Point.

- SSID max. 28 Zeichen

- Passwort max. 63 Zeichen

<details id="hinweis-ip-bereich-192-168-4">
<summary>Hinweis zum IP-Bereich 192.168.4.0/24</summary>

Das Gerät startet bei jedem Neustart einen internen Access Point mit der Adresse 192.168.4.1. Liegt das Kunden-WLAN im selben Bereich, hält das Gerät den Router für sich selbst. Die Verbindung zum WLAN und die IP-Vergabe per DHCP funktionieren zwar, aber DNS-Anfragen und Daten zur Cloud kommen nicht an.

Typisches Fehlerbild:

- Das Gerät verbindet sich mit dem WLAN, überträgt nur wenige KB und bleibt offline.

- Über einen Handy-Hotspot kommt es online und läuft danach auch im Kunden-WLAN weiter.

- Nach einem Neustart oder Stromunterbruch ist es wieder offline.

Lösung: Dem WLAN einen anderen IP-Bereich zuweisen, zum Beispiel 192.168.20.0/24. Am einfachsten geht das mit einem eigenen Netz bzw. VLAN nur für die smart-me Geräte. Der Umweg über den Hotspot hilft nur bis zum nächsten Neustart.

</details>

## smart-me Account

Wir empfehlen einen Account im Voraus und für jede Installation separat zu erstellen. Es werden für die Inbetriebnahme keine Lizenzen benötigt.

## Installer App

Die kostenlose Installer App muss auf ihrem Smartphone installiert werden und die nötigen Berechtigungen erteilt werden.

IOS: Standort, Lokales Netzwerk, Kamera

Android: Standort, Kamera

## Spezielles Werkzeug

- Pico: Eine RFID Karte (mitgeliefert)

- Telstar 80A, CT und M-Bus Gateway: Ein kleiner Schraubenzieher zum Drücken der Taste T1

![Symbol der smart-me Installer App: ein gekreuztes Werkzeugpaar auf blauem Grund](/img/konfiguration-inbetriebnahme/01.png)

[App Store](https://apps.apple.com/ch/app/smart-me-installer/id6502614018)

[Play Store](https://play.google.com/store/apps/details?id=smartme.installer&hl=de_CH)

## Installation

## Kurzanleitung

1.  WiFi Voraussetzungen prüfen (siehe oben)

2.  Kostenlose App für [Android](https://play.google.com/store/apps/details?id=smartme.installer&hl=de_CH) oder [iOS](https://apps.apple.com/ch/app/smart-me-installer/id6502614018) herunterladen.

3.  Berechtigungen der App erteilen

4.  Verbinde dein Smartphone oder Tablet mit dem WiFi, in welches du das smart-me Gerät installieren möchtest.

5.  Starte die App, logge dich ein mit dem entsprechenden Account ein oder erstelle einen Account.

6.  Im Menu prüfen mit Diagnose, ob die Server erreichbar sind.

7.  Klicke unten rechts auf „Gerät installieren“ (+)

8.  Bei einer Installation mit WLAN kann dies oben hinzugefügt werden.

9.  Klicke unten rechts auf „Gerät hinzufügen“ (+)

10.  Scanne den QR-Code

11.  Wähle bei Pico aus, ob du WLAN oder Mobile (4G) verwenden möchtest.

12.  "Verbinde mit WLAN des Gerätes" wählen

13.  T1 drücken oder die RFID-Karte hinhalten. Hinweis: Die Pico muss innerhalb von 15 Minuten nach Einschalten des Stroms installiert werden.

14.  "WLAN quick connect" wählen

15.  Warte, bis die Aufforderung erscheint, dich mit smart-me\_xxxxxx zu verbinden.

16.  Warten, bis die Installation erfolgreich abgeschlossen ist.

17.  Name vergeben.

18.  Gerätespezifische Einstellung

     - Telstar CT: Wandlerverhältnis setzen (CT Wählen / editieren / Wandlerverhältnis eingeben)

     - M-Bus: Der Suchlauf muss übers Webportal gestartet werden (Zahnrad / Suchlauf starten)

     - Kamstrup:  Zählerschlüssel (Drei Zahnräder / Zählerschlüssel / speichern)

Sollte die Installation fehlschlagen, bitte die detaillierte Anleitung inkl. Fehlerbeschreibung befolgen.

## Detaillierte Anleitung inkl. Fehlerbeschreibung

<div className="row">
<div className="col col--4">

**1. WIFI Verbindung**

Verbinde das Smartphone mit demselben 2,4-GHz-WLAN, in das die Geräte später sollen.

</div>
<div className="col col--4">

**2. Erstellung / Verbindung**

<div className="text--center">

![Willkommensbildschirm der Installer App mit den Knöpfen LOG IN und Registrieren](/img/konfiguration-inbetriebnahme/02.jpg)

</div>

</div>
<div className="col col--4">

**3. Kontoerstellung**

<div className="text--center">

![Registrierungsformular der App mit E-Mail, Passwort und Bestätigung](/img/konfiguration-inbetriebnahme/04.jpg)

</div>

**Mögliche Probleme:** Wird die E-Mail-Adresse bereits verwendet, muss eine andere genommen werden.

</div>
</div>

<div className="row">
<div className="col col--4">

**4. Kontoanmeldung**

<div className="text--center">

![Anmeldeformular der App mit E-Mail und Passwort](/img/konfiguration-inbetriebnahme/05.jpg)

</div>

**Mögliche Probleme:** Ist kein Login möglich, prüfe, ob das WLAN eine Internetverbindung hat und ob Benutzername und Passwort stimmen.

</div>
<div className="col col--4">

**5. Diagnose**

<div className="text--center">

![WLAN-Check mit Signalstärke, WLAN-Frequenz und Servererreichbarkeit](/img/konfiguration-inbetriebnahme/06.png)

</div>

Dieser Schritt ist optional. Wichtig ist, dass „Server erreichbar" auf *Yes* steht.

Erscheint die Warnung wegen des 5-GHz-Netzwerks, muss zusätzlich ein 2,4-GHz-Netz vorhanden sein. Das Smartphone lässt sich nicht dazu zwingen, dieses zu nehmen — deshalb nur eine Warnung.

</div>
<div className="col col--4">

**6. Klicke auf „Gerät hinzufügen" (+)**

<div className="text--center">

![Leere Geräteliste der App mit dem Plus-Knopf unten rechts](/img/konfiguration-inbetriebnahme/07.jpg)

</div>

</div>
</div>

<div className="row">
<div className="col col--4">

**7. Klicke auf „Editieren"**

<div className="text--center">

![Geräteliste mit grün markiertem Editieren neben dem Installations-WLAN](/img/konfiguration-inbetriebnahme/08.jpg)

</div>

**Hinweis:** Dieser Schritt entfällt, wenn Picos über 4G in Betrieb genommen werden.

</div>
<div className="col col--4">

**8. Trage das WLAN-Passwort ein**

<div className="text--center">

![Eingabefeld für das Passwort des Installations-WLAN](/img/konfiguration-inbetriebnahme/09.jpg)

</div>

**Mögliche Probleme:** Steht als SSID `<<unknown>>`, muss der Standort aktiviert und das Smartphone mit einem WLAN verbunden sein.

</div>
<div className="col col--4">

**9. Klicke auf „Gerät hinzufügen" (+)**

<div className="text--center">

![Geräteliste mit gesetztem Installations-WLAN und dem Plus-Knopf unten rechts](/img/konfiguration-inbetriebnahme/10.jpg)

</div>

</div>
</div>

<div className="row">
<div className="col col--4">

**10. Scanne den QR-Code**

<div className="text--center">

![QR-Code-Scanner der App über dem Typenschild eines Zählers](/img/konfiguration-inbetriebnahme/11.jpg)

</div>

**Mögliche Probleme:** Wird der QR-Code nicht erkannt, lässt sich die Seriennummer auch von Hand eingeben.

</div>
<div className="col col--4">

**11. Verbinde dich mit dem WLAN des Zählers**

<div className="text--center">

![Geräteliste mit dem Hinweis, sich mit dem WLAN des Gerätes zu verbinden](/img/konfiguration-inbetriebnahme/12.jpg)

</div>

</div>
<div className="col col--4">

**12. Nur bei Pico: „Verbindungsart auswählen"**

<div className="text--center">

![Dialog Verbindungsart mit den Knöpfen WLAN und MOBILE](/img/konfiguration-inbetriebnahme/13.jpg)

</div>

</div>
</div>

<div className="row">
<div className="col col--4">

**13. T1-Taste drücken oder RFID scannen**

<div className="text--center">

![Anleitung mit Zeichnung, die T1-Taste am Gerät gedrückt zu halten](/img/konfiguration-inbetriebnahme/14.jpg)

</div>

**Hinweis bei Pico:** Pro Pico bleiben 15 Minuten, um die Installation abzuschliessen. Danach muss die Pico neu gestartet und der Vorgang von vorne begonnen werden.

</div>
<div className="col col--4">

**14. Warten, bis die Verbindung steht**

<div className="text--center">

![Geräteliste mit der grünen Meldung Erfolgreich](/img/konfiguration-inbetriebnahme/15.jpg)

</div>

</div>
</div>

## Gerätespezifische Einstellung

## Telstar CT

### Wandlerverhältnis setzen

<div className="row">
<div className="col col--8">

- CT Zähler anwählen und editieren 

- Wandlerverhältnis eingeben 

- Das Wandler-Verhältnis kann gesperrt werden. Dies dient als Schutz vor ungewollten Änderungen von unbefugten Personen. Damit das Wandlerverhältnis entsperrt werden kann,  muss das Gerät nochmals mit der smart-me Installer App installiert werden.

</div>
<div className="col col--4 bild--mitte">

![Gerätedetails in der App mit dem Wandlerfaktor 200:5 und dem Schalter „Wandlerfaktor sperren"](/img/konfiguration-inbetriebnahme/16.jpg)

</div>
</div>

### Hinweis:

Das Wandlerverhältnis ändert keine historischen Daten. Daher sollte dieser Schritt sofort nach der Inbetriebnahme erfolgen.

## M-Bus Gateway / Sirius

### Anleitung für beide M-Bus Gateways

Hardware Installationsschritte:

1.  Gerät installieren (M-Bus verdrahten, Spannung anlegen)

2.  Mit Hilfe der App die Installation gemäss Anleitung abschliessen.
    (Hardware mit WLAN und Ziel-Account verlinken. WLAN 2.4GHz)

3.  Unter Konfiguration in der App oder am Desktop den  "automatischen Suchlauf" starten, um die Geräte zu finden.

Die Inbetriebnahme der Wärme- und Wasserzähler dagegen wird weiterhin durch den Lieferanten (z. B. Neovac, Ista, GWF, Techem usw.) ausgeführt. Meistens wird dazu im Technikraum von diesen Firmen ein eigener M-Bus Master angeschlossen, damit sie überprüfen können, ob die Zähler auch auf dem M-Bus ankommen.

Anschliessend wird ein Inbetriebnahmeprotokoll erstellt und erst danach wird unser M-Bus Gateway wieder angeschlossen.

Mit den dazugehörigen Unterlagen können anschliessend die jeweiligen Zähler in der smart-me Cloud den richtigen Wohnungen zugeordnet und die Konfiguration abgeschlossen werden.

Anbei die notwendigen Informationen

- Auflistung sämtlicher installierter Zähler

- M-Bus-Adresse (wir benötigen nur die Sekundäradresse, die Primäradresse ist nicht relevant für uns)

- Zugehörigkeit zur Wohnung (Wohnungsbezeichnung)

- Typ des Zählers (Wärme, Warm- oder Kaltwasser etc.)

Wichtig: Die Sekundäradresse muss pro smart-me Konto eindeutig sein, zusätzlich muss die Zahlenkombination der letzten 4 Zahlen einzigartig im Account sein für Wärme/Kälte-Kombizähler. Am einfachsten verwendest du die Geräte Seriennummer.

Ergebnis des automatischen Suchlaufs

![Ergebnis des Suchlaufs im Portal: Status, letzte Verbindung und eine Liste von 19 gefundenen Zählern mit ihrer Sekundäradresse](/img/konfiguration-inbetriebnahme/17.png)

Automatische Zählererstellung nach Suchlauf
(benötigt ein paar Minuten)

![Zählerbaum einer Wohnung mit den Einträgen Kälte, Strom, Wärme und Warmwasser](/img/konfiguration-inbetriebnahme/18.png)

### Nummerierung bei Kombizähler

Das M-Bus-Gateway erkennt jeweils nur einen Zähler anhand der Sekundäradresse, die in der Regel auch auf dem Abnahmeprotokoll aufgeführt ist.

Die Kombizähler werden dann auf dem Portal separat angezeigt. Für diese Anwendung verwendet smart-me eine eigene Nummerierungslogik.

Alle nicht abrechnungsrelevanten Zähler können [deaktiviert](/konfiguration/inbetriebnahme/zaehler-loeschen) werden, um Lizenzkosten zu sparen. Das Löschen ist nicht zielführend, da der Zähler immer wieder erscheint.

Enthält ein Zähler mehr als 1 Zähler, werden diese jeweils wie folgt nummeriert:

- Hauptzähler = Sekundäradresse von der Liste des M-Bus Gateways (z.B. 71440145)

- Weitere Zähler = Nebenadresse des Hauptzählers, die ersten 1 oder 2 Zahlen werden gelöscht (z.B. 7) und am Ende wird eine Zahl hochgezählt (z.B. 14401451,14401452).

- Subzähler = Diese enthalten die letzten vier Ziffern des Hauptzählers (z.B. 0145) und eine vierstellige Aufzählungsnummer am Ende (z.B. 01450001)

Hinweis zu führenden 0er: Wenn ein Zähler z.B. die Nummer 1000017 hat, werden nach dem Abschneiden die führenden 0er nicht berücksichtigt werden also z.B. 000017 und werden am Schluss angefügt z.B. 1700001

![Einzelner gefundener Zähler „Heat 71440145" mit seiner Adressierung](/img/konfiguration-inbetriebnahme/19.png)

![Vier Zähler eines Kombizählers: zweimal Cold, einmal Heat und einmal Water](/img/konfiguration-inbetriebnahme/20.png)

### M-Bus Gateway Geräte suchen

Weitere Konfigurationen müssen im Webportal gemacht werden

Editieren

- Intervall verändern. Das M-Bus benötigt 10 Sekunden pro Gerät zum Auslesen.

Geräte Suchlauf beim M-Bus Gateway starten

1.  Oben rechts auf das Zahnradsymbol (Einstellungen) 

2.  Geräte suchen

3.  Suche mit "Ja" bestätigen

Hinweis: Die Suche kann mehrere Minuten dauern.

Gateway findet nicht alle Zähler

- Starte den Suchdurchlauf  nochmals (1-2x). Es kann sein, dass der Zähler nicht immer beim ersten Suchdurchlauf gefunden wird.

- Weitere Ursachen findest du auf der Seite [M-Bus Gateway Störungen](/stoerungsbehebung/m-bus-gateway-stoerungen) 

Gateway findet mehr Zähler als verbaut wurden

- Meistens während der Inbetriebnahme: Je nach M-Bus Zähler kann dieser mehrere Subzähler erstellen. Diese erkennt man daran, dass die Seriennummer um eine Stelle nach links verschoben ist, gefolgt von einer steigenden Zahl. Beginnend mit 1. Bsp: Hauptzähler 00200001, Subzähler 02000011

- Weitere Ursachen findest du auf der Seite [M-Bus Gateway Störungen](/stoerungsbehebung/m-bus-gateway-stoerungen) 

![Menü des M-Bus Gateways im Portal mit dem grün hervorgehobenen Knopf „Geräte suchen"](/img/konfiguration-inbetriebnahme/21.png)

### M-Bus Gateway Erkennung von neuen Geräten unterbinden

Wie wird die Option aktiviert?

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

![Einstellungen des M-Bus Gateways mit markiertem Haken „Don't allow to add additional meters" und dem Speichern-Knopf](/img/konfiguration-inbetriebnahme/22.png)

## Pico E-Ladestation

### WLAN-Verbindung prüfen

Nach der Installation der Pico erscheint in der rechten oberen Ecke ein Symbol, welches Auskunft über die Verbindungsart gibt.

Wenn die Pico mit WLAN verbunden werden soll, ist es ratsam, kurz zu prüfen, ob das Icon einem WLAN-Symbol entspricht und nicht 4G. 

Erscheint das 4G, obwohl die Pico mit WLAN verbunden sein soll, muss man die Pico neu installieren. Dies kann passieren, wenn ein Schritt bei der Installation nicht korrekt durchgeführt wurde, z.B. WLAN-Passwort.

![Statusanzeige einer Pico Ladestation im Portal mit rot markiertem WLAN-Symbol](/img/konfiguration-inbetriebnahme/23.png)

### Pico Konfiguration & Lastmanagement

<Kacheln min="16rem">

<Kachel titel="Pico Konfiguration" href="/konfiguration/inbetriebnahme/pico-konfiguration">

Konfiguriere das individuelle Design und Verhalten der Pico und deren Lastgruppenzugehörigkeit.

</Kachel>
<Kachel titel="Multilevel Lastmanagement" href="/konfiguration/multilevel-lastmanagement/mlm-konfigurieren">

Konfiguriere die Pico in einem übergeordneten Lastmanagement für das gesamte Gebäude oder Areal.

</Kachel>
</Kacheln>


![Statusanzeige einer Pico Ladestation im Portal mit rot markiertem WLAN-Symbol](/img/konfiguration-inbetriebnahme/23.png)

## Tipps und Tricks

### Mehrere Geräte in Betrieb nehmen

<div className="row">
<div className="col col--8">

In diesem Schritt hast du die Möglichkeit, mehrere Zähler gleichzeitig in Betrieb zu nehmen, um die Inbetriebnahme bei vielen Zählern zu beschleunigen.

</div>
<div className="col col--4 bild--mitte">

![Geräteliste mit gesetztem Installations-WLAN und dem Plus-Knopf unten rechts](/img/konfiguration-inbetriebnahme/10.jpg)

</div>
</div>

### Ausloggen

<div className="row">
<div className="col col--4">

1.  Oben links auf die drei Striche und Profil wählen

2.  Unten Ausloggen auswählen

3.  Ausgeloggt

</div>
<div className="col col--4 bild--mitte">

![Seitenmenü der App mit dem markierten Eintrag Benutzer Profil](/img/konfiguration-inbetriebnahme/26.jpg)

</div>
<div className="col col--4 bild--mitte">

![Profilseite der App mit dem Knopf Abmelden am unteren Rand](/img/konfiguration-inbetriebnahme/27.jpg)

</div>
</div>

### Installation fehlgeschlagen

Sollte die Installation fehlschlagen und du es erneut versuchen möchtest, schliesse die App bitte vollständig und öffne sie danach wieder. Dadurch wird sichergestellt, dass keine zwischengespeicherten (Cache) Informationen verwendet werden.


## FAQ

<details id="der-internetanbieter-wird-gewechselt-was-muss-ich-machen">
<summary>Der Internetanbieter wird gewechselt, was muss ich machen?</summary>

Wenn die Zähler mit einem technischen WLAN oder/und einem dedizierten Access-Point verbunden sind, wechselt in der Regel die SSID und das Passwort nicht. Dann ist ein Wechsel der Internetanbieter in der Regel kein Problem.

Wenn die SSID und das Passwort von einem privaten WLAN genützt wird, gibt es zwei Möglichkeiten:

- Lösung 1: Auf dem neuen Router ein Gäste-WLAN machen, welches die gleiche SSID und Passwort wie das Alte hat. Anschliessend verbinden sich automatisch die Zähler mit diesem WLAN, welches gleich ist wie das Alte.

- Lösung 2: Jeden Zähler einzeln wieder einlesen, damit lokal auf jedem Zähler die neuen Daten gespeichert werden. Die Installation erfolgt genau gleich wie eine Neuinstallation. Der  Zähler darf unter keinen Umständen gelöscht werden, da ansonsten alle historischen Daten verloren gehen. Bei einer erneuten Installation merkt unsere Cloud-Umgebung, dass die Seriennummer bereits im Konto vorhanden ist und fügt die neuen Werte einfach hinzu.

</details>

<details id="wie-kann-ich-ein-gerät-neu-starten-reboot">
<summary>Wie kann ich ein Gerät neu starten (reboot)?</summary>

Alle Geräte können mit einem Stromunterbruch neu gestartet werden.

3 Phasen Zähler: T1 und T2 gleichzeitig für 10 Sekunden drücken.

Pico: Im Portal oben rechts das Zahnrad wählen, erweiterte Aktionen, Neustart. Funktioniert nur, wenn die Pico online ist.

Kamstrup Module: Das Modul vom Zähler entfernen, 10 Sekunden warten und wieder einstecken.

M-Bus Gateway und 1 Phasen Zähler: Diese Geräte können nur mit einem Stromunterbruch neu gestartet werden.

</details>

<details id="muessen-alle-geraete-im-selben-wlan-sein">
<summary>Müssen alle Geräte einer Liegenschaft im selben WLAN sein?</summary>

Nein. Jedes Gerät verbindet sich selbst über das Internet mit der smart-me Cloud. Die Geräte einer Liegenschaft dürfen deshalb in verschiedenen WLANs mit unterschiedlichen SSIDs sein, zum Beispiel in einer Überbauung mit einem eigenen WLAN pro Haus.

- Jedes WLAN muss die [WiFi Voraussetzungen](#wifi-voraussetzungen) erfüllen.

- Verbinde das Smartphone bei der Installation jeweils mit dem WLAN, in das das Gerät soll.

Auch die Picos einer Lastgruppe müssen nicht im selben WLAN sein. Sie müssen sich aber untereinander über das MESH erreichen: [Pico Lastmanagement](/produkte/pico-ladestation/pico-lastmanagement)

</details>

<details id="kann-ich-mein-gerät-mit-mehreren-wifi-netzwerken-nutzen">
<summary>Kann ich mein Gerät mit mehreren WiFi-Netzwerken nutzen?</summary>

Ja, das smart-me Gerät speichert bis zu 3 verschiedene WiFi Netzwerke. Ausnahme: Die [Pico Ladestation](/produkte/pico-ladestation) speichert nur 1 Netzwerk. Du musst es nur einmal bei jedem Netzwerk installieren und danach wählt das Gerät automatisch immer jenes Netzwerk mit der besten Funkverbindung aus.

</details>

<details id="kann-ich-den-zählerstand-auf-null-zurücksetzten">
<summary>Kann ich den Zählerstand auf Null zurücksetzen?</summary>

Nein, da unsere Zähler für Abrechnungen verwendet werden, ist es nicht möglich, diese zurückzusetzen.

</details>

<details id="wo-wird-das-wifi-passwort-gespeichert">
<summary>Wo wird das WiFi-Passwort gespeichert?</summary>

Das WiFi-Passwort wird ausschliesslich auf dem smart-me Gerät gespeichert und niemals an einen Server übertragen. 

</details>

<details id="werden-die-einstellungen-und-zählerstände-gespeichert-falls-der-strom-ausfällt">
<summary>Werden die Einstellungen und Zählerstände gespeichert, falls der Strom ausfällt?</summary>

Ja, das Gerät speichert alle Einstellungen und Werte bei einem Stromausfall. Sobald die Stromversorgung wiederhergestellt ist, verbindet sich das Gerät automatisch mit dem WiFi und kehrt in den Zustand vor dem Ausfall zurück. 

</details>

<details id="daten-vor-der-installation">
<summary>Warum zeigt ein neuer Zähler Daten aus der Zeit vor der Installation an?</summary>

Das ist kein Defekt. Die Werte wurden erst nach der Montage gemessen, aber mit einem falschen Datum gespeichert.

Der Zähler hat keine Batterie, welche die Uhr ohne Strom weiterlaufen lässt. Nach der Produktion wird er stromlos gemacht, und seine Uhr bleibt zu diesem Zeitpunkt stehen. Sobald der Zähler wieder Strom hat, läuft sie von dort weiter. Das richtige Datum holt er sich über das Internet. Ohne Internetverbindung misst und speichert er deshalb mit dem alten Datum. Diese Werte liefert er nach, sobald er mit der smart-me Cloud verbunden ist.

Beispiel:

- 1\. August: Der Zähler wird produziert und danach stromlos gemacht. Die Uhr bleibt stehen.

- 1\. September: Der Zähler wird montiert und hat Strom, aber noch kein WiFi. Er speichert die Werte ab dem 1. August.

- 6\. September: Der Zähler wird mit dem WiFi verbunden. Die Uhr stimmt ab jetzt, und die Werte der ersten fünf Tage erscheinen im Lastprofil Anfang August.

So vermeidest du es: Verbinde den Zähler möglichst direkt nach der Montage mit dem WiFi. Werte mit falschem Datum lassen sich nachträglich weder korrigieren noch löschen, auch nicht durch den Support.

</details>

<details id="wie-kann-ich-eine-neues-wifi-hinterlegen-ohne-die-bestehenden-daten-zu-verlieren">
<summary>Wie kann ich ein neues WiFi hinterlegen, ohne die bestehenden Daten zu verlieren?</summary>

Um ein weiteres Netzwerk hinzuzufügen, muss das Gerät ordnungsgemäss mit der smart-me Installer App installiert werden. Wird es zuvor nicht aus der Cloud gelöscht, bleiben Energiedaten und Konfigurationseinstellungen erhalten.

</details>

<details id="können-die-gespeicherten-wifi-informationen-gelöscht-werden">
<summary>Können die gespeicherten WiFi-Informationen gelöscht werden?</summary>

Die WiFi Informationen werden nur auf dem Gerät gespeichert. Das Löschen der Daten kann wie folgt erfolgen:

- 10s lang den Knopf des smart-me Gerätes drücken. Bei pico muss die RFID Karte, spätestens 15 Minuten nach dem Neustart (Stromlos) hingehalten werden.

- Mit einem Smartphone eine Verbindung mit dem smart-me WiFi herstellen (der Name des WiFi Netzwerkes lautet smart-me\_XXXXXX, wobei das X für die Seriennummer des smart-me Gerätes steht)

- Mit einem Browser eine Verbindung mit der IP 192.168.1.1 herstellen.

- Das unerwünschte WLAN wählen, remove drücken und das Gerät neu starten.

</details>

<details id="wie-finde-ich-die-mac-adresse-meines-smart-me-geräts-raus">
<summary>Wie finde ich die MAC-Adresse meines smart-me Geräts raus?</summary>

Es gibt keine direkte Möglichkeit, die MAC\-Adresse herauszufinden. Wenn du über eine Professional Lizenz verfügst, kannst du in den erweiterten Einstellungen vom smart-me Gerät DNS aktivieren und die Option Interne IP wählen. Mit einem Ping auf den DNS Namen kann die IP ermittelt werden, diese kann dann auf dem Router mit der IP / MAC Tabelle verglichen werden.

</details>

<details id="kann-das-mesh-netzwerk-deaktiviert-werden">
<summary>Kann das Mesh-Netzwerk deaktiviert werden?</summary>

3-Phasen Zähler Telstar und Telstar CT erzeugen ein Mesh Netzwerk. Dieses kann nicht deaktiviert werden.

</details>

<details id="kann-ich-ein-gerät-von-einem-smart-me-konto-zu-einem-anderen-schieben">
<summary>Kann ich ein Gerät von einem smart-me Konto zu einem anderen schieben?</summary>

Ja, mit einer Neuinstallation. Das hilft auch, wenn ein Gerät versehentlich im falschen Konto installiert wurde.

- Melde dich in der Installer App mit dem richtigen Konto an und führe eine normale [Installation](#kurzanleitung) durch. Das geht nur vor Ort beim Gerät, nicht im Portal am PC.

- Das Gerät muss vorher nicht gelöscht werden. Die letzte Installation bestimmt, in welches Konto das Gerät seine Daten sendet.

- Die historischen Daten können nicht verschoben werden.

</details>

<details id="mit-welchem-zählerstand-wird-ein-smart-me-zähler-ausgeliefert">
<summary>Mit welchem Zählerstand wird ein smart-me Zähler ausgeliefert?</summary>

0

</details>

<details id="was-passiert-wenn-ich-ein-zähler-deaktiviere">
<summary>Was passiert, wenn ich einen Zähler deaktiviere?</summary>

Alle Daten, die bereits in der Cloud gespeichert sind, bleiben erhalten. Nach dem Deaktivieren werden keine weiteren Daten mehr abgespeichert. Für deaktivierte Zähler fallen keine Lizenzkosten an.

</details>

<details id="kann-auf-den-smart-me-geräten-ein-proxy-konfiguriert-werden">
<summary>Kann auf den smart-me Geräten ein Proxy konfiguriert werden?</summary>

Nein

</details>
