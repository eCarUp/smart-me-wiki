---
title: 'Auto Export'
slug: '/schnittstellen/auto-export'
description: 'smart-me offre la possibilité d''exporter automatiquement des données de mesure vers un autre système.'
sidebar_label: 'Auto Export'
---
<Menueweg>Intégrations → Export automatique</Menueweg>

smart-me offre la possibilité d'exporter automatiquement des données de mesure vers un autre système.

### Conditions préalables

Pour pouvoir utiliser Auto Export, vous devez disposer d'une licence smart-me Professional.

![Auto Export – Illustration 1](/img/schnittstellen-auto-export/01.png)

## Fonctions pour les partenaires Gold

Si un compte est rattaché à un partenaire Gold, l'utilisateur voit, en plus de ses propres « Types d'upload » (Upload Arten) et « Formats d'export » (Export Formate), les « Types d'upload » (Upload Arten) et « Formats d'export » (Export Formate) déjà définis par le partenaire Gold. Ainsi, les paramètres FTP, par exemple, ne doivent être saisis que dans le compte partenaire et ne sont ni visibles ni modifiables pour l'utilisateur normal.

Pour une meilleure identification, les paramètres hérités sont affichés sur fond bleu.

![Auto Export – Illustration 2](/img/schnittstellen-auto-export/02.jpg)

Nous recommandons d'utiliser uniquement les paramètres du partenaire Gold. Si un « Type d'upload » (Upload Art) propre est enregistré dans chaque compte, un mot de passe FTP modifié, par exemple, doit être adapté individuellement dans chaque compte.

Pour convertir des comptes existants, procédez comme suit :

1.  Dans le compte partenaire, vérifiez le « Type d'upload » (Upload Art) et donnez-lui un nom univoque, p. ex. avec la mention « Partenaire Gold ».

2.  Dans chacun des comptes, sous « Attribution » (Zuordnung), sélectionnez pour tous les points de mesure le « Type d'upload » (Upload Art) du partenaire Gold affiché sur fond bleu.

3.  Supprimez ensuite le « Type d'upload » (Upload Art) propre à ces comptes.

Pour le « Format d'export » (Export Format), vous pouvez procéder de la même manière.

## Mutation en masse (relancer l'export)

Une mutation en masse vous permet de relancer des exports pour plusieurs appareils simultanément.

Fonctionnement de la saisie de la date :

Lors de la mutation, il faut saisir la date du dernier export réussi. À partir de celle-ci, le système calcule automatiquement la période suivante.

Exemple (export quotidien) :

- Vous saisissez la date 03.02.2026.

- Le système part du principe que l'export du 03.02.2026 était correct.

- Le système lance alors l'export pour le 04.02.2026 (contenu : données du 03.02.2026 de 00:00 à 23:59).

Tenez compte de la durée du traitement : la régénération des fichiers d'export prend du temps. Comptez à titre indicatif env. 45 minutes par fichier.

- Export quotidien : un mois entier (30 jours = 30 fichiers) dure environ 22 heures.

- Export hebdomadaire : un mois entier (4 semaines = 4 fichiers) dure environ 3 heures.

![Auto Export – Illustration 3](/img/schnittstellen-auto-export/03.png)

## Mutation en masse (remplacer l'ID du point de mesure)

La mutation en masse permet de remplacer rapidement et sans erreur des ID de points de mesure existants par de nouveaux.

Procédure :

- Créez un fichier CSV simple.

- Chaque ligne correspond à un point de mesure.

- Le fichier doit contenir l'ancien et le nouveau nom de l'ID du point de mesure, séparés par un point-virgule (;). Exemple : Ancien\_ID\_123;Nouveau\_ID\_456

- Téléversez le fichier CSV. Les ID sont directement écrasés dans le système.


Remarque : si un point de mesure ne figure pas dans le fichier CSV, il n'est pas modifié. Il est ainsi possible sans problème de n'effectuer qu'un remplacement partiel (p. ex. seulement 5 points de mesure sur 50 dans un compte).

![Auto Export – Illustration 4](/img/schnittstellen-auto-export/04.png)

## Type d'upload (Upload Art)

<div className="row">
<div className="col col--5">

Le type d'upload définit la manière dont les données doivent être chargées sur le système externe. Les types suivants sont actuellement pris en charge :

FTP : upload FTP (non chiffré)

FTPs : upload FTP chiffré

- Le port peut être indiqué explicitement avec un : p. ex. ftp.example.com:990

sFTP (with username and password) : upload FTP chiffré.

- Nom d'utilisateur et mot de passe

sFTP (avec Key File) : upload FTP chiffré. Un fichier de clé est utilisé à la place d'un mot de passe.

- Exemple de création d'un Key File sFTP avec openssl

- openssl genrsa -out key.pem 2048

- openssl rsa -in key.pem -DES-EDE3-CBC -traditional -out enc\_key.pem

- Exemple : [enc\_key.pem](https://drive.google.com/file/d/19ChMy3gsfkBAD14A8Oe0i0lPFXmIGc77/view?usp=sharing)

Remarque : le mot de passe ne doit pas contenir les caractères suivants (&lt;, >, =)

</div>
<div className="col col--7 bild--mitte">

![Auto Export – Illustration 5](/img/schnittstellen-auto-export/05.jpg)

</div>
</div>

## Format d'export (Export Format)

Le format d'export définit le format de fichier utilisé pour l'export. Les formats suivants sont actuellement pris en charge :

CSV : le format est défini (CSV), mais le contenu n'est pas normalisé.

- Export rudimentaire au format CSV. L'export des valeurs de compteur est défini au moyen de codes Obis. Pour les détails, voir la section ci-dessous.

IS-E : export vers un système innosolv-Energie d'Innosolv AG

- Relevé du compteur

- Relevé de compteur virtuel (si calculé dans smart-me et si le dossier est sélectionné)

IS-E Vorschub / IS-E feed : export vers un système innosolv-Energie d'Innosolv AG

- Consommation

- Consommation virtuelle (si calculée dans smart-me et si le dossier est sélectionné)

IS-E peak export

- Indique la puissance de pointe.

- Remarque : 1) Lors de l'attribution, sélectionner un dossier avec des tarifs virtuels et 2) lors de l'attribution, sous Valeurs de mesure à exporter (Zu exportierende Messwerte), sélectionner « Tarifs virtuels (IS-E uniquement) » (Virtuelle Tarife (nur IS-E)) 3) Dans le format d'export, indiquer les numéros des tarifs virtuels (Export Tariffs (peak)) qui existent dans smart-me Billing.

IS-E Zeitreihen / IS-E Load profile : export vers un système innosolv-Energie d'Innosolv AG

- Module de séries temporelles (consommation 15 minutes)

    - Only basic data (1 / 0)

        - 1 uniquement kWh

        - 0 kWh et kvar

        - vide kWh et kvar

mscons 2.2e : mscons (Metered Services Consumption report message) dans la version 2.2e.

Remarque : veuillez utiliser ce format pour encontrol.

- Consommation

mscons 2.4a : mscons (Metered Services Consumption report message) dans la version 2.4a

- Consommation

![Auto Export – Illustration 6](/img/schnittstellen-auto-export/06.jpg)

### Énergie réactive avec is-e load profile

<div className="row">
<div className="col col--4">

Régler « Only basic data » sur 0 pour exporter l'énergie réactive

</div>
<div className="col col--8 bild--mitte">

![Auto Export – Illustration 7](/img/schnittstellen-auto-export/07.jpg)

</div>
</div>

## Attribution (Zuordnung)

L'export automatique se compose de différentes configurations :

ID du point de mesure (Messpunkt ID) : définit l'ID à attribuer à ce point de mesure. Cet ID est utilisé p. ex. dans le format d'export mscons.

Compteur ou dossier (Zähler oder Ordner) : le compteur ou le dossier à exporter.

Format d'export (Export Format) : définit le format qui peut être utilisé pour l'export. Le format d'export est défini sous l'option de menu « Format d'export » (Export Format).

Type d'upload (Upload Art) : indique comment les données doivent être chargées dans le système externe. Le type d'upload est défini sous l'option de menu « Type d'upload » (Upload Art).

Intervalle d'export (Export Intervall) : indique à quel intervalle les données doivent être exportées.

Déclencheur de l'export (Export Auslöser) : définit le déclencheur de l'export.

- « Lorsque toutes les DONNÉES DE MESURE sont disponibles » (Wenn alle MESSDATEN vorhanden sind) se déclenche dès que toutes les données sont disponibles. Si celles-ci ne sont jamais complètes (p. ex. parce que la valeur de départ est antérieure à l'installation), l'export ne se déclenchera jamais.

-  « 12 h après la date de fin » (12h nach dem Enddatum) se déclenche 12 heures plus tard, que toutes les données soient disponibles ou non.

- Remarque : Auto Export démarre entre 0:00 et 1:00 et peut durer jusqu'à 3 h.


Date de début du prochain export (Start Datum nächster Export) : la date de début du prochain export des données. Si la date se situe dans le passé, toutes les données jusqu'à la date actuelle sont exportées.

Pour renvoyer certains jours, placez cette date dans le passé. Pour un grand nombre d'appareils simultanément, utilisez la [mutation en masse](#mutation-en-masse-relancer-lexport). Vous y saisissez en revanche la date du dernier export réussi.

Un envoi par e-mail n'est pas possible. Pour des évaluations ponctuelles, créez un rapport au format CSV.

Valeurs de mesure à exporter (Zu exportierende Messwerte) : si vous sélectionnez un dossier avec des tarifs virtuels, vous pouvez choisir d'exporter les valeurs de mesure normales ou les tarifs virtuels.

![Auto Export – Illustration 8](/img/schnittstellen-auto-export/08.png)

### Exporter des tarifs virtuels

Si vous avez configuré des tarifs virtuels dans smart-me Billing, vous pouvez les exporter vers IS-E.

Configuration

1.  Créez les tarifs virtuels dans smart-me Billing. Veillez à définir correctement le numéro de tarif du tarif virtuel. Lors de l'export, celui-ci est codé comme « tarif » dans le code Obis. Exemple : le numéro de tarif 3 donne Obis : (IS-E relevés de compteur) 1-5:1.8.3 (1-5:1.8.&lt;numéro de tarif>), (IS-E Vorschub) 1-5:1.9.3 (1-5:1.9.&lt;numéro de tarif>)

2.  Dans « Auto Export », sous « Attribution » (Zuordnung), sélectionnez le dossier contenant les tarifs virtuels, puis, sous « Valeurs de mesure à exporter » (Zu exportierende Messwerte), sélectionnez « Tarifs virtuels » (Virtuelle Tarife).


![Auto Export – Illustration 9](/img/schnittstellen-auto-export/09.png)

## Fichiers de test

- [mscons 2.2e](https://drive.google.com/file/d/1CJXQ4KrJJd38OFJux7knypvHLiCxJnM0/view?usp=sharing)

- [IS-E](https://drive.google.com/file/d/1CL8Hamaco2NqkivEQ-jsaTcfyzeGfofX/view?usp=sharing)

- [ISE-Load profile](https://drive.google.com/file/d/1CeIbKSYTFt6OgOmuujFGEvP1s68OjA5h/view?usp=sharing)

- [csv](https://drive.google.com/file/d/1sPDUHu82A8agZ1vW9XXP7htphXfELqXb/view?usp=sharing) : le fichier CSV peut être configuré individuellement. Le fichier de test a été généré avec la configuration « 1-0:1.8.0\*255;1-0:1.8.1\*255;1-0:1.8.2\*255;1-0:2.8.0\*255;1-0:2.8.1\*255;1-0:2.8.2\*255; ».

- [IS-E Peak export](https://drive.google.com/file/d/1isUBF_2xUpr6h8AeRtkupJvFkuMMSJM4/view?usp=sharing)


Codes Obis

Les codes OBIS sont utilisés pour décrire une valeur (de compteur).

[Codes Obis (Excel)](https://drive.google.com/open?id=1eTs4ZXD9AUagGxNEQSof0IWHkZg54nsK6SyHp4ygDSc&authuser=0)

Conseil pour le déchiffrage : sur ce [site web](https://www.kbr.de/de/obis-kennzeichen/obis-kennzeichen#obis-kennzeichensystem), vous pouvez consulter la systématique du codage. En y cliquant sur un fluide, vous voyez à quoi correspond chacun des chiffres du code.

![Auto Export – Illustration 10](/img/schnittstellen-auto-export/10.png)

Le fichier de test csv a été exporté avec la configuration ci-dessus.

## Codes Obis pris en charge

Les codes OBIS sont utilisés pour décrire une valeur (de compteur) : [Codes Obis (Excel)](https://drive.google.com/open?id=1eTs4ZXD9AUagGxNEQSof0IWHkZg54nsK6SyHp4ygDSc&authuser=0)

Conseil pour le déchiffrage : sur ce [site web](https://www.kbr.de/de/obis-kennzeichen/obis-kennzeichen#obis-kennzeichensystem), vous pouvez consulter la systématique du codage. En y cliquant sur un fluide, vous voyez à quoi correspond chacun des chiffres du code.

### Code Obis IS-E

1-1:1.8.0: Active Energy Total Import

1-1:1.8.1:  Active Energy Tariff 1 Import

1-1:1.8.2:  Active Energy Tariff 2 Import

1-1:2.8.0:  Active Energy Total Export

1-1:2.8.1:  Active Energy Tariff 1 Export

1-1:2.8.2:  Active Energy Tariff 2 Export

1-1:5.8.0:  Reactive Energy Q1

1-1:6.8.0:  Reactive Energy Q2

1-1:7.8.0:  Reactive Energy Q3

1-1:8.8.0:  Reactive Energy Q4

5-1:1.0.0: Cold (énergie)

6-1:1.0.0: Heat (énergie)

8-1:1.0.0: Cold water (m3)

9-1:1.0.0: Hot water (m3)

### Code Obis mscons

1-1:1.29.0\*255: Active Energy Total Import (load profile)

1-1:2.29.0\*255:  Active Energy Total Export (load profile)

1-1:5.29.0\*255:  Reactive Energy Q1 (load profile)

1-1:6.29.0\*255:  Reactive Energy Q2 (load profile)

1-1:7.29.0\*255:  Reactive Energy Q3 (load profile)

1-1:8.29.0\*255:  Reactive Energy Q4 (load profile)

5-1:1.29.0\*255: Cold (load profile)

6-1:1.29.0\*255: Heat (load profile)

8-1:1.29.0\*255: Cold water (load profile)

9-1:1.29.0\*255: Hot water (load profile)

### Code Obis CSV

1-0:1.8.0\*255: Active Energy Total Import

1-0:1.8.1\*255: Active Energy Tariff 1 Import

1-0:1.8.2\*255: Active Energy Tariff 2 Import

1-0:2.8.0\*255: Active Energy Total Export

1-0:2.8.1\*255: Active Energy Tariff 1 Export

1-0:2.8.2\*255: Active Energy Tariff 2 Export

1-1:5.8.0\*255: Reactive Energy Q1

1-1:6.8.0\*255: Reactive Energy Q2

1-1:7.8.0\*255: Reactive Energy Q3

1-1:8.8.0\*255: Reactive Energy Q4

6-0:1.0.0\*255: Heat Energy

5-0:1.0.0\*255: Cold Energy

8-0:1.0.0\*255: Cold Water Volume

9-0:1.0.0\*255: Hot Water Volume
