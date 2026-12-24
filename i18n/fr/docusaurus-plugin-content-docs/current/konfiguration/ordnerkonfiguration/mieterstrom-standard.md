---
title: 'Électricité pour les locataires – standard'
slug: '/konfiguration/ordnerkonfiguration/mieterstrom-standard'
description: 'Structure de dossiers pour l''électricité pour les locataires en Allemagne, lorsque tous les consommateurs participent à l''électricité pour les locataires (schéma de mesure standard).'
sidebar_label: 'Électricité pour les locataires – standard'
naechste_schritte: [konfiguration/wenndann-aktionen/alarme]
---
<Menueweg>Réglages → Compteurs et dossiers</Menueweg>

### Tous les consommateurs participent à l'électricité pour les locataires

Cette structure s'applique au [schéma de mesure standard](/planung/standard-messkonzept) : derrière le raccordement de l'immeuble se trouvent uniquement des parties qui participent à l'électricité pour les locataires. Si une seule partie ne participe pas, vous avez besoin à la place de la structure [Électricité pour les locataires avec non-participants](/konfiguration/ordnerkonfiguration/mieterstrom-nicht-teilnehmer).


![smart-me Billing pour l'électricité des locataires en Allemagne – figure 1](/img/konfiguration-billing-mieterstrom/01.png)



## Structure des dossiers

Deux niveaux sont obligatoires : le décompte est configuré au niveau supérieur et nécessite en dessous un dossier par destinataire de facture.

- 1 dossier pour l'immeuble (p. ex. Hauptstrasse 7 électricité pour les locataires)

    - 1 sous-dossier par unité de décompte, c'est-à-dire par logement ou par destinataire de facture

    - 1 sous-dossier « Général » pour la cage d'escalier, l'éclairage extérieur et les départs similaires

    - 1 sous-dossier « Compteurs techniques » pour tout ce qui sera ensuite réparti uniquement au prorata

Nommage des unités de décompte :

- Un bâtiment : désignation du logement (p. ex. APP 1.1, APP 1.2, APP 2.1)

- Plusieurs bâtiments : désignation de la maison et désignation du logement (p. ex. Hauptstrasse 7 APP 1.1)

## Attribution des compteurs

Attribuez les compteurs aux nœuds par glisser-déposer.

**Attribuer directement à l'unité de décompte** : lorsque le destinataire de la facture paie l'intégralité du soutirage de ce compteur.

**Dans le nœud « Compteurs techniques »** : lorsqu'un compteur alimente plusieurs unités de décompte et est ensuite réparti en pourcentage. Exemples : compteur des parties communes, pompe à chaleur pour plusieurs logements.

### Production et bilan

Pour le schéma de mesure standard, deux rôles s'ajoutent, qui n'existent pas sous cette forme dans la structure suisse :

- **Compteur de bilan** : le compteur du raccordement de l'immeuble. Il est référencé dans la tarification.

- **Compteurs de production** : tous les compteurs de l'installation solaire et, le cas échéant, de la batterie.

Tous deux ne sont pas attribués à un logement, mais restent au niveau de l'immeuble. 

### Bornes de recharge

N'attribuez pas les bornes de recharge directement à un logement, mais créez une unité de décompte dédiée. Cela permet de gérer les changements de locataires sans modifier la structure.

Les bornes de recharge d'autres fabricants ne sont pas gérées directement dans smart-me. Créez pour celles-ci un nœud pour le départ e-mobilité et attribuez-y le compteur de départ : vous obtenez ainsi au moins la consommation totale.

### Pour terminer, créez les alarmes en cas de perte de connexion

Vous remarquez ainsi rapidement la défaillance d'un compteur et limitez les lacunes dans les données de mesure.
