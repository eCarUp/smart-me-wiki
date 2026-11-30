---
title: 'Importation Swisseldex (SDAT) pour vRCP'
slug: '/schnittstellen/swisseldex-sdat-import'
description: 'Importer dans smart-me les valeurs de mesure du gestionnaire de réseau de distribution (GRD) via Swisseldex (SDAT) pour les RCP, vRCP et CEL.'
sidebar_label: 'Importation Swisseldex (SDAT) pour vRCP'
---
<Menueweg>Interfaces → Importation Swisseldex</Menueweg>

Cette interface s'applique à la Suisse. Le gestionnaire de réseau de distribution (GRD) transmet les valeurs de mesure de ses compteurs à smart-me via Swisseldex, et smart-me les crée sous forme d'appareils dans votre compte. Il est ainsi possible de représenter des RCP (regroupements dans le cadre de la consommation propre), des RCP virtuels (vRCP) et des CEL (communautés électriques locales) sans installer vos propres compteurs.

## Prérequis

Vous avez besoin d'un abonnement smart-me Professional par point de mesure pour utiliser l'importation.

## Exportation des données par le fournisseur d'énergie

Le fournisseur d'énergie envoie les données au serveur Swisseldex, puis smart-me les traite. Pour la configuration chez le fournisseur d'énergie, les informations suivantes s'appliquent au destinataire smart-me :

| Information | Valeur |
| --- | --- |
| Adresse e-mail de contact | [support@smart-me.com](mailto:support@smart-me.com) |
| Numéro de téléphone de contact | +41 41 511 09 70 |
| Langue | Allemand |
| Format de données | Ebix — smart-me ne prend actuellement en charge que ce format pour l'importation |

smart-me est enregistrée sur Swisseldex sous deux rôles. Le rôle choisi par le fournisseur d'énergie dépend de la licence éventuelle du partenaire Datahub enregistré qui nous envoie les données :

| Rôle | Nom | EIC | Quand |
| --- | --- | --- | --- |
| Fournisseur | ST\_SMART\_ME | 12X-00000020BN-B | Le partenaire Datahub dispose d'une licence |
| Consommateur final | CO\_SMART\_ME | 12X-00000020BN-B | Le partenaire Datahub ne dispose pas de licence |

Pour le rôle de consommateur final, le partenaire de marché enregistré ayant le rôle de gestionnaire de réseau de distribution doit en outre remplir une fiche de suivi de Swisseldex : [Fiche de suivi partenaire de communication (smart-me, 10.04.2025)](https://drive.google.com/uc?export=download&id=1shPYq-W8ziGMPIbz4d43oensDkoSjLRb)

## Configurer l'importation dans le compte cible

Demandez d'abord au fournisseur d'énergie la libération des points de mesure concernés. Il les met à la disposition de smart-me AG sur Swisseldex et transmet chaque point de mesure avec son identifiant unique. Celui-ci se compose de «CH» suivi de 31 autres caractères, par exemple `CH637482974368378932BKL7389576492`.

<div className="row">
<div className="col col--7">

1. Connectez-vous sur [www.smart-me.com](https://www.smart-me.com) à votre compte RCP, vRCP ou CEL.
2. Ouvrez la zone d'importation via [https://ftp.portal.smart-me.com/](https://ftp.portal.smart-me.com/).
3. Acceptez les autorisations d'accès.
4. Passez à la zone **Points de mesure** (Messpunkte).
5. Sélectionnez **Ajouter** (Hinzufügen) et saisissez chaque point de mesure comme décrit ci-dessous.

</div>
<div className="col col--5 text--center">

![Zone Points de mesure du portail d'importation avec le bouton Ajouter](/img/schnittstellen-swisseldex-sdat-import/01.png)

</div>
</div>

Dès que les premières données d'un point de mesure ont été importées, celui-ci apparaît dans la [configuration des compteurs](/konfiguration/ordnerkonfiguration) et peut être ajouté à la structure des dossiers.

## Saisir un point de mesure

<div className="row">
<div className="col col--7">

| Champ | Signification |
| --- | --- |
| **Nom** (Name) | Champ obligatoire. L'appareil apparaît sous ce nom dans smart-me. |
| **ID de point de mesure 1** (Messpunkt-ID 1) | Champ obligatoire. L'identifiant du point de mesure du fournisseur d'énergie. |
| **ID de point de mesure 2** (Messpunkt-ID 2) | Facultatif. Nécessaire uniquement si le soutirage et la production sont livrés sous des identifiants de point de mesure distincts. |
| **Type** (Typ) | **ZEV/vZEV** (par défaut) ou **LEG** — voir ci-dessous. |

</div>
<div className="col col--5 text--center">

![Boîte de dialogue de saisie d'un point de mesure avec le nom, deux identifiants de point de mesure et le choix entre ZEV/vZEV et LEG](/img/schnittstellen-swisseldex-sdat-import/02.png)

</div>
</div>

### Deux identifiants de point de mesure pour un compteur

Certains fournisseurs d'énergie livrent le soutirage et la production d'un compteur sous deux identifiants de point de mesure distincts. Dans ce cas, saisissez les deux dans le même point de mesure. smart-me les regroupe en **un seul** appareil qui affiche ensemble le soutirage et la production — comme pour un compteur installé par vos soins.

### Type : ZEV/vZEV ou LEG

Le type détermine ce que représentent les données livrées :

| Type | Ce que smart-me affiche |
| --- | --- |
| **ZEV/vZEV** (RCP/vRCP) | Le soutirage total et l'injection totale du compteur. C'est la valeur par défaut. |
| **LEG** (CEL) | La production qui est injectée dans la CEL, ou le soutirage provenant de la CEL. |

La prise en charge des fichiers CEL au format Ebix est une fonction de base : les valeurs sont affichées dans le cloud smart-me.

### Nom de l'appareil dans smart-me

smart-me ajoute le type au nom : le nom «Appartement 3» devient l'appareil **Appartement 3 (ZEV/vZEV)** ou **Appartement 3 (LEG)**. Les points de mesure existants conservent leur nom actuel et reçoivent uniquement le complément.

## Fonctionnement du traitement des données et remplacement des données

### Téléversement des données et calcul des tarifs

Les données de Swisseldex sont importées automatiquement dès qu'elles sont disponibles et attribuées au point de mesure (appareil) correspondant.

Les tarifs virtuels d'un RCP ou d'un vRCP sont calculés automatiquement dès que des données sont disponibles pour tous les points de mesure concernés.

### Remplacement des valeurs

Pour remplacer des données erronées, le fournisseur d'énergie téléverse à nouveau le fichier d'importation via Swisseldex. smart-me importe automatiquement les données et écrase les anciennes valeurs.

Recalculez ensuite les tarifs virtuels à partir de la date de remplacement.
