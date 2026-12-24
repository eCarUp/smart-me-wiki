---
title: 'Électricité pour les locataires avec non-participants'
slug: '/konfiguration/ordnerkonfiguration/mieterstrom-nicht-teilnehmer'
description: 'Structure de dossiers pour l''électricité pour les locataires en Allemagne selon le schéma de mesure MKD3, lorsque certaines parties continuent de s''approvisionner auprès du fournisseur d''énergie.'
sidebar_label: 'Électricité pour les locataires avec non-participants'
naechste_schritte: [konfiguration/wenndann-aktionen/alarme]
---
<Menueweg>Réglages → Compteurs et dossiers</Menueweg>

### Certaines parties ne participent pas

Cette structure s'applique au [schéma de mesure MKD3](/planung/mkd3-messkonzept-nicht-teilnehmer) : derrière le raccordement de l'immeuble se trouvent à la fois des participants à l'électricité pour les locataires et des parties qui continuent d'acheter leur électricité directement auprès du fournisseur d'énergie.

La différence avec la structure standard ne réside pas dans la forme de l'arborescence des dossiers, mais dans **qui y est facturé et quels compteurs constituent le bilan**. La participation n'est pas une propriété du compteur, mais du contrat. La structure doit pouvoir le refléter, même si une partie change en cours d'année.

![smart-me Billing pour l'électricité pour les locataires en Allemagne – figure 2](/img/konfiguration-billing-mieterstrom/02.png)


## Structure des dossiers

- 1 dossier pour l'immeuble (p. ex. Hauptstrasse 7 Mieterstrom)

    - 1 sous-dossier par unité de décompte **participante**

    - 1 sous-dossier « Général » pour la cage d'escalier, l'éclairage extérieur et les départs similaires

    - 1 sous-dossier « Non-participants » pour les parties hors de l'électricité pour les locataires

    - 1 sous-dossier « Compteurs techniques » pour tout ce qui est réparti au prorata

Le nœud « Non-participants » n'est pas facturé. Il existe pour que les compteurs de ces parties restent visibles et puissent être déplacés lors d'un changement de contrat sans modifier la structure.

## Attribution des compteurs

Comme pour la structure standard : attribuez le compteur directement à l'unité de décompte si le destinataire de la facture supporte l'intégralité du soutirage, sinon placez-le dans le nœud « Compteurs techniques ».

### Production et bilan : c'est ici que se situe la différence

Avec le MKD3, le compteur du raccordement de l'immeuble n'est **pas** référencé comme compteur de bilan. Il mesure aussi la consommation des non-participants et fausserait le bilan.

À la place :

- **Bilan** (Bilanz) : tous les appartements participants, les places de stationnement et la production

- **Production** (Produktion) : tous les compteurs de production de l'installation solaire

- **Compteur du raccordement de l'immeuble** (Hausanschlusszähler) : uniquement pour une vérification ultérieure, pas dans la tarification


### Ce que cela signifie pour le décompte

Avec le MKD3, la somme de l'électricité du réseau vendue ne correspond **pas** à la facture du fournisseur d'énergie, et la quantité injectée ne correspond pas à la valeur du compteur du raccordement de l'immeuble. C'est normal : la rétribution pour les non-participants a lieu une seule fois par période de décompte.

Ne vous attendez donc pas à ce que les chiffres concordent au kilowattheure près : la vérification se déroule autrement qu'avec le schéma de mesure standard.

### Bornes de recharge

Créez une unité de décompte propre pour chaque borne de recharge, sans l'attribuer à l'appartement. Si un non-participant dispose de sa propre borne de recharge, celle-ci se place sous le nœud « Non-participants ».

### Pour terminer, créez les alarmes en cas de perte de connexion

Vous remarquerez ainsi rapidement la défaillance d'un compteur et limiterez la lacune dans les données de mesure.
