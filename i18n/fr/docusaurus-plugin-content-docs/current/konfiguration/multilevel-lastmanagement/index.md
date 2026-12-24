---
title: 'Gestion de la charge multiniveau'
slug: '/konfiguration/multilevel-lastmanagement'
description: 'Webinaire Gestion de la charge multiniveau (50 min)'
sidebar_label: 'Gestion de la charge multiniveau'
---
<Menueweg>Automation → Gestion de charge</Menueweg>

<Video src="YiiACL00jko" title="Vidéo YouTube, enregistrement du webinaire de lancement de la gestion de la charge multiniveau" />

Webinaire Gestion de la charge multiniveau (50 min)

### Conditions techniques pour utiliser la gestion de la charge multiniveau

- Version du firmware Pico 0.0.25 ou supérieure --> [Effectuer une mise à jour du firmware](/konfiguration/firmware-update)

- Toutes les règles si/alors impliquant des Pico ont été supprimées, afin qu'aucune commande contraire ne soit envoyée au MLM.

- Les compteurs [Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) et [Nimbus 100A](/produkte/nimbus-100a) conviennent comme compteurs de référence pour la mesure du courant.

- Le délestage via le MLM n'est possible qu'avec un Telstar 80A ou un Telstar CT, car le signal du fournisseur d'électricité est appliqué à l'entrée numérique (E1) du compteur. Le Nimbus 100A ne dispose pas d'entrée numérique. Le signal peut aussi être câblé directement sur les Pico.


## Gestion de la charge multiniveau dynamique

La gestion de la charge multiniveau dynamique coordonne les capacités de limitation et de régulation dynamique des différents groupes de charge au niveau du raccordement de l'immeuble et du site.

Sa tâche consiste à mettre à disposition des groupes de charge subordonnés les capacités de courant encore disponibles à chaque point de référence, afin de protéger les points de dérivation contre les surcharges.

Exemples de points de dérivation importants :

- Raccordement du site

- Raccordement de l'immeuble

- Ligne d'alimentation de sous-distribution

- Départ vers le garage

Par la même occasion, la gestion de la charge multiniveau permet l'optimisation solaire et offre des fonctions d'écrêtement des pointes de charge.

Limites de la gestion de la charge multiniveau dynamique :

- Max. 1000 appareils (bornes de recharge + compteurs de référence)

- Max. 50 branches (points de référence)

![Gestion de la charge multiniveau – Illustration 1](/img/konfiguration-multilevel-lastmanagement/01.png)

### Protection contre les surcharges des points de dérivation (raccordement du site, sous-distributions, raccordement de l'immeuble)

Des valeurs de courant maximales peuvent être définies pour toutes les branches créées dans la gestion de la charge multiniveau. Elles agissent comme limite supérieure absolue du soutirage de courant et correspondent à la valeur de protection des lignes d'alimentation.

Une branche ne peut exister que selon le schéma suivant :

- Branche avec « charges non mesurées » :
    D'autres consommateurs ou producteurs, qui ne sont pas exclusivement des groupes de Pico, se trouvent derrière cette branche. Un compteur de référence est nécessaire pour les déterminer.

- Branche sans « charges non mesurées », virtuelle :
    Les consommateurs en aval se composent exclusivement de groupes de charge Pico ou de « branches avec charges non mesurées » et du compteur de référence correspondant.
    Le courant total peut donc être calculé à partir de la somme de ces mesures disponibles et correspond à 100% du courant à contrôler.

    Domaines d'application :
    \- Limitation du courant total du site au moyen de sous-distributions mesurées (économie d'un compteur de site)
    \- Protection de plusieurs câbles plats dérivés d'un même départ protégé


![Gestion de la charge multiniveau – Illustration 2](/img/konfiguration-multilevel-lastmanagement/02.png)

![Gestion de la charge multiniveau – Illustration 3](/img/konfiguration-multilevel-lastmanagement/03.png)

Branche virtuelle (violet) limitée sur la base d'une branche avec charges non mesurées et de groupes de Pico.

### Exemple de configuration d'un lotissement avec MLM

![Gestion de la charge multiniveau – Illustration 4](/img/konfiguration-multilevel-lastmanagement/04.png)

### Optimisation solaire

L'optimisation solaire permet une répartition efficace du courant excédentaire entre les groupes de recharge Pico subordonnés. Elle requiert au moins une « branche avec charges non mesurées » et le compteur de référence correspondant.

L'optimisation ne peut avoir lieu qu'une seule fois en série (de haut en bas de l'arborescence) ou plusieurs fois dans des ramifications parallèles.

L'optimisation solaire peut ainsi être mise en œuvre sur l'ensemble du site ou uniquement par bâtiment.

Exemple :

- Optimisation du site : optimisation solaire active sur la branche, avec référence au compteur du site ou à une branche virtuelle créée sur la base des sous-branches mesurées.

- Optimisation par bâtiment : optimisation solaire active sur plusieurs branches, avec référence aux compteurs respectifs des immeubles.


Avec l'optimisation solaire sur le raccordement du site, l'infrastructure de recharge de l'immeuble A peut aussi utiliser l'excédent produit par l'immeuble B.

![Gestion de la charge multiniveau – Illustration 5](/img/konfiguration-multilevel-lastmanagement/05.png)

### Courant de recharge minimal : priorisation indirecte et écrêtement des pointes de charge

<div className="row">
<div className="col col--6">

Chaque groupe de charge Pico peut être doté d'un courant de recharge minimal dépendant de l'heure.

Le réglage se fait de manière flexible pour chaque heure de la journée.

Cette fonction permet de mettre à disposition un courant de recharge minimal indépendamment des autres optimisations parallèles.

Seul un dépassement de la limite de courant d'une branche aurait une influence contraire.

Si le courant de recharge minimal peut être garanti, il limite le soutirage direct du réseau à la valeur réglée.

En présence d'une optimisation solaire, le courant de recharge disponible peut toutefois dépasser le minimum réglé et est augmenté en conséquence.

Exemple d'application :

Diminuer le courant de recharge pendant les heures de production, afin de réduire les pointes de charge.

Réduire le courant de recharge à midi, afin de réduire les pointes de charge.

Réduire le courant de recharge pendant la journée, afin d'obtenir une priorisation plus élevée de l'électricité solaire.

Favoriser les groupes de places de stationnement extérieures par rapport aux places du parking souterrain (priorisation des groupes)

Priorisation

Le réglage du courant minimal disponible d'un groupe implique une certaine priorité par rapport aux autres groupes de bornes de recharge. Le groupe de bornes de recharge disposant du courant minimal disponible le plus élevé à un moment donné est toujours traité en priorité par l'algorithme.

Exemple :

26 A par phase sont actuellement disponibles pour la répartition dans le MLM :
Groupe de recharge A : courant minimal = 10A
Groupe de recharge B : courant minimal = 20A

Le groupe de recharge B est alimenté en premier avec 20A et le groupe de recharge A reçoit le reste.

</div>
<div className="col col--6 bild--mitte">

![Gestion de la charge multiniveau – Illustration 6](/img/konfiguration-multilevel-lastmanagement/06.png)

![Gestion de la charge multiniveau – Illustration 7](/img/konfiguration-multilevel-lastmanagement/07.png)

</div>
</div>

### Comportement de la gestion de la charge multiniveau en cas de panne Internet

Toutes les bornes de recharge Pico doivent être configurées avec le réglage de perte de connexion « Courant max. (par groupe) » (Max. Strom (pro Gruppe)). Les deux autres modes ne sont autorisés que pour le fonctionnement individuel.

Fonctionnement :
Les groupes de recharge concernés par la perte d'Internet sont ramenés à la valeur définie pour le groupe. La répartition du courant est effectuée automatiquement par le gestionnaire de recharge, qui tient compte des sessions de recharge actives.
La gestion de la charge multiniveau part alors du principe que les branches perdues soutirent le courant de groupe défini et le déduit du courant résiduel disponible.

La partie opérationnelle de l'installation disposant d'une connexion Internet active continue de fonctionner en mode normal avec cette restriction définie.

![Gestion de la charge multiniveau – Illustration 8](/img/konfiguration-multilevel-lastmanagement/08.png)

### Délestage avec MLM

Le délestage peut être réalisé selon différentes variantes à l'aide du
signal RSE du fournisseur d'électricité.

- Entrées matérielles à l'arrière du Pico pour la transmission à un groupe de Pico.

- Signal sur l'entrée numérique (E1) d'un Telstar 80A ou d'un Telstar CT et transmission via le MLM à tous les groupes de charge.


Plus d'informations sous 

[Configuration du délestage avec MLM](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren#configurer-le-délestage)

[Configuration du délestage au moyen d'entrées externes](/produkte/pico-ladestation#délestage-entrées-externes)

![Gestion de la charge multiniveau – Illustration 9](/img/konfiguration-multilevel-lastmanagement/09.png)

Entrées matérielles Pico

![Gestion de la charge multiniveau – Illustration 10](/img/konfiguration-multilevel-lastmanagement/10.png)

Délestage basé sur le cloud (MLM)

### Valeurs limites de la gestion de la charge multiniveau

Nombre maximal de Pico et de points de compteurs de référence : 1000 unités

Nombre maximal de points de référence virtuels et matériels : 50 unités, 6 unités en série

Taille maximale d'un groupe de bornes de recharge : 200 bornes de recharge

Nombre minimal de Pico par groupe de bornes de recharge : 1 unité

Nombre minimal de points de référence dans le MLM : 1 unité (matériel ou virtuel)

Nombre maximal de groupes de recharge : 60 groupes


Exemples de configurations minimales :

- 1 départ avec 1 à 200 bornes de recharge, y compris 1 point de référence


Exemples de configuration maximale typique :

- 60 départs avec chacun 16 bornes de recharge, y compris 8 points de référence. (Grands lotissements avec RCP (regroupement dans le cadre de la consommation propre))


- 6 départs avec chacun 150 bornes, y compris 50 points de référence (complexes de stationnement publics)

- 4 départs avec chacun 200 bornes, y compris 50 points de référence (complexes de stationnement publics)


## Configurer le MLM

[En savoir plus](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren)
