---
title: 'Frequently asked questions'
slug: '/faq'
description: 'The most frequently asked questions about the smart-me account, subscription and meters.'
sidebar_label: 'Frequently asked questions'
---
The questions we receive most often. If you can't find yours here, our [contact page](/kontakt-schweiz) will help you further.

<details id="wo-kann-ich-mein-login-passwort--e-mail-adresse-ändern">
<summary>Where can I change my login password / email address?</summary>

To change your login password, go to [smart-me.com](https://web.smart-me.com/login/) and log in with your existing user account. Click on your username (top right) and select Settings (Einstellungen). Click on Change password (Passwort ändern).

If you no longer know your password, it can be reset using the forgotten password function. However, this requires that a valid email address was used when the account was created.

Changing your email address: In the portal, click on the rocket at the top right and then on **Account settings** (Kontoeinstellungen). The steps are described in the [instructions for property managers](/nutzeranleitungen/verwalter#e-mail-adresse-ändern-konto). If your installer created the account, ask them first.

</details>

<details id="konto-nach-dem-login-leer">
<summary>Why is my account empty after logging in?</summary>

You are probably logged in with a different email address than before. Check whether the address of the account was changed or the account was transferred, and log in with the correct address.

</details>

<details id="plus-zum-installieren-fehlt">
<summary>I can't find the plus for adding devices</summary>

You are probably using the normal smart-me app. Devices are installed with the smart-me Installer App, see [Commissioning devices](/konfiguration/inbetriebnahme/smart-me-geraete#installer-app).

</details>

<details id="wlan-oder-router-gewechselt">
<summary>I have changed my Wi-Fi or router. What do I need to do?</summary>

Install the device again with the Installer App, in the same account as before. Do not delete it beforehand, otherwise the measurement data will be lost. You can find the instructions under [How can I set up a new WiFi without losing the existing data?](/konfiguration/inbetriebnahme/smart-me-geraete#wie-kann-ich-eine-neues-wifi-hinterlegen-ohne-die-bestehenden-daten-zu-verlieren)

</details>

<details id="portal-bleibt-auf-dem-ladebildschirm-stehen">
<summary>The portal is stuck on the loading screen. What can I do?</summary>

In Microsoft Edge, the most common cause is the **Enhanced security** (Erweiterte Sicherheit) feature. It restricts WebAssembly, which our portal needs in order to load. Switch it off for our portal only; the protection remains in place for all other websites:

1.  Open [portalweb.smart-me.com](https://portalweb.smart-me.com/Login) in Edge.

2.  Click on the padlock icon on the left of the address bar.

3.  Switch off **Enhanced security for this site** (Erweiterte Sicherheit für diese Website).

4.  Reload the page.

Depending on the Edge version, the entries may have slightly different names. If the setting is locked, your company manages the browser. Ask your IT department to add `portalweb.smart-me.com` as an exception (policy `EnhanceSecurityModeBypassListDomains`).

If this does not help or you are using a different browser, clear the browser cache and test the portal in a private window or in another browser.

</details>

<details id="wie-kann-ich-mein-abonnement-kündigen">
<summary>How can I cancel my subscription?</summary>

To cancel your cloud license subscription, go to smart-me.com and log in.
Then click on the username at the top right and select Settings (Einstellungen).
Then go to Payment (Bezahlung), Cancel subscription (Abo kündigen) and confirm with Yes (Ja).

</details>

<details id="wieso-erscheint-mein-gelöschter-zähler-wieder-in-der-cloud">
<summary>Why does my deleted meter reappear in the cloud?</summary>

When a meter is deleted in the cloud, all of its data in the cloud is deleted. If this meter sends data to the cloud again after being deleted, the cloud creates the meter anew (including a new meter ID). However, the meter's past measurement data is irretrievably deleted. If/then actions or settings in Billing also do not apply to the "new" meter and would have to be reconfigured accordingly. 

The following measures can prevent the meter from sending data to the cloud again and thus being recreated: 

- Install the meter in another account, to which it can then send the data. 

- Stop supplying the meter with power. However, as soon as the meter is supplied with power and has an internet connection again, it will send the data to the cloud again. 

- Delete the Wi-Fi from the meter (see "[Can the stored WiFi information be deleted?](/konfiguration/inbetriebnahme/smart-me-geraete#können-die-gespeicherten-wifi-informationen-gelöscht-werden)").  Without internet, the meter can no longer send any data. 

Alternatively, you can also deactivate the meter in the cloud. A deactivated meter does not require any licenses, and you can reactivate it and access its data at any time. 

</details>

<details id="wie-deaktiviere-ich-meinen-zähler">
<summary>How do I deactivate my meter?</summary>

If the account is on the Basic license model.

1.  Log in to the smart-me portal 

2.   Select the meter

3.  Select the gear icon at the top right

4.  Advanced settings (Erweiterte Einstellungen) 

5.  Set Meter active (Zähler aktiv) to No (Nein)

6.  Save (Speichern)

7.  Return to the main overview or refresh the browser

If the account is on the Limited or Professional license model.

1.  Log in to the smart-me portal 

2.  Open **Setup → Meters and folders** (Konfiguration → Zähler und Ordner)

3.  Select the meter to be deactivated

4.  Click on Edit node (Knoten editieren)

5.  Remove the check mark next to Meter active (Zähler aktiv)

6.  Press Save (Speichern).

Alternatively, you can drag all the meters into a folder (e.g. "deactivated meters") and deactivate all meters at the same time by right-clicking on the relevant folder, Bulk actions (Massenaktionen), Deactivate all meters (Alle Zähler deaktivieren). 

Note on deactivated meters: A deactivated meter no longer costs a license, but you also can no longer access the meter's past data as long as it is deactivated. In addition, no new measurement data from the meter is stored in the cloud for the time during which the meter is deactivated.  

</details>

<details id="funktionen-im-portal-nicht-mehr-sichtbar">
<summary>Why can I suddenly no longer see certain functions in the portal?</summary>

If, for example, the meter and folder configuration, the if/then actions or the evaluations are missing, your account usually has more meters than licenses. As soon as a single meter has no license, the entire account falls back to the lower subscription level. See [Cloud License](/planung/cloud-lizenzen).

How to check: Click on the rocket at the top right and then on **Licenses** (Lizenzen). Under **License coverage** (Lizenzabdeckung) you can see whether any licenses are missing and which ones.

How to fix it:

- Check whether a new or unknown meter has appeared in the account. With M-Bus gateways, this can happen due to faults on the bus, see [M-Bus gateway failures](/stoerungsbehebung/m-bus-gateway-stoerungen).

- Include virtual meters in your count. Every active virtual meter needs its own license.

- Deactivate meters you no longer need. Deactivated meters do not require a license.

- Otherwise, purchase the missing licenses.

Once the number of licenses is correct again, the functions reappear automatically.

</details>
