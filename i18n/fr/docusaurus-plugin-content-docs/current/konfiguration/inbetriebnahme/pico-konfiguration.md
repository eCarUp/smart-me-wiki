---
title: 'Configuration Pico'
slug: '/konfiguration/inbetriebnahme/pico-konfiguration'
description: 'Sur cette page, vous trouverez les principales configurations en rapport avec le matériel Pico.'
sidebar_label: 'Configuration Pico'
displayed_sidebar: wikiSidebar
---
Sur cette page, vous trouverez les principales configurations en rapport avec le matériel Pico. Dans un premier temps, la configuration de la borne de recharge Pico s'effectue toujours via la plateforme smart-me. Ensuite, la méthode d'authentification peut être activée via un système backend (eCarUp).

![Configuration Pico – Figure 1](/img/konfiguration-inbetriebnahme-pico-konfiguration/01.png)

![Configuration Pico – Figure 2](/img/konfiguration-inbetriebnahme-pico-konfiguration/02.png)

## Authentification (privé, semi-public, public)



La borne de recharge Pico peut être utilisée au choix avec ou sans méthode d'authentification.



### Configuration None :

Aucune authentification nécessaire pour la recharge. (recharge dès que le câble est branché)



### Configuration avec le backend eCarUp :

Pour exploiter une Pico en mode public / semi-public ou pour pouvoir utiliser tout type de fonctions d'autorisation, la borne doit être exploitée en mode backend au moyen d'eCarUp.

Fonctions d'autorisation :

- RFID

- On / Off manuel via l'app

- Codes QR

- CarID (nécessite une activation dans les paramètres avancés du portail smart-me)




Dès que « Backend eCarUp » (eCarUp Backend) est sélectionné, la borne est automatiquement ajoutée au compte eCarUp du même nom. (même nom d'utilisateur et même mot de passe que pour smart-me)

La configuration d'eCarUp s'effectue sur le portail web de [www.ecarup.com](http://www.ecarup.com).

Sous Conducteurs (Fahrer), ajoutez un tag de carte RFID ou lisez un « tag de carte » au moyen de l'app eCarUp pour Android et iOS.

Vous trouverez des détails sur la configuration d'eCarUp et des bornes de recharge publiques dans le
wiki eCarUp : [https://ecarupwiki.smart-me.com](https://ecarupwiki.smart-me.com) 



### Configuration d'un backend OCPP externe :

Pour intégrer la Pico dans un backend tiers, il vous suffit d'enregistrer l'URL du backend du fournisseur tiers sur la borne de recharge concernée.

Cette option ne doit pas être utilisée si la borne est connectée via eCarUp.

Remarque :
L'URL commence par ws:// ou wss://

Paramètre Pico dans le portail smart-me :

![Configuration Pico – Figure 3](/img/konfiguration-inbetriebnahme-pico-konfiguration/03.png)

Menu du portail eCarUp :

![Configuration Pico – Figure 4](/img/konfiguration-inbetriebnahme-pico-konfiguration/04.png)

Enregistrer l'URL du backend tiers :

![Configuration Pico – Figure 5](/img/konfiguration-inbetriebnahme-pico-konfiguration/05.png)

### Configuration pour un usage privé avec authentification RFID

1.  Naviguez vers Bornes → Gestion (Stationen → Verwaltung) dans le portail eCarUp

2.  Modifier → Modifier le raccordement (Bearbeiten → Anschluss bearbeiten)


![Configuration Pico – Figure 6](/img/konfiguration-inbetriebnahme-pico-konfiguration/06.png)



Prix (Preise) = 0 CHF, Accès : Privé (Zugriff: Privat)

![Configuration Pico – Figure 7](/img/konfiguration-inbetriebnahme-pico-konfiguration/07.png)

### Configuration pour un usage limité avec authentification RFID (locataires avec prix spéciaux)

1.  Naviguez vers Bornes → Gestion (Stationen → Verwaltung) dans le portail eCarUp

2.  Modifier → Modifier le raccordement (Bearbeiten → Anschluss bearbeiten)


![Configuration Pico – Figure 8](/img/konfiguration-inbetriebnahme-pico-konfiguration/06.png)

3\. Sélectionner les prix

![Configuration Pico – Figure 9](/img/konfiguration-inbetriebnahme-pico-konfiguration/09.png)

4\. Définir les utilisateurs spéciaux et leurs prix

Les conducteurs créent leur propre compte chez eCarUp et communiquent le nom du compte au propriétaire de la borne.

![Configuration Pico – Figure 10](/img/konfiguration-inbetriebnahme-pico-konfiguration/10.png)

## Personnaliser l'affichage de la Pico

Nous déconseillons d'insérer une image d'arrière-plan noire, car il est alors difficile de savoir si la Pico fonctionne ou non. En particulier lorsqu'elle est hors ligne, il est difficile de juger à distance si la borne est défectueuse ou non connectée. C'est pourquoi nous recommandons aux personnes soucieuses de leur consommation d'énergie d'ajouter cette image de 4 pixels, afin de toujours pouvoir reconnaître si la borne fonctionne encore localement ou non. [Pixel Status.gif](https://drive.google.com/uc?export=download&id=1iaQ6ZVWwL5f6gTqEcRyhkmrbaiKq3CNC)

Le nom de la borne et l'affichage en cas de non-utilisation peuvent être choisis librement et personnalisés.

Outre les émoticônes déjà disponibles, il est également possible de téléverser ses propres GIF ou images. 

- Formats pris en charge : JPG, PNG, GIF

- Résolution : 32x32 pixels

- Taille : max. 200 kB

- L'arrière-plan doit être entièrement noir (#000000)

- Les animations (GIF) ont 10 images/s (100ms par image)

Remarque : vous obtiendrez le meilleur résultat si vous veillez, lors de la création et de la modification, à ce que l'image soit téléversée en 32x32 pixels au format GIF.

\-> Créez vos propres GIF avec [piskelapp](/drittsysteme/piskelapp) 

![Configuration Pico – Figure 11](/img/konfiguration-inbetriebnahme-pico-konfiguration/11.png)

## Gestion de la charge et limitation

### Limiter la puissance de la borne

La borne de recharge Pico peut être standardisée lors de l'installation.

Ce paramètre est pris en compte par la gestion de la charge automatique et n'est jamais écrasé.

Le paramètre du courant de charge maximal permet de limiter de manière fixe la puissance maximale de la borne. La limitation s'effectue par paliers de 1 ampère.

32A = 22kW de puissance maximale

16A = 11kW de puissance maximale

Le paramètre du courant minimal permet d'empêcher des recharges ou de définir des courants minimaux adaptés au démarrage de la recharge d'une voiture.

Remarque :
Certains véhicules ne peuvent pas être rechargés avec un courant de démarrage de 6A en raison de la technique dont ils sont équipés. Dans ce cas, le courant minimal peut être augmenté.

![Configuration Pico – Figure 12](/img/konfiguration-inbetriebnahme-pico-konfiguration/12.png)

### Gestion de la charge statique (groupe de bornes)

La gestion de la charge statique régule les bornes au sein du même groupe de gestion de la charge. Cette fonction empêche le dépassement du courant maximal sur la ligne d'alimentation, p. ex. un câble plat, et règle la répartition du courant disponible entre les bornes. 

La taille des groupes de recharge est limitée à 200 bornes de recharge.

Fonctionnement en détail :
Les bornes de recharge se régulent elles-mêmes sur la base du courant maximal défini. La puissance de recharge triphasée est répartie entre toutes les bornes actives jusqu'à ce que la puissance minimale réglée en triphasé ne puisse plus être mise à la disposition de toutes les voitures en cours de recharge. La puissance passe ensuite en monophasé. Toutes les voitures continuent à se recharger en monophasé avec le courant maximal possible par phase (commutation de phases). Une recharge supplémentaire ne devient impossible que lorsque toutes les voitures déjà en cours de recharge ont atteint le minimum en monophasé. Dès que l'un des véhicules rechargés quitte la borne, la recharge réservée est libérée pour un autre véhicule.

Configuration :

1.  Créer un groupe de gestion de la charge (Nouveau groupe (Neue Gruppe))

2.  Définir le courant maximal de la ligne d'alimentation (Courant disponible (Verfügbarer Strom))

3.  Définir l'action en cas de perte de connexion

    (Pour la combinaison avec la gestion de la charge multiniveau, seule la version Courant max. par groupe (Max. Strom pro Gruppe) est utilisable)

4.  Ajouter les bornes au groupe de gestion de la charge correspondant (Éditer (Editieren))

Plus de détails à ce sujet : [Gestion de la charge Pico](/produkte/pico-ladestation/pico-lastmanagement)

![Configuration Pico – Figure 13](/img/konfiguration-inbetriebnahme-pico-konfiguration/13.png)

![Configuration Pico – Figure 14](/img/konfiguration-inbetriebnahme-pico-konfiguration/14.png)

### Gestion de la charge dynamique et recharge optimisée pour le solaire avec la gestion de la charge multiniveau (MLM)

La gestion de la charge dynamique permet de prendre en compte un point de référence et de piloter les courants maximaux à ce point de référence. Dans l'électromobilité, on choisit pour cela soit le point de raccordement du bâtiment, soit le point de distribution.

[Planification de la gestion de la charge](/planung/elektromobilitaet) 

Les produits suivants conviennent comme matériel pour la mesure de référence :

- [Telstar 80A](/produkte/telstar-80a)

- [Telstar CT](/produkte/telstar-ct)

- [Nimbus 100A](/produkte/nimbus-100a)


La configuration de la gestion de la charge dynamique s'effectue via la gestion de la charge multiniveau de smart-me.

Vous trouverez des détails et des exemples ici : [Gestion de la charge multiniveau](/konfiguration/multilevel-lastmanagement)

Vous pouvez ainsi, en tenant compte du courant actuel à ce point de référence, influencer de manière continue les courants maximaux des groupes de bornes.

![Configuration Pico – Figure 15](/img/konfiguration-inbetriebnahme-pico-konfiguration/15.png)

### Délestage

Délestage matériel (entrées externes de la Pico)

[](https://drive.google.com/open?id=1CnvydIjsXnRTXNFNnteObEg5VLJM9RqU5_PA78Gd_kY "Ouvrir la feuille de calcul Délestage Pico dans une nouvelle fenêtre")

<Embed src="https://docs.google.com/spreadsheets/d/1CnvydIjsXnRTXNFNnteObEg5VLJM9RqU5_PA78Gd_kY/htmlembed" height="245px" title="Feuille de calcul, Délestage Pico" />

Délestage Pico

Le délestage peut également être réalisé au moyen d'un seul signal disponible. 

Pour la configuration allant d'aucune recharge à la puissance de recharge maximale, le signal est câblé sur IN1 et IN2 ainsi que COM. Pour la configuration allant de la puissance minimale de 6A à la puissance de recharge maximale, le signal doit être câblé uniquement sur IN2 ainsi que COM.

COM est le conducteur neutre, IN1 et IN2 doivent être sous tension lors du signal ON. IN1 et IN2 ne génèrent pas de tension, celle-ci doit être fournie par une source externe.

Attention :
Le délestage peut être câblé soit sur toutes les Pico, soit au minimum sur une Pico de chaque groupe de charge statique.
Cette fonction est garantie même sans Internet !

Délestage basé sur le cloud via MLM

Le délestage peut également être réalisé via la gestion de la charge multiniveau. L'avantage est qu'aucun signal ne doit être raccordé au matériel Pico : le signal est appliqué à l'entrée numérique (E1) d'un Telstar 80A ou d'un Telstar CT et utilisé comme déclencheur. Le Nimbus 100A ne possède pas d'entrée numérique et ne convient donc pas à cet usage.

L'inconvénient est toutefois que la fonction n'est pas exécutée en l'absence de connexion Internet.

Plus de détails sur la configuration : [Délestage avec la gestion de la charge multiniveau](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren#configuration-du-délestage)

![Configuration Pico – Figure 16](/img/konfiguration-inbetriebnahme-pico-konfiguration/16.png)

## Actions avancées

<div className="row">
<div className="col col--6">

En tant que propriétaire de la borne, vous pouvez ici déverrouiller le câble, redémarrer la borne ou afficher le relevé du compteur sur l'écran à des fins de vérification.

</div>
<div className="col col--6 bild--mitte">

![Configuration Pico – Figure 17](/img/konfiguration-inbetriebnahme-pico-konfiguration/17.png)

</div>
</div>

## Paramètres avancés

<div className="row">
<div className="col col--6">

Reconnaissance automatique de la voiture (Automatische Auto Erkennung) :
Pour que l'authentification CarID fonctionne, vous devez autoriser la communication de la borne avec le véhicule.

Modbus TCP :
Activation de l'interface Modbus TCP de la Pico

Supprimer la borne (Station löschen) :
Supprime la borne et toutes les données sur le cloud

</div>
<div className="col col--6 bild--mitte">

![Configuration Pico – Figure 18](/img/konfiguration-inbetriebnahme-pico-konfiguration/18.png)

</div>
</div>

### Toujours verrouiller le câble

Le câble de recharge peut être verrouillé sur la borne de recharge Pico.

Procédure :
Brancher le câble --> Se connecter au portail smart-me --> Sélectionner la Pico --> Sélectionner la roue dentée en haut à droite --> Paramètres avancés (erweiterte Einstellungen) --> Toujours verrouiller le câble (Kabel immer fest verriegeln). 

Remarque : 

- La voiture ne doit pas être branchée lors de la fixation du câble.

- Si l'alimentation électrique est interrompue ou si la Pico est redémarrée, le câble est brièvement déverrouillé, puis reverrouillé au démarrage.

Condition préalable : la Pico doit disposer au minimum de la version de communication 0.0.7. Les Pico fabriquées avant le 31.12.2022 peuvent être concernées.

![Toujours verrouiller le câble](/img/konfiguration-inbetriebnahme-pico-konfiguration/19.png)
