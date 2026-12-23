---
title: 'Système tiers et Pico'
slug: '/planung/elektromobilitaet/drittanbieter-zev-und-pico'
description: 'Mobilité électrique avec la borne de recharge smart-me Pico sans RCP smart-me'
sidebar_label: 'Système tiers et Pico'
---
Mobilité électrique avec la borne de recharge smart-me Pico sans RCP (regroupement dans le cadre de la consommation propre) smart-me / électricité pour les locataires

### Schéma de principe d'un ensemble immobilier sans RCP smart-me / électricité pour les locataires

![RCP de fournisseur tiers et Pico – Figure 1](/img/planung-elektromobilitaet-drittanbieter-zev-und-pico/01_FR.png)

### Description de la solution de gestion de la charge dans le schéma de mesure sans RCP / électricité pour les locataires ou avec un fournisseur tiers

La gestion de la charge de la borne de recharge Pico repose sur les compteurs smart-me. Ce matériel peut être utilisé directement comme point de référence.

Si une installation de compteurs d'un autre fabricant est déjà en place, la gestion de la charge des Pico peut également être assurée par un logiciel tiers, à la place de la gestion de la charge multiniveau de smart-me.
Vous trouverez de plus amples informations à ce sujet ici, sous « Informations complémentaires ».

Avantages de la gestion de la charge smart-me :

- Même fabricant pour le matériel de mesure et la borne de recharge : compatibilité et fiabilité optimales

- Gestion de la charge à plusieurs niveaux, pilotée dynamiquement : pertes de puissance minimales et haute disponibilité

- Délestage de l'ensemble de l'installation piloté de manière centralisée

- Fonction d'optimisation solaire à l'échelle du site ou du bâtiment

- Priorisation des groupes de recharge et réduction passive des pointes de charge


Points matériels nécessaires au fonctionnement de la gestion globale de la charge avec du matériel smart-me (flèches rouges) :

- 2x compteurs de bâtiment ([Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) ou [Nimbus 100A](/produkte/nimbus-100a))
    \- Point d'optimisation solaire, nécessaire à la répartition de la capacité au sein du site.

- En option, 2x compteurs de mobilité électrique ([Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) ou [Nimbus 100A](/produkte/nimbus-100a))
    \- Référence lorsque plusieurs groupes de recharge sont raccordés à un même départ et se partagent la capacité.
    \- Mesure de décompte pour les pertes et l'énergie de veille
    \- D'autres consommateurs qui ne sont pas des bornes de recharge Pico peuvent également être pris en compte, p. ex. l'éclairage du garage

- En option, si tous les bâtiments sont mesurés, 1x compteur de site ([Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) ou [Nimbus 100A](/produkte/nimbus-100a))
    \- Ce point peut être formé virtuellement à partir des deux compteurs de bâtiment. La condition est que 100% des charges du site soient mesurées par les compteurs de bâtiment.

Remarque : le délestage piloté de manière centralisée nécessite au moins un Telstar 80A ou un Telstar CT, car le Nimbus 100A ne possède pas d'entrée numérique. [En savoir plus](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren#configuration-du-délestage)


### Informations complémentaires sur la gestion de la charge de la borne de recharge Pico

[Description du fonctionnement de la gestion de la charge smart-me Pico](/produkte/pico-ladestation/pico-lastmanagement)

[Logiciels tiers de gestion de la charge compatibles](/drittsysteme)

### Décompte de la mobilité électrique sans RCP / électricité pour les locataires

Le décompte peut être effectué de différentes manières, avec leurs avantages et inconvénients spécifiques :

- Décompte au tarif unique ou à plusieurs tarifs dans le RCP avec [smart-me Billing](https://web.smart-me.com/energiekostenabrechnung/).

- Décompte au tarif unique par la méthode de post-paiement et avec le [backend eCarUp](https://web.ecarup.com/referenzen/).

- Décompte au tarif unique par un décompte par carte de crédit hautement automatisé et avec le [backend eCarUp](https://web.ecarup.com/referenzen/).
