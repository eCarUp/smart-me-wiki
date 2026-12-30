---
title: 'Häufige Fragen'
slug: '/faq'
description: 'Die häufigsten Fragen zum smart-me Konto, Abonnement und zu den Zählern.'
sidebar_label: 'Häufige Fragen'
---
Die Fragen, die uns am häufigsten erreichen. Findest du deine nicht darunter, hilft dir unser [Kontakt](/kontakt-schweiz) weiter.

<details id="wo-kann-ich-mein-login-passwort--e-mail-adresse-ändern">
<summary>Wo kann ich mein Login Passwort / E-Mail-Adresse ändern?</summary>

Um dein Login Passwort zu ändern, gehe auf [smart-me.com](https://web.smart-me.com/login/) und logge dich mit deinem bestehenden Benutzeraccount ein. Klicke auf deinen Benutzernamen (oben rechts) und wähle Einstellungen. Klicke auf Passwort ändern.

Falls du dein Passwort nicht mehr weisst, kann dies über die Passwort-vergessen-Funktion zurückgesetzt werden. Dafür muss jedoch beim Erstellen des Accounts eine gültige Email Adresse verwendet worden sein.

E-Mail-Adresse ändern: Klicke im Portal oben rechts auf die Rakete und dann auf **Kontoeinstellungen**. Die Schritte stehen in der [Anleitung für Verwalter](/nutzeranleitungen/verwalter#e-mail-adresse-ändern-konto). Hat dein Installateur das Konto erstellt, frage zuerst ihn.

</details>

<details id="konto-nach-dem-login-leer">
<summary>Warum ist mein Konto nach dem Login leer?</summary>

Wahrscheinlich bist du mit einer anderen E-Mail-Adresse angemeldet als früher. Prüfe, ob die Adresse des Kontos geändert oder das Konto übertragen wurde, und melde dich mit der richtigen Adresse an.

</details>

<details id="plus-zum-installieren-fehlt">
<summary>Ich finde das Plus zum Hinzufügen von Geräten nicht</summary>

Du verwendest vermutlich die normale smart-me App. Geräte installierst du mit der smart-me Installer App, siehe [Geräte in Betrieb nehmen](/konfiguration/inbetriebnahme/smart-me-geraete#installer-app).

</details>

<details id="wlan-oder-router-gewechselt">
<summary>Ich habe das WLAN oder den Router gewechselt. Was muss ich tun?</summary>

Installiere das Gerät mit der Installer App nochmals, im gleichen Konto wie bisher. Lösche es vorher nicht, sonst gehen die Messdaten verloren. Die Anleitung findest du unter [Wie kann ich ein neues WiFi hinterlegen, ohne die bestehenden Daten zu verlieren?](/konfiguration/inbetriebnahme/smart-me-geraete#wie-kann-ich-eine-neues-wifi-hinterlegen-ohne-die-bestehenden-daten-zu-verlieren)

</details>

<details id="portal-bleibt-auf-dem-ladebildschirm-stehen">
<summary>Das Portal bleibt auf dem Ladebildschirm stehen. Was kann ich tun?</summary>

In Microsoft Edge ist die häufigste Ursache die Funktion **Erweiterte Sicherheit**. Sie schränkt WebAssembly ein, das unser Portal zum Laden braucht. Schalte sie nur für unser Portal aus, für alle anderen Webseiten bleibt der Schutz bestehen:

1.  Öffne [portalweb.smart-me.com](https://portalweb.smart-me.com/Login) in Edge.

2.  Klicke links in der Adressleiste auf das Schloss-Symbol.

3.  Schalte **Erweiterte Sicherheit für diese Website** aus.

4.  Lade die Seite neu.

Je nach Edge-Version heissen die Einträge leicht anders. Ist die Einstellung gesperrt, verwaltet deine Firma den Browser. Bitte deine IT, `portalweb.smart-me.com` als Ausnahme einzutragen (Richtlinie `EnhanceSecurityModeBypassListDomains`).

Hilft das nicht oder verwendest du einen anderen Browser, lösche den Browser-Cache und teste das Portal in einem privaten Fenster oder in einem anderen Browser.

</details>

<details id="wie-kann-ich-mein-abonnement-kündigen">
<summary>Wie kann ich mein Abonnement kündigen?</summary>

Um dein Cloud-Lizenzen-Abonnement zu kündigen, gehe auf smart-me.com und logge dich ein.
Klicke dann oben rechts auf den Benutzernamen und wähle Einstellungen.
Gehe dann auf Bezahlung, Abo kündigen und bestätige das mit Ja.

</details>

<details id="wieso-erscheint-mein-gelöschter-zähler-wieder-in-der-cloud">
<summary>Wieso erscheint mein gelöschter Zähler wieder in der Cloud?</summary>

Wird ein Zähler in der Cloud gelöscht, werden all seine Daten in der Cloud gelöscht. Wenn dieser Zähler nach dem Löschvorgang wieder Daten an die Cloud sendet, erstellt diese den Zähler (inklusive neuer Zähler-ID) neu. Die vergangenen Messdaten des Zählers sind aber unwiederbringlich gelöscht. Auch Wenn/Dann-Aktionen oder Einstellungen im Billing beziehen sich nicht auf den "neuen" Zähler und müssten dementsprechend neu konfiguriert werden. 

Mit folgenden Punkten kann verhindert werden, dass der Zähler wieder Daten an die Cloud schickt und somit neu erstellt wird: 

- Den Zähler in einen anderen Account installieren, wo er dann die Daten hinschicken kann. 

- Den Zähler nicht mehr speisen. Sobald der Zähler aber gespiesen wird und wieder eine Internetverbindung hat, schickt er die Daten wieder zur Cloud. 

- Das WLAN vom Zähler löschen (siehe "[Können die gespeicherten WiFi-Informationen gelöscht werden?](/konfiguration/inbetriebnahme/smart-me-geraete#können-die-gespeicherten-wifi-informationen-gelöscht-werden)").  Der Zähler kann ohne Internet keine Daten mehr schicken. 

Alternativ kannst du den Zähler in der Cloud auch deaktivieren. Ein deaktivierter Zähler benötigt keine Lizenzen und du kannst ihn jederzeit wieder aktivieren und auf seine Daten zugreifen. 

</details>

<details id="wie-deaktiviere-ich-meinen-zähler">
<summary>Wie deaktiviere ich meinen Zähler?</summary>

Wenn das Konto im Basic Lizenz-Modell ist.

1.  Logge dich im smart-me Portal ein 

2.   Wähle den Zähler aus

3.  Oben rechts das Zahnrad anwählen

4.  Erweiterte Einstellungen 

5.  Zähler aktiv auf Nein setzen

6.  Speichern

7.  Zurück zur Hauptübersicht oder Browser aktualisieren

Wenn das Konto im Limited oder Professional Lizenz-Modell ist.

1.  Logge dich im smart-me Portal ein 

2.  Öffne **Konfiguration → Zähler und Ordner**

3.  Wähle den zu deaktivierenden Zähler aus

4.  Klicke auf Knoten editieren

5.  Entferne das Häkchen bei Zähler aktiv

6.  Drücke auf Speichern.

Alternativ kannst du die Zähler und alle in einen Ordner (z. B. "deaktivierte Zähler") ziehen und mit Rechtsklick auf den entsprechenden Ordner, Massenaktionen, Alle Zähler deaktivieren, alle Zähler gleichzeitig deaktivieren. 

Hinweis zu deaktivierten Zählern: Ein deaktivierter Zähler kostet keine Lizenz mehr, du kannst aber auch nicht mehr auf die vergangenen Daten des Zählers zugreifen, solange er deaktiviert ist. Für die Zeit, in der der Zähler deaktiviert ist, werden zudem keine neuen Messdaten des Zählers in der Cloud gespeichert.  

</details>

<details id="funktionen-im-portal-nicht-mehr-sichtbar">
<summary>Warum sehe ich gewisse Funktionen im Portal plötzlich nicht mehr?</summary>

Fehlen zum Beispiel die Zähler- und Ordner-Konfiguration, die Wenn/Dann-Aktionen oder die Auswertungen, hat dein Konto meistens mehr Zähler als Lizenzen. Sobald ein einziger Zähler keine Lizenz hat, fällt das ganze Konto auf die tiefere Abo-Stufe zurück. Siehe [Cloud Lizenzen](/planung/cloud-lizenzen).

So prüfst du es: Klicke oben rechts auf die Rakete und dann auf **Lizenzen**. Unter **Lizenzabdeckung** siehst du, ob und welche Lizenzen fehlen.

So behebst du das:

- Prüfe, ob ein neuer oder unbekannter Zähler im Konto aufgetaucht ist. Bei M-Bus Gateways kann das durch Störungen auf dem Bus passieren, siehe [M-Bus Gateway Störungen](/stoerungsbehebung/m-bus-gateway-stoerungen).

- Zähle auch virtuelle Zähler mit. Jeder aktive virtuelle Zähler braucht eine eigene Lizenz.

- Deaktiviere Zähler, die du nicht mehr brauchst. Deaktivierte Zähler benötigen keine Lizenz.

- Löse sonst die fehlenden Lizenzen.

Stimmt die Anzahl Lizenzen wieder, erscheinen die Funktionen automatisch.

</details>
