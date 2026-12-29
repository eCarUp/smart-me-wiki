---
title: 'Interruption de la communication du Pico via 4G'
slug: '/news/status/pico-4g-ausfall'
description: 'Mise à jour du statut 16.01.2026 14h45'
sidebar_label: 'Interruption de la communication du Pico via 4G'
---
## Mise à jour du statut 16.01.2026 14h45

Nous devons malheureusement vous informer que quelques bornes de recharge sont encore touchées par la panne SIM 1nce (fournisseur de la carte). 

Comme il n'est pas réaliste que le fournisseur externe remédie à la panne, nous avons agi de manière proactive afin de mettre à votre disposition une solution fiable.

Il existe une faible possibilité que la borne de recharge soit de nouveau en ligne pendant la nuit, c'est-à-dire à partir du 17.01.2025 6h00. Le degré de probabilité n'est pas clair et est considéré comme faible en l'état actuel des connaissances.

## Résolution du problème

Quand faut-il l'appliquer

Lorsque la borne est actuellement toujours hors ligne et qu'elle n'est pas connectée à un WLAN temporaire.

Solution 1 : mettre la borne en ligne via WLAN ou hotspot avec l'Installer App, puis effectuer une mise à jour du firmware. 

Solution 2 : mettre la borne en ligne via WLAN ou hotspot sans l'Installer App, puis effectuer une mise à jour du firmware. (N'est pas possible avec certains modèles de smartphone)

Solution 3 : vous envoyez la borne de recharge Pico à smart-me AG, RMA-Pico-4G, Riedstrasse 18, 6343 Rotkreuz. Nous effectuons une mise à jour du firmware et vous renvoyons le Pico. Veuillez ajouter RMA-Pico-4G à l'adresse pour une résolution plus rapide du problème. Avec cette procédure, les données de configuration ne sont pas perdues. Si vous nous envoyez un Pico, veuillez transmettre le numéro de suivi de la poste à [support@smart-me.com](mailto:support@smart-me.com).

Solution 4 : vous remplissez une demande RMA et nous vous envoyons au préalable un Pico équivalent. Dans le formulaire, utilisez la description d'erreur "Pico Offline 4G". [Formulaire de demande RMA](/rma-antragsformular-schweiz). Avec cette procédure, le nouveau Pico doit être reconfiguré.



### Description de la solution 1 : mettre la borne en ligne via WLAN ou hotspot avec l'Installer App, puis effectuer une mise à jour du firmware.

Conditions générales

- Nous recommandons de faire effectuer ces étapes par un partenaire smart-me.

- Un réseau WLAN temporaire doit être créé sur place. (p. ex. WLAN, routeur LTE ou hotspot de smartphone).

- Un smartphone est nécessaire pour l'installation. Si un hotspot est créé avec le smartphone pour l'installation, deux smartphones sont nécessaires.

- Les données d'accès au compte doivent être connues, car la connexion de l'appareil doit impérativement être établie avec le compte smart-me existant.

- L'installation doit être effectuée avec l'Installer App smart-me. [Instructions de l'Installer App](/konfiguration/inbetriebnahme/smart-me-geraete)  

- Une carte RFID doit être disponible pour activer le mode d'installation.

- Il doit être possible de mettre la borne de recharge hors tension. Soit au moyen des fusibles, soit en la dévissant brièvement.


Procédure

Connecter le Pico au WLAN temporaire.

- Mettre à disposition un WLAN temporaire. Le WLAN temporaire ne doit pas contenir de caractères tels que ä,ö,ü et $. Les caractères tels que a à z et A à Z, 0 à 9 ,- ,\_ ou un espace sont autorisés sans restriction. 

    - Caractères autorisés : le SSID prend uniquement en charge les caractères ASCII, à l'exclusion du caractère $.  [Lien vers Wikipédia](https://de.wikipedia.org/wiki/American_Standard_Code_for_Information_Interchange) 

    - Info sur le hotspot IOS : sous IOS, le hotspot est créé avec le nom du smartphone. Si le nom du smartphone est modifié, le nom du hotspot change également.

- Pour qu'une installation puisse être effectuée, la borne de recharge doit être mise hors tension. La connexion au WLAN temporaire doit ensuite être établie dans les 15 minutes, sinon le mode d'installation n'est plus actif. 

- Si, après avoir été mise hors tension, la borne reste noire pendant au moins 5 minutes ou reste bloquée sur HI, une demande RMA doit être remplie. Voir solution 4.

- Important pour l'étape suivante : l'installation doit être effectuée dans le compte dans lequel le Pico est actuellement hors ligne.

- Effectuer l'installation avec l'Installer App smart-me. [Instructions de l'Installer App](/konfiguration/inbetriebnahme/smart-me-geraete).

    - Si, à l'étape 5, le SSID n'apparaît pas, mais p. ex. &lt;&lt;unknown>>, la localisation doit être activée et l'application doit pouvoir y accéder.

    - Si, à l'étape 6, l'application ne réagit pas correctement, la caméra doit être explicitement activée dans les autorisations des paramètres.

    - Si l'application vient d'être installée, il peut arriver que cela ne fonctionne pas la première fois ; dans ce cas, veuillez fermer l'application et la rouvrir.

- Après l'installation, la borne devrait être de nouveau en ligne.


Effectuer la mise à jour du Pico. 

- Se connecter à la plateforme smart-me avec un navigateur : [https://portalweb.smart-me.com/Login](https://portalweb.smart-me.com/Login) 

- Ouvrir le lien [https://webforms.smart-me.com/Connect/DeviceOverview.aspx](https://webforms.smart-me.com/Connect/DeviceOverview.aspx).

- Rechercher la borne et exécuter "update communication". Lorsque la version la plus récente est ensuite installée, il s'agit de la version 0.0.36 ou 0.0.37

- Laisser la fenêtre ouverte pour suivre la progression. 

- Attendre la fin de l'opération, cela peut durer jusqu'à 30 minutes.

- Lorsque les installations sur les Pico sont terminées, le WLAN temporaire peut être désactivé et les bornes de recharge se reconnectent à la 4G dans les 5 minutes


Procédure en présence de plusieurs bornes sur le même site

- Restriction avec un hotspot de smartphone : la plupart des smartphones ne prennent en charge que 5 appareils pouvant se connecter simultanément au smartphone. Une installation avec un hotspot de smartphone n'est donc possible qu'avec max. 5 appareils simultanément.

- Le mieux est alors de connecter d'abord toutes les bornes au WLAN temporaire


- Le mieux est ensuite, dans un deuxième temps, pour la mise à jour des Pico, d'ouvrir plusieurs fois le lien ([https://webforms.smart-me.com/Connect/DeviceOverview.aspx](https://webforms.smart-me.com/Connect/DeviceOverview.aspx)) afin d'effectuer les mises à jour simultanément.


### Description de la solution 2 : mettre la borne en ligne via WLAN ou hotspot sans l'Installer App, puis effectuer une mise à jour du firmware.

Pour qui la solution 2 est-elle préférable à la solution 1.

- Elle est, selon les cas, un peu plus rapide pour les personnes ayant de bonnes connaissances techniques.

- En cas de doute, veuillez appliquer la solution 1.


Conditions générales

- Nous recommandons de faire effectuer ces étapes par un partenaire smart-me.

- Un réseau WLAN temporaire doit être créé sur place. (p. ex. WLAN, routeur LTE ou hotspot de smartphone).

- Un smartphone est nécessaire pour l'installation. Si un hotspot est créé avec le smartphone pour l'installation, deux smartphones sont nécessaires.

- Les données d'accès au compte doivent être connues.

- Une carte RFID doit être disponible pour activer le mode d'installation.

- Il doit être possible de mettre la borne de recharge hors tension. Soit au moyen des fusibles, soit en la dévissant brièvement.


Procédure

Enregistrer la connexion WLAN sur le Pico.

- Mettre à disposition un WLAN temporaire. (Peut aussi n'être mis à disposition qu'à la dernière étape avant la mise à jour, si un seul smartphone est disponible) Le WLAN temporaire ne doit pas contenir de caractères tels que ä,ö,ü et $. Les caractères tels que a à z et A à Z, 0 à 9 ,- ,\_ ou un espace sont autorisés sans restriction. 

    - Caractères autorisés : le SSID prend uniquement en charge les caractères ASCII, à l'exclusion du caractère $.  Lien vers Wikipédia 

    - Info sur le hotspot IOS : sous IOS, le hotspot est créé avec le nom du smartphone. Si le nom du smartphone est modifié, le nom du hotspot change également.

- Pour qu'une installation puisse être effectuée, la borne de recharge doit être mise hors tension. La connexion au WLAN temporaire doit ensuite être établie dans les 15 minutes, sinon le mode d'installation n'est plus actif. 

- Si, après avoir été mise hors tension, la borne reste noire pendant au moins 5 minutes ou reste bloquée sur HI, une demande RMA doit être remplie. Voir solution 4.

- Présenter la carte RFID pour que le mode d'installation démarre.

- Se connecter au WLAN du Pico, p. ex. smart-me\_7002222

- Attendre 30 secondes et vérifier si une fenêtre pop-up apparaît sur le smartphone, demandant de confirmer que la connexion doit être maintenue même si elle ne fournit pas d'accès à Internet.

- Accéder à 192.198.1.1 avec le navigateur.

    - Sur certains smartphones, la 4G doit être désactivée pour cette étape.

- Saisir le SSID et le mot de passe

- Sélectionner Add Profile

- Sélectionner Reboot

- Après la configuration, la borne devrait être de nouveau en ligne.


Effectuer la mise à jour du Pico. 

- Se connecter à la plateforme smart-me avec un navigateur : [https://portalweb.smart-me.com/Login](https://portalweb.smart-me.com/Login) 

- Ouvrir le lien [https://webforms.smart-me.com/Connect/DeviceOverview.aspx](https://webforms.smart-me.com/Connect/DeviceOverview.aspx).

- Rechercher la borne et exécuter "update communication". Lorsque la version la plus récente est ensuite installée, il s'agit de la version 0.0.36 ou 0.0.37

- Laisser la fenêtre ouverte pour suivre la progression. 

- Attendre la fin de l'opération, cela peut durer jusqu'à 30 minutes.

- Lorsque les installations sur les Pico sont terminées, le WLAN temporaire peut être désactivé et les bornes de recharge se reconnectent à la 4G dans les 5 minutes


Procédure en présence de plusieurs bornes sur le même site

- Restriction avec un hotspot de smartphone : la plupart des smartphones ne prennent en charge que 5 appareils pouvant se connecter simultanément au smartphone. Une installation avec un hotspot de smartphone n'est donc possible qu'avec max. 5 appareils simultanément.

- Le mieux est alors de connecter d'abord toutes les bornes au WLAN temporaire


- Le mieux est ensuite, dans un deuxième temps, pour la mise à jour des Pico, d'ouvrir plusieurs fois le lien ([https://webforms.smart-me.com/Connect/DeviceOverview.aspx](https://webforms.smart-me.com/Connect/DeviceOverview.aspx)) afin d'effectuer les mises à jour simultanément.
