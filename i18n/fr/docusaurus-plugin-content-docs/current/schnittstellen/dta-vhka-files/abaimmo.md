---
title: 'AbaImmo'
slug: '/schnittstellen/dta-vhka-files/abaimmo'
description: 'Fichiers d''échange DTA-VHKA avec AbaImmo'
sidebar_label: 'AbaImmo'
---
## Fichiers d'échange DTA-VHKA avec AbaImmo

## Remarques essentielles sur le décompte avec AbaImmo et smart-me

- Le décompte et la répartition des frais selon le DIFEE (Décompte individuel des frais d'énergie et d'eau) sont effectués dans le système smart\-me.

- Chaque unité de décompte dans AbaImmo qui doit être interrogée doit exister de manière identique dans smart-me

- Pour que le décompte soit correct, les baux ainsi que les logements vacants doivent être saisis dans toutes les unités pour chaque période de décompte !

- L'état locatif d'AbaImmo est automatiquement comparé avec smart-me.

- Pour pouvoir utiliser cette fonction, l'électricité ainsi que les frais de chauffage et les charges accessoires doivent avoir la même période de décompte.


## Implémentation actuelle

Actuellement pris en charge :

- Transmission de la valeur en kWh, m3, pour mille ou prix d'un tarif unique pour la chaleur, le froid, l'eau chaude sanitaire et l'eau froide, ainsi que d'un tarif d'électricité unique

- Transmission de valeurs en pour mille ou de prix sous forme de somme de tarifs, p. ex. pour l'électricité


Non pris en charge :

- Transmission séparée des tarifs d'électricité (p. ex. électricité de pointe, électricité du réseau et électricité solaire séparément)


![AbaImmo – Figure 1](/img/schnittstellen-dta-vhka-files-abaimmo/01.png)

### Configuration recommandée

Dans un RCP (regroupement dans le cadre de la consommation propre), la manière la plus simple d'organiser la transmission des données est la suivante :

- L'électricité est transmise sous forme de montant en CHF ; les prix des différents tarifs doivent pour cela être saisis dans smart-me.

- La chaleur, le froid, l'eau chaude sanitaire et l'eau froide sont le plus simplement transmis sous forme de valeur en pour mille.

- Les coûts d'électricité de l'immeuble pour les pompes à chaleur et les chauffe-eau ne sont pas transmis. Ces coûts peuvent être saisis au préalable dans AbaImmo sous forme d'écriture comptable.


### Configuration du côté d'AbaImmo et déroulement de l'échange

1.  Accède à Y471, sélectionne le numéro d'immeuble et active l'interface VHKA.

2.  Crée une période de décompte pour l'électricité et/ou les frais de chauffage et charges accessoires.

3.  Sous Y471, accède à « Compteurs » et crée des requêtes de compteurs adaptées à l'immeuble.

    p. ex. : 

    \- Compteur de chaleur, spécifique à l'objet, frais de chauffage, consommation uniquement

    \- Eau chaude sanitaire, spécifique à l'objet, frais d'eau chaude sanitaire, consommation uniquement

    \- Eau froide, spécifique à l'objet, frais d'eau, consommation uniquement

4.  Accède aux paramètres d'application Y621 

5.  Dans l'onglet « HK/NK », saisis une société de relevé nommée « smart-me »

6.  Accède à Y11 Fichier des immeubles

7.  Dans l'onglet Standard/Société de relevé VHKA, enregistre maintenant la société de relevé « smart-me » pour les immeubles souhaités

8.  Enregistre maintenant la société de relevé « smart-me » pour chaque objet de l'immeuble à interroger, au moyen du numéro VHKA d'AbaImmo.

    Cet enregistrement détermine si la requête est effectuée ou ignorée dans le fichier de requête.

9.  Accède maintenant à Y2312 Traiter l'interface VHKA

10.  Sélectionne maintenant l'immeuble souhaité et l'emplacement d'enregistrement du fichier VHKA.

11.  Exporte maintenant le fichier afin de le téléverser ensuite dans smart-me.

![AbaImmo – Figure 2](/img/schnittstellen-dta-vhka-files-abaimmo/02.png)

![AbaImmo – Figure 3](/img/schnittstellen-dta-vhka-files-abaimmo/03.png)

![AbaImmo – Figure 4](/img/schnittstellen-dta-vhka-files-abaimmo/04.png)

![AbaImmo – Figure 5](/img/schnittstellen-dta-vhka-files-abaimmo/05.png)

12\. Dans smart-me, accède à **Facturation → Immeubles et tarifs → DIFEE** (Abrechnung → Liegenschaften und Tarife → VEWA) et vérifie si le DIFEE est activé ou inactif.

\--> s'il est activé, il faut vérifier s'il existe une période de décompte identique à celle du fichier de requête d'AbaImmo ; si ce n'est pas le cas, en saisir une correspondante.

13\. Accède maintenant à « Factures » (Rechnungen), sélectionne l'immeuble et clique à droite sur « exporter » (exportieren)

14\. Choisis le type d'export « AbaImmo » et configure les informations selon la sélection. Note que l'électricité n'est disponible qu'à partir de la V2025.

15\. Sélectionne maintenant le fichier à téléverser et clique sur « exporter » (exportieren). Une fois le calcul terminé, le fichier est prêt à être téléchargé.

16. Télécharge le fichier complété sur ton ordinateur au moyen de « Télécharger » (Herunterladen).

17\. Téléverse maintenant le fichier téléchargé dans AbaImmo sous Y2312 Traiter l'interface (import).

18\. Consulte les données téléversées sous Y2311. (Sélectionne le numéro d'immeuble)

![AbaImmo – Figure 6](/img/schnittstellen-dta-vhka-files-abaimmo/06.png)

### Comparaison des données entre AbaImmo et smart-me

Pour que le fichier puisse être lu correctement, l'ObjektID Abacus correspondant doit être enregistré dans smart-me sous les clés externes du smart-me Billing.

1.  Ouvre le fichier exporté dans un éditeur.

2.  Recherche dans le fichier l'ObjektID (4) de chacun des logements.

3.  Saisis l'ObjektID (4) pour l'unité de logement correspondante dans le smart-me Billing, sous les clés externes.


![AbaImmo – Figure 7](/img/schnittstellen-dta-vhka-files-abaimmo/07.png)

![AbaImmo – Figure 8](/img/schnittstellen-dta-vhka-files-abaimmo/08.png)

### Relier l'ObjektID aux unités de décompte

Pour chaque unité de décompte dans smart-me, un ObjektID du fichier doit être disponible. L'ObjektID AbaImmo doit maintenant être relié au logement via les clés externes.

Selon l'exemple ci-dessus, l'appartement de 4,5 pièces avec l'ID « 1101 » en 4e position est maintenant relié au logement 303-2.2 dans smart-me.

![AbaImmo – Figure 9](/img/schnittstellen-dta-vhka-files-abaimmo/09.png)

### Effectuer l'imputation sur les centres de coûts dans AbaImmo

Si des écritures préalables sur les centres de coûts sont nécessaires dans AbaImmo, elles peuvent être reprises du CSV récapitulatif de chaque facture créée.

C'est généralement le cas pour l'électricité, qui n'est transmise que sous forme de position unique. Pour les écritures dans ce cas, l'électricité solaire et l'électricité du réseau doivent être comptabilisées. Les parts individuelles peuvent être reprises du CSV pour répartir les recettes.

Cela sera souvent nécessaire pour la répartition de l'électricité solaire, puisque l'origine de cette information se trouve dans le système smart-me.

Pour les autres centres de coûts, il existe généralement des factures externes qui peuvent être comptabilisées.

1.  Accède au smart-me Billing via l'onglet Facturation (Rechnungsstellung)

2.  Sélectionne l'immeuble

3.  Sélectionne la période de facturation et crée une facture

4.  Une fois la facture de la période correspondante créée, ouvre le CSV récapitulatif


![AbaImmo – Figure 10](/img/schnittstellen-dta-vhka-files-abaimmo/10.png)

![AbaImmo – Figure 11](/img/schnittstellen-dta-vhka-files-abaimmo/11.png)

On y trouve les kWh et m3 vendus ainsi que le prix par tarif, par unité de décompte et au total.

Avec cette valeur totale du tarif concerné, une écriture peut être effectuée dans AbaImmo, puis répartie de manière appropriée en pour mille avec le fichier DTA-VHKA.
