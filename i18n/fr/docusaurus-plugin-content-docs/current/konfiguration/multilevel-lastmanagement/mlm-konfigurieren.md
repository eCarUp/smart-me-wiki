---
title: 'Configuration de la gestion de la charge multiniveau'
slug: '/konfiguration/multilevel-lastmanagement/mlm-konfigurieren'
description: 'Configurer une gestion de la charge multiniveau (MLM) dynamique'
sidebar_label: 'Configuration de la gestion de la charge multiniveau'
---
<Menueweg>Gestion de charge à plusieurs niveaux</Menueweg>

## Configurer une gestion de la charge multiniveau (MLM) dynamique

La configuration d'une gestion de la charge multiniveau s'effectue dans la section « Gestion de charge à plusieurs niveaux » (Multilevel Lastmanagement) de la navigation principale.

La fonction permet :

- La commande dynamique de plusieurs groupes de recharge Pico statiques

- La limitation des puissances de recharge à des points de référence au sein de l'installation ou du site

- Des optimisations solaires

- Des réductions des pointes de charge

- Des priorisations de groupes de recharge

![Configuration de la gestion de la charge multiniveau – Figure 1](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/01.png)

### Définition des termes

La gestion de la charge multiniveau peut être considérée comme un arbre, avec les termes et utilisations suivants :

- Tronc (point de raccordement principal de l'installation)

- Branches (points de limitation tels que dérivations, raccordements d'immeubles, sous-distributions, départs communs)

- Feuilles (groupes de recharge Pico statiques)


Le tronc et les branches peuvent assumer plusieurs fonctions :

- Limitation du courant (protection maximale)

- Optimisation solaire ACTIVÉE ou DÉSACTIVÉE

- Présence de charges non mesurées (actif ou inactif)


Charges non mesurées :

Une charge non mesurée correspond à un producteur ou à un consommateur qui ne fait pas partie d'un groupe de bornes de recharge Pico. Pour que cette production ou cette charge puisse être prise en compte de manière dynamique, un compteur physique doit être mis à disposition comme référence. (Branche mesurée)

Les compteurs [Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) et [Nimbus 100A](/produkte/nimbus-100a) conviennent comme compteurs de référence.

La branche peut aussi être limitée de manière statique sans compteur de référence, mais la protection doit alors être restreinte à un maximum fonctionnel tenant compte de la charge de base.

Branches typiques avec charges non mesurées : 

- Raccordements d'immeubles (appartements, installations solaires, systèmes de stockage par batterie, éclairage extérieur)

- Sous-distributions (interconnexion de plusieurs complexes de bâtiments, sous-distribution est, sous-distribution ouest, ...)

- Départs d'électromobilité (consommation en veille des Pico et éclairage du garage)


<div className="row">
<div className="col col--6 bild--mitte">

![Configuration de la gestion de la charge multiniveau – Figure 2](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/02.png)

</div>
<div className="col col--6 bild--mitte">

![Configuration de la gestion de la charge multiniveau – Figure 3](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/03.png)

</div>
</div>

### Ajouter ou supprimer une branche

Ajouter :

Sélectionnez le tronc ou une branche et créez une branche ou une dérivation supplémentaire à l'aide de « Ajouter une branche » (Ast hinzufügen).

Supprimer :

En sélectionnant la branche correspondante et la fonction « Supprimer » (Löschen), la branche choisie ainsi que toutes les branches qui y sont rattachées sont supprimées.

Pour conserver les éléments en aval, les branches et les groupes peuvent être rattachés au préalable à une autre branche ou au tronc par glisser-déposer.


![Configuration de la gestion de la charge multiniveau – Figure 4](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/04.png)

### Ajouter des groupes de bornes de recharge à l'arbre

<div className="row">
<div className="col col--7">

Les groupes de bornes de recharge correctement configurés pour le MLM et pas encore attribués se trouvent sur le côté droit.

Ils peuvent être rattachés aux branches par glisser-déposer et également être déplacés par glisser-déposer au sein de la configuration.

Remarque :
Pour l'utilisation dans le MLM, le réglage en cas de perte de connexion doit être configuré sur « Courant max. (par groupe) » (Max. Strom (pro Gruppe)).

Ce réglage peut être modifié sur une borne de recharge Pico sous « Configuration » (Konfiguration).

</div>
<div className="col col--5 bild--mitte">

![Configuration de la gestion de la charge multiniveau – Figure 5](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/05.png)

![Configuration de la gestion de la charge multiniveau – Figure 6](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/06.png)

</div>
</div>

### Optimisation solaire et courant minimal par groupe de recharge

<div className="row">
<div className="col col--6">

Configuration des branches :

L'optimisation solaire est possible 1x sur le tronc (optimisation à l'échelle du site) ou plusieurs fois en parallèle sur des branches avec des charges non mesurées actives, p. ex. des raccordements d'immeubles.

Selon le choix effectué, l'excédent solaire est optimisé sur tous les groupes de bornes de recharge ou seulement sur une partie d'entre eux.

Configuration des groupes :

Pour que l'optimisation solaire produise l'effet voulu, un courant de recharge minimal réduit doit être attribué temporairement aux groupes de bornes à optimiser.
Ce courant de recharge minimal est défini sur le groupe de recharge correspondant (configuration du groupe) et correspond au soutirage maximal possible sur le réseau pour le groupe de recharge pendant les heures définies.

Le réglage du courant de recharge minimal permet également d'écrêter les pointes de charge.

Chaque groupe peut être configuré de manière différente.

Les groupes dont le courant de recharge minimal est plus élevé sont traités en priorité lors de la répartition du courant disponible sur le réseau.

</div>
<div className="col col--6 bild--mitte">

![Configuration de la gestion de la charge multiniveau – Figure 7](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/07.png)

![Configuration de la gestion de la charge multiniveau – Figure 8](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/08.png)

</div>
</div>

### Enregistrer et activer la configuration

Les modifications de la configuration ne sont enregistrées que si la configuration est également activée.

Si l'activation ne peut pas être effectuée en raison d'erreurs de configuration, cela peut être dû aux points suivants :

- Le groupe de recharge n'est pas correctement configuré pour le MLM (le réglage en cas de panne d'Internet n'est pas défini sur Courant max. par groupe (Max. Strom pro Gruppe))

- Certains appareils importants pour le MLM ne sont pas en ligne au moment de l'enregistrement. (les mettre en ligne)

![Configuration de la gestion de la charge multiniveau – Figure 9](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/09.png)

### Supprimer la configuration du MLM

La configuration d'un MLM peut être supprimée intégralement par simple pression sur un bouton afin de saisir une nouvelle configuration.

![Configuration de la gestion de la charge multiniveau – Figure 10](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/10.png)

### Configuration du délestage

<div className="row">
<div className="col col--7">

Le MLM dispose d'une commande de délestage intégrée.

Cette commande peut être utilisée à la place des entrées matérielles situées à l'arrière des bornes de recharge Pico. 

Remarques : 

- Les signaux raccordés directement au matériel Pico ne peuvent pas être outrepassés par cette fonction. 

- La fonction nécessite une connexion Internet active pour fonctionner. En cas de perte d'Internet, la valeur définie pour les groupes Pico en cas de panne d'Internet est utilisée.

La fonction permet d'interpréter un ou plusieurs signaux numériques de fournisseurs d'énergie et d'attribuer une puissance de recharge réduite à tous les groupes de bornes de recharge du MLM.

Les signaux de commande sont câblés sur une ou deux entrées de compteur (E1) situées à proximité.

Seuls les compteurs Telstar 80A et Telstar CT sont compatibles à cet effet. Le Nimbus 100A n'a pas d'entrée numérique et ne peut être utilisé dans le MLM que comme compteur de référence pour la mesure du courant.

Remarque :
Pour que les entrées puissent être utilisées, elles doivent être configurées côté matériel sur « Entrée numérique » (Digitaler Eingang). (Paramètres du compteur (Zählereinstellungen), E1 --> Entrée numérique (Digitaler Eingang))

Configurations de commande :

Avec un seul signal :

- 1 niveau : réduction de 0%, réduction variable (10-100%)

Avec deux signaux :

- 4 niveaux : réduction de 0%, réduction variable, réduction variable, réduction de 100%

- 3 niveaux : réduction de 0%, réduction variable (les deux au même niveau), réduction de 100%

Appliquer les pourcentages à l'EnWG14a en Allemagne :

- Pour les installations de 22kW, une réduction de 82% correspond à la promesse d'une puissance minimale de 4200W par appareil dans l'installation.

- Pour les installations de 11kW, une réduction de 73% correspond à la promesse d'une puissance minimale de 4200W par appareil dans l'installation.

Interprétation du signal :

Le signal peut être interprété de différentes manières.

Si le signal du fournisseur d'énergie est supprimé en cas de délestage (230V --> 0V), « Actif à l'état bas » (Low-Aktiv) est la configuration correcte.

Aucun signal (0) = 1 = L'énergie disponible est réduite

Si le signal du fournisseur d'énergie est appliqué en cas de délestage (0V --> 230V), il faut choisir « Actif à l'état haut » (High-Aktiv).

Signal (1) = 1 = L'énergie disponible est réduite.

[Câblage et configuration des entrées de compteur](/schnittstellen/ein-und-ausgaenge)

</div>
<div className="col col--5 bild--mitte">

![Configuration de la gestion de la charge multiniveau – Figure 11](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/11.png)

![Configuration de la gestion de la charge multiniveau – Figure 12](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/12.png)

![Configuration de la gestion de la charge multiniveau – Figure 13](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/13.png)

</div>
</div>

### Activer et désactiver le processeur MLM

La configuration MLM peut être désactivée et réactivée à tout moment.

- Arrête le processus de calcul et l'attribution active de valeurs issues des points de référence.

- Met à la libre disposition de tous les groupes de charge subordonnés la valeur définie en cas de panne d'Internet.


Réglez la valeur sur actif ou inactif, puis enregistrez la configuration pour la transmettre au processeur.

![Configuration de la gestion de la charge multiniveau – Figure 14](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/14.png)

## Exemple de configuration : maison avec départ d'électromobilité + éclairage du garage, installation solaire et lissage des pointes de charge de midi

- Le tronc correspond ici au raccordement de l'immeuble

- La protection du raccordement correspond à 100A par phase.

- L'optimisation solaire se situe ici sur le raccordement de l'immeuble.

- La production de l'installation solaire ainsi que la consommation propre de la maison sont mesurées et prises en compte au moyen du compteur « Raccordement de l'immeuble Telstar 80A » (Hausanschluss Telstar 80A).


<div className="row">
<div className="col col--4 bild--mitte">

![Configuration de la gestion de la charge multiniveau – Figure 15](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/15.png)

</div>
<div className="col col--8 bild--mitte">

![Configuration de la gestion de la charge multiniveau – Figure 16](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/16.png)

</div>
</div>

Le départ d'électromobilité subordonné est ici mesuré activement afin de tenir compte de l'éclairage du garage. Les groupes de recharge doivent ainsi réagir de manière dynamique à l'éclairage du garage.

- L'éclairage du garage est pris en compte avec le compteur de référence « Départ d'électromobilité 63A Telstar 80A » (E-Mobilitätsabgang 63A Telstar 80A).

- La protection du départ correspond à 63A par phase.


<div className="row">
<div className="col col--4 bild--mitte">

![Configuration de la gestion de la charge multiniveau – Figure 17](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/17.png)

</div>
<div className="col col--8 bild--mitte">

![Configuration de la gestion de la charge multiniveau – Figure 18](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/18.png)

</div>
</div>

Pour que l'optimisation solaire produise son effet, la quantité minimale de courant de recharge est réduite au cours de la journée.

- La quantité minimale de courant correspond au soutirage maximal possible sur le réseau à l'heure définie.

- Dès que l'installation solaire couvre 100% de la quantité minimale de courant, les bornes reçoivent en plus l'excédent supplémentaire de l'installation solaire.

- Optimisation solaire pour toute la semaine de 6:00 à 17:00, courant de recharge minimal de 15A par phase

- Lissage des pointes à midi : les recharges de 12:00 à 13:00 ne sont possibles qu'en cas d'excédent solaire, le soutirage sur le réseau reste à 0A

- La recharge nocturne de 18:00 à 22:00 est possible avec 50% de la capacité.

- La recharge nocturne de 22:00 à 7:00 du matin est possible avec 100% de la capacité.
    (p. ex. pour exploiter les heures creuses)


<div className="row">
<div className="col col--4 bild--mitte">

![Configuration de la gestion de la charge multiniveau – Figure 19](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/19.png)

</div>
<div className="col col--8 bild--mitte">

![Configuration de la gestion de la charge multiniveau – Figure 20](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/20.png)

</div>
</div>

## Exemple de configuration : site avec plusieurs immeubles, installations solaires et départs d'électromobilité

- Site RCP (regroupement dans le cadre de la consommation propre) avec 3 immeubles

- Chaque immeuble possède un parking souterrain

- Plusieurs groupes de recharge dans les parkings souterrains

- TG1 possède des places de parc extérieures pour les visiteurs ainsi que des places de parc pour les locataires

- Les immeubles TG1 et TG2 possèdent des installations solaires

- Optimisation solaire à l'échelle du site, afin que TG3 puisse également profiter de l'énergie solaire.

- Protection du site 300A par phase

- Protections des immeubles 180A par phase

- Départs d'électromobilité 63 A ou 32A par phase


![Configuration de la gestion de la charge multiniveau – Figure 21](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/21.png)

- La valeur en ampères correspond à la protection de la ligne d'alimentation

- Le point de mesure est protégé, mais n'est pas lui-même mesuré.
    Étant donné que les branches en aval disposent toutes de mesures et que celles-ci correspondent à 100% de la consommation du site, le tronc peut être limité virtuellement.

- Optimisation du courant solaire active sur le tronc (site). (Disponibilité du courant solaire pour les trois immeubles)


<div className="row">
<div className="col col--4 bild--mitte">

![Configuration de la gestion de la charge multiniveau – Figure 22](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/22.png)

</div>
<div className="col col--8 bild--mitte">

![Configuration de la gestion de la charge multiniveau – Figure 23](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/23.png)

</div>
</div>

HAK TG1 : raccordement du bâtiment 1 du site

- Protection 180A par phase

- Charges non mesurées actives : appartements, chauffage, éclairage, communs, solaire

- Prise en compte dynamique des appartements et des pompes à chaleur


<div className="row">
<div className="col col--4 bild--mitte">

![Configuration de la gestion de la charge multiniveau – Figure 24](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/24.png)

</div>
<div className="col col--8 bild--mitte">

![Configuration de la gestion de la charge multiniveau – Figure 25](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/25.png)

</div>
</div>

TG1 Départ d'électromobilité

- Protection 63A par phase

- Charges non mesurées actives : éclairage du garage et ventilation en plus
    des bornes de recharge

- Prise en compte dynamique de l'éclairage du garage et de la ventilation


<div className="row">
<div className="col col--4 bild--mitte">

![Configuration de la gestion de la charge multiniveau – Figure 26](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/26.png)

</div>
<div className="col col--8 bild--mitte">

![Configuration de la gestion de la charge multiniveau – Figure 27](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/27.png)

</div>
</div>

Places de parc visiteurs du site (bornes de recharge publiques)

- Disponibilité énergétique élevée et priorisation à un prix de vente plus élevé.
    Publiées via le backend eCarUp. (Authentification par le backend)

- En permanence 100% de la capacité possible du réseau + couverture solaire.

- Écrêtage des pointes de charge à midi de 12:00 à 13:00, seulement 23A par phase du réseau + excédent solaire.

- Protection du câble 63A par phase


<div className="row">
<div className="col col--4 bild--mitte">

![Configuration de la gestion de la charge multiniveau – Figure 28](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/28.png)

</div>
<div className="col col--8 bild--mitte">

![Configuration de la gestion de la charge multiniveau – Figure 29](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/29.png)

</div>
</div>

Places de parc des locataires du site

- Disponibilité énergétique et priorisation moyennes, accent sur l'énergie solaire pendant la journée.

- En permanence 50% de la capacité possible du réseau.

- Protection du câble 32A par phase.

- Écrêtage des pointes de charge à midi, 0A de 12:00 à 13:00.
    Seule la recharge solaire est possible, si la production n'est pas utilisée à d'autres fins par le site.


<div className="row">
<div className="col col--4 bild--mitte">

![Configuration de la gestion de la charge multiniveau – Figure 30](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/30.png)

</div>
<div className="col col--8 bild--mitte">

![Configuration de la gestion de la charge multiniveau – Figure 31](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/31.png)

</div>
</div>

<div className="row">
<div className="col col--4">

Parties de l'installation non traitées :

- Les raccordements et les départs d'électromobilité des immeubles 2 et 3 sont identiques quant au type de configuration.

- Les 4 groupes de recharge du parking souterrain 3 (TG3) sont configurés de manière similaire aux places de parc des locataires du parking souterrain 1 (TG1)

- Chaque groupe de recharge peut adopter un comportement distinct et également recevoir des courants d'alimentation de secours différents en cas de panne d'Internet.

</div>
<div className="col col--8 bild--mitte">

![Configuration de la gestion de la charge multiniveau – Figure 32](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/32.png)

</div>
</div>
