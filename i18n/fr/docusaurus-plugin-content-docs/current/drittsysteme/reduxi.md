---
title: 'Reduxi'
slug: '/drittsysteme/reduxi'
description: 'Le système de gestion de l''énergie Reduxi, assisté par l''IA, lit les compteurs et les bornes de recharge smart-me directement via Modbus TCP.'
sidebar_label: 'Reduxi'
---
<div className="row">
<div className="col col--7">

Le système de gestion de l'énergie Reduxi, assisté par l'IA, lit les compteurs et les bornes de recharge smart-me directement via Modbus TCP.

Reduxi est une entreprise européenne de technologie énergétique dont le siège est à Vienne et le développement en Slovénie, avec d'autres filiales en Suède et en Allemagne. Le Reduxi Controller pilote de manière coordonnée les installations photovoltaïques, les batteries de stockage, les pompes à chaleur et les bornes de recharge ; l'app Reduxi affiche les valeurs en temps réel. Moyennant un supplément, l'AI Energy Manager prend en charge le pilotage à l'aide de prévisions de consommation plutôt que de règles fixes. Selon ses propres indications, Reduxi est utilisé dans plus de 20 pays européens et prend en charge plus de 2500 types d'appareils.

</div>
<div className="col col--5 bild--mitte">

![Logo de Reduxi : un éclair turquoise à côté de l'inscription reduxi](/img/drittsysteme-reduxi/logo.png)

</div>
</div>

**Public cible :**

- Maison individuelle

- Immeuble collectif

- Commerce et industrie


**Type de connexion :**

Intégration directe via Modbus TCP pour la communication locale.


**Prérequis :**

- Abonnement smart-me Professional. [En savoir plus](/planung/cloud-lizenzen)

## Appareils intégrés

Ces appareils sont disponibles dans Reduxi en tant qu'intégration standard via Modbus TCP :

- [Compteur triphasé smart-me Telstar](/produkte/telstar-80a)

- [Compteur triphasé Telstar CT](/produkte/telstar-ct)

- [Borne de recharge Pico](/produkte/pico-ladestation)

## Guide rapide

1.  [Activer Modbus TCP sur l'appareil smart-me](/schnittstellen/modbus-tcp#activer-modbus-tcp).

2.  Noter l'adresse IP ou le nom d'hôte de l'appareil. Les deux figurent dans le portail sous **Appareil → Configuration → Paramètres avancés (Gerät → Konfiguration → Erweiterte Einstellungen)**. Les autres moyens de déterminer l'adresse sont décrits sous [Trouver l'adresse de l'appareil](/schnittstellen/modbus-tcp#déterminer-ladresse-de-lappareil).

3.  Dans Reduxi, lors de la création de l'appareil, rechercher le fabricant **smart-me** et sélectionner le modèle correspondant.

4.  Saisir l'adresse IP ou le nom d'hôte et enregistrer.

Pour la Pico, des restrictions s'appliquent en matière de gestion de la charge : seul un appareil individuel ou le maître d'un groupe est accessible via Modbus TCP. Les détails figurent sous [Spécificités de la Pico et de Modbus TCP](/schnittstellen/modbus-tcp#particularités-de-la-pico-et-de-modbus-tcp).

## Contact

<Kacheln min="20rem">

<Kachel titel="Reduxi FlexCo">

Fabricant du Reduxi Controller et de la plateforme.

Europaplatz 2, A-1150 Wien

+43 676 3246681 · [info@reduxi.eu](mailto:info@reduxi.eu) · [www.reduxi.eu](https://www.reduxi.eu/du/)

</Kachel>

<Kachel titel="Où acheter">

Reduxi vend par l'intermédiaire de distributeurs. Aucun n'est actuellement répertorié pour la Suisse — les demandes sont traitées directement par Reduxi.

[Aperçu des distributeurs](https://www.reduxi.eu/du/wo-zu-kaufen/)

</Kachel>

</Kacheln>
