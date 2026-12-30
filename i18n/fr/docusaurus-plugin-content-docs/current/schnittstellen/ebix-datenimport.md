---
title: 'Import de données Ebix'
slug: '/schnittstellen/ebix-datenimport'
description: 'smart-me offre la possibilité d''un import automatique de données au format Ebix'
sidebar_label: 'Import de données Ebix'
---
smart-me offre la possibilité d'un import automatique de données au format Ebix

### Conditions préalables

Seuls les partenaires Gold de smart-me peuvent utiliser l'import automatique de données. De plus amples informations sur ce modèle de licence peuvent être demandées auprès du service de vente.

## Ebix (SDAT)

Les fichiers XML (Ebix) destinés à l'échange de données standardisé pour le marché de l'électricité peuvent être importés dans smart-me.

### Schémas pris en charge

- ValidatedMeteredData\_1p1.xsd

- ValidatedMeteredData\_1p2.xsd

- ValidatedMeteredData\_1p3.xsd

- ValidatedMeteredData\_1p4.xsd

- ValidatedMeteredData\_1p5.xsd

- ValidatedMeteredData\_1p6.xsd

L'import fonctionne de la même manière lorsque le fournisseur d'énergie livre les fichiers via Swisseldex, voir [Import vRCP-Swisseldex (SDAT)](/schnittstellen/swisseldex-sdat-import).

### Contenus pris en charge

Seules les valeurs de mesure sont importées (type de message `ValidatedMeteredData`). Les autres messages Ebix, par exemple les données de base, les agrégats ou les demandes, ne sont pas traités.

| Caractéristique | Pris en charge |
| --- | --- |
| Type de point de mesure | Consommation, production, échange (soutirage/injection) |
| Énergie active (EAN 8716867000030) | Soutirage (OBIS 1-1:1.29.0) ou injection (OBIS 1-1:2.29.0) |
| Énergie réactive (EAN 8716867000047, 8716867000139, 8716867000146) | Inductive (OBIS 1-1:3.29.0) ou capacitive (OBIS 1-1:4.29.0), selon la direction |
| Unités | kWh, MWh, GWh, kvarh |
| Résolution temporelle | Secondes, minutes, jours (usuel : 15 minutes) |

Les valeurs de mesure portant sur d'autres produits énergétiques ne sont pas importées.

### Format de fichier

Les fichiers peuvent être téléversés au format XML, sous forme d'archive ZIP (`.xml.zip`) ou de fichier GZIP zippé (`.xml.gz.zip`). Les fichiers CSV ne peuvent pas être importés. Demandez au fournisseur d'énergie des fichiers Ebix au format XML.

### Téléversement des données

Les fichiers peuvent être téléversés par FTP ou par FTPS (TLS) sur les serveurs FTP de smart-me :

Serveur : ftp.smart-me.com

Chemin : /Ebix/

Nom d'utilisateur : "E-mail d'un sous-compte du partenaire"

Mot de passe : "Le mot de passe correspondant"

La taille des fichiers pour l'import est limitée à 50 mégaoctets.

### Attribution à un compte utilisateur

Dès que des fichiers Ebix ont été téléversés sur les serveurs par un utilisateur du partenaire, l'ID du point de mesure est visible sous "Réglages->Partenaire->Import de données" ("Konfiguration->Partner->Daten Import") :

![Import de données Ebix – Illustration 1](/img/schnittstellen-ebix-datenimport/01.jpg)

Le point de mesure peut être attribué à un autre utilisateur en cliquant sur modifier (editieren) :

![Import de données Ebix – Illustration 2](/img/schnittstellen-ebix-datenimport/02.jpg)
