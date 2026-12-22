---
title: 'Configuration de la Pico'
slug: '/konfiguration/inbetriebnahme/pico-konfiguration'
description: 'Sur cette page, vous trouverez les principales configurations liées au matériel Pico.'
sidebar_label: 'Configuration de la Pico'
displayed_sidebar: wikiSidebar
---
Sur cette page, vous trouverez les principales configurations liées au matériel Pico. Dans un premier temps, la configuration de la borne de recharge Pico s'effectue toujours via la plateforme smart-me. Ensuite, la méthode d'authentification peut être activée via un système backend (eCarUp).

![Configuration de la Pico – Figure 1](/img/konfiguration-inbetriebnahme-pico-konfiguration/01.png)

![Configuration de la Pico – Figure 2](/img/konfiguration-inbetriebnahme-pico-konfiguration/02.png)

## Authentification (privée, semi-publique, publique)



La borne de recharge Pico peut être utilisée au choix avec ou sans méthode d'authentification.



### Configuration None :

Aucune authentification nécessaire pour la recharge. (recharge dès le branchement)



### Configuration avec le backend eCarUp :

Pour exploiter une Pico en mode public / semi-public ou pour pouvoir utiliser tout type de fonction d'activation, la borne doit être exploitée en mode backend au moyen d'eCarUp.

Fonctions d'activation :

- RFID

- On / Off manuel via l'application

- Codes QR

- CarID (nécessite une activation dans les paramètres avancés du portail smart-me)




Dès que « eCarUp Backend » est sélectionné, la borne est automatiquement ajoutée dans le compte eCarUp du même nom. (même nom d'utilisateur et même mot de passe que pour smart-me)

La configuration d'eCarUp s'effectue dans le portail web de [www.ecarup.com](http://www.ecarup.com).

Sous Conducteurs (Fahrer), ajoutez un tag de carte RFID ou lisez un « tag de carte » au moyen de l'application eCarUp pour Android et iOS.

Vous trouverez des détails sur la configuration d'eCarUp et des bornes de recharge publiques dans le
wiki eCarUp : [https://ecarupwiki.smart-me.com](https://ecarupwiki.smart-me.com) 



### Configuration d'un backend OCPP externe :

Pour intégrer la Pico dans un backend tiers, il vous suffit d'enregistrer l'URL du backend du fournisseur tiers sur la borne de recharge concernée.

Cette option ne doit pas être utilisée si la borne est connectée via eCarUp.

Remarque :
L'URL commence par ws:// ou wss://

Réglage de la Pico dans le portail smart-me :

![Configuration de la Pico – Figure 3](/img/konfiguration-inbetriebnahme-pico-konfiguration/03.png)

Menu du portail eCarUp :

![Configuration de la Pico – Figure 4](/img/konfiguration-inbetriebnahme-pico-konfiguration/04.png)

Enregistrer l'URL du backend tiers :

![Configuration de la Pico – Figure 5](/img/konfiguration-inbetriebnahme-pico-konfiguration/05.png)

### Configuration pour un usage privé avec authentification RFID

1.  Naviguez vers Stations → Gestion (Stationen → Verwaltung) dans le portail eCarUp

2.  Modifier → Modifier le raccordement (Bearbeiten → Anschluss bearbeiten)


![Configuration de la Pico – Figure 6](/img/konfiguration-inbetriebnahme-pico-konfiguration/06.png)



Prix (Preise) = 0 CHF, Accès : Privé (Zugriff: Privat)

![Configuration de la Pico – Figure 7](/img/konfiguration-inbetriebnahme-pico-konfiguration/07.png)

### Configuration pour un usage limité avec authentification RFID (locataires avec prix spéciaux)

1.  Naviguez vers Stations → Gestion (Stationen → Verwaltung) dans le portail eCarUp

2.  Modifier → Modifier le raccordement (Bearbeiten → Anschluss bearbeiten)


![Configuration de la Pico – Figure 8](/img/konfiguration-inbetriebnahme-pico-konfiguration/06.png)

3\. Choisir les prix

![Configuration de la Pico – Figure 9](/img/konfiguration-inbetriebnahme-pico-konfiguration/09.png)

4\. Définir les utilisateurs spéciaux et leurs prix

Les conducteurs créent leur propre compte chez eCarUp et communiquent le nom du compte au propriétaire de la borne.

![Configuration de la Pico – Figure 10](/img/konfiguration-inbetriebnahme-pico-konfiguration/10.png)

## Personnalisation de l'affichage de la Pico

Nous déconseillons d'insérer une image d'arrière-plan noire, car il est alors difficile de savoir si la Pico fonctionne ou non. En particulier lorsqu'elle est hors ligne, il est difficile de déterminer à distance si la borne est défectueuse ou non connectée. C'est pourquoi nous recommandons aux personnes soucieuses de leur consommation d'énergie d'ajouter cette image de 4 pixels, afin de toujours pouvoir reconnaître si la borne fonctionne encore localement ou non. [Pixel Status.gif](https://drive.google.com/uc?export=download&id=1iaQ6ZVWwL5f6gTqEcRyhkmrbaiKq3CNC)

Le nom de la borne et l'affichage en cas de non-utilisation peuvent être choisis librement et personnalisés.

Outre les émoticônes déjà disponibles, il est également possible de télécharger ses propres GIF ou images. 

- Formats pris en charge : JPG, PNG, GIF

- Résolution : 32x32 pixels

- Taille : max. 200 kB

- L'arrière-plan doit être entièrement noir (#000000)

- Les animations (GIF) ont 10 images/s (100ms par image)

Remarque : vous obtiendrez le meilleur résultat si vous veillez, lors de la création et de l'édition, à ce que l'image soit téléchargée en 32x32 pixels au format GIF.

\-> Créez vos propres GIF avec [piskelapp](/drittsysteme/piskelapp) 

![Configuration de la Pico – Figure 11](/img/konfiguration-inbetriebnahme-pico-konfiguration/11.png)

## Gestion de la charge et limitation

### Limiter la puissance de la borne

La borne de recharge Pico peut être standardisée lors de l'installation.

Ce réglage est pris en compte par la gestion automatique de la charge et n'est jamais écrasé.

Le réglage du courant de charge maximal permet de limiter de manière fixe la puissance maximale de la borne. La limitation s'effectue par paliers de 1 ampère.

32A = 22kW de puissance maximale

16A = 11kW de puissance maximale

Le réglage du courant minimal permet d'empêcher des recharges ou de définir des courants minimaux adaptés au démarrage de la recharge d'une voiture.

Remarque :
Certains véhicules ne peuvent pas être rechargés avec un courant de démarrage de 6A, en raison de la technique intégrée au véhicule. Dans ce cas, le courant minimal peut être augmenté.

![Configuration de la Pico – Figure 12](/img/konfiguration-inbetriebnahme-pico-konfiguration/12.png)

### Gestion statique de la charge (groupe de bornes)

La gestion statique de la charge régule les bornes au sein d'un même groupe de gestion de la charge. Cette fonction évite que le courant maximal sur la ligne d'alimentation, p. ex. un câble plat, ne soit dépassé et règle la répartition du courant disponible entre les bornes. 

La taille des groupes de recharge est limitée à 200 bornes de recharge.

Fonctionnement en détail :
Les bornes de recharge se régulent elles-mêmes sur la base du courant maximal défini. La puissance de recharge triphasée est répartie entre toutes les bornes actives, jusqu'à ce que la puissance minimale réglée ne puisse plus être fournie en triphasé à toutes les voitures en cours de recharge. La puissance passe ensuite en monophasé. Toutes les voitures continuent à se recharger en monophasé avec le courant maximal possible par phase (commutation de phases). Une recharge supplémentaire ne devient impossible que lorsque toutes les voitures déjà en cours de recharge ont atteint le minimum en monophasé. Dès que l'un des véhicules rechargés quitte la borne, la charge réservée est libérée pour un autre véhicule.

Configuration :

1.  Créer un groupe de gestion de la charge (Nouveau groupe (Neue Gruppe))

2.  Définir le courant maximal de la ligne d'alimentation (Courant disponible (Verfügbarer Strom))

3.  Définir l'action en cas de perte de connexion

    (Pour la combinaison avec la gestion de la charge multiniveau, seule la version Courant max. par groupe (Max. Strom pro Gruppe) est utilisable)

4.  Ajouter les bornes au groupe de gestion de la charge correspondant (Éditer (Editieren))

Plus de détails à ce sujet : [Gestion de la charge Pico](/produkte/pico-ladestation/pico-lastmanagement)

![Configuration de la Pico – Figure 13](/img/konfiguration-inbetriebnahme-pico-konfiguration/13.png)

![Configuration de la Pico – Figure 14](/img/konfiguration-inbetriebnahme-pico-konfiguration/14.png)

### Gestion dynamique de la charge et recharge optimisée pour le solaire avec la gestion de la charge multiniveau (MLM)

La gestion dynamique de la charge permet de prendre en compte un point de référence et de piloter les courants maximaux à ce point de référence. Dans l'e-mobilité, on choisit à cet effet soit le point de raccordement de l'immeuble, soit le point de distribution.

[Planification de la gestion de la charge](/planung/elektromobilitaet) 

Les produits suivants conviennent comme matériel pour la mesure de référence :

- [Telstar 80A](/produkte/telstar-80a)

- [Telstar CT](/produkte/telstar-ct)

- [Nimbus 100A](/produkte/nimbus-100a)


La configuration de la gestion dynamique de la charge s'effectue via la gestion de la charge multiniveau de smart-me.

Vous trouverez des détails et des exemples ici : [Gestion de la charge multiniveau](/konfiguration/multilevel-lastmanagement)

Vous pouvez ainsi, en tenant compte du courant actuel à ce point de référence, influencer en continu les courants maximaux des groupes de bornes.

![Configuration de la Pico – Figure 15](/img/konfiguration-inbetriebnahme-pico-konfiguration/15.png)

### Délestage

Délestage matériel (entrées externes de la Pico)

[](https://drive.google.com/open?id=1CnvydIjsXnRTXNFNnteObEg5VLJM9RqU5_PA78Gd_kY "Open Spreadsheet, Pico Lastabwurf in new window")

<Embed src="https://docs.google.com/spreadsheets/d/1CnvydIjsXnRTXNFNnteObEg5VLJM9RqU5_PA78Gd_kY/htmlembed" height="245px" title="Feuille de calcul, délestage Pico" />

Délestage Pico

Le délestage peut également être réalisé au moyen d'un seul signal disponible. 

Pour la configuration allant d'aucune recharge à la puissance de recharge maximale, le signal est câblé sur IN1 et IN2 ainsi que COM. Pour la configuration allant de la puissance minimale de 6A à la puissance de recharge maximale, le signal doit être câblé uniquement sur IN2 ainsi que COM.

COM est le conducteur neutre, IN1 et IN2 doivent être sous tension lors du signal ON. IN1 et IN2 ne génèrent pas de tension, celle-ci doit être fournie par une source externe.

Attention :
Le délestage peut être câblé soit sur toutes les Pico, soit au minimum sur une Pico de chaque groupe de charge statique.
Cette fonction est également garantie sans Internet !

Délestage basé sur le cloud via MLM

Le délestage peut également être réalisé via la gestion de la charge multiniveau. L'avantage est qu'aucun signal ne doit être raccordé au matériel Pico : le signal est appliqué à l'entrée numérique (E1) d'un Telstar 80A ou d'un Telstar CT et utilisé comme déclencheur. Le Nimbus 100A n'a pas d'entrée numérique et ne convient pas à cet usage.

L'inconvénient est toutefois que la fonction n'est pas exécutée en l'absence de connexion Internet.

Plus de détails sur la configuration : [Gestion de la charge multiniveau](/konfiguration/multilevel-lastmanagement)

![Configuration de la Pico – Figure 16](/img/konfiguration-inbetriebnahme-pico-konfiguration/16.png)

## Actions avancées

<div className="row">
<div className="col col--6">

En tant que propriétaire de la borne, vous pouvez ici déverrouiller le câble, redémarrer la borne ou afficher le relevé du compteur à l'écran à des fins de contrôle.

</div>
<div className="col col--6 bild--mitte">

![Configuration de la Pico – Figure 17](/img/konfiguration-inbetriebnahme-pico-konfiguration/17.png)

</div>
</div>

## Paramètres avancés

<div className="row">
<div className="col col--6">

Détection automatique de la voiture (Automatische Auto Erkennung) :
Pour que l'authentification CarID fonctionne, vous devez autoriser la communication de la borne avec le véhicule.

Modbus TCP :
Activation de l'interface Modbus TCP de la Pico

Supprimer la borne (Station löschen) :
Supprime la borne et toutes les données sur le cloud

</div>
<div className="col col--6 bild--mitte">

![Configuration de la Pico – Figure 18](/img/konfiguration-inbetriebnahme-pico-konfiguration/18.png)

</div>
</div>

### Toujours verrouiller le câble

Le câble de recharge peut être verrouillé sur la borne de recharge Pico.

Procédure :
Brancher le câble --> Connexion au portail smart-me --> Sélectionner la Pico --> Sélectionner la roue dentée en haut à droite --> Paramètres avancés (erweiterte Einstellungen) --> Toujours verrouiller le câble (Kabel immer fest verriegeln). 

Remarque : 

- La voiture ne doit pas être branchée lors de la fixation du câble.

- Si l'alimentation électrique est interrompue ou si la Pico est redémarrée, le câble est brièvement déverrouillé, puis reverrouillé au démarrage.

Condition préalable : la Pico doit disposer au minimum de la version de communication 0.0.7. Les Pico fabriquées avant le 31.12.2022 peuvent être concernées.

![Toujours verrouiller le câble](/img/konfiguration-inbetriebnahme-pico-konfiguration/19.png)
