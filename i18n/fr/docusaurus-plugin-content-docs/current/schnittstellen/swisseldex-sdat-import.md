---
title: 'Import vRCP-Swisseldex (SDAT)'
slug: '/schnittstellen/swisseldex-sdat-import'
description: 'Importer dans smart-me les valeurs de mesure du gestionnaire de réseau de distribution via Swisseldex (SDAT) pour les RCP, vRCP et CEL.'
sidebar_label: 'Import vRCP-Swisseldex (SDAT)'
---
<Menueweg>Intégrations → Import Swisseldex</Menueweg>

Cette interface est valable pour la Suisse. Le gestionnaire de réseau de distribution (GRD) transmet à smart-me les valeurs de mesure de ses compteurs via Swisseldex, et smart-me les crée en tant qu'appareils dans votre compte. Il est ainsi possible de représenter un RCP (regroupement dans le cadre de la consommation propre), un RCP virtuel (vRCP) ou une CEL (communauté électrique locale) sans installer ses propres compteurs.

## Condition préalable

Vous avez besoin d'un abonnement smart-me Professional par point de mesure pour utiliser l'import.

## Export des données du fournisseur d'énergie

Le fournisseur d'énergie envoie les données au serveur Swisseldex, puis smart-me les traite. Pour la configuration auprès du fournisseur d'énergie, les indications suivantes s'appliquent au destinataire smart-me :

| Indication | Valeur |
| --- | --- |
| Adresse e-mail de contact | [support@smart-me.com](mailto:support@smart-me.com) |
| Numéro de téléphone de contact | +41 41 511 09 70 |
| Langue | Allemand |
| Format des données | Ebix — smart-me ne prend actuellement en charge que ce format pour l'import |

smart-me est enregistrée sur Swisseldex dans deux rôles. Le choix du rôle par le fournisseur d'énergie dépend de l'existence ou non d'une licence chez le partenaire Datahub enregistré qui nous envoie les données :

| Rôle | Nom | EIC | Quand |
| --- | --- | --- | --- |
| Fournisseur | ST\_SMART\_ME | 12X-00000020BN-B | Le partenaire Datahub possède une licence |
| Consommateur final | CO\_SMART\_ME | 12X-00000020BN-B | Le partenaire Datahub ne possède pas de licence |

Pour le rôle de consommateur final, le partenaire de marché enregistré avec le rôle de gestionnaire de réseau de distribution doit en outre remplir une fiche de suivi de Swisseldex : [Fiche de suivi partenaire de communication (smart-me, 10.04.2025)](https://drive.google.com/uc?export=download&id=1shPYq-W8ziGMPIbz4d43oensDkoSjLRb)

## Configurer l'import dans le compte cible

Demandez d'abord au fournisseur d'énergie la validation des points de mesure concernés. Il les met à la disposition de smart-me AG sur Swisseldex et transmet chaque point de mesure avec son identifiant unique (ID de point de mesure). Celui-ci se compose de « CH » et de 31 autres caractères, par exemple `CH637482974368378932BKL7389576492`.

<div className="row">
<div className="col col--7">

1. Connectez-vous sur [www.smart-me.com](https://www.smart-me.com) à votre compte RCP, vRCP ou CEL.
2. Ouvrez l'espace d'import via [https://ftp.portal.smart-me.com/](https://ftp.portal.smart-me.com/).
3. Acceptez les autorisations d'accès.
4. Passez à la section **Points de mesure** (Messpunkte).
5. Sélectionnez **Ajouter** (Hinzufügen) et saisissez chaque point de mesure comme décrit ci-dessous.

</div>
<div className="col col--5 text--center">

![Section Points de mesure du portail d'import avec le bouton Ajouter](/img/schnittstellen-swisseldex-sdat-import/01.png)

</div>
</div>

Dès que les premières données d'un point de mesure sont importées, celui-ci apparaît sous [Réglages → Compteurs et dossiers](/konfiguration/ordnerkonfiguration) et peut être ajouté à la structure de dossiers.

## Saisir un point de mesure

<div className="row">
<div className="col col--7">

| Champ | Signification |
| --- | --- |
| **Nom** (Name) | Champ obligatoire. L'appareil apparaît sous ce nom dans smart-me. |
| **ID de point de mesure 1** (Messpunkt-ID 1) | Champ obligatoire. L'ID de point de mesure du fournisseur d'énergie. |
| **ID de point de mesure 2** (Messpunkt-ID 2) | Facultatif. Nécessaire uniquement si le soutirage et la production sont transmis sous des ID de point de mesure distincts. |
| **Type** (Typ) | **RCP/vRCP** (ZEV/vZEV) (par défaut) ou **CEL** (LEG) — voir ci-dessous. |

</div>
<div className="col col--5 text--center">

![Boîte de dialogue de saisie d'un point de mesure avec le nom, deux ID de point de mesure et le choix entre RCP/vRCP et CEL](/img/schnittstellen-swisseldex-sdat-import/02.png)

</div>
</div>

### Deux ID de point de mesure pour un compteur

Certains fournisseurs d'énergie transmettent le soutirage et la production d'un compteur sous deux ID de point de mesure distincts. Dans ce cas, saisissez les deux dans le même point de mesure. smart-me les regroupe en **un seul** appareil qui affiche ensemble le soutirage et la production — comme pour un compteur que vous avez installé vous-même.

### Type : RCP/vRCP ou CEL

Le type définit ce que représentent les données transmises :

| Type | Ce que smart-me affiche |
| --- | --- |
| **RCP/vRCP** (ZEV/vZEV) | Soutirage total et injection totale du compteur. C'est le réglage par défaut. |
| **CEL** (LEG) | La production qui va dans la CEL, ou le soutirage depuis la CEL. |

La prise en charge des fichiers CEL au format Ebix est une fonction de base : les valeurs sont affichées dans le cloud smart-me.

### Nom de l'appareil dans smart-me

smart-me ajoute le type au nom : le nom « Appartement 3 » donne l'appareil **Appartement 3 (ZEV/vZEV)** ou **Appartement 3 (LEG)**. Les points de mesure déjà existants conservent leur nom actuel et reçoivent uniquement ce complément.

## Fonctionnement du traitement et du remplacement des données

### Téléversement des données et calcul des tarifs

Les données de Swisseldex sont importées automatiquement dès qu'elles sont disponibles et attribuées au point de mesure (appareil) correspondant.

Les tarifs virtuels d'un RCP ou d'un vRCP sont calculés automatiquement dès que les données de tous les points de mesure concernés sont disponibles.

### Remplacement de valeurs

Pour remplacer des données erronées, le fournisseur d'énergie téléverse à nouveau le fichier d'import via Swisseldex. smart-me importe automatiquement les données et écrase les anciennes valeurs.

Recalculez ensuite les tarifs virtuels à partir de la date de remplacement.

## Questions fréquentes

<details id="messpunkt-already-exists">
<summary>Le point de mesure ne peut pas être associé (« already exists »)</summary>

Il est encore associé à un autre compte. Supprimez d'abord l'association dans cet autre compte.

</details>

<details id="importierter-zaehler-offline">
<summary>Pourquoi le compteur importé est-il affiché comme hors ligne ?</summary>

C'est normal. Le fournisseur d'énergie n'envoie les données qu'une fois par jour, la dernière valeur date donc généralement de la veille.

</details>
