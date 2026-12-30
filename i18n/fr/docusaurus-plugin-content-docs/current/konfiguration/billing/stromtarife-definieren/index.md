---
title: 'Définir les tarifs d''électricité'
slug: '/konfiguration/billing/stromtarife-definieren'
description: 'Dans la vidéo à droite, Guy vous explique les bases de la composition générale des prix de l''électricité.'
sidebar_label: 'Définir les tarifs d''électricité'
naechste_schritte: [konfiguration/billing/sonstige-kosten]
optionale_schritte: [konfiguration/wenndann-aktionen/tarifzeiten-definieren]
vorheriger_schritt: konfiguration/billing/mieterspiegel-erfassen
---
<Menueweg>Facturation → Immeubles et tarifs</Menueweg>

## Fixer le prix de l'électricité

Dans la vidéo à droite, Guy vous explique les bases de la composition générale des prix de l'électricité. 



Vous pouvez désormais aussi utiliser notre calculateur de tarifs d'électricité en ligne, qui vous facilite la tâche et se base sur cette explication.

[Calculateur de tarifs d'électricité smart-me](/konfiguration/billing/stromtarife-definieren/stromtarif-rechner)

<Video src="ju7m6Bs8U_M" title="Vidéo YouTube, smart-me Billing - Fixer les prix du RCP" />

smart-me Billing : fixer les prix du RCP, expliqué par Guy.

Attention : la vidéo a été enregistrée avec une ancienne version du fichier Excel. Celle-ci contient encore une erreur dans les formules. Le fichier Excel a été corrigé.

[Beispiel Preise im ZEV festlegen.xlsx](https://drive.google.com/uc?export=download&id=1cGOAL1UIo4ZmvW55drHcfdPw0v4vnJ9Z) 

## Configurer les tarifs d'électricité

Dans smart-me Billing, il est possible de travailler soit avec les tarifs d'électricité, soit avec des tarifs virtuels. La solution avec les tarifs d'électricité convient exclusivement à la réalisation de systèmes alimentés uniquement par le réseau. Dans tous les autres cas, il faut utiliser les tarifs virtuels.

### 1.Procurez-vous la fiche tarifaire de votre fournisseur d'énergie

La fiche tarifaire de votre fournisseur d'énergie est disponible en ligne sur son site web plusieurs mois déjà avant le début de la nouvelle période tarifaire.

Renseignez-vous également sur le tarif exact que vous achetez auprès du fournisseur d'énergie : 

- Vert, bleu, gris ou autres versions

- Tarif unique, double tarif ou tarif dynamique.


Lire la fiche tarifaire :

Les informations pertinentes sont parfois un peu dispersées. La fiche tarifaire elle-même se compose généralement de 4 sections :

- Prix de l'énergie

- Prix d'utilisation du réseau

- Coûts de mesure

- Redevances publiques


Les redevances publiques, en particulier, ne figurent pas intégralement sur la fiche tarifaire. Les redevances communales varient d'une commune à l'autre et sont consignées dans une fiche tarifaire externe. Dans 99% des cas, le lien se trouve dans la note de bas de page de la fiche tarifaire.

Procurez-vous cette valeur pour votre tarification via le lien imprimé sur la fiche tarifaire.

Il s'agit généralement aussi d'une valeur en ct. / kWh, mais elle peut également être indiquée en % de l'utilisation du réseau (composantes variables).

![Définir les tarifs d'électricité – Figure 2](/img/konfiguration-billing-stromtarife-definieren/02.png)

### 2\. Choisissez le calcul du tarif solaire à utiliser pour votre (v)RCP

Vous pouvez choisir entre deux approches fondamentales :

- Méthode forfaitaire à 80% du produit de réseau standard
    Il est important de noter ici que la méthode forfaitaire couvre automatiquement tous les autres coûts. Aucun coût ne peut être prélevé pour la mesure, le décompte et la gestion de la vente d'électricité du RCP.

    Aucun coût ne peut être prélevé ici pour la mesure du RCP, l'administration et le décompte du RCP.
    Les frais de compteur du fournisseur d'énergie pour le compteur principal du RCP ne peuvent pas être prélevés séparément en supplément.

    - -   Variante 1 : électricité du réseau facturée 1:1, électricité solaire à 80% des coûts de base et 80% du prix d'achat de l'électricité du réseau
            Cette variante convient à l'optimisation du bénéfice au sein du RCP, tant que le taux d'occupation des locations est élevé.
            Cette méthode ne convient pas lorsque de gros consommateurs industriels se trouvent dans le même bâtiment et qu'il existe un système multitarif.
            Meilleure solution pour les systèmes multitarifs.

        - Variante 2 : électricité du réseau 1:1, électricité solaire à 80% du prix de référence de l'Elcom (à utiliser en cas de tarifs dynamiques du fournisseur d'énergie)
            Cette variante convient à tous les RCP sans gros consommateurs industriels et est la plus simple à mettre en œuvre.
            Meilleure option en cas de logements fréquemment vacants.
            Si cette variante est utilisée en présence d'industrie et d'un multitarif (double tarif), il se peut que le client industriel paie au final davantage qu'en dehors du RCP, en raison du tarif solaire plus élevé !

- Coûts effectifs (calcul du coût de revient)
    Avec cette méthode, des coûts de mesure, de décompte et de gestion peuvent être prélevés en plus de la valeur calculée de l'électricité solaire. Vous trouverez des détails à ce sujet dans le manuel DIFEE. 

    - -   Cette méthode convient si 80% du prix de l'électricité du réseau ne suffisent éventuellement pas à couvrir les coûts de votre installation solaire. C'est très rarement le cas.

        - Cette méthode doit être justifiée année après année par le calcul et augmente la charge administrative.


### 3\. Calculez vos tarifs pour la période tarifaire

Pour le calcul, le plus simple est d'utiliser notre calculateur de tarifs. Selon la méthode choisie, il vous indique les saisies à effectuer dans smart-me.

Pour le tarif dynamique : choisissez la méthode 80% Elcom et recherchez dans le calculateur le tarif H4 de votre région et de votre fournisseur d'énergie comme référence.

[Calculateur de tarifs d'électricité smart-me](/konfiguration/billing/stromtarife-definieren/stromtarif-rechner)

### 4\. Configurez vos tarifs

Retournez maintenant dans la configuration de l'immeuble.

<Menueweg>Facturation → Immeubles et tarifs → Immeuble → Tarifs virtuels</Menueweg>


![Définir les tarifs d'électricité – Figure 3](/img/konfiguration-billing-stromtarife-definieren/03.png)

Créez maintenant les tarifs réseau de votre période tarifaire

<div className="row">
<div className="col col--6">

### Exemple : tarif unique

</div>
<div className="col col--6">

### Exemple : double tarif

Les horaires du tarif se définissent dans les actions Si :

[Définir les plages tarifaires](/konfiguration/wenndann-aktionen/tarifzeiten-definieren)

</div>
</div>


<div className="row">
<div className="col col--6">

![Définir les tarifs d'électricité – Figure 4](/img/konfiguration-billing-stromtarife-definieren/04.png)

Exemple de tarif unique avec la méthode forfaitaire à 80% :

Créez maintenant un tarif réseau avec le prix indiqué :

- Tarif réseau 2026 : 0.19707 CHF / kWh

![Définir les tarifs d'électricité – Figure 5](/img/konfiguration-billing-stromtarife-definieren/05.png)

</div>
<div className="col col--6">

![Définir les tarifs d'électricité – Figure 6](/img/konfiguration-billing-stromtarife-definieren/06.png)

Exemple de double tarif avec la méthode forfaitaire à 80% :

Créez maintenant deux tarifs réseau avec les prix indiqués :

- Tarif réseau HP 2026 : 0.22409 CHF / kWh

- Tarif réseau HC 2026 : 0.17007 CHF / kWh

Pour les doubles tarifs, les horaires doivent être créés au préalable au moyen d'actions [SI/ALORS](/konfiguration/wenndann-aktionen). Ces actions peuvent ensuite être liées à la « Condition supplémentaire » (Zusätzliche Bedingung) afin de piloter la validité au cours de la semaine.

![Définir les tarifs d'électricité – Figure 7](/img/konfiguration-billing-stromtarife-definieren/07.png)

![Définir les tarifs d'électricité – Figure 8](/img/konfiguration-billing-stromtarife-definieren/08.png)

</div>
</div>

**Créez maintenant le tarif solaire correspondant**

**Remarque :**
Il existe différents tarifs solaires et tarifs de batterie, avec des capacités et des conditions préalables différentes.

De manière générale, le **tarif solaire vRCP (Solartarif vZEV)** est le choix le meilleur et le plus universel.

Ce qu'il ne permet pas, c'est de définir des tarifs différents pour la batterie et l'énergie solaire. Pour cela, il faut utiliser le tarif alternatif.

Vous trouverez les détails plus bas, dans la section « Tous les détails ».

Dans cet exemple, le tarif solaire vRCP est utilisé.

Mesures :

Tous les tarifs solaires nécessitent des points de mesure pertinents qui doivent être liés.

Option la plus simple : 

- Champ « Compteur solaire » (Solarzähler) : sélectionnez tous les compteurs de production (solaire et batterie).

- Champ « Compteur de bilan » (Bilanzzähler) : sélectionnez les compteurs de bilan (1 immeuble : compteur de raccordement de l'immeuble, site : compteur du site ou plusieurs compteurs de raccordement d'immeuble)


Option alternative : 

- Champ « Compteur solaire » (Solarzähler) : sélectionnez tous les compteurs de production (solaire et batterie).

- Champ « Compteur de bilan » (Bilanzzähler) : sélectionnez tous les compteurs de consommation et compteurs de production.


<div className="row">
<div className="col col--6">

**Tarif solaire unique**

![Définir les tarifs d'électricité – Figure 9](/img/konfiguration-billing-stromtarife-definieren/09.png)

</div>
<div className="col col--6">

**Double tarif solaire**

![Définir les tarifs d'électricité – Figure 10](/img/konfiguration-billing-stromtarife-definieren/10.png)

![Définir les tarifs d'électricité – Figure 11](/img/konfiguration-billing-stromtarife-definieren/11.png)

</div>
</div>

### Lancer le recalcul des tarifs d'électricité

Si les tarifs virtuels sont utilisés, il faut cliquer sur Recalculer (Neu berechnen) à la fin de la configuration (ainsi que lors de modifications ultérieures de la configuration), de préférence à partir du 1.1.2018. Toutes les valeurs existantes sont ainsi recalculées.

Avant de pouvoir créer une facture, il faut attendre que la dernière valeur calculée soit sur « Aujourd'hui » (Heute) et qu'aucun message d'erreur n'apparaisse.

Les messages d'erreur dus à un problème de configuration s'affichent en général en l'espace d'une minute. Il vaut donc la peine de cliquer sur « Recalculer » (Neu berechnen) et d'attendre un instant pour voir si un message d'erreur apparaît ou non.

Conseil : en cas de modification des prix ou des locataires (adresses, date d'emménagement ou de départ), un recalcul n'est pas nécessaire ; dans tous les autres cas, un recalcul est toujours nécessaire.

![Définir les tarifs d'électricité – Figure 12](/img/konfiguration-billing-stromtarife-definieren/12.png)

### Saisir le tarif de puissance

![Définir les tarifs d'électricité – Figure 13](/img/konfiguration-billing-stromtarife-definieren/13.png)

Les tarifs de pointe permettent de couvrir des modèles d'électricité étendus ou nouveaux proposés par les fournisseurs d'énergie. 

Sur la fiche tarifaire, ce tarif est reconnaissable à son unité. Il est généralement indiqué sous la forme, p. ex., 1.50.- / kW / mois

Dans notre exemple, nous saisissons le prix calculé.

Les coûts de puissance de pointe peuvent être saisis selon l'une des deux méthodes suivantes :

- Mesure de la consommation : automatiquement, par votre propre mesure de bilan

- Saisie des coûts : saisie ultérieure des coûts par mois, après réception de la facture


Durée de validité :
La durée de validité d'un tarif de pointe est limitée à 1 an ; celui-ci peut être créé plusieurs fois pour plusieurs années.

Les tarifs de pointe se basent soit sur les coûts mensuels effectifs (facture du fournisseur d'énergie), soit dépendent du tarif enregistré et de la mesure active du point de mesure principal.

![Définir les tarifs d'électricité – Figure 14](/img/konfiguration-billing-stromtarife-definieren/14.png)

### Saisir la taxe de base à 80% (si la méthode à 80% avec taxe de base a été choisie)

Dans cet exemple, nous utilisons la méthode à 80% avec taxe de base. Ces coûts doivent donc encore être saisis sous « Divers » (Sonstiges)

![Définir les tarifs d'électricité – Figure 15](/img/konfiguration-billing-stromtarife-definieren/15.png)

Les coûts de la taxe de base s'appliquent à toutes les unités de décompte ; elle peut donc être enregistrée globalement dans les tarifs pour l'année 2026.

![Définir les tarifs d'électricité – Figure 16](/img/konfiguration-billing-stromtarife-definieren/16.png)

## Tous les détails sur les tarifs et les fonctions

À partir d'ici, la page est un ouvrage de référence : les sections sont dépliables, afin que vous n'ouvriez que ce dont vous avez besoin.

### Configuration des tarifs virtuels (tarifs réseau, solaires et de batterie)

Les tarifs virtuels permettent de définir soi-même un modèle tarifaire dynamique pour la facturation de l'énergie. Cela peut servir, p. ex., dans un regroupement dans le cadre de la consommation propre (RCP ou électricité pour les locataires), à distinguer si un locataire soutire de l'électricité d'une installation solaire ou du réseau. 

Veuillez noter que tous les tarifs normaux pour l'électricité doivent être supprimés.

Sous Tarifs virtuels (Virtuelle Tarife), vous voyez tous les tarifs virtuels déjà saisis. Cliquez sur Ajouter (Hinzufügen) et saisissez maintenant tous les tarifs virtuels.

Nom (Name) : le nom du tarif est également affiché à l'utilisateur (locataire).

Type de tarif (Tarif Type) 

- Tarif solaire vRCP (nouveau) (Solartarif vZEV) :
    Il permet de créer un tarif solaire global dans un RCP ou un vRCP.
    L'énergie solaire est répartie uniformément entre tous les consommateurs et se base sur la somme des bilans des immeubles (RCP) et la somme des productions (compteurs solaires et/ou compteurs de batterie). Avec ce tarif, il n'est pas nécessaire de mesurer 100% des charges si un compteur de raccordement de l'immeuble est physiquement présent. Les compteurs totalisateurs virtuels ne sont plus nécessaires avec ce tarif.

- Tarif solaire (legacy) (Solartarif) :
    Il permet de facturer l'énergie d'une installation solaire au sein d'un RCP.
    Il permet de réaliser des RCP avec ou sans compteur de bilan (GRD). Le tarif nécessite un compteur totalisateur virtuel de toutes les charges pertinentes (mesure à 100%).

- Tarif de batterie (legacy) (Batterietarif) :
    Il permet de répartir l'énergie d'une batterie couplée en AC au sein d'un RCP. Ce tarif est uniquement compatible avec le tarif solaire (legacy). Le tarif nécessite un compteur totalisateur virtuel de toutes les charges pertinentes (mesure à 100%).

- Tarif réseau (tarif normal ou tarif dynamique) (Netztarif) :
    Il permet de facturer l'électricité du réseau. Si nécessaire, il peut en outre être réparti en heures pleines et heures creuses ou de manière dynamique.

- Condition supplémentaire (Zusätzliche Bedingung)
    Une condition supplémentaire vous permet de définir quand ce tarif est valable. Il peut s'agir d'une période (p. ex. pour les heures pleines/heures creuses) ou de toute autre condition. La condition doit avoir été définie au préalable en tant qu'[action si/alors](/konfiguration/wenndann-aktionen).


Généralités sur les tarifs

Pour chaque tarif, il est possible d'enregistrer un prix / unité de consommation et une validité.

Prix / kWh (Preis / kWh) : le prix pour ce tarif

Valable du (Gültig von) : la date à partir de laquelle ce tarif doit être valable. Voir la remarque.

Valable jusqu'au (Gültig bis) : la date jusqu'à laquelle ce tarif doit être valable. Voir la remarque.

Remarques : 

- Nous recommandons de définir la validité du 1.1.2000 au 31.12.2099. Cette manière de procéder suppose que les factures soient envoyées selon la même périodicité que celles du fournisseur d'énergie local. Dans ce cas, le prix peut être fixé avant la création des factures. Si seul le prix est modifié dans smart-me Billing, il n'est pas nécessaire d'actionner le bouton « Recalculer » (neu rechnen). Pour toutes les autres adaptations, le recalcul est en revanche nécessaire.

- Une fois que vous avez défini tous les tarifs, vous devez cliquer sur « Recalculer » (Neu berechnen). Tous les tarifs virtuels sont alors calculés et activés. Cette opération peut prendre quelques heures.

- Si une ou plusieurs conditions sont enregistrées, l'ensemble des tarifs doit couvrir les 24 heures de la journée. Si un tarif normal sans conditions est enregistré, il prend automatiquement en charge toutes les quantités d'énergie non attribuables et couvre ainsi les 24 heures. Sinon, il faut veiller à ce que les horaires des conditions soient correctement configurés (voir l'exemple ci-dessus).


![Définir les tarifs d'électricité – Figure 17](/img/konfiguration-billing-stromtarife-definieren/17.png)

<Video src="7iLDy1YZDyY" title="Vidéo YouTube, Tarifs virtuels" />

<details id="netztarif">
<summary>Tarif réseau</summary>

Le tarif réseau peut être saisi sous forme des tarifs suivants :

- Tarif unique (statique ou dynamique)

- Double tarif

- Multitarif




Tarif unique (statique et dynamique)

Le tarif unique peut être créé soit de manière statique (tarif fixe), soit de manière dynamique.

Tarif fixe

Le tarif fixe applique le prix défini / kWh d'électricité du réseau.



Tarif dynamique

Le tarif dynamique, quant à lui, fait appel à une API externe et interroge le fournisseur disponible pour chaque heure sur le prix actuellement valable.

Le prix est ensuite appliqué heure par heure.

Veuillez noter que les prix dynamiques ne transmettent pas tous les coûts pertinents et que des saisies supplémentaires doivent être effectuées.

- Taxes supplémentaires telles que les redevances de concession de la commune
    (à saisir comme prix fixe supplémentaire)

- Taxes de raccordement mensuelles (section Divers (Sonstiges))


Le calcul des factures avec un tarif dynamique dure sensiblement plus longtemps qu'avec les autres méthodes (transfert de données et application)



Double tarif et multitarifs

Un tarif (tarif réseau) est créé pour chaque tarif différent. Ceux-ci sont ensuite associés à des horaires à l'aide des conditions.

Les horaires sont définis via les actions [SI/ALORS](/konfiguration/wenndann-aktionen).



![Définir les tarifs d'électricité – Figure 18](/img/konfiguration-billing-stromtarife-definieren/18.png)

</details>

<details id="solartarif-vzev-konfigurieren">
<summary>Configurer le tarif solaire vRCP</summary>

Le tarif solaire vRCP permet de réaliser des solutions RCP et vRCP. 

La configuration du tarif solaire vRCP calcule l'excédent effectif d'un RCP virtuel et le soutirage effectif du réseau sur la base de plusieurs compteurs de production solaire et compteurs de raccordement d'immeuble. 

Le calcul tient compte des excédents individuels d'un immeuble et, en même temps, de la demande d'autres immeubles pour cet excédent.

S'il existe un besoin, l'excédent est mis à la disposition de l'immeuble voisin. S'il n'y en a pas, l'excédent est identifié comme injection dans le réseau.



La solution prend en charge les réalisations suivantes :

- Réalisation d'un
    \- RCP avec compteur de bilan et solaire (bilan + production)
    \- RCP avec bilan et consommation totale (consommation + bilan)
    \- RCP avec solaire et consommation totale (production + consommation)

- vRCP : plusieurs RCP smart-me avec compteurs de raccordement d'immeuble

- vRCP : combinaison de RCP smart-me avec des bâtiments comportant uniquement des consommateurs

- vRCP : combinaison de RCP smart-me avec des maisons individuelles équipées d'installations solaires 

- vRCP : plusieurs RCP smart-me en combinaison avec d'anciens modèles pratiques GRD


Remarque :
Avec ce système tarifaire, la batterie ne peut pas être tarifée séparément.

![Définir les tarifs d'électricité – Figure 19](/img/konfiguration-billing-stromtarife-definieren/19.png)

Tarifer un RCP

- Compteur de raccordement de l'immeuble 

- Mesure de la production (PV + batterie)


![Définir les tarifs d'électricité – Figure 20](/img/konfiguration-billing-stromtarife-definieren/20.png)

Tarifer un RCP sans compteur de bilan

- Mesure de la production (en tant que production et bilan)

- Tous les consommateurs (100%) 


![Définir les tarifs d'électricité – Figure 21](/img/konfiguration-billing-stromtarife-definieren/21.png)

Légende 

Le point de couleur indique de quelle manière le compteur concerné doit être enregistré dans le tarif

![Définir les tarifs d'électricité – Figure 22](/img/konfiguration-billing-stromtarife-definieren/22.png)

Tarifer un vRCP étendu avec différentes combinaisons de schémas de mesure

![Définir les tarifs d'électricité – Figure 23](/img/konfiguration-billing-stromtarife-definieren/23.png)

Tarifer des maisons individuelles en rangée en tant que vRCP

![Définir les tarifs d'électricité – Figure 24](/img/konfiguration-billing-stromtarife-definieren/24.png)

</details>

<details id="solar-und-batterietarif-konfigurieren">
<summary>Configurer le tarif solaire et le tarif de batterie</summary>

Les tarifs solaires et tarifs de batterie de la série legacy permettent de réaliser un RCP avec ou sans compteur de bilan.

L'utilisation de ce groupe de tarification permet ce qui suit :

- RCP avec ou sans compteur de bilan

- Tarification différente pour la batterie et l'électricité solaire


Conditions préalables à l'utilisation :

- Application d'un schéma de mesure à 100% ; tous les consommateurs mesurés doivent correspondre à 100% de la charge.

- Nécessite un compteur totalisateur virtuel de toutes les charges.


Compteur solaire ou de batterie (Solar- oder Batteriezähler)
Pour le tarif solaire et le tarif de batterie, vous devez indiquer le compteur qui mesure la batterie ou l'installation solaire. 

Consommation totale (Gesamtverbrauch)
Pour le tarif solaire et le tarif de batterie, vous devez indiquer un compteur qui mesure tous les consommateurs entre lesquels cette énergie doit être répartie. Il s'agit le plus souvent d'un compteur virtuel qui additionne tous les consommateurs (attention, les compteurs virtuels nécessitent alors une licence supplémentaire).

Compteur de bilan (Bilanzzähler)
Pour le tarif solaire et le tarif de batterie, un compteur de bilan peut être indiqué en option. Si le compteur de bilan est indiqué, l'énergie injectée dans le réseau est prise en compte dans le calcul du tarif solaire. Cela signifie que, par tranche de 15 minutes, seule l'énergie solaire effectivement consommée dans le bâtiment est répartie (énergie disponible = production PV - injection réseau).

Attention :
En l'absence de compteur de bilan physique, des écarts de l'ordre de 10-15% dans l'attribution des tarifs ne sont pas inhabituels.

Compteurs totalisateurs virtuels

- Le compteur totalisateur virtuel (consommation totale) est nécessaire pour constituer la référence servant à l'attribution des tarifs. Il est formé à partir de tous les compteurs de charge et est payant (1x licence Professional)

    La somme des compteurs doit représenter exactement 100% de la charge. Si vous avez monté des compteurs en série, seul le compteur le plus proche de la sous-distribution / du raccordement de l'immeuble est pertinent.
    Les compteurs solaires, les compteurs de batterie et les compteurs de raccordement d'immeuble doivent être exclus.

- Si le système comporte plusieurs installations solaires qui ne peuvent pas être mesurées ensemble, une licence supplémentaire est nécessaire pour la production totale.

    Plus d'informations : [Compteurs virtuels](/konfiguration/virtuelle-zaehler)


![Définir les tarifs d'électricité – Figure 25](/img/konfiguration-billing-stromtarife-definieren/17.png)

Tarifer un RCP avec les tarifs legacy (1 immeuble)

![Définir les tarifs d'électricité – Figure 26](/img/konfiguration-billing-stromtarife-definieren/26.png)

![Définir les tarifs d'électricité – Figure 27](/img/konfiguration-billing-stromtarife-definieren/27.png)

Tarifer un RCP avec les tarifs legacy (plusieurs immeubles)

![Définir les tarifs d'électricité – Figure 28](/img/konfiguration-billing-stromtarife-definieren/28.png)

![Définir les tarifs d'électricité – Figure 29](/img/konfiguration-billing-stromtarife-definieren/29.png)

</details>

### Tarifs de pointe

Les tarifs de pointe permettent de couvrir des modèles d'électricité étendus ou nouveaux proposés par les fournisseurs d'énergie. 

- Double tarif pour la consommation de base + puissance de pointe
    (tarifs virtuels en combinaison avec le tarif de pointe)

- Tarif unique pour la consommation de base + puissance de pointe
    (tarifs virtuels en combinaison avec le tarif de pointe)

- Tarif de pointe uniquement, sans tarifs de base


Durée de validité :
La durée de validité d'un tarif de pointe est limitée à 1 an ; celui-ci peut être créé plusieurs fois pour plusieurs années.

Les tarifs de pointe se basent soit sur les coûts mensuels effectifs (facture du fournisseur d'énergie), soit dépendent du tarif enregistré et de la mesure active du point de mesure principal.

![Définir les tarifs d'électricité – Figure 30](/img/konfiguration-billing-stromtarife-definieren/30.png)

Exemple d'un tarif d'électricité saisi sur la base des coûts (saisie des coûts)

Fonctionnement général :

Lors de la création des factures, les coûts du tarif de pointe saisis, ou les coûts calculés automatiquement sur la base de la mesure et du tarif enregistré, sont répartis entre les consommateurs selon l'intervalle de calcul choisi. 

La base est la pointe de courant (soutirage du réseau uniquement) causée par chaque consommateur individuel durant la période de décompte et dans l'intervalle de calcul choisi.

Les pointes des consommateurs ne doivent pas nécessairement survenir simultanément. Exemple : l'appartement A présente une pointe de 6 kW, l'appartement B une pointe de 4 kW. A supporte 60% des coûts, B 40%.

![Définir les tarifs d'électricité – Figure 31](/img/konfiguration-billing-stromtarife-definieren/31.png)

<details id="spitzentarife-ohne-aktive-hauptmessung">
<summary>Tarifs de pointe sans mesure principale active (saisie manuelle des coûts)</summary>

Convient à tous les systèmes qui ne possèdent pas de mesure de référence. 

![Définir les tarifs d'électricité – Figure 32](/img/konfiguration-billing-stromtarife-definieren/32.png)

![Définir les tarifs d'électricité – Figure 33](/img/konfiguration-billing-stromtarife-definieren/33.png)

</details>

<details id="spitzentarife-mit-aktiver-hauptmessung">
<summary>Tarifs de pointe avec mesure principale active (calcul automatique des coûts)</summary>

Convient à tous les systèmes qui possèdent une mesure de bilan directe.

![Définir les tarifs d'électricité – Figure 34](/img/konfiguration-billing-stromtarife-definieren/34.png)

</details>

## FAQ

La configuration diffère selon le modèle tarifaire de votre fournisseur d'énergie. Dépliez la structure qui correspond à votre cas.

<details id="einheitstarif-ohne-solar">
<summary>Tarif unique sans solaire</summary>

- Dans ce cas, nous recommandons de ne pas utiliser de tarifs virtuels. Les tarifs d'électricité (tous) sont plus efficaces dans ce cas. Il est possible à tout moment de passer des tarifs d'électricité aux tarifs virtuels.


Logique : les relevés des compteurs sont interrogés et utilisés pour le Billing. Aucun calcul n'est nécessaire.

</details>

<details id="einheitstarif-mit-solar">
<summary>Tarif unique avec solaire</summary>

- Électricité solaire, tarif unique : définir un tarif solaire sans action Si

- Électricité du réseau, tarif unique : définir un tarif normal sans action Si


Logique : l'électricité solaire disponible est répartie en premier. S'il n'y en a pas assez ou pas du tout, le tarif normal est utilisé.

</details>

<details id="hoch-und-niedertarif-netzstrom-einheitstarif-solar">
<summary>Heures pleines et heures creuses pour l'électricité du réseau et tarif unique pour l'électricité solaire</summary>

- Électricité solaire, tarif unique : définir un tarif solaire sans action Si

- Électricité du réseau, heures pleines : définir un tarif normal avec action Si

    - Exemple : lu à ve 7h00 à 22h00 ou sa 7h00 à 13h00 

- Électricité du réseau, heures creuses : définir un tarif normal sans action Si


Logique : l'électricité solaire disponible est répartie en premier. S'il n'y en a pas assez ou pas du tout, le tarif normal qui remplit une condition est utilisé. Enfin, le tarif sans condition est utilisé pour le reste de l'électricité.

</details>

<details id="hoch-und-niedertarif-netz-und-solarstrom">
<summary>Heures pleines et heures creuses pour l'électricité du réseau et l'électricité solaire</summary>

- Électricité solaire, heures pleines : définir un tarif solaire avec action Si

    - Exemple : lu à ve 7h00 à 22h00 ou sa 7h00 à 13h00 

- Électricité solaire, heures creuses : définir un tarif solaire avec action Si

    - Exemple : lu à ve 22h00 à 7h00 ou sa 13h00 à 7h00 ou di 0h00 à 0h00

- Électricité du réseau, heures pleines : définir un tarif normal avec action Si

    - Utiliser la même action Si que pour l'électricité solaire, heures pleines 

- Électricité du réseau, heures creuses : définir un tarif normal avec action Si

    - Utiliser la même action Si que pour l'électricité solaire, heures creuses 


Logique : l'électricité solaire disponible dont la condition est valable est utilisée en premier. S'il n'y en a pas assez ou pas du tout, le tarif normal dont la condition est valable est utilisé. Dans ce cas d'application, il est important que 24h/jour soient couvertes par une condition Si.

</details>

<details id="sommer-winter-netzstrom-einheitstarif-solar">
<summary>Été et hiver avec heures pleines et heures creuses pour l'électricité du réseau et tarif unique pour l'électricité solaire</summary>

- Électricité solaire, tarif unique : définir un tarif solaire sans action Si

- Électricité du réseau, heures pleines été : définir un tarif normal avec action Si

    - Exemple : période Chaque jour (Zeitspanne Jeden Tag) : lu à di 7h00 à 22h00 et période Chaque année (Zeitspanne Jedes Jahr) du 1 / 04 / 00:00 au 1 / 10 / 00:00.

- Électricité du réseau, heures creuses été : définir un tarif normal avec action Si

    - Exemple : période Chaque jour (Zeitspanne Jeden Tag) : lu à di 22h00 à 07h00 et période Chaque année (Zeitspanne Jedes Jahr) du 1 / 04 / 00:00 au 1 / 10 / 00:00.

- Électricité du réseau, heures pleines hiver : définir un tarif normal avec action Si

    - Exemple : période Chaque jour (Zeitspanne Jeden Tag) : lu à di 7h00 à 22h00 et période Chaque année (Zeitspanne Jedes Jahr) du 1 / 10 / 00:00 au 1 / 4 / 00:00.

- Électricité du réseau, heures creuses hiver : définir un tarif normal avec action Si

    - Exemple : période Chaque jour (Zeitspanne Jeden Tag) : lu à di 22h00 à 07h00 et période Chaque année (Zeitspanne Jedes Jahr) du 1 / 10 / 00:00 au 1 / 4 / 00:00.


Logique : l'électricité solaire disponible est utilisée en premier. S'il n'y en a pas assez ou pas du tout, le tarif normal dont la condition est valable est utilisé. Dans ce cas d'application, il est important que 24h/jour soient couvertes par une condition Si.

</details>

<details id="sommer-winter-mit-mittagsniedertarif-im-winter">
<summary>Été et hiver avec heures pleines et heures creuses pour l'électricité du réseau et tarif unique pour l'électricité solaire et heures creuses à midi uniquement en été (p. ex. EWS/EBS)</summary>

Exemple

- Électricité du réseau et solaire, heures creuses hiver 

    - Exemple : hiver HC 22h00 à 07h00 entre le 1.10 et le 1.4.

    - Action si/alors avec liaison ET (UND)

        - Période Chaque jour (Zeitspanne Jeden Tag) : lu à di 22h00 à 07h00 

        - Période Chaque année (Zeitspanne Jedes Jahr) du 1 / 10 / 00:00 au 1 / 04 / 00:00.

- Électricité du réseau et solaire, heures pleines hiver 

    - Exemple : hiver HP 07h00 à 22h00 entre le 1.10 et le 1.4.

    - Action si/alors avec liaison ET (UND)

        - Période Chaque jour (Zeitspanne Jeden Tag) : lu à di 7h00 à 22h00 

        - Période Chaque année (Zeitspanne Jedes Jahr) du 1 / 10 / 00:00 au 1 / 04 / 00:00.

- Électricité du réseau et solaire, heures creuses été

    - Exemple : été HC 00h00 à 06h00 et 12h00 à 15h00 entre le 1.4 et le 1.10

    - Action si/alors avec liaison ET (UND)

        - Période Chaque jour (Zeitspanne Jeden Tag) : lu à di 12h00 à 06h00 

        - Période Chaque jour (Zeitspanne Jeden Tag) : lu à di 00h00 à 15h00 

        - Période Chaque année (Zeitspanne Jedes Jahr) du 1 / 4 / 00:00 au 1 / 10 / 00:00.

- Électricité du réseau et solaire, heures pleines été 

    - Exemple : été HP 06h00 à 12h00 et 15h00 à 00h00 entre le 1.4 et le 1.10

    - Action si/alors avec liaison ET (UND)

        - Période Chaque jour (Zeitspanne Jeden Tag) : lu à di 06h00 à 00h00 

        - Période Chaque jour (Zeitspanne Jeden Tag) : lu à di 15h00 à 12h00 

        - Période Chaque année (Zeitspanne Jedes Jahr) du 1 / 4 / 00:00 au 1 / 10 / 00:00.


Logique : l'électricité solaire disponible est utilisée en premier. S'il n'y en a pas assez ou pas du tout, le tarif normal dont la condition est valable est utilisé. Dans ce cas d'application, il est important que 24h/jour soient couvertes par une condition Si.

</details>

<details id="sommer-winter-tagsueber-wechselnd-energie-uri">
<summary>Été et hiver avec heures pleines et heures creuses pour l'électricité du réseau et l'électricité solaire, heures creuses en journée en été et heures pleines en hiver (p. ex. Energie Uri à partir du 1.10.2025)</summary>

Description : il faut ici procéder en deux étapes. 1x avec les actions si/alors et 1x avec les périodes dans les tarifs virtuels

Premièrement, les actions Si doivent être définies.

- Électricité du réseau et solaire, été HC

    - Exemple : été HC lu à ve 06h00 à 22h00 lu à ve et sa et di toujours

    - Nom : Uri été HC

    - Action si/alors avec liaison OU (ODER)

        - Période lu à ve : 6h00 à 22h00 

        - Période sa et di : 00h00 à 00h00




- Électricité du réseau et solaire, été HP

    - Exemple : été HP lu à ve 22h00 à 06h00

    - Nom : Uri été HP

    - Action si/alors

        - Période lu à ve : 22h00 à 06h00 




- Électricité du réseau et solaire, hiver HC

    - Exemple : hiver HC lu à ve 22h00 à 06h00 lu à ve et sa et di toujours

    - Nom : Uri hiver HC

    - Action si/alors avec liaison OU (ODER)

        - Période lu à ve : 22h00 à 06h00 

        - Période sa et di : 00h00 à 00h00




- Électricité du réseau et solaire, hiver HP

    - Exemple : hiver HP lu à ve 06h00 à 22h00

    - Nom : Uri hiver HP

    - Action si/alors avec liaison OU (ODER)

        - Période lu à ve : 06h00 à 22h00 


Ensuite, les prix par période doivent être définis.

Les périodes ou durées doivent être enregistrées dans ce cas. Avec ce modèle tarifaire, une combinaison d'actions si/alors et de périodes est nécessaire.

- Nom : Uri été HP réseau

    - Type : tarif réseau (Netztarif)

    - Durée (Dauer) : 1.4.2026 au 30.9.2026

    - Condition supplémentaire (Zusätzliche Bedingung) : Uri été HP

- Nom : Uri été HP solaire


- Type : tarif solaire, vRCP inclus (Solartarif inkl. vZEV) 

- Durée (Dauer) : 1.4.2026 au 30.9.2026

- Condition supplémentaire (Zusätzliche Bedingung) : Uri été HP


- Nom : Uri été HC réseau

    - Type : tarif réseau (Netztarif)

    - Durée (Dauer) : 1.4.2026 au 30.9.2026

    - Condition supplémentaire (Zusätzliche Bedingung) : Uri été HC

- Nom : Uri été HC solaire

    - Type : tarif solaire, vRCP inclus (bilan/productions) (Solartarif inkl. vZEV (Bilanz/Produktionen))

    - Durée (Dauer) : 1.4.2026 au 30.9.2026

    - Condition supplémentaire (Zusätzliche Bedingung) : Uri été HC

- Nom : Uri hiver HP réseau

    - Type : tarif réseau (Netztarif)

    - Durée (Dauer) : 1.10.2025 au 31.3.2026

    - Condition supplémentaire (Zusätzliche Bedingung) : Uri hiver HP 

- Nom : Uri hiver HP solaire

    - Type : tarif solaire, vRCP inclus (bilan/productions) (Solartarif inkl. vZEV (Bilanz/Produktionen))

    - Durée (Dauer) : 1.10.2025 au 31.3.2026

    - Condition supplémentaire (Zusätzliche Bedingung) : Uri hiver HP

- Nom : Uri hiver HC réseau

    - Type : tarif réseau (Netztarif)

    - Durée (Dauer) : 1.10.2025 au 31.3.2026

    - Condition supplémentaire (Zusätzliche Bedingung) : Uri hiver HC

- Nom : Uri hiver HC solaire

    - Type : tarif solaire, vRCP inclus (bilan/productions) (Solartarif inkl. vZEV (Bilanz/Produktionen))

    - Durée (Dauer) : 1.10.2025 au 31.3.2026

    - Condition supplémentaire (Zusätzliche Bedingung) : Uri hiver HC 


<Embed src="https://drive.google.com/file/d/1qFuisQkiLisSbWTh8Avhrf7gIXOfxjjn/preview" aspect="1.350" title="Drive, Wiki Tarife Enerige Uri Tarife 2026.mp4" />

Wiki Tarife Enerige Uri Tarife 2026.mp4

</details>

## Systèmes à tarif réseau uniquement (solution avec signal externe)

Tarifs d'électricité (pris en charge uniquement si la fonction DIFEE n'est pas utilisée)

Pour accéder aux paramètres des tarifs d'électricité, cliquez à gauche sur l'immeuble et faites défiler jusqu'à la fenêtre verte Tarifs électricité (Tarife Elektrizität). Les deux tarifs T1 et T2 y sont affichés. Sélectionnez l'un des tarifs et cliquez sur Éditer (Editieren) pour modifier ses propriétés (p. ex. nom, prix, etc.)

Pour pouvoir travailler avec les tarifs d'électricité, le signal tarifaire du fournisseur d'électricité doit être raccordé à l'entrée tarifaire des compteurs correspondants.

![Définir les tarifs d'électricité – Figure 35](/img/konfiguration-billing-stromtarife-definieren/35.png)
