---
title: 'Configuration de la gestion de la charge multiniveau'
slug: '/konfiguration/multilevel-lastmanagement/mlm-konfigurieren'
description: 'Configurer la gestion de la charge multiniveau (MLM) en six étapes, l''activer et configurer le délestage.'
sidebar_label: 'Configuration de la gestion de la charge multiniveau'
---
<Menueweg>Automation → Gestion de charge</Menueweg>

Ces instructions vous permettent de configurer une gestion de la charge multiniveau (MLM) en six étapes. Le fonctionnement du MLM est décrit à la page [Gestion de la charge multiniveau : théorie](/konfiguration/multilevel-lastmanagement).

## Conditions préalables

Vérifiez ces points avant de commencer. Si l'un d'eux n'est pas rempli, le MLM ne peut pas être activé ou fonctionne de manière incorrecte.

- Chaque Pico dispose du firmware 0.0.25 ou supérieur : [Mise à jour du firmware](/konfiguration/firmware-update)
- Chaque Pico appartient à un groupe de charge : [Créer un groupe de charge](/konfiguration/inbetriebnahme/pico-konfiguration#gestion-de-la-charge-statique-groupe-de-bornes)
- Chaque groupe de charge est réglé sur « Courant max. (par groupe) » ("Max. Strom (pro Gruppe)") en cas de perte de connexion. Vous trouverez ce réglage dans la configuration de la Pico sous « Gestion de la charge (niveau 1) » ("Lastmanagement (Level 1)").
- Toutes les régulations si/alors impliquant des Pico sont supprimées. Sinon, elles envoient des commandes qui contredisent le MLM.
- Un [Telstar 80A](/produkte/telstar-80a), un [Telstar CT](/produkte/telstar-ct) ou un [Nimbus 100A](/produkte/nimbus-100a) est installé comme compteur de référence.
- Toutes les Pico et tous les compteurs de référence sont en ligne.

![Groupe de charge d'une Pico avec l'action « Courant max. (par groupe) » ("Max. Strom (pro Gruppe)") en cas de perte de connexion](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/06.png)

Préparez également les valeurs de protection en ampères par phase : pour le raccordement de l'immeuble ou du site, pour chaque départ et pour chaque groupe de charge.

## Configurer le MLM

### Étape 1 : ouvrir la gestion de la charge

Dans le portail, ouvrez « Automation » ("Automation"), puis « Gestion de charge » ("Lastmanagement").

### Étape 2 : configurer le tronc

Le tronc correspond au raccordement de l'immeuble ou du site.

1. Sélectionnez le tronc. La configuration de la branche s'ouvre.
2. Saisissez un nom. Sans nom, le MLM ne peut pas être enregistré.
3. Sous « Définir la limite de courant de la branche » ("Ast Stromlimit setzen"), saisissez la protection en ampères par phase.
4. À l'aide du tableau, décidez si vous activez « Charges non mesurées présentes » ("Nicht gemessene Lasten vorhanden").
5. Si vous avez activé l'option, sélectionnez le compteur de référence qui mesure à cet endroit.

| Qu'est-ce qui est raccordé à cet endroit ? | Charges non mesurées |
| --- | --- |
| Appartements, pompe à chaleur, éclairage, installation solaire ou batterie sans branche propre | activer et sélectionner le compteur de référence |
| uniquement des groupes de charge ou des branches avec leur propre compteur de référence | laisser désactivé |

![Configuration de la branche avec nom, limite de courant, optimisation du courant solaire et compteur de référence](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/16.png)

### Étape 3 : ajouter des branches

Créez une branche pour chaque départ disposant de sa propre protection, par exemple pour le départ e-mobilité. Si les groupes de charge sont raccordés directement au raccordement de l'immeuble, sautez cette étape.

1. Sélectionnez le tronc ou la branche d'où part la dérivation.
2. Cliquez sur « Ajouter une branche » ("Ast hinzufügen").
3. Réglez le nom, la limite de courant et « Charges non mesurées présentes » ("Nicht gemessene Lasten vorhanden") comme à l'étape 2.

![Arborescence de la gestion de la charge avec le bouton permettant d'ajouter une branche](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/04.png)

### Étape 4 : attribuer les groupes de charge

À droite, sous « Groupes non attribués » ("Nicht zugewiesene Gruppen"), vous voyez tous les groupes de charge encore libres. Faites glisser chaque groupe de charge par glisser-déposer sur la branche à laquelle il est raccordé.

Si un groupe de charge manque dans la liste, vérifiez son réglage en cas de perte de connexion. Il doit être réglé sur « Courant max. (par groupe) » ("Max. Strom (pro Gruppe)").

![Liste des groupes de charge non attribués](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/05.png)

### Étape 5 : régler le courant de charge et l'optimisation solaire

Sélectionnez un groupe de charge. Dans la configuration du groupe, sous « Courant de charge minimal horaire » ("Zeitlicher Minimaler Ladestrom"), réglez pour chaque heure le courant maximal que le groupe de charge soutire du réseau.

**Sans optimisation solaire :** réglez toutes les heures sur la valeur de protection du groupe de charge.

**Avec optimisation solaire :**

1. Activez « Optimisation du courant solaire » ("Solarstrom Optimierung") sur le tronc ou sur les raccordements d'immeuble, mais jamais sur deux niveaux superposés. Sur le tronc, l'ensemble du site partage l'excédent. Sur les raccordements d'immeuble, il reste dans l'immeuble concerné.
2. Réduisez le courant de charge minimal des groupes de charge pour les heures ensoleillées. Si vous le laissez au maximum, les bornes chargent avec le courant du réseau et l'optimisation solaire reste sans effet.

Avec 0 A, les bornes chargent pendant cette heure uniquement avec l'excédent solaire.

![Configuration du groupe avec 15 A le jour et 63 A la nuit](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/08.png)

### Étape 6 : activer et enregistrer

1. Cliquez en haut sur la roue dentée.
2. Réglez le « Mode arborescence » ("Baum-Modus") sur actif.
3. Enregistrez les modifications.

Vos modifications ne sont enregistrées qu'une fois l'activation réussie. Si le mode arborescence n'est pas actif, les groupes de charge ne reçoivent que le courant réglé pour la panne d'Internet.

![Menu de la roue dentée avec le mode arborescence](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/14.png)

## L'activation échoue

Vérifiez ces points dans l'ordre :

1. Toutes les Pico et tous les compteurs de référence sont-ils en ligne ?
2. Chaque groupe de charge est-il réglé sur « Courant max. (par groupe) » ("Max. Strom (pro Gruppe)") en cas de perte de connexion ?
3. Chaque Pico dispose-t-elle du firmware 0.0.25 ou supérieur ?
4. Le tronc et toutes les branches ont-ils un nom ?

Les différents messages sont expliqués à la page [Message d'erreur de la gestion de la charge multiniveau](/stoerungsbehebung/multilevel-lastmanagement-fehlermeldung).

## Configuration du délestage

Vous n'avez besoin de cette partie que si votre fournisseur d'énergie impose un signal de délestage. Le MLM réduit alors la puissance de charge de tous les groupes de charge.

À noter au préalable :

- Un Telstar 80A ou un Telstar CT est nécessaire à proximité du signal. Le Nimbus 100A ne possède pas d'entrée numérique.
- La fonction nécessite une connexion Internet. En cas de panne, la valeur « Courant max. (par groupe) » ("Max. Strom (pro Gruppe)") s'applique.
- Le MLM n'a pas priorité sur les signaux câblés directement sur une Pico.

### Configurer le délestage

1. Câblez le signal sur l'entrée E1 du compteur. S'il y a deux signaux, câblez le second sur E1 d'un deuxième compteur.
2. Dans les réglages du compteur, réglez E1 sur « Entrée numérique » ("Digitaler Eingang") : [Câblage et configuration des entrées du compteur](/schnittstellen/ein-und-ausgaenge)
3. Dans le MLM, cliquez sur la roue dentée et ouvrez le délestage.
4. Activez le délestage et sélectionnez un ou deux compteurs.
5. Réglez l'interprétation du signal.
6. Réglez la réduction en pour cent selon les indications de votre fournisseur d'énergie.
7. Confirmez les réglages et enregistrez le MLM.

<div className="row">
<div className="col col--7 bild--mitte">

![Menu de la roue dentée avec l'entrée pour le délestage](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/12.png)

</div>
<div className="col col--5 bild--mitte">

![Réglages du délestage avec une entrée de compteur et 90 pour cent de réduction](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/13.png)

</div>
</div>

### Interprétation du signal

| En cas de délestage | Réglage |
| --- | --- |
| Le fournisseur d'énergie coupe la tension (230 V → 0 V) | Actif à l'état bas (Low-Aktiv) |
| Le fournisseur d'énergie applique une tension (0 V → 230 V) | Actif à l'état haut (High-Aktiv) |

### Niveaux de réduction

Avec un signal, il existe deux états : aucune réduction ou une réduction de 10 à 100 %.

Avec deux signaux, il existe jusqu'à quatre états. Un exemple :

| Signal actif | Réduction |
| --- | ---: |
| aucun | 0 % |
| uniquement compteur 2 | 10 % |
| uniquement compteur 1 | 50 % |
| les deux | 100 % |

Les deux valeurs intermédiaires peuvent être choisies librement. Si vous attribuez la même valeur aux deux, vous obtenez trois niveaux.

### Valeurs pour le § 14a EnWG en Allemagne

Cette réduction correspond à la puissance minimale garantie de 4200 W par appareil :

| Installation | Réduction |
| --- | ---: |
| 22 kW | 82 % |
| 11 kW | 73 % |

## Modifier, désactiver ou supprimer le MLM

### Déplacer ou supprimer une branche

Vous déplacez les branches et les groupes de charge par glisser-déposer. Si vous supprimez une branche, vous supprimez également toutes les branches situées en dessous. Si vous souhaitez les conserver, faites-les glisser au préalable sur une autre branche.

### Retirer un groupe de charge

Retirez toujours un groupe de charge d'abord du MLM, puis supprimez-le sur les Pico. Dans l'ordre inverse, le MLM devient invalide et vous devez le reconfigurer.

### Désactiver le MLM

Réglez le « Mode arborescence » ("Baum-Modus") sur inactif et enregistrez. Le MLM ne répartit alors plus de courant. Chaque groupe de charge charge avec la valeur réglée pour la panne d'Internet. Vous pouvez réactiver le MLM à tout moment.

### Supprimer le MLM

Cliquez sur la roue dentée et sélectionnez l'entrée permettant de supprimer l'arborescence. Cette action supprime toute l'arborescence et est irréversible.

![Menu de la roue dentée avec l'entrée permettant de supprimer l'arborescence](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/10.png)

## Exemple : immeuble avec installation solaire et garage

Un immeuble avec un raccordement de 100 A dispose d'une installation solaire et d'un départ e-mobilité de 63 A. L'éclairage du garage est également raccordé à ce départ.

<div className="row">
<div className="col col--3 bild--mitte">

![Arborescence avec raccordement de l'immeuble, départ e-mobilité et un groupe de charge](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/17.png)

</div>
<div className="col col--9">

| | Tronc : raccordement de l'immeuble | Branche : départ e-mobilité |
| --- | --- | --- |
| Limite de courant | 100 A | 63 A |
| Optimisation du courant solaire | activée | désactivée |
| Charges non mesurées | activé | activé |
| Raison | Appartements et installation solaire | Éclairage du garage |
| Compteur de référence | Telstar 80A au raccordement de l'immeuble | Telstar 80A au départ |

</div>
</div>

Pour que l'optimisation solaire soit efficace, le courant de charge minimal du groupe de charge est réduit pendant la journée :

| Heure | Courant de charge minimal | Effet |
| --- | ---: | --- |
| 07:00 à 18:00 | 15 A | faible soutirage du réseau, complété par l'excédent solaire |
| 12:00 à 13:00 | 0 A | uniquement l'excédent solaire, lisse la pointe de midi |
| 18:00 à 22:00 | 30 A | environ la moitié de la puissance |
| 22:00 à 07:00 | 63 A | pleine puissance, par exemple pendant les heures creuses |

![Configuration du groupe de charge avec les valeurs horaires du tableau](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/20.png)

## Exemple : site avec trois immeubles

Un site RCP (regroupement dans le cadre de la consommation propre) comprend trois immeubles, chacun avec un parking souterrain. Deux immeubles disposent d'une installation solaire. L'optimisation solaire est placée au niveau du site afin que le troisième immeuble reçoive lui aussi du courant solaire.

![Arborescence avec raccordement du site, trois raccordements d'immeuble, trois départs e-mobilité et sept groupes de charge](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/21.png)

| | Tronc : site | Branche : raccordement de l'immeuble HAK TG1 | Branche : départ e-mobilité TG1 |
| --- | --- | --- | --- |
| Limite de courant | 300 A | 180 A | 63 A |
| Optimisation du courant solaire | activée | désactivée | désactivée |
| Charges non mesurées | désactivé | activé | activé |
| Raison | tous les immeubles sont mesurés | Appartements, chauffage, éclairage, installation solaire | Éclairage du garage et ventilation |
| Compteur de référence | aucun (virtuel) | Compteur au raccordement de l'immeuble | Compteur au départ |

Les immeubles 2 et 3 sont structurés de la même manière.

Le parking souterrain 1 comprend deux groupes de charge avec des priorités différentes :

| | Places visiteurs | Places locataires |
| --- | --- | --- |
| Protection | 63 A | 32 A |
| Objectif | toujours beaucoup de courant, priorité élevée | surtout du courant solaire pendant la journée |
| Courant de charge minimal le jour | 63 A | 16 A |
| Courant de charge minimal de 12:00 à 13:00 | 23 A | 0 A |
| Courant de charge minimal la nuit | 63 A | 32 A |

<div className="row">
<div className="col col--6 bild--mitte">

![Configuration du groupe des places visiteurs](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/29.png)

</div>
<div className="col col--6 bild--mitte">

![Configuration du groupe des places locataires](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/31.png)

</div>
</div>

Les quatre groupes de charge du parking souterrain 3 sont réglés de manière similaire aux places locataires. Chaque groupe de charge peut avoir ses propres valeurs, y compris pour la panne d'Internet.
