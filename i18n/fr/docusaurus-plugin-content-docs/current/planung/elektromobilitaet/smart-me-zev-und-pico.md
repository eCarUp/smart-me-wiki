---
title: 'Système smart-me et Pico'
slug: '/planung/elektromobilitaet/smart-me-zev-und-pico'
description: 'L''électromobilité dans le RCP smart-me avec le matériel de recharge Pico'
sidebar_label: 'Système smart-me et Pico'
---
L'électromobilité dans le RCP / l'électricité pour les locataires smart-me avec le matériel de recharge Pico

### Schéma de principe d'un ensemble immobilier en RCP / électricité pour les locataires

<div className="bild--voll">

![RCP smart-me et Pico – Figure 1](/img/planung-elektromobilitaet-smart-me-zev-und-pico/01_FR.png)

</div>

### Description de la solution de gestion de la charge dans le schéma de mesure d'un objet en RCP / électricité pour les locataires

La gestion de la charge de la borne de recharge Pico repose sur les compteurs smart-me. Ce matériel peut être utilisé directement comme points de référence.

Si une installation de compteurs d'un autre fabricant est déjà en place, la gestion de la charge des Pico peut aussi être réalisée au moyen d'un logiciel tiers, à la place de la gestion de la charge multiniveau de smart-me.
Vous trouverez de plus amples informations à ce sujet ici, sous « Informations complémentaires ».

Avantages de la gestion de la charge smart-me :

- Aucun matériel de mesure supplémentaire nécessaire

- Même fabricant pour le matériel de mesure et la borne de recharge : compatibilité et fiabilité optimales

- Gestion de la charge à plusieurs niveaux, pilotée dynamiquement : pertes de puissance minimales et haute disponibilité

- Délestage de l'ensemble de l'installation piloté de manière centralisée

- Fonction d'optimisation solaire à l'échelle du site ou du bâtiment

- Priorisation des groupes de recharge et réduction passive des pointes de charge


Points matériels fonctionnellement nécessaires pour la gestion globale de la charge en RCP / électricité pour les locataires avec du matériel smart-me (flèches rouges) :

- 2x compteurs de bâtiment ([Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) ou [Nimbus 100A](/produkte/nimbus-100a))
    \- Point d'optimisation solaire, nécessaire à la répartition de la capacité au sein du site.

- En option mais recommandé : 2x compteurs E-Mobility ([Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) ou [Nimbus 100A](/produkte/nimbus-100a))
    \- Référence lorsque plusieurs groupes de recharge sont raccordés à un même départ et se partagent la capacité.
    \- Mesure de décompte pour les pertes et l'énergie de veille
    \- D'autres consommateurs, qui ne sont pas des bornes de recharge Pico, peuvent également être pris en compte, p. ex. l'éclairage du garage, les prises, etc.

- En option mais expressément recommandé : 1x compteur de site ([Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) ou [Nimbus 100A](/produkte/nimbus-100a))
    \- S'il est déjà présent dans le RCP, ce point peut être pris en compte. Si le compteur de site fait défaut, il peut être représenté virtuellement.

Remarque : le délestage piloté de manière centralisée nécessite au moins un Telstar 80A ou un Telstar CT, car le Nimbus 100A ne possède pas d'entrée numérique. [En savoir plus](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren#configuration-du-délestage)


### Informations complémentaires sur la gestion de la charge de la borne de recharge Pico

[Description du fonctionnement de la gestion de la charge Pico](/produkte/pico-ladestation/pico-lastmanagement)

[Logiciels tiers de gestion de la charge compatibles](/drittsysteme)

[Planification générale de l'installation Pico : départs et protections.](/produkte/pico-ladestation/installationsplanung)

### Décompte de l'électromobilité en RCP / électricité pour les locataires

Le décompte peut être effectué de différentes manières, avec leurs avantages et inconvénients spécifiques :

- Décompte à tarif unique ou à tarifs multiples dans le RCP avec [smart-me Billing](https://web.smart-me.com/energiekostenabrechnung/), séparément ou avec la consommation du logement.

- Décompte à tarif unique selon la méthode Post-Payment et avec le [backend eCarUp](https://web.ecarup.com/referenzen/).

- Décompte à tarif unique par paiement par carte de crédit hautement automatisé au moyen du [backend eCarUp](https://web.ecarup.com/referenzen/).
