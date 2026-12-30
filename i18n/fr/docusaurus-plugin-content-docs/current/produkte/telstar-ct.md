---
title: 'Compteur d''énergie triphasé Telstar CT'
slug: '/produkte/telstar-ct'
description: 'Le smart-me Telstar CT est un compteur d''énergie certifié MID avec interface WiFi intégrée pour la transmission de données en temps réel et raccordement pour transformateurs externes.'
sidebar_label: 'Compteur triphasé Telstar CT'
---
Le smart-me Telstar CT est un compteur d'énergie certifié MID avec interface WiFi intégrée pour la transmission de données en temps réel et raccordement pour transformateurs externes. Le compteur synchronise les valeurs de mesure de manière automatisée et chiffrée dans le cloud smart-me. Les données peuvent être consultées dans le portail smart-me ou exportées via notre interface ouverte vers des systèmes tiers pour y être traitées. Le compteur dispose de deux sorties numériques pour la commande d'appareils sans potentiel.

![Compteur d'énergie triphasé Telstar CT – Illustration 1](/img/produkte-telstar-ct/01.png)

## Accessoires nécessaires

[Transformateurs et accessoires](/drittprodukte/stromwandler)

## Fonctions

- [Installation](/konfiguration/inbetriebnahme) avec la smart-me Installer App gratuite.

- Raccordement pour [transformateurs externes](/drittprodukte/stromwandler) avec des courants de sortie de 0.01A à 6A

- Facturation avec le [smart-me Billing Tool](/konfiguration/billing)

- Commande avec des [actions si/alors](/konfiguration/wenndann-aktionen) ou des [actions déclenchées par un événement](/konfiguration/wenndann-aktionen/ereignisaktionen)

- [Visualisations](/konfiguration/visualisierung)

- [Sorties à contact sans potentiel](/schnittstellen/ein-und-ausgaenge) pour la commande d'appareils externes, dont une avec relais 8A

- Entrée à contact sans potentiel pour signal tarifaire ou [entrée numérique](/schnittstellen/ein-und-ausgaenge)

- [Interfaces](/schnittstellen/api) via API, CSV, MSCONS et IS-E

- Connexion de données chiffrée en temps réel vers le cloud smart-me

## Données techniques

| Caractéristique | Valeur |
| --- | --- |
| Certification du produit | CE, MID 2014 / 32 / EU, courbe de charge CH / énergie réactive, RED |
| Classe de précision pour énergie active/énergie réactive | B (MID) / 2 (IEC) |
| Direction | +A (soutirage), -A (injection), +R, -R |
| Quadrants | Q1, Q2, Q3, Q4 |
| Tension du réseau | 3x230/400VAC 50Hz |
| Plage de mesure du courant Imin-Iref(Imax) | 0.01-1(6)A |
| Section des conducteurs | 0.5 - 6 mm² |
| Rapport de transformation | 1:1 à 20'000:1 ou 5:5 à 20'000:5 |
| Catégorie d'appareil de mesure | CAT III |
| Plage de température | -25°C à +70°C |
| Humidité relative de l'air | Moyenne annuelle 75%, sans condensation<br />brièvement 95%, sans condensation |
| Valeurs de mesure | Énergie active (kWh), puissance active (kW)<br />Énergie réactive (kvarh), puissance réactive (kvar)<br />Courant (A), tension (V), facteur de puissance (cosφ) |
| Consommation propre de l'appareil | < 0.8W par phase |
| Tarifs | 2 via l'entrée tarifaire numérique E1, tarifs virtuels illimités dans le cloud smart-me |
| Sortie S0 | 1'000 Imp/kWh |
| Entrée numérique E1 | Entrée tarifaire sans potentiel (12VDC / 230 VAC) |
| Sorties numériques S0-0, S-1 | Sorties sans potentiel (SG Ready), 12 VDC / 230 VAC<br />S0-0: max. 0.4W<br />S-1: max. 8A@230VAC ou 5A@12VDC |
| Communication | WLAN IEEE 802.11 b/g/n (2.4 GHz) |
| Volume de données | < 75MB/mois |
| Norme de sécurité Wi-Fi | WEP, WPA-PSK/WPA2-PSK |
| Débit de données | < 0.1 Mbit/s |
| Mémoire de données | 2 mois |
| Classe de protection | II |
| Indice de protection boîtier/raccordements, utilisation | IP20 / IP51 (monté dans une armoire électrique), intérieur |
| Montage | Rail DIN |
| Dimensions | 5 modules, L:90mm l:90mm H:65.7mm |
| Emplacement des serveurs | Suisse |

## Exigences techniques relatives aux transformateurs

Les transformateurs de courant les plus divers peuvent être utilisés avec le Telstar CT. Les exigences de base sont les suivantes :

- Rapport du transformateur de courant : 1:1 à 20'000:1 ou 5:5 à 20'000:5
    Le nombre secondaire peut être n'importe quel nombre entier compris entre 1 et 5.
    Le nombre primaire, n'importe quel nombre entier compris entre 1 et 20'000.

- Courant de sortie : 1A à 5A

- Puissance de sortie : au moins 1VA ou plus (recommandation 5VA)

- Type : ouvert ou fermé

- Classe de précision : 1 ou mieux\*

\*Si les compteurs doivent être utilisés à des fins de facturation, des transformateurs étalonnés répondant au moins à la classe 0.5 ou inférieure sont nécessaires.

Vous trouverez des recommandations concernant les transformateurs et les accessoires sur la page : [Transformateurs de courant et accessoires](/drittprodukte/stromwandler) 

## Écran

<div className="row">
<div className="col col--6">

**Valeur / symbole Description**

- 1.8.1 Code OBIS du relevé du compteur affiché

- T1 Tarif actif (tarif 1 ou tarif 2)

- Flèche Sens du courant (droite soutirage / gauche injection)

- Réception (barres) Intensité du signal WiFi

- 0000053.2 Relevé du compteur

- 5520W Puissance mesurée actuellement avec unité

- kWh Unité du relevé du compteur affiché

- M Fonction qui n'est plus utilisée (peut être ignorée)

</div>
<div className="col col--6 bild--mitte">

![Compteur d'énergie triphasé Telstar CT – Illustration 2](/img/produkte-telstar-ct/02.png)

</div>
</div>

Le compteur est doté d'un écran défilant. Les points décrits ci-dessous s'affichent l'un après l'autre. Après le dernier point, le premier point s'affiche à nouveau.

**Relevé du compteur (code OBIS suivi du relevé du compteur)**

- 1.8.1 (A+) Énergie active soutirage tarif 1
- 1.8.2 (A+) Énergie active soutirage tarif 2
- 2.8.1 (A-) Énergie active injection tarif 1
- 2.8.2 (A-) Énergie active injection tarif 2
- 1.8.0:5A (A+) Énergie active total soutirage base 5A
- 2.8.0:5A (A-) Énergie active total injection base 5A
- 5.8.0 (Q1) Énergie réactive inductive soutirage total
- 6.8.0 (Q2) Énergie réactive capacitive soutirage total
- 7.8.0 (Q3) Énergie réactive inductive injection total
- 8.8.0 (Q4) Énergie réactive capacitive injection total

**Facteur de transformation (code OBIS suivi d'informations)**

- 0.4.2       Facteur de transformation (y c. impulsions S0 / kWh)

- Firmware (code OBIS suivi d'informations)

- C.1.6 Ch: 2218 Somme de contrôle du firmware
- 0.2.0 V 1.1 Version du firmware

**Affichage des erreurs (code OBIS suivi de messages d'erreur)**

- C.60.9 Fraud Flag (tentative de fraude possible détectée)
- PhL: 1 seule la phase L1 est raccordée
- PhL: 2 seule la phase L2 est raccordée
- PhL: 3 seule la phase L3 est raccordée
- PhL: 23 phase L1 non raccordée
- PhL: 13 phase L2 non raccordée
- PhL: 12 phase L3 non raccordée
- Ordre des phases correct : les chiffres sont allumés en continu
- Ordre des phases incorrect : les chiffres clignotent

## Dimensions et raccordements

Les données \*.DXF et \*.DWG se trouvent dans l'archive ZIP dans les téléchargements.

### Dimensions \[mm\]

![Compteur d'énergie triphasé Telstar CT – Illustration 3](/img/produkte-telstar-ct/03.png)

![Compteur d'énergie triphasé Telstar CT – Illustration 4](/img/produkte-telstar-ct/04.png)

### Schéma de raccordement

![Compteur d'énergie triphasé Telstar CT – Illustration 5](/img/produkte-telstar-ct/05.jpg)

## Définir le rapport de transformation du Telstar CT

<div className="row">
<div className="col col--7">

1.  En haut à droite, cliquer sur le symbole de la roue dentée (Paramètres (Einstellungen)) 

2.  Éditer (Editieren) 

3.  Paramètres généraux (Allgemeine Einstellungen) 

4.  Saisir le rapport de transformation (Wandlerverhältnis) 

5.  Le rapport de transformation peut être verrouillé. Cela sert de protection contre les modifications involontaires par des personnes non autorisées. Pour déverrouiller le rapport de transformation, l'appareil doit être installé à nouveau avec l'app smart-me. Lors de la réinstallation, la suppression n'est pas nécessaire.

Remarque : la saisie du rapport de transformation ne modifie pas les données historiques enregistrées. C'est pourquoi cette étape doit être effectuée immédiatement après la mise en service.

</div>
<div className="col col--5 bild--mitte">

![Compteur d'énergie triphasé Telstar CT – Illustration 6](/img/produkte-telstar-ct/06.png)

</div>
</div>

## Fonctions des touches

![Compteur d'énergie triphasé Telstar CT – Illustration 7](/img/produkte-telstar-ct/07.png)

T1 Touche pour l'installation

Lorsque la touche T1 est maintenue enfoncée pendant 10 secondes, un WiFi local est créé pour l'installation

T1 + T2 Redémarrage

Appuyer simultanément sur les touches T1 et T2 pendant 10 secondes pour forcer un redémarrage.

T2 Fonctions spéciales

Court : si T2 est maintenue enfoncée >2s, la lampe LED verte change d'état (d'allumée à éteinte ou d'éteinte à allumée). Lorsqu'elle est activée, elle indique l'état de la connexion 

🟢 Verte allumée : connecté au cloud smart-me

 ☀︎ Verte clignotante : établissement de la connexion ou aucune connexion

Long : si T2 est maintenue enfoncée >8s, l'affichage de la puissance bascule entre puissance active et puissance réactive. En outre, la LED d'impulsions d'étalonnage bascule entre énergie active et énergie réactive.

Très long : si T2 est maintenue enfoncée >14s, la sortie d'impulsions S0-0 bascule entre puissance active et puissance réactive.

Remarque : ce réglage modifie uniquement l'affichage à l'écran, et non dans le cloud smart-me (app et site web). Si l'énergie réactive doit être affichée dans le cloud, cela doit être défini dans les paramètres généraux (allgemeine Einstellungen). 

## LED

<div className="row">
<div className="col col--7 bild--mitte">

![Compteur d'énergie triphasé Telstar CT – Illustration 8](/img/produkte-telstar-ct/08.png)

</div>
<div className="col col--5">

🟢 LED verte - État de la connexion

- Indique l'état de la connexion au cloud smart-me. a) Clignotante = erreur de connexion b) Toujours allumée = connexion OK

</div>
</div>

<div className="row">
<div className="col col--5 bild--mitte">

![Compteur d'énergie triphasé Telstar CT – Illustration 9](/img/produkte-telstar-ct/09.png)

</div>
<div className="col col--7">

🔴 LED rouge - LED d'impulsions

- Indique la puissance active ou réactive actuellement soutirée en 1000 impulsions/kWh ou 1000 impulsions/kVArh. La touche T2 permet de définir si la puissance active ou la puissance réactive est affichée.

- Par exemple : une LED portant l'indication « 1000 impulsions/kWh » clignote 1000 fois lorsque 1 kilowattheure (kWh) d'énergie a été soutiré ou injecté. Si les 1000 impulsions ont été comptées en l'espace de 1 heure, une puissance constante de 1 kW a été mesurée.

</div>
</div>

## Configurer les entrées et sorties

Le Telstar CT dispose de deux sorties numériques et d'une entrée numérique, qui peuvent être utilisées comme entrées et sorties d'impulsions ou comme contact sans potentiel commutable. Vous trouverez plus de détails à ce sujet sur la page wiki [Entrées et sorties](/schnittstellen/ein-und-ausgaenge) 

Sur l'une de ses sorties numériques, le Telstar CT dispose d'un relais capable de commuter jusqu'à 8A.

## Technologie Mesh

En cas de réception WiFi très faible ou absente, le Telstar CT se connecte automatiquement via la fonction Mesh à un autre compteur voisin à portée. Celui-ci prend alors en charge la communication avec le cloud smart-me. La technologie Mesh garantit une plus grande disponibilité des compteurs vis-à-vis du cloud smart-me. Il n'est pas possible de désactiver la fonction Mesh sur le compteur. Lorsque [Modbus TCP](/schnittstellen/modbus-tcp) est activé, des restrictions spécifiques s'appliquent.

## Transformateurs et accessoires

Vous trouverez des recommandations concernant les transformateurs et les accessoires sur la page : [Transformateurs de courant et accessoires](/drittprodukte/stromwandler) 

Aucun de ces produits n'est distribué par smart-me AG ni proposé comme accessoire lors de l'achat. Veuillez acheter ces produits directement auprès du fabricant. 

### Informations d'expédition

Numéro d'article : 212062 

Nom de l'article : 3-Phasen Energiezähler Telstar CT MID Wifi

Numéro de tarif douanier : 9028.3019

Poids avec emballage : 315g

## Téléchargements et déclaration de conformité

[Fiche technique en allemand](https://docs.google.com/presentation/d/1x3jFxCGivswGkcCu-2lQZ4jwOIfHecJHIx7F-JriRCg/export/pdf)

[Fiche technique en anglais](https://docs.google.com/presentation/d/18m_q9MHgCx7ZJCGQnOY_EMU0SPnOfEqGXRiOpeSxHgA/export/pdf)

[Déclaration de conformité CE](https://drive.google.com/uc?export=download&id=1mcZJJhHeKQ1wN0q8yE8ROKnRZXx-wo3b)

[Schéma de raccordement fichiers ZIP](https://drive.google.com/uc?export=download&id=1aIXTi2VFA2XxJBLnIs_gOVc5GDLnuzYR) (les données \*.DXF et \*.DWG se trouvent dans l'archive ZIP)

[Quick Starter](https://drive.google.com/uc?export=download&id=1849MrSzDh6XTIMeFuHzzAACsGBk4vfpb)

## FAQ

<details id="in-welchem-intervall-senden-die-zähler-daten">
<summary>À quel intervalle les compteurs envoient-ils des données ?</summary>

- Toutes les 15 minutes, soit à xx:00:00, xx:15:00, xx:30:00 et xx:45:00. Les données nécessaires à la courbe de charge sont ainsi envoyées. En cas d'interruption de la connexion, ces données sont enregistrées localement et envoyées ultérieurement.

- En outre, au moins toutes les 330 secondes.

- Ensuite, lorsque l'un des événements suivants se produit :

    - Variation du relevé du compteur supérieure à 100Wh

    - Variation de puissance supérieure à 100W

    - Variation de courant supérieure à 1A

    - Variation de tension supérieure à 1V

    - Chaque seconde, lorsque le compteur est sélectionné dans la GUI (portail smart-me)

</details>

<details id="kann-ich-den-zählerstand-auf-null-zurücksetzen">
<summary>Puis-je remettre le relevé du compteur à zéro ?</summary>

Non, étant donné que nos compteurs sont utilisés pour des décomptes, il n'est pas possible de les remettre à zéro.

</details>
