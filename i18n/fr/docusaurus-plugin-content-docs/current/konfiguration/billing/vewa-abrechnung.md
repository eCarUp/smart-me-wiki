---
title: 'DIFEE - Décompte'
slug: '/konfiguration/billing/vewa-abrechnung'
description: 'Introduction smart-me à partir de 2min 20sec'
sidebar_label: 'DIFEE - Décompte'
naechste_schritte: [konfiguration/billing/rechnung-erstellen]
vorheriger_schritt: konfiguration/billing/sonstige-kosten
---

<Menueweg>Facturation → Immeubles et tarifs → DIFEE</Menueweg>

## Décompter la chaleur et l'eau — deux méthodes

Pour la tarification et le décompte multi-énergies, deux possibilités de configuration existent en principe :

**Décompte sans la fonction DIFEE**

- Décompte au moyen d'un tarif énergétique calculé en externe pour chaque type d'énergie. Il est géré avec un prix en CHF/m3 ou CHF/kWh dans l'immeuble, sous les tarifs virtuels.

**Décompte avec la fonction DIFEE (recommandé)**

- Les coûts de chaleur / d'eau accumulés sur l'année peuvent être saisis. Le tarif est ensuite calculé sur la période et réparti sur les unités de décompte à l'aide de clés de répartition.

Cette page décrit la méthode recommandée avec la fonction DIFEE (Décompte individuel des frais d'énergie et d'eau).

## Webinaire DIFEE

<Video src="nrziX2lLI0s" title="Vidéo YouTube" />

- [Introduction smart-me](https://youtu.be/nrziX2lLI0s?si=ufIjxwLFavDER5VH&t=140) à partir de 2min 20sec 

- [DIFEE](https://youtu.be/nrziX2lLI0s?si=O-Q5qFbhTNm4v4s-&t=770) à partir de 12min 50sec

- [Démo en direct](https://youtu.be/nrziX2lLI0s?si=CYljDSjMHWwKagCu&t=1498) à partir de 24min 58sec 

- [Questions](https://youtu.be/nrziX2lLI0s?si=sr3GAi-mrt6gyLyQ&t=2432) à partir de 40min 32sec 


## Généralités sur le DIFEE

DIFEE signifie Décompte individuel des frais d'énergie et d'eau. Il fournit un guide pour une facturation équitable de tous les types de coûts énergétiques et comprend :

- Chaleur

- Froid

- Eau chaude sanitaire

- Eau froide 

- Électricité (peut aussi être réglée séparément)


Le DIFEE succède au décompte VHKA bien connu et prend en charge davantage d'agents énergétiques ainsi que des procédures simplifiées.

Le DIFEE assure la répartition des coûts pour des systèmes de chauffage séparés ou combinés, sur la base des valeurs mesurées par les compteurs, et répartit les coûts de la manière la plus équitable possible.

Pour la chaleur, le froid et l'eau chaude sanitaire, des procédures spéciales sont appliquées afin de compenser les inégalités liées à l'emplacement des logements, les pertes dans les conduites ou d'autres différences entre les consommateurs.

Les formes de répartition des coûts suivantes existent :

Centres de coûts séparés

- Chaque énergie provient d'une source différente


<div className="bild--voll">

![DIFEE - Décompte – Figure 2](/img/konfiguration-billing-vewa-abrechnung/02_FR.png)

</div>

Chaleur et eau chaude sanitaire combinées

- Chauffage de tout type avec accumulateur d'eau chaude raccordé


<div className="bild--voll">

![DIFEE - Décompte – Figure 3](/img/konfiguration-billing-vewa-abrechnung/03_FR.png)

</div>

Chaleur + froid et eau chaude sanitaire combinés

- Pompe à chaleur avec freecooling


<div className="bild--voll">

![DIFEE - Décompte – Figure 4](/img/konfiguration-billing-vewa-abrechnung/04_FR.png)

</div>

## Fonctionnalités

### Quels systèmes peuvent être décomptés avec le DIFEE de smart-me ?

- systèmes de chauffage et d'eau séparés (chaleur, froid, eau chaude sanitaire, eau froide)

- systèmes de chauffage et d'eau chaude sanitaire combinés (chaleur + eau chaude sanitaire, froid, eau froide)

- systèmes de chauffage, d'eau chaude sanitaire et de refroidissement combinés (chaleur + froid + eau chaude sanitaire, eau froide)


Pour que le décompte d'un type d'énergie aboutisse, des compteurs de consommation doivent être présents dans les unités pour chaque type d'énergie.

Remarque : 

- Les répartiteurs de frais de chauffage ne sont pas pris en charge

- En cas de facturation avec des compteurs de production totale, les coûts peuvent être répartis en pourcentage sur les unités d'habitation.


<div className="bild--voll">

![DIFEE - Décompte – Figure 5](/img/konfiguration-billing-vewa-abrechnung/05_FR.png)

</div>

Locaux communs :

Il est possible de répartir ultérieurement (Billing) en pourcentage des ensembles de compteurs regroupés dans des dossiers sur des unités de décompte.

Cela est pris en charge pour les deux variantes de système ci-dessus.

### Combien de systèmes peuvent être configurés dans un compte ?

Un système DIFEE peut être décompté par immeuble. En présence de plusieurs systèmes de chauffage, plusieurs immeubles sont créés dans le même compte.

Ceux-ci peuvent ensuite être décomptés individuellement, avec des périodes de décompte différentes.

### Méthode de travail générale avec le DIFEE de smart-me

- Le DIFEE peut être appliqué à chaque immeuble. Veillez donc à ce que tous les compteurs de consommation d'un même système de chauffage se trouvent dans le même immeuble.
    Si un système de chauffage est commun à plusieurs bâtiments, ces bâtiments doivent être regroupés en un seul.

- Lors de l'application du DIFEE, tous les baux ainsi que les logements vacants doivent être saisis correctement dans l'état locatif. Soit dans smart-me Billing, soit dans le logiciel immobilier externe en cas d'utilisation de fichiers DTA-VKA.


## Configurer le DIFEE

### 1. Activer le DIFEE et configurer les répartitions des coûts.


Sélectionner le système de chauffage :

- Chaleur, froid et eau chaude sanitaire combinés (Wärme, Kälte und Warmwasser kombiniert)

- Chaleur, eau chaude sanitaire combinées (Wärme, Warmwasser kombiniert)

- Systèmes séparés (Separierte Systeme)


Le choix d'un système combiné ou non dépend de la production de chaleur. Si, par exemple, une pompe à chaleur est utilisée pour le chauffage, le refroidissement et la production d'eau chaude sanitaire, la facturation combinée s'impose, car la grandeur de dépense est la même pour les trois énergies, à savoir l'électricité.

Si le chauffage est assuré par un chauffage au mazout, mais que l'eau chaude sanitaire est produite de manière purement électrique sans l'appui du chauffage au mazout, il faut choisir des facturations non combinées.

Répartition des coûts

La répartition des coûts divise les coûts totaux en coûts fixes (frais de base) et en coûts variables (coûts dépendant de la consommation).

Frais de base

Les frais de base tiennent compte d'éventuelles pertes dans les conduites, de pertes de circulation, de la situation privilégiée d'un logement plus ensoleillé, etc., et répartissent une part des coûts sur tous les locataires selon leur part de surface dans l'ensemble de l'immeuble.

Coûts variables

Les coûts variables sont appliqués directement aux quantités d'énergie consommées et saisies. Ils correspondent à la consommation individuelle de chaque locataire.

Production d'eau chaude sanitaire

Afin de pouvoir estimer, à partir des valeurs en m3, l'énergie utilisée pour la production d'eau chaude sanitaire, la formule standard suivante est appliquée :

Énergie eau chaude sanitaire en kWh =
Total des valeurs de consommation eau chaude sanitaire \[m3\] \* 1.163 \* Différence de température \[K\] \* 1,25

La différence de température peut être choisie et se rapporte à l'écart entre la température de l'eau froide à son entrée dans le bâtiment (généralement +10°C) et la température moyenne du chauffe-eau après réchauffement (généralement +52°C).

Selon cet exemple, la différence est donc de : 

Différence de température = Température cible - Température d'entrée = 52°C - 10°C = 42 K

![DIFEE - Décompte – Figure 6](/img/konfiguration-billing-vewa-abrechnung/06.png)

Valeurs indicatives pour la configuration des frais de base et des coûts variables :

Constructions neuves (tout à partir de 2018) : 

- Frais de base 30%, coûts variables 70%


Bâtiments anciens rénovés (isolation améliorée selon le standard des constructions neuves) :

- Frais de base 40%, coûts variables 60%


Bâtiments anciens non rénovés (avant 2018) :

- Frais de base de 40%\-50%, coûts variables de 50-60%

- En outre, une compensation de situation doit être calculée pour chaque logement. Soit la valeur mesurée du compteur du logement est réduite, soit les pourcentages de répartition du compteur total sont pondérés. 
    (Détails au chapitre 10 du document DIFEE, sous littérature complémentaire)


Ici, les valeurs mesurées des compteurs de logement peuvent être modifiées pour effectuer l'adaptation de situation : [Configuration des compteurs/dossiers](/konfiguration/ordnerkonfiguration)  

- Si un compteur doit réduire sa valeur mesurée de 20% : 
    la correction de valeur (Wertkorrektur) est réglée de 100% à 80%.


### 2\. Saisie d'une période de décompte

Les coûts peuvent être saisis en coûts complets pour chaque type d'énergie.
Pour les systèmes combinés, les coûts individuels des différents agents énergétiques sont additionnés.

![DIFEE - Décompte – Figure 7](/img/konfiguration-billing-vewa-abrechnung/07.png)

### 3\. Créer des périodes de décompte et définir le contenu de la période de facturation

<div className="row">
<div className="col col--4">

1.  Créer la période de décompte

2.  Activer ou désactiver le contenu

Si l'électricité et les frais de chauffage et charges accessoires sont décomptés à des intervalles différents, plusieurs périodes sont saisies.

p. ex. :

- Période électricité T1 2024 (uniquement électricité et divers)

- Période électricité T2 2024 (uniquement électricité et divers)

- Période électricité T3 2024 (uniquement électricité et divers)

- Période électricité T4 2024 (uniquement électricité et divers)

- Période chaleur eau 2024 (uniquement chaleur, froid, eau chaude sanitaire et eau froide)

</div>
<div className="col col--8 bild--mitte">

![DIFEE - Décompte – Figure 8](/img/konfiguration-billing-vewa-abrechnung/08.png)

</div>
</div>

### 4\. Saisie des coûts de la période de décompte

Remarque concernant l'export vers des logiciels immobiliers avec des fichiers DTA-VHKA :
Si vous souhaitez utiliser le DIFEE, mais exporter les données vers un autre système en pour mille ou en valeurs de consommation, vous n'avez pas besoin de saisir de coûts. La période de facturation doit toutefois être créée au préalable.

Les coûts qui peuvent être saisis se répartissent grosso modo comme suit :

Coûts d'énergie

Coûts de l'agent énergétique acheté, p. ex. : 

- 1000 litres de mazout pour 2000 CHF

- 500kWh d'électricité pour 200 CHF

- 10 m3 d'eau froide pour 50 CHF


Frais accessoires d'énergie

Coûts d'exploitation et d'entretien

- Coûts de la révision périodique de l'installation de chauffage

- Coûts du service de relevé (p. ex. amortissement des coûts de licence smart-me pour les appareils)

- Travaux administratifs liés à l'installation de chauffage

- Coûts du ramoneur

- Élimination des déchets, si le système de chauffage occasionne de tels coûts.


Ce qui ne fait pas partie des frais accessoires d'énergie

- Infrastructure de mesure (celle-ci est réglée par une augmentation du loyer)


Remarque concernant les coûts de l'eau chaude sanitaire :

Les coûts de l'eau chaude sanitaire comprennent uniquement les coûts de réchauffement de l'eau chaude sanitaire. La quantité d'eau froide consommée pour la production d'eau chaude sanitaire est automatiquement reprise dans la partie eau froide. 

- Si un compteur d'eau froide général est réparti en pourcentage sur plusieurs logements, la quantité totale d'eau froide est calculée à partir de ce compteur commun.

- Si des compteurs d'eau froide et d'eau chaude sanitaire se trouvent dans les logements et sont appliqués à 100% de la consommation, la somme pour l'eau froide correspond à la somme de tous les compteurs d'eau chaude sanitaire et d'eau froide.


Ceux-ci peuvent être saisis par type d'énergie et sont additionnés.

![DIFEE - Décompte – Figure 9](/img/konfiguration-billing-vewa-abrechnung/09.png)

### 5\. Facturer la location des compteurs

Contrairement au RCP (regroupement dans le cadre de la consommation propre), le DIFEE permet de facturer aux consommateurs les coûts d'amortissement des compteurs de chaleur et des compteurs d'eau.

Cela doit toutefois se faire par une augmentation des loyers, et non par les charges accessoires.

Les coûts du matériel et de l'installation d'un compteur peuvent être répercutés.

La durée d'amortissement est de 10 ans.

Les règles de répercussion sont décrites à l'art. 269d CO et aux art. 19 et 20 OBLF

Détails du calcul dans le document officiel DIFEE sous 2.2 RÈGLES FORMELLES DE RÉPERCUSSION 

### 6\. Saisie d'un tarif toujours valable pour chaque agent énergétique

- Ce tarif est saisi sans prix (0) avec une validité illimitée (2099).

- Chaque agent énergétique disposant d'un tarif valable est affiché sur la facture.




![DIFEE - Décompte – Figure 10](/img/konfiguration-billing-vewa-abrechnung/10.png)

### 7\. Saisir les surfaces des logements

Pour le calcul DIFEE et la répartition des frais de base, les surfaces des logements doivent être connues. Elles peuvent être définies dans l'unité de décompte correspondante. Elles sont ensuite additionnées pour obtenir la surface totale déterminante.

Remarque : pour que la surface totale déterminante soit correctement rapportée, tous les locaux doivent être saisis comme unité de décompte, même s'ils ne sont rattachés à aucun compteur et sont traités forfaitairement en externe.
Seuls les nombres entiers sont possibles.

![DIFEE - Décompte – Figure 11](/img/konfiguration-billing-vewa-abrechnung/11.png)

## Contenu et présentation de la facture

### Aperçu

L'aperçu présente tous les coûts en un coup d'œil, y compris les éventuelles taxes appliquées et différences d'arrondi.

![DIFEE - Décompte – Figure 12](/img/konfiguration-billing-vewa-abrechnung/12.png)

### Chaleur

La section Chaleur indique les coûts totaux du centre de coûts Chaleur ainsi que les clés de répartition et grandeurs de référence appliquées.

- Part des frais de base en % (ici 30%)

- Part des coûts de consommation en % (ici 70%)

- Consommation totale de l'immeuble en kWh (ici 700 kWh)

- Surface habitable totale de l'immeuble en m2 (ici 300 m2)


Les tarifs calculés sont ensuite appliqués à chaque logement (bloc bleu) sur la base des valeurs mesurées par les compteurs du logement.

- Surface habitable du logement en m2 (ici 100 m2)

- Jours d'occupation (ici 91 sur 91, occupation 100%)

- Valeur mesurée du compteur du logement concerné (ici 500kWh)






![DIFEE - Décompte – Figure 13](/img/konfiguration-billing-vewa-abrechnung/13.png)

### Eau chaude sanitaire

La section Eau chaude sanitaire indique les coûts totaux du centre de coûts Eau chaude sanitaire ainsi que les clés de répartition et grandeurs de référence appliquées.

- Part des frais de base en % (ici 30%)

- Part des coûts de consommation en % (ici 70%)

- Consommation totale de l'immeuble en m3 (ici 5 m2)

- Surface habitable totale de l'immeuble en m2 (ici 300 m2) 


Ces coûts comprennent exclusivement les coûts nécessaires à la production d'eau chaude sanitaire, mais pas l'eau froide utilisée à cet effet.
Plus d'informations sur les coûts dans la section Aperçu des centres de coûts.

Les tarifs calculés sont ensuite appliqués à chaque logement (bloc bleu) sur la base des valeurs mesurées par les compteurs du logement.

- Surface habitable du logement en m2 (ici 100 m2)

- Jours d'occupation (ici 91 sur 91, occupation 100%)

- Valeur mesurée du compteur du logement concerné en m3 (ici 3 m3)


![DIFEE - Décompte – Figure 14](/img/konfiguration-billing-vewa-abrechnung/14.png)

### Eau froide

La section Eau froide indique les coûts totaux du centre de coûts Eau froide ainsi que les clés de répartition et grandeurs de référence appliquées.

- Part des frais de base en % (ici 20%)

- Part des coûts de consommation en % (ici 70%)

- Consommation totale de l'immeuble en m3 (ici 13 m2)

- Surface habitable totale de l'immeuble en m2 (ici 300 m2) 


Les tarifs calculés sont ensuite appliqués à chaque logement (bloc bleu) sur la base des valeurs mesurées par les compteurs du logement.

- Surface habitable du logement en m2 (ici 100 m2)

- Jours d'occupation (ici 91 sur 91, occupation 100%)

- Valeur mesurée du compteur du logement concerné en m3 eau chaude sanitaire
    (ici 3 m3)

- Valeur mesurée du compteur du logement concerné en m3 eau froide
    (ici 5 m3)


Remarque :

Selon le système, seuls des compteurs d'eau froide ou un mélange de compteurs d'eau froide et d'eau chaude sanitaire peuvent figurer ici ; la détection de ces systèmes est automatisée.

- S'il existe un compteur principal d'eau froide et aucun compteur dans les logements, ou uniquement des compteurs d'eau chaude sanitaire dans les logements, seul un compteur d'eau froide au prorata en % figurerait ici.

- S'il existe des compteurs de logement pour l'eau chaude sanitaire et l'eau froide, les deux compteurs figurent toujours ici pour chaque logement ; leur somme donne la consommation d'eau totale.


![DIFEE - Décompte – Figure 15](/img/konfiguration-billing-vewa-abrechnung/15.png)

### Aperçu des centres de coûts

Centres de coûts séparés

Chaque facture dispose de l'aperçu des centres de coûts. Celui-ci contient tous les postes de coûts saisis pour les différents centres de coûts.

- Pour la chaleur, tous les coûts relatifs au système de chauffage sont listés.

- Pour l'eau chaude sanitaire, seuls les coûts relatifs au réchauffement de l'eau chaude sanitaire figurent, mais pas ceux de la quantité d'eau froide utilisée.

- Pour l'eau froide, tous les coûts relatifs à l'eau froide et aux eaux usées sont saisis.


Centres de coûts combinés

L'aperçu des centres de coûts peut changer visuellement lorsque des systèmes sont combinés.

La combinaison de la chaleur et de l'eau chaude sanitaire est par exemple courante, car une partie de l'énergie pour la production d'eau chaude sanitaire provient du système de chauffage. (Accumulateur d'eau chaude couplé au chauffage)

Dans ce cas, les coûts apparaissent alors de manière combinée.

La particularité réside dans l'indication de la formule de conversion utilisée pour répartir l'énergie totale entre l'énergie thermique et l'énergie de production d'eau chaude sanitaire.

Aperçu des coûts des centres de coûts séparés

![DIFEE - Décompte – Figure 16](/img/konfiguration-billing-vewa-abrechnung/16.png)

Aperçu des centres de coûts combinés chaleur + eau chaude sanitaire
(formule de conversion sous l'aperçu des coûts)

![DIFEE - Décompte – Figure 17](/img/konfiguration-billing-vewa-abrechnung/17.png)

## Appliquer le DIFEE avec une interface vers un logiciel immobilier

[Échange de données avec le DIFEE et les fichiers DTA-VHKA](/schnittstellen/dta-vhka-files)

## Traitement des erreurs DIFEE et Billing

[Dérangements en lien avec le DIFEE](/stoerungsbehebung/billing-fehlermeldungen)

## Littérature et documents complémentaires sur le DIFEE (situation juridique actuelle)

[Modèle de décompte DIFEE : détails et guide](https://www.admin.ch/gov/de/start/dokumentation/medienmitteilungen.msg-id-67271.html)

[Continuer vers l'interface VHKA](/schnittstellen/dta-vhka-files)
