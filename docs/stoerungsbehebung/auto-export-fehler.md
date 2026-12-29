---
title: 'Auto Export Fehler'
slug: '/stoerungsbehebung/auto-export-fehler'
description: 'In diesem Abschnitt werden bekannte Fehlermeldungen im Zusammenhang mit dem Auto-Export und mögliche Lösungsansätze beschrieben.'
sidebar_label: 'Auto Export Fehler'
---
In diesem Abschnitt werden bekannte Fehlermeldungen im Zusammenhang mit dem Auto-Export und mögliche Lösungsansätze beschrieben.

## Allgemein

Hier wird die Konfiguration des Auto-Exports beschrieben: [Auto Export](/schnittstellen/auto-export) 

Wenn der Auto-Export erfolgreich war, kann unter Konfiguration --> Auto-Export --> Zuordnung für jede Messstelle der Status überprüft werden (auf der rechten Seite).

Um die Anzeige des Exportstatus zu aktualisieren, muss auf der linken Seite auf das Menü Auto Export geklickt werden.

Unser System prüft alle 10 Minuten, ob ein Job im Rückstand ist.

![Auto Export Fehler – Abbildung 1](/img/stoerungsbehebung-auto-export-fehler/01.png)

## Status

Der Status gibt jeweils Auskunft über den Status des Exports

- OK: Letzter Export erfolgreich


![Auto Export Fehler – Abbildung 2](/img/stoerungsbehebung-auto-export-fehler/02.png)

<details id="waiting">
<summary>waiting...</summary>

Problem 1: Datum liegt in der Zukunft

- Das Datum liegt in der Zukunft


Lösung:

- Warten, bis das eingestellte Datum vollständig abgelaufen ist.


Problem 2: Warten

- Das System hat seit der Erstellung / letzten Änderung der Zuordnung noch keinen erfolgreichen Export durchgeführt.


Lösung:

- 15 Minuten warten. Danach wird entweder OK oder eine Fehlermeldung angezeigt.

</details>

<details id="meter-missing-data">
<summary>Meter 'xxx' is missing data</summary>

Problem:

- Von diesem Tag gibt es keine Daten.


Lösung:

- Im Menu Schnittstellen / Automatische Export

- Sich das Datum vom Letzten Export merken.

- Im Menu Dashboard

- Station wählen

- Report

- Datum von auf "Letzen Export" aus dem AutoExport setzen

- Datum bis auf "Letzen Export" aus dem AutoExport setzen

- Sich das älteste Datum bei Elektrizität Zeitspanne merken.

- Im Menu Schnittstellen / Automatische Export

- Station wählen 

- Editieren

- Letzer Export auf "ältestes Datum bei Elektrizität Zeitspanne" +1 setzen. 

- Es ist wichtig das Datum + 1 zu setzen, da wir nur ganze Tage exportieren können.

- Bis zu 45 Minuten warten, bis der Export den Status aktualisiert.

</details>

<details id="waiting-for-meter-values">
<summary>Waiting for meter values of ".... Last values at "...." (UTC))</summary>

Problem 1: Zähler offline

- Messpunkt ist offline und liefert keine Daten mehr. 


Lösung

- Der Messpunkt muss wieder online gebracht werden.

- Danach wird der Auto-Export wieder automatisch gestartet.


Problem 2: Daten eines ganzen Tages fehlen

- Der Messpunkt hat nicht alle Daten für den Zeitraum zwischen letztem Export und nächstem Export. z.B. weil der Messpunkt am 2.3.2024 um 12h37 installiert wurde, kann kein Export für den 2.3.2024 durchgeführt werden, da dieser unvollständig ist.


Lösung

- (optional) Manuelle Ablesung im nachgelagerten System, z.B. EDM, damit der Tag vollständig erfasst wird. (Die Ablesung kann z.B. mit einem Report in der Hauptübersicht von smart-me gemacht werden).

- Messpunkt bearbeiten und Letzter Export auf das nächste Datum setzen.


Problem 3: Zähler war länger offline und ist wieder online

- Der Zähler liefert die gespeicherten Werte nach. Solange nicht alle Werte in der Cloud sind, wartet der Auto-Export und die Meldung bleibt stehen, obwohl der Zähler bereits als online angezeigt wird.


Lösung

- Warten, bis alle Werte nachgeliefert sind. Das kann bis zu einem Tag dauern.

- Beim Export von virtuellen Tarifen zusätzlich warten, bis die virtuellen Tarife fertig berechnet sind. Die Berechnung kann erst weiterlaufen, wenn die Werte aller beteiligten Zähler vorhanden sind.

- Danach läuft der Auto-Export automatisch weiter. Der Zähler muss nicht ersetzt werden.

</details>

<details id="ftps-upload-150">
<summary>FTPs Upload Error: The remote server returned an error: 150 Opening data channel for file upload to server of ....</summary>

Problem:

- Messpunkt ID hat links ein oder mehrere Leerzeichen


Lösung:

- Leerzeichen löschen und speichern.


![Auto Export Fehler – Abbildung 3](/img/stoerungsbehebung-auto-export-fehler/03.png)

</details>

<details id="sftp-key-file">
<summary>SFTP upload: issue with key file: Invalide private key file.</summary>

Problem 1: Key File ist nicht erfasst.

- Key File ist nicht korrekt


Lösung 1

- Sicherstellen, dass das Key File gemäss [Auto Export](/schnittstellen/auto-export) --> Upload Art korrekt konfiguriert ist.

- Prüfen, ob das erzeugte Key File wie folgt beginnt:


\-----BEGIN RSA PRIVATE KEY-----
DEK-Info: DES-EDE3-CBC
Proc-Type: 4,ENCRYPTED,...

![Auto Export Fehler – Abbildung 4](/img/stoerungsbehebung-auto-export-fehler/04.png)

</details>

<details id="ftp-protocol-violation">
<summary>FTP Upload Error: The underlying connection was closed: The server committed a protocol violation for Server: ....</summary>

Problem:

- Der FTP-Server lehnt die Verbindung ab. Eine mögliche Ursache ist ein falsches Passwort in einer Upload Art: Manche FTP-Server sperren die IP-Adresse von smart-me nach mehreren falschen Anmeldungen für einige Minuten. Dann schlagen auch Exporte mit dem richtigen Passwort fehl.

- Ein Hinweis darauf ist, wenn der Status bei einigen Messpunkten OK ist und bei anderen dieser Fehler steht, obwohl alle den gleichen FTP-Server verwenden.


Lösung:

- Im Log des FTP-Servers prüfen, ob es fehlgeschlagene Anmeldungen gibt (Fehler 530) und ob eine IP-Adresse gesperrt wurde. Den Zugriff auf das Log hat der Betreiber des FTP-Servers.

- Das Passwort in allen Upload Arten prüfen, die diesen FTP-Server verwenden. Senden mehrere Konten auf den gleichen FTP-Server, muss jedes Konto geprüft werden.

- Für Goldpartner: Die Upload Art nur im Partner Account pflegen, damit das Passwort nur an einem Ort steht. So geht es: [Funktionen für Goldpartner](/schnittstellen/auto-export#funktionen-für-goldpartner)

</details>

<details id="ftp-upload-550">
<summary>FTP upload Error: The remote server returned an error 550</summary>

Problem: Smart-me hat keine Berechtigung in den angegebenen Path zu schreiben.

Lösung: Berechtigungen erteilen.

Problem 2: Spezialfall beim Einsatz von MOVEit (Stand 8.7.2024: #32171)

- Verwenden Sie die "key file", die mit den beiden openssl-Befehlen erstellt wurde. [Auto Export](/schnittstellen/auto-export) -->  Upload Art

- Eine erste Verbindung herstellen, die fehlschlägt (Rückgabe eines ungültigen Zertifikatsfehlers).

- In meiner Software "MOVEit" erhalte ich eine Meldung (grün im Bild). Ich muss dann den Benutzer erneut aktivieren (in blau) und das Zertifikat akzeptieren (in rot).

- Entferne das "/" aus dem Pfad, damit die Dateien im Ordner "Export" abgelegt werden können. (Falsch: "/Export", Richtig: "Export)


![Auto Export Fehler – Abbildung 5](/img/stoerungsbehebung-auto-export-fehler/05.png)

Bild aus MOVEit

![Auto Export Fehler – Abbildung 6](/img/stoerungsbehebung-auto-export-fehler/06.png)

Bild von der Auto-Export Zuordnung

</details>

<details id="alte-exportdateien-erneut">
<summary>Alte Exportdateien tauchen im Zielsystem erneut auf</summary>

Problem:

- Im Zielsystem kommen Exportdateien aus einem vergangenen Zeitraum nochmals an, obwohl kein Export gestartet wurde.


So findest du heraus, woher die Dateien kommen (Beispiel IS-E):

- Öffne eine der XML-Dateien mit einem Texteditor und suche `transactionDate`. Das ist das Datum, an dem smart-me die Datei erstellt hat.

- Verlass dich nicht auf das Erstellungsdatum, das der FTP-Server anzeigt. Dieses kann sich ändern, wenn eine Datei kopiert wird.


Fall 1: `transactionDate` ist alt

- Die Datei wurde nicht neu von smart-me gesendet, sondern auf deinem FTP-Server in den Importordner zurückkopiert.

- Lösung: Prüfe auf dem FTP-Server, wer oder welcher Prozess die Dateien kopiert hat.


Fall 2: `transactionDate` ist aktuell

- smart-me hat die Datei neu erstellt, zum Beispiel weil das Datum beim letzten Export zurückgesetzt wurde.

- Lösung: Prüfe in der Zuordnung das Datum beim letzten Export. Mehr dazu: [Export nochmals anstossen](/schnittstellen/auto-export#massenmutation-export-nochmals-anstossen)

</details>
