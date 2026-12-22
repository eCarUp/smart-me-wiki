---
title: 'Gestion de la charge multiniveau'
slug: '/konfiguration/multilevel-lastmanagement'
description: 'Webinaire sur la gestion de la charge multiniveau (50 min)'
sidebar_label: 'Gestion de la charge multiniveau'
---
<Menueweg>Gestion de charge à plusieurs niveaux</Menueweg>

<Video src="YiiACL00jko" title="Vidéo YouTube, enregistrement du webinaire de lancement de la gestion de la charge multiniveau" />

Webinaire sur la gestion de la charge multiniveau (50 min)

### Conditions techniques pour l'utilisation de la gestion de la charge multiniveau

- Pico avec firmware version 0.0.25 ou supérieure --> [Effectuer la mise à jour du firmware](/konfiguration/firmware-update)

- Toutes les règles si/alors impliquant des Pico ont été supprimées, afin de ne pas envoyer d'ordres contraires à ceux du MLM.

- Les compteurs [Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) et [Nimbus 100A](/produkte/nimbus-100a) conviennent comme compteurs de référence pour la mesure du courant.

- Le délestage via le MLM n'est possible qu'avec le Telstar 80A ou le Telstar CT, car le signal du fournisseur d'énergie est raccordé à l'entrée numérique (E1) du compteur. Le Nimbus 100A ne possède pas d'entrée numérique. Il est également possible de câbler le signal directement sur les Pico.


## Gestion dynamique de la charge multiniveau

La gestion dynamique de la charge multiniveau coordonne les capacités de limitation et les capacités dynamiques des différents groupes de charge au niveau du raccordement domestique et du site.

Sa tâche consiste à mettre les capacités de courant encore libres à chaque point de référence à la disposition des groupes de charge subordonnés et à protéger ainsi les points de dérivation contre les surcharges.

Exemples de points de dérivation importants :

- Raccordement du site

- Raccordement domestique

- Ligne d'alimentation de la sous-distribution

- Départ du garage

La gestion de la charge multiniveau permet en même temps l'optimisation solaire et offre des fonctions de lissage des pointes de charge.

Limites de la gestion dynamique de la charge multiniveau :

- Max. 1000 appareils (bornes de recharge + compteurs de référence)

- Max. 50 ramifications (points de référence)

![Gestion de la charge multiniveau – Figure 1](/img/konfiguration-multilevel-lastmanagement/01.png)

### Protection contre les surcharges des points de dérivation (raccordement du site, sous-distributions, raccordement domestique)

Des valeurs de courant maximales peuvent être définies pour toutes les branches créées dans la gestion de la charge multiniveau. Elles constituent la limite supérieure absolue du soutirage de courant et correspondent à la valeur de protection par fusible des lignes d'alimentation.

Une branche ne peut exister que selon le schéma suivant :

- Branche avec « charges non mesurées » :
    D'autres consommateurs ou producteurs, qui ne sont pas exclusivement des groupes de Pico, se trouvent derrière cette branche. Un compteur de référence est nécessaire pour la détermination.

- Branche sans « charges non mesurées », virtuelle :
    Les consommateurs en aval se composent exclusivement de groupes de charge Pico ou de « branches avec charges non mesurées » et du compteur de référence correspondant.
    Le courant total peut donc être calculé à partir de la somme de ces mesures disponibles et correspond à 100% du courant à contrôler.

    Domaines d'application :
    \- Limitation du courant total du site au moyen de sous-distributions mesurées (économie d'un compteur de site)
    \- Protection de plusieurs câbles plats dérivés d'un même départ protégé par fusible


![Gestion de la charge multiniveau – Figure 2](/img/konfiguration-multilevel-lastmanagement/02.png)

![Gestion de la charge multiniveau – Figure 3](/img/konfiguration-multilevel-lastmanagement/03.png)

La branche virtuelle (violette) limite sur la base de la branche avec charges non mesurées et des groupes de Pico.

### Exemple de structure d'un ensemble immobilier avec MLM

![Gestion de la charge multiniveau – Figure 4](/img/konfiguration-multilevel-lastmanagement/04.png)

### Optimisation solaire

L'optimisation solaire permet une attribution efficace du courant excédentaire aux groupes de recharge Pico subordonnés. Elle requiert au moins une « branche avec charges non mesurées » et le compteur de référence correspondant.

L'optimisation ne peut être effectuée qu'une seule fois en série (arborescence de haut en bas) ou plusieurs fois dans des ramifications parallèles.

Une optimisation solaire peut ainsi être mise en œuvre pour l'ensemble du site ou seulement pour un bâtiment spécifique.

Exemple :

- Optimisation du site : optimisation solaire active sur la branche, avec référence au compteur du site ou à une branche créée virtuellement sur la base des sous-branches mesurées.

- Optimisation du bâtiment : optimisation solaire active sur plusieurs branches avec référence aux compteurs respectifs des bâtiments.


Avec l'optimisation solaire sur le raccordement du site, l'infrastructure de recharge du bâtiment A dispose également de l'excédent produit par le bâtiment B.

![Gestion de la charge multiniveau – Figure 5](/img/konfiguration-multilevel-lastmanagement/05.png)

### Courant de charge minimal : priorisation indirecte et lissage des pointes de charge

<div className="row">
<div className="col col--6">

Chaque groupe de charge Pico peut être doté d'un courant de charge minimal dépendant de l'heure.

Le réglage s'effectue de manière flexible pour chaque heure de la journée.

Cette fonction permet de mettre à disposition un courant de charge minimal indépendamment d'autres optimisations parallèles.

Seul le dépassement de la limitation de courant d'une branche aurait une influence contraire.

Dans la mesure où le courant de charge minimal peut être garanti, celui-ci limite le soutirage direct du réseau à la valeur réglée.

Si une optimisation solaire est présente, le courant de charge disponible peut toutefois dépasser le minimum réglé et est augmenté en conséquence.

Exemple d'utilisation :

Diminuer le courant de charge pendant les heures de production afin de réduire les pointes de charge.

Réduire le courant de charge à midi afin de réduire les pointes de charge.

Réduire le courant de charge pendant la journée afin d'obtenir une priorisation plus élevée du courant solaire.

Privilégier les groupes de places de stationnement extérieures par rapport aux places de garage souterrain (priorisations de groupes)

Priorisation

Le réglage du courant minimal disponible d'un groupe suppose une certaine priorité par rapport aux autres groupes de bornes de recharge. Le groupe de bornes de recharge disposant du courant minimal le plus élevé à un moment donné est toujours traité en priorité par l'algorithme.

Exemple :

26 A par phase sont actuellement disponibles pour la répartition dans le MLM :
Groupe de recharge A : courant minimal = 10A
Groupe de recharge B : courant minimal = 20A

Le groupe de recharge B est d'abord alimenté avec 20A et le groupe de recharge A reçoit le reste.

</div>
<div className="col col--6 bild--mitte">

![Gestion de la charge multiniveau – Figure 6](/img/konfiguration-multilevel-lastmanagement/06.png)

![Gestion de la charge multiniveau – Figure 7](/img/konfiguration-multilevel-lastmanagement/07.png)

</div>
</div>

### Comportement de la gestion de la charge multiniveau en cas de panne d'Internet

Toutes les bornes de recharge Pico doivent être réglées avec le paramètre de perte de connexion « Courant max. (par groupe) » (Max. Strom (pro Gruppe)). Les deux autres modes ne sont autorisés que pour le fonctionnement individuel.

Fonctionnement :
Les groupes de recharge touchés par une perte de connexion Internet sont ramenés à la valeur définie par le groupe. La répartition du courant est effectuée automatiquement par le gestionnaire de charge, qui tient compte des sessions de recharge actives.
La gestion de la charge multiniveau part alors du principe que les branches perdues soutirent le courant de groupe défini et déduit celui-ci du courant résiduel disponible.

La partie opérationnelle de l'installation disposant d'une connexion Internet active continue de fonctionner en mode normal avec cette restriction définie.

![Gestion de la charge multiniveau – Figure 8](/img/konfiguration-multilevel-lastmanagement/08.png)

### Délestage avec MLM

Le délestage peut être réalisé selon différentes variantes à l'aide du
signal RSE du fournisseur d'énergie.

- Entrées matérielles à l'arrière du Pico pour la transmission à un groupe de Pico.

- Signal sur l'entrée numérique (E1) d'un Telstar 80A ou Telstar CT et transmission via MLM à tous les groupes de charge.


Plus d'informations sous

[Configuration du délestage avec MLM](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren#configuration-du-délestage)

[Configuration du délestage au moyen d'entrées externes](/produkte/pico-ladestation#délestage-entrées-externes)

![Gestion de la charge multiniveau – Figure 9](/img/konfiguration-multilevel-lastmanagement/09.png)

Entrées matérielles du Pico

![Gestion de la charge multiniveau – Figure 10](/img/konfiguration-multilevel-lastmanagement/10.png)

Délestage basé sur le cloud (MLM)

### Valeurs limites de la gestion de la charge multiniveau

Nombre maximal de Pico et de points de compteur de référence : 1000 pièces

Nombre maximal de points de référence virtuels et matériels : 50 pièces, 6 pièces en série

Taille maximale de chaque groupe de bornes de recharge : 200 bornes de recharge

Nombre minimal de Pico par groupe de bornes de recharge : 1 pièce

Nombre minimal de points de référence dans le MLM : 1 pièce (matériel ou virtuel)

Nombre maximal de groupes de recharge : 60 groupes


Exemples de dimensionnements minimaux :

- 1 départ avec 1-200 bornes de recharge, y compris 1 point de référence


Exemples d'un dimensionnement maximal typique :

- 60 départs avec 16 bornes de recharge chacun, y compris 8 points de référence. (Grands ensembles immobiliers avec RCP)


- 6 départs avec 150 bornes chacun, y compris 50 points de référence (complexes de stationnement publics)

- 4 départs avec 200 bornes chacun, y compris 50 points de référence (complexes de stationnement publics)


## Configurer le MLM

[En savoir plus](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren)
