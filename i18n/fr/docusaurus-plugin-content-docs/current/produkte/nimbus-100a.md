---
title: 'smart-me Nimbus 100A'
slug: '/produkte/nimbus-100a'
description: 'Montage sur plaque de montage pour compteur selon DIN43857-1'
sidebar_label: 'Compteur triphasé Nimbus 100A'
---
![smart-me Nimbus 100A – Illustration 1](/img/produkte-nimbus-100a/01.png)

## Accessoires en option

[Bornes enfichables pour compteur Nimbus 100A](/drittprodukte/zaehlersteckklemmen-nimbus-100a)

## Fonctions

- Montage sur plaque de montage pour compteur selon DIN43857-1

- Communication avec le cloud smart-me : WLAN 2.4 GHz

- Compatible avec les bornes enfichables pour compteur (p. ex. Hager et Seidl)

- Interface client DSMR P1 V5.0.2

- [Installation](/konfiguration/inbetriebnahme) avec l'application gratuite smart-me App.

- Facturation avec le [smart-me Billing Tool](/konfiguration/billing)

- Commande avec des [actions si/alors](/konfiguration/wenndann-aktionen) ou des [actions déclenchées par un événement](/konfiguration/wenndann-aktionen/ereignisaktionen)

- Compteur de référence pour la mesure du courant dans la [gestion de la charge multiniveau](/konfiguration/multilevel-lastmanagement) (délestage uniquement avec Telstar 80A ou Telstar CT)

- [Visualisations](/konfiguration/visualisierung)

- [Interfaces](/schnittstellen/api) depuis le système via API, CSV, MSCONS et IS-E

- Connexion de données chiffrée en temps réel avec le cloud smart-me

- Courbe des relevés du compteur signée (valeurs 15min) selon OCMF

### Un point d'ancrage sûr pour votre solution blockchain

Le compteur Nimbus a été conçu comme un « oracle matériel » digne de confiance, afin de résoudre le problème critique de l'oracle lors du raccordement d'appareils IoT à des systèmes décentralisés.

Le processus de signature ECDSA :

1.  Clé matérielle : une clé privée est générée sur un coprocesseur cryptographique et ne le quitte à aucun moment.

2.  Signature on the Edge : toutes les 15 minutes, les relevés du compteur (format OCMF) sont signés avec la clé privée par ECDSA sur une fonction de hachage SHA-256.

3.  Origine vérifiable : le résultat est un paquet de données doté d'une signature numérique. À l'aide de la clé publique du compteur, toute application peut vérifier sans le moindre doute que les données sont authentiques et inchangées.

Le Nimbus offre ainsi une garantie de sécurité basée sur le matériel, supérieure aux solutions purement logicielles, et constitue la base idéale pour des plateformes d'échange P2P robustes, des communautés électriques locales (CEL) et d'autres services énergétiques décentralisés.

## Caractéristiques techniques

| Caractéristique | Valeur |
| --- | --- |
| Certification du produit | CE, MID 2014/32/EU, courbe de charge CH / énergie réactive, RED 2014/53/EU |
| Classe de précision pour énergie active/énergie réactive | B (MID) / 2 (IEC) |
| Normes appliquées | EN50470-1:2006, EN 50470-3:2006 |
| Direction | +A (soutirage), -A (injection), +R, -R |
| Quadrants | Q1, Q2, Q3, Q4 |
| Tension du réseau | 3x230/400VAC 50Hz |
| Plage de mesure du courant Imin-Iref(Imax) | 0.25-5(100)A |
| Sections de câble des bornes | 2.5-35 mm2 |
| Catégorie de mesure | CAT III |
| Interface client | DSMR P1 V5.0.2 , prise RJ12 |
| Plage de température (exploitation, stockage et transport) | -25°C à +70°C |
| Humidité relative de l'air | Moyenne annuelle 75%, sans condensation<br />brièvement 95%, sans condensation |
| Altitude | jusqu'à 2000m |
| Valeurs mesurées | Énergie active (kWh), puissance active (kW)<br />Énergie réactive (kvarh), puissance réactive (kvar)<br />Courant (A), tension (V), facteur de puissance (cosφ) |
| Consommation propre par phase | < 0.8W |
| Tarifs | nombre illimité de tarifs virtuels dans le cloud smart-me |
| Sortie de contrôle optique | 10'000 Imp/kWh |
| Communication | WLAN IEEE 802.11 b/g/n (2.4 GHz)<br />LTE CAT-M1 (module enfichable, en option) |
| Norme de sécurité WLAN | WEP, WPA-PSK/WPA2-PSK |
| Mémoire de données (journal et courbe des relevés du compteur) | 9 mois |
| Sécurité des données | AES-128 CBC, courbe des relevés du compteur 15min signée, format OCMF |
| Boîtier | Indice de protection : IP51 (monté sur plaque de montage)<br />Matériau du boîtier : polycarbonate renforcé de fibres de verre<br />Dimensions : L:171mm H:236mm P:59mm |
| Conditions ambiantes | M1, E2, intérieur |
| Montage | Plaque de compteur selon DIN 43857-1 |
| Emplacement des serveurs | Suisse |
| Classe de protection | II |
| Tension assignée de tenue aux chocs (Uimp, Safety) | 6 kV |
| Catégorie d'utilisation | UC 2 |
| Dernière modification | 24.09.2025 |

## Écran

<div className="row">
<div className="col col--6 bild--mitte">

![smart-me Nimbus 100A – Illustration 2](/img/produkte-nimbus-100a/02.jpg)

</div>
<div className="col col--6">

**Valeur / symbole Description**

- 1.8.0 Code OBIS du relevé du compteur affiché

- Q1 Quadrant actuel (Q1-Q4)

- Flèche Direction de l'énergie (droite soutirage / gauche injection)

- Réception (barres) Qualité du signal WLAN

- 0000053.2 Relevé du compteur

- 5520W Puissance mesurée actuellement avec unité (w ou var)

- kWh Unité du relevé du compteur affiché (kWh ou varh)

</div>
</div>

### Affichage défilant

<div className="row">
<div className="col col--6 bild--mitte">

![smart-me Nimbus 100A – Illustration 3](/img/produkte-nimbus-100a/03.jpg)

</div>
<div className="col col--6">

**Relevé du compteur (code OBIS suivi du relevé du compteur)**

- 1.8.0 (A+) Énergie active soutirage total
- 2.8.0 (A-) Énergie active injection total
- 5.8.0 (Q1) Énergie réactive inductive soutirage total
- 6.8.0 (Q2) Énergie réactive capacitive soutirage total
- 7.8.0 (Q3) Énergie réactive inductive injection total
- 8.8.0 (Q4) Énergie réactive capacitive injection total

</div>
</div>

![smart-me Nimbus 100A – Illustration 4](/img/produkte-nimbus-100a/04.jpg)

**Affichage des erreurs (code OBIS suivi des messages d'erreur)**

C.60.9 Messages d'erreur (la page ne s'affiche qu'en présence d'erreurs)

- PhL Erreur de câblage (ordre des phases incorrect ou phases non câblées)

    123: Ordre des phases incorrect. 1, 2 et 3 clignotent.

    1 : Seule la phase L1 est raccordée. 2 et 3 clignotent.

    2 : Seule la phase L2 est raccordée. 1 et 3 clignotent.

    3 : Seule la phase L3 est raccordée. 1 et 2 clignotent.

    12 : Seules les phases L1 et L2 sont raccordées. 3 clignote.

    1  3 : Seules les phases L1 et L3 sont raccordées. 2 clignote.

    23 : Seules les phases L2 et L3 sont raccordées. 1 clignote.

- F:F:0 (s'affiche uniquement en présence de l'une des erreurs ci-dessous)

    0x00: Aucune erreur

    0xX2: Le compteur Nimbus n'est pas calibré

    0xX4: Erreur du microprocesseur, le compteur doit être remplacé

    0xX8: Erreur logicielle, le compteur doit être remplacé

    0xX6 Non calibré et erreur du microprocesseur, le compteur doit être remplacé

    0xXA: Non calibré et erreur logicielle, le compteur doit être remplacé

    0xXC: Erreur du microprocesseur et erreur logicielle, le compteur doit être remplacé

    0xXE: Non calibré, erreur du microprocesseur et erreur logicielle, le compteur doit être remplacé

    0x1X: Journal plein

- Symbole de manipulation du compteur (aimant) :  code OBIS C.51.6  Le compteur a été influencé négativement.

- Symbole de cache-bornes ouvert (« G ») :  code OBIS C.51.2  Le cache-bornes est ouvert.

**Firmware (code OBIS suivi d'informations)**

- C.1.6 762A Somme de contrôle de la partie MID du firmware
- 0.2.1 V 1.1 Version du firmware de la partie MID.

### Fonctions spéciales de l'écran

![smart-me Nimbus 100A – Illustration 5](/img/produkte-nimbus-100a/05.jpg)

**Courbe des relevés du compteur (valeurs 15min)**

Ouvrir et quitter la mémoire :

- Pour accéder à la mémoire, appuyez sur la touche d'affichage T1 pendant 3-4 secondes.

- Pour quitter la mémoire, appuyez à nouveau sur la touche d'affichage T1 pendant 3-4 secondes ou attendez 60 secondes.

- Pour passer d'une valeur à la suivante, appuyez à chaque fois brièvement sur la touche d'affichage.

**Courbe des relevés du compteur :**

- 1.8.0 et 2.8.0 : codes OBIS représentés dans la mémoire

- 0001 : numéro d'entrée dans la mémoire

- Première ligne : 1.8.0 Énergie active positive (soutirage)

- Deuxième ligne : 2.8.0 Énergie active négative (injection)

- Date et heure de l'entrée

![smart-me Nimbus 100A – Illustration 6](/img/produkte-nimbus-100a/06.jpg)

![smart-me Nimbus 100A – Illustration 7](/img/produkte-nimbus-100a/07.jpg)

**Journal**

**Ouvrir le journal :**

- Appuyez sur la touche d'affichage pendant 7-8 secondes en mode normal.

**Saisie du mot de passe pour afficher le journal :**

L'utilisateur du NIMBUS Meter reçoit le mot de passe de son fournisseur.

- Une brève pression sur la touche augmente le premier chiffre de 1.

    Si le chiffre est à 9, il repasse à 0 à la pression suivante.

- Si la touche n'est pas actionnée pendant 2 - 3 secondes, l'affichage passe automatiquement au chiffre suivant. Ce chiffre clignote et il est à nouveau possible de définir un chiffre quelconque.

- Une fois le 4e chiffre défini, la saisie du mot de passe se termine après 2 - 3 secondes et le mot de passe est vérifié.

- Si le mot de passe est correct, l'image SMART-ME LOGBOOK s'affiche.

- Si le mot de passe est incorrect, le mot de passe « FALSE » s'affiche pendant quelques secondes et l'affichage revient en mode normal sur

- S'il n'y a encore aucun message dans le journal (Total : NO ENTRY), l'affichage revient en mode normal sur l'image d'affichage 2 ou 3.

**Quitter l'affichage du journal :**

- Pour quitter le journal, la touche d'affichage doit être maintenue enfoncée pendant env. 3 - 4 secondes.

- Si la touche d'affichage n'est pas actionnée dans les 60 secondes, l'affichage revient également en mode normal sur l'image d'affichage 2 ou 3.

C.60.9 :  code OBIS du message actuellement affiché

- 0001  :  numéro du message enregistré, 0001 est le message le plus récent.

- 8192  :  nombre maximal de messages possibles dans le journal.

    Lorsque le nombre maximal de messages possibles est enregistré dans le journal, plus aucun autre message n'est enregistré ⇨ LOGBOOK FULL.

    En cas de LOGBOOK FULL, d'autres modifications des paramètres pertinents pour la métrologie légale ne sont plus possibles sans rompre le scellement métrologique.

- Deuxième et troisième lignes :

    Identifiant et type du message affiché.

- Quatrième ligne : date et heure du message

**Informations du journal :**

- Mise à niveau du firmware (New Firmware)

- Cache-bornes ouvert ou fermé (Open, close terminal cover)

- Manipulation détectée et supprimée (Start, End Meter Manipulation)

- Erreur de câblage détectée (Set, End Connection)

- Nouvelle version du firmware MID (New MID part)

- Heure redéfinie (Time: OLD --> NEW)

- Redémarrage du compteur (Meter OFF--> ON)

- Le compteur a reçu un nouveau calibrage (New Meter Calibartion)

- Journal des événements plein (Last Stored Data, Logbook full)

## Dimensions et raccordements

![smart-me Nimbus 100A – Illustration 8](/img/produkte-nimbus-100a/08.png)

## Schéma de raccordement

**Câblage**

Les conducteurs câblés, les conducteurs rigides et les conducteurs souples entre 4-35 mm2 sont autorisés comme lignes d'alimentation. Les conducteurs souples ne doivent être montés qu'avec des embouts adaptés. Vous trouverez de plus amples informations sur les câbles de raccordement dans le guide Quickstarter.

Empreinte des vis : Torx 25

Avant l'installation, les lignes d'alimentation doivent être mises hors tension et protégées contre toute manipulation.

Raccordement avec conducteur neutre passant

![smart-me Nimbus 100A – Illustration 9](/img/produkte-nimbus-100a/09.png)

Schéma de raccordement avec conducteur neutre d'excitation
(le conducteur neutre peut être nettement plus petit que L1, L2 ou L3)

![smart-me Nimbus 100A – Illustration 10](/img/produkte-nimbus-100a/10.png)

## Fonctions des touches

Touche 1 (T1)

Pour associer le compteur à un compte smart-me, appuyez sur la touche 1 pendant 10 secondes lors de la mise en service avec la smart-me Installer App. Un réseau Wifi propre à l'appareil est ensuite créé, auquel le téléphone mobile peut se connecter afin d'y enregistrer les données d'accès Wifi.

Touche 2 (T2)

La touche 2 permet d'ouvrir le journal et la courbe des relevés du compteur. Pour afficher la courbe des relevés du compteur, appuyez sur la touche 2 pendant 4 secondes. Le mot de passe peut ensuite être saisi. Le chiffre actuellement sélectionné est signalé par un clignotement. Pour modifier ce chiffre, appuyez brièvement sur la touche 2. Après 10 secondes, l'affichage passe à la position suivante.

Les mots de passe d'accès comportent 4 chiffres.

Si le mot de passe est correct, la dernière entrée de la courbe des relevés du compteur s'affiche. Pour afficher l'entrée suivante, appuyez brièvement sur la touche 2. Si la touche 2 n'est pas actionnée pendant 60 secondes, l'affichage revient au relevé du compteur.

- **Interface P1**

- **Prise RJ-12 pour modules P1**

- **EX1** - Interface pour commande externe de contacteur (pas encore prise en charge)

- **EX2** - Emplacement pour modules de communication alternatifs (pas encore pris en charge)

- **L1** - LED d'état - allumée en continu en cas de connexion au cloud smart-me

- **L2** - LED d'impulsion - indique la puissance mesurée actuellement en 10'000 Imp / kWh

La LED d'impulsion peut indiquer l'énergie active et l'énergie réactive. Pour passer de la puissance active à la puissance réactive ou inversement, appuyez 10 fois sur la touche T2 à intervalles de 1 s. La ligne inférieure de l'écran indique si la LED affiche actuellement la puissance active ou la puissance réactive.

![smart-me Nimbus 100A – Illustration 11](/img/produkte-nimbus-100a/11.png)

## Interface P1 (interface client)

L'interface P1 du Nimbus permet aux fournisseurs tiers ou aux clients finaux de réutiliser les données mesurées dans leurs propres systèmes de commande ou d'analyse.

Un module de lecture de l'interface P1 avec connecteur RJ-12 est nécessaire à cet effet.
Celui-ci doit prendre en charge le « P1 Companion Standard » de Netbeheer Nederland. Version 5.0.2 (26 février 2016).

Tension :  5V DC, charge maximale :  100mA DC, isolation renforcée par rapport au réseau

[En savoir plus](/schnittstellen/p1-schnittstelle)

## Accessoires

- [Bornes enfichables pour compteur](/drittprodukte/zaehlersteckklemmen-nimbus-100a) - pour remplacer facilement les compteurs sans coupure de courant

## Nettoyage

Nettoyez le boîtier de l'appareil avec un chiffon sec. N'utilisez pas de produits de nettoyage chimiques !

## Remarques relatives à la maintenance et à la garantie

L'appareil ne nécessite aucune maintenance. En cas de dommages (p. ex. dus au transport ou au stockage), vous ne devez effectuer aucune réparation vous-même. L'ouverture de l'appareil entraîne l'annulation du droit à la garantie. Il en va de même si un défaut est dû à des influences extérieures (p. ex. foudre, eau, incendie, températures et conditions météorologiques extrêmes) ainsi qu'en cas d'utilisation ou de traitement inapproprié ou négligent. Les plombs ne doivent être brisés que par des personnes autorisées !

## Informations d'expédition

Numéro d'article : 242065

Nom de l'article : compteur triphasé smart-me Nimbus 100A

Numéro du tarif douanier : 9028.3019

Dimensions et poids sans emballage de livraison : 25.5x18x7 \[cm\] / 1.1kg

Fabricant : smart-me AG, Riedstrasse 18, 6343 Rotkreuz

## Mise en service

[En savoir plus](/konfiguration/inbetriebnahme)

## Téléchargements et déclaration de conformité

[Fiche technique en allemand](https://docs.google.com/document/d/1tcs5EvHC442kjFp2khZIJCFZguj6PGaukyTmDoJuPaU/export?format=pdf)

[Fiche technique en anglais](https://docs.google.com/document/d/1rb7S8jR9PbH3F1A4RE9wVNmU8WbtwwjxydKl-hCU1qI/export?format=pdf)

[Quick Starter](https://drive.google.com/uc?export=download&id=1oyKY5yUPnoNRpJC1e0Gtf_TALMqbHeFH)

[Déclaration de conformité](https://drive.google.com/uc?export=download&id=17rSWI22a6nR7pHccIYKvocBXmn6ZP0QS)

[Schéma de raccordement et schéma électrique \_ZIP\_Files](https://drive.google.com/uc?export=download&id=1GNkax4vqSrV27X_cSXFLTOW-COGTccYi)

## FAQ

<details id="kann-ich-den-zählerstand-auf-null-zurücksetzten">
<summary>Puis-je remettre le relevé du compteur à zéro ?</summary>

Non, comme nos compteurs sont utilisés pour des décomptes, il n'est pas possible de les remettre à zéro.

</details>
