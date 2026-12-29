---
title: 'Frequently asked questions'
slug: '/faq'
description: 'The most frequently asked questions about the smart-me account, the subscription and the meters.'
sidebar_label: 'Frequently asked questions'
---
The questions we receive most often. If you can't find yours here, our [contact page](/kontakt-schweiz) will help you further.

<details id="wo-kann-ich-mein-login-passwort--e-mail-adresse-ändern">
<summary>Where can I change my login password / e-mail address?</summary>

To change your login password, go to [smart-me.com](https://web.smart-me.com/login/) and log in with your existing user account. Click on your user name (top right) and select Settings (Einstellungen). Click on Change password (Passwort ändern).

If you no longer know your password, it can be reset using the forgotten password function. However, this requires that a valid e-mail address was used when the account was created.

</details>

<details id="portal-bleibt-auf-dem-ladebildschirm-stehen">
<summary>The portal is stuck on the loading screen. What can I do?</summary>

In Microsoft Edge, the most common cause is the **Enhanced security** feature. It restricts WebAssembly, which our portal needs in order to load. Switch it off for our portal only; the protection remains in place for all other websites:

1.  Open [portalweb.smart-me.com](https://portalweb.smart-me.com/Login) in Edge.

2.  Click on the padlock icon on the left of the address bar.

3.  Switch off **Enhanced security for this site**.

4.  Reload the page.

Depending on the Edge version, the entries may have slightly different names. If the setting is locked, your company manages the browser. Ask your IT department to add `portalweb.smart-me.com` as an exception (policy `EnhanceSecurityModeBypassListDomains`).

If this does not help or you are using a different browser, clear the browser cache and test the portal in a private window or in another browser.

</details>

<details id="wie-kann-ich-mein-abonnement-kündigen">
<summary>How can I cancel my subscription?</summary>

To cancel your cloud license subscription, go to smart-me.com and log in.
Then click on the user name at the top right and select Settings (Einstellungen).
Then go to Payment (Bezahlung), Cancel subscription (Abo kündigen) and confirm with Yes (Ja).

</details>

<details id="wieso-erscheint-mein-gelöschter-zähler-wieder-in-der-cloud">
<summary>Why does my deleted meter reappear in the cloud?</summary>

When a meter is deleted in the cloud, all of its data in the cloud is deleted. If this meter sends data to the cloud again after it has been deleted, the cloud creates the meter anew (including a new meter ID). However, the meter's past measurement data is irretrievably deleted. If/then actions or settings in Billing also do not apply to the "new" meter and would have to be reconfigured accordingly. 

The following measures can prevent the meter from sending data to the cloud again and thus being recreated: 

- Install the meter in another account, to which it can then send its data. 

- Stop supplying the meter with power. However, as soon as the meter is supplied with power and has an internet connection again, it will resume sending data to the cloud. 

- Delete the WLAN from the meter (see "[Can the stored WiFi information be deleted?](/konfiguration/inbetriebnahme/smart-me-geraete#können-die-gespeicherten-wifi-informationen-gelöscht-werden)").  Without internet, the meter can no longer send any data. 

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

2.  Click on Configure (konfigurieren)

3.  Click on Meter/folder configuration (Zähler/Ordner-Konfiguration)

4.  Select the meter to be deactivated

5.  Click on Edit node (Knoten editieren) (green tile at the top)

6.  Remove the tick from Meter active (Zähler aktiv)

7.  Press Save (Speichern).

Alternatively, you can drag all the meters into one folder (e.g. "deactivated meters") and deactivate all meters at the same time by right-clicking on the relevant folder and selecting Bulk actions (Massenaktionen), Deactivate all meters (Alle Zähler deaktivieren). 

Note on deactivated meters: A deactivated meter no longer costs a license, but you also cannot access the meter's past data for as long as it is deactivated. In addition, no new measurement data from the meter is stored in the cloud during the time in which the meter is deactivated.  

</details>

<details id="funktionen-im-portal-nicht-mehr-sichtbar">
<summary>Why can I suddenly no longer see certain functions in the portal?</summary>

If, for example, the meter and folder configuration, the if/then actions or the evaluations are missing, your account usually has more meters than licenses. As soon as a single meter has no license, the entire account falls back to the lower subscription level. See [Cloud License](/planung/cloud-lizenzen).

How to fix this:

- Check whether a new or unknown meter has appeared in the account. With M-Bus gateways, this can happen due to faults on the bus, see [M-Bus gateway failures](/stoerungsbehebung/m-bus-gateway-stoerungen).

- Deactivate meters that you no longer need. Deactivated meters do not require a license.

- Otherwise, purchase the missing licenses.

Once the number of licenses is correct again, the functions reappear automatically.

</details>
