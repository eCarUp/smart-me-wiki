---
title: 'Importation de données Ebix'
slug: '/schnittstellen/ebix-datenimport'
description: 'smart-me offre la possibilité d''une importation automatique de données au format Ebix'
sidebar_label: 'Importation de données Ebix'
---
smart-me offre la possibilité d'une importation automatique de données au format Ebix

### Conditions préalables

Seuls les Goldpartners smart-me peuvent utiliser l'importation automatique de données. Vous pouvez obtenir de plus amples informations sur ce modèle de licence auprès du service des ventes.

## Ebix (SDAT)

Les fichiers XML (Ebix) destinés à l'échange de données standardisé sur le marché de l'électricité peuvent être importés dans smart-me.

### Schémas pris en charge

- ValidatedMeteredData\_1p1.xsd

- ValidatedMeteredData\_1p2.xsd

- ValidatedMeteredData\_1p3.xsd

- ValidatedMeteredData\_1p4.xsd

- ValidatedMeteredData\_1p5.xsd

- ValidatedMeteredData\_1p6.xsd

L'importation fonctionne de la même manière lorsque le fournisseur d'énergie livre les fichiers via Swisseldex, voir [Import Swisseldex (SDAT) pour RCP virtuel (vRCP)](/schnittstellen/swisseldex-sdat-import).

### Contenus pris en charge

Seules les valeurs de mesure (type de message `ValidatedMeteredData`) sont importées. Les autres messages Ebix, par exemple les données de base, les agrégats ou les requêtes, ne sont pas traités.

| Caractéristique | Pris en charge |
| --- | --- |
| Type de point de mesure | Consommation, production, échange (soutirage/injection) |
| Énergie active (EAN 8716867000030) | Soutirage (OBIS 1-1:1.29.0) ou injection (OBIS 1-1:2.29.0) |
| Énergie réactive (EAN 8716867000047, 8716867000139, 8716867000146) | Inductive (OBIS 1-1:3.29.0) ou capacitive (OBIS 1-1:4.29.0), selon le sens |
| Unités | kWh, MWh, GWh, kvarh |
| Résolution temporelle | Secondes, minutes, jours (habituellement : 15 minutes) |

Les valeurs de mesure portant sur d'autres produits énergétiques ne sont pas importées.

### Format de fichier

Les fichiers peuvent être téléversés au format XML, sous forme d'archive ZIP (`.xml.zip`) ou de fichier GZIP zippé (`.xml.gz.zip`).

### Téléversement des données

Les fichiers peuvent être chargés par FTP ou par FTPS (TLS) sur les serveurs FTP de smart-me :

Serveur : ftp.smart-me.com

Chemin : /Ebix/

Nom d'utilisateur : « E-mail d'un sous-compte du partenaire »

Mot de passe : « Le mot de passe correspondant »

La taille des fichiers pour l'importation est limitée à 50 mégaoctets.

### Attribution à un compte utilisateur

Dès que des fichiers Ebix ont été chargés sur les serveurs par un utilisateur du partenaire, l'ID du point de mesure est visible sous « Réglages->Partenaire->Importation de données » (Konfiguration->Partner->Daten Import) :

![Importation de données Ebix – Illustration 1](/img/schnittstellen-ebix-datenimport/01.jpg)

Le point de mesure peut être attribué à un autre utilisateur en cliquant sur modifier (editieren) :

![Importation de données Ebix – Illustration 2](/img/schnittstellen-ebix-datenimport/02.jpg)
