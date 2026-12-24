---
title: 'Gestion de la charge multiniveau : théorie'
slug: '/konfiguration/multilevel-lastmanagement'
description: 'Fonctionnement de la gestion de la charge multiniveau (MLM) : arborescence, compteur de référence, optimisation solaire, priorité, panne d''internet, délestage et valeurs limites.'
sidebar_label: 'Gestion de la charge multiniveau : théorie'
---

Cette page explique le fonctionnement de la gestion de la charge multiniveau (MLM). Vous souhaitez configurer un MLM ? Passez alors directement aux instructions pas à pas : [Configuration de la gestion de la charge multiniveau](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren).

## Ce que fait le MLM

Le MLM répartit le courant disponible entre plusieurs groupes de charge Pico. Il mesure en continu la quantité de courant encore disponible sur un raccordement et transmet ce courant disponible aux bornes de recharge situées en aval. Ainsi, aucune protection n'est surchargée, même lorsque l'on cuisine, chauffe et recharge en même temps dans le bâtiment.

Le MLM peut en outre :

- répartir l'excédent solaire entre les bornes de recharge
- réduire les pics de charge
- privilégier certains groupes de charge
- réduire la puissance de recharge en cas de signal du fournisseur d'énergie (délestage)

Un groupe de charge unique, sans prise en compte d'autres consommateurs, ne nécessite pas de MLM. La [gestion de la charge Pico](/produkte/pico-ladestation/pico-lastmanagement) statique suffit dans ce cas.

## Structure en arborescence

Le MLM représente l'installation électrique sous forme d'arbre. Le courant circule de haut en bas.

| Terme | Ce que c'est dans l'installation | Exemples |
| --- | --- | --- |
| Tronc | point de raccordement le plus élevé | raccordement du bâtiment, raccordement du site |
| Branche | départ avec sa propre protection | raccordement d'un bâtiment sur le site, sous-distribution, départ du garage |
| Feuille | groupe de charge Pico | bornes de recharge sur un câble plat |

![Arborescence d'un MLM avec raccordement du site, trois bâtiments et plusieurs groupes de charge](/img/konfiguration-multilevel-lastmanagement/01.png)

Le tronc et les branches ont chacun une limite de courant. Elle correspond à la protection de la ligne d'alimentation en ampères par phase et constitue la limite supérieure absolue. Le MLM respecte cette limite en chaque point de l'arborescence.

## Charges non mesurées et compteurs de référence

Le MLM connaît la consommation des bornes de recharge Pico. Tout le reste doit être mesuré par un compteur : appartements, pompe à chaleur, éclairage, installation solaire ou système de stockage par batterie. Dans le MLM, ces consommateurs et producteurs s'appellent « Charges non mesurées » (Nicht gemessene Lasten).

Il en résulte deux types de branches.

### Branche avec compteur de référence

Outre les groupes de charge, d'autres consommateurs ou producteurs sont raccordés à la branche. Un compteur de référence mesure l'ensemble du courant en ce point.

Cas typiques :

- raccordement d'un bâtiment avec appartements, installation solaire, système de stockage par batterie et éclairage extérieur
- sous-distribution alimentant plusieurs bâtiments
- départ d'e-mobilité auquel est également raccordé l'éclairage du garage

Les compteurs [Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) et [Nimbus 100A](/produkte/nimbus-100a) conviennent comme compteurs de référence.

Sans compteur de référence, le MLM ne connaît pas ces charges. Vous ne pouvez alors limiter la branche que de manière statique : réglez la limite de courant suffisamment bas pour que la charge de base des autres consommateurs ait toujours sa place.

### Branche virtuelle sans compteur

Seuls des groupes de charge ou des branches elles-mêmes mesurées sont raccordés à la branche. Le MLM additionne ces valeurs et connaît ainsi le courant total. Un compteur dédié n'est pas nécessaire.

Cas typiques :

- Limiter un site lorsque chaque bâtiment dispose d'un compteur de référence. Le compteur du site devient superflu.
- Protéger plusieurs câbles plats qui partent d'un départ protégé commun.

![Branche virtuelle (violet) au-dessus de deux groupes de charge et d'une branche mesurée](/img/konfiguration-multilevel-lastmanagement/03.png)

### Exemple d'un ensemble immobilier

Dans cet ensemble immobilier, les quatre bâtiments et les départs d'e-mobilité disposent chacun d'un compteur de référence. Les branches « Nord » et « Sud » (Süd) ainsi que le tronc « Site » (Areal) sont virtuels et calculent avec la somme des bâtiments.

![Ensemble immobilier avec branches virtuelles (violet) et branches avec compteur de référence](/img/konfiguration-multilevel-lastmanagement/04.png)

## Optimisation solaire

Avec l'optimisation solaire, les groupes de charge reçoivent l'excédent solaire disponible en un point de l'arborescence. La condition préalable est d'avoir au moins une branche avec compteur de référence.

De haut en bas, vous n'activez l'optimisation solaire qu'à un seul niveau. Des branches situées côte à côte peuvent l'avoir simultanément.

| Active sur | Effet |
| --- | --- |
| Raccordement du site (tronc) | Tous les bâtiments se partagent l'excédent. Les bornes de recharge du bâtiment A rechargent aussi avec l'électricité solaire du bâtiment B. |
| Raccordement du bâtiment (branches) | L'excédent reste dans le bâtiment concerné. |

![Deux bâtiments avec leur propre installation solaire, leur propre compteur et leurs propres groupes de charge](/img/konfiguration-multilevel-lastmanagement/05.png)

## Courant de recharge minimal

Pour chaque groupe de charge, vous définissez un courant de recharge minimal pour chaque heure de la journée. Il détermine la quantité maximale de courant que le groupe de charge soutire du réseau pendant cette heure.

Si l'installation solaire fournit plus que cette valeur, le courant de recharge augmente avec l'excédent. La limite de courant des branches s'applique dans tous les cas et prime sur le courant de recharge minimal.

![Courant de recharge au cours de la journée : part du réseau en vert foncé, part solaire en vert clair](/img/konfiguration-multilevel-lastmanagement/06.png)

Vous répondez ainsi à trois besoins :

- **Recharger avec plus d'électricité solaire :** valeur basse le jour, valeur élevée la nuit
- **Réduire les pics de charge :** valeur basse à midi ou pendant les heures de production
- **Privilégier des groupes de charge :** valeur plus élevée pour le groupe qui doit recharger en premier

### Priorité entre les groupes de charge

Si le courant ne suffit pas pour tous, le MLM alimente d'abord le groupe de charge dont le courant de recharge minimal est le plus élevé.

Exemple : 26 A par phase sont disponibles.

| Groupe de charge | Courant de recharge minimal | Reçoit |
| --- | ---: | ---: |
| B | 20 A | 20 A |
| A | 10 A | 6 A |

## Comportement en cas de panne d'internet

Le MLM effectue ses calculs dans le cloud. Si un groupe de charge perd la connexion, il revient à la valeur « Courant max. (par groupe) » (Max. Strom (pro Gruppe)) réglée sur les Pico. Les bornes se répartissent ce courant entre les sessions de recharge actives.

Le MLM part du principe que le groupe de charge soutire entièrement cette valeur et la déduit du courant disponible. Tous les groupes de charge connectés continuent à recharger normalement avec le reste.

C'est pourquoi le MLM n'accepte que les groupes de charge avec le réglage « Courant max. (par groupe) » (Max. Strom (pro Gruppe)). Les réglages « Aucune action » (Keine Aktion) et « Courant minimal » (Minimal Strom) ne sont possibles que sans MLM.

## Délestage

Les fournisseurs d'énergie envoient un signal lorsque les bornes de recharge doivent réduire leur puissance (signal RSE). Vous pouvez raccorder ce signal de deux manières.

| | Entrée de la Pico | Entrée d'un compteur (via le MLM) |
| --- | --- | --- |
| Agit sur | un groupe de charge | tous les groupes de charge du MLM |
| Câblage | au moins une Pico par groupe de charge | un ou deux compteurs |
| Niveau de réduction | prédéfini | réglable dans le MLM |
| En cas de panne d'internet | continue de fonctionner | les groupes de charge reviennent à « Courant max. (par groupe) » (Max. Strom (pro Gruppe)) |
| Appareils adaptés | Pico | Telstar 80A, Telstar CT |

Le Nimbus 100A n'a pas d'entrée numérique. Il convient comme compteur de référence, mais pas pour le délestage.

Voici comment configurer le délestage :

- [Délestage via le MLM](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren#configuration-du-délestage)
- [Délestage via les entrées de la Pico](/produkte/pico-ladestation#délestage-entrées-externes)

## Valeurs limites

| Élément | Minimum | Maximum |
| --- | ---: | ---: |
| Pico et compteurs de référence, au total | | 1000 |
| Points de référence (avec compteur ou virtuels) | 1 | 50 |
| Points de référence en série | | 6 |
| Groupes de charge | | 60 |
| Pico par groupe de charge | 1 | 200 |

Exemples de dimensionnement :

- Plus petite installation : 1 départ avec 1 à 200 bornes de recharge et 1 point de référence
- Grand ensemble immobilier avec RCP : 60 départs avec 16 bornes de recharge chacun et 8 points de référence
- Parking public : 6 départs avec 150 bornes de recharge chacun et 50 points de référence
- Parking public : 4 départs avec 200 bornes de recharge chacun et 50 points de référence

## Webinaire

Le webinaire présente la gestion de la charge multiniveau en 50 minutes.

<Video src="YiiACL00jko" title="Vidéo YouTube, enregistrement du webinaire sur le lancement de la gestion de la charge multiniveau" />

## Étape suivante

[Configurer le MLM pas à pas](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren)
