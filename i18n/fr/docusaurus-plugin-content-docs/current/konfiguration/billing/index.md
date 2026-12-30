---
title: 'Décompter l''énergie (Suisse)'
slug: '/konfiguration/billing'
description: 'Vous avez besoin d''un abonnement smart-me Professional pour pouvoir établir des décomptes de frais d''énergie.'
sidebar_label: 'Facturation'
naechste_schritte: [konfiguration/billing/einstellungen]
vorheriger_schritt: konfiguration/wenndann-aktionen/alarme
---
<Menueweg>Facturation</Menueweg>

<Knopf href="/konfiguration/billing-deutschland">Vers le décompte pour l'Allemagne</Knopf>

### Condition préalable

Vous avez besoin d'un abonnement smart-me Professional pour pouvoir établir des décomptes de frais d'énergie. 

## Configurer le décompte étape par étape

**Conseil :** L'assistant de configuration vous guide à travers la configuration. Vous le trouverez dans l'[AppLAB](/konfiguration/applab) sous « Configuration du billing » (Billing-Konfiguration).

Avec ce guide étape par étape, nous souhaitons vous aider à configurer votre billing. Veuillez noter qu'il ne s'agit que d'un exemple dont vous pouvez vous inspirer. Selon la structure de votre immeuble, il y aura des différences par rapport à notre exemple. 

Chaque étape a sa propre page. Vous pouvez les parcourir dans l'ordre — la suite est indiquée au bas de chaque page — ou passer directement d'ici à l'étape où vous en êtes.

<Ablauf land="ch" bis="konfiguration/billing/rechnung-erstellen" />

## Outils

[Calculateur de tarifs d'électricité smart-me](/konfiguration/billing/stromtarife-definieren/stromtarif-rechner)

## Webinaire smart-me Billing de A à Z

Notre webinaire explique étape par étape comment établir des décomptes de frais d'énergie avec l'outil de billing :

<div className="row">
<div className="col col--6">

<Video src="0AvKOogoW5Q" title="Vidéo YouTube, smart-me Billing pour utilisateurs avancés" />

</div>
<div className="col col--6">

<Video src="mK1HYLRtBUI" title="Vidéo YouTube, smart-me Billing - modifier les tarifs virtuels, la puissance de pointe et la location du compteur" />

Contenu de la vidéo

- Configuration du passage des heures pleines et heures creuses au tarif unique

- Adaptation des prix des tarifs virtuels

- Puissance de pointe

- Location du compteur

</div>
</div>

## Exemples de factures smart-me Billing

<div className="row">
<div className="col col--6 bild--mitte">

<Embed src="https://drive.google.com/file/d/1vVJ5y0_sV8l2NgH8Pf-gJCn36MmDXWfe/preview" height="340px" title="Drive, exemple de décompte de frais d'énergie.pdf" />

[Exemple : décompte d'électricité (.pdf)](https://drive.google.com/file/d/1vVJ5y0_sV8l2NgH8Pf-gJCn36MmDXWfe/view?usp=sharing)

</div>
<div className="col col--6 bild--mitte">

<Embed src="https://drive.google.com/file/d/1-YR543M1bawFrKgrj-MsQR5Es_wKFzRu/preview" height="340px" title="Drive, exemple de facture DIFEE frais de chauffage.pdf" />

[Exemple : décompte DIFEE (.pdf)](https://drive.google.com/file/d/1-YR543M1bawFrKgrj-MsQR5Es_wKFzRu/view?usp=sharing)

</div>
</div>

## Remarques utiles sur les données tarifaires

### Visualisation

<div className="row">
<div className="col col--7">

Dans la vue standard du dossier de l'unité de décompte (p. ex. un appartement), une nouvelle tuile s'affiche désormais. Elle indique les relevés du compteur pour les tarifs virtuels. Un clic sur cette tuile affiche le profil de charge des tarifs virtuels. 

</div>
<div className="col col--5 bild--mitte">

![Billing : décompter l'énergie – illustration 12](/img/konfiguration-billing/12.jpg)

</div>
</div>

### Comment le courant solaire est-il réparti

Pour le tarif solaire vRCP, la plateforme smart-me utilise le compteur de production (compteur PV) et le compteur de bilan au point de raccordement de l'immeuble. Elle calcule à partir de ces données la consommation et la part de courant solaire en pour cent.

Vous n'avez plus besoin d'un compteur virtuel de consommation totale que pour le tarif solaire (legacy) et le tarif batterie (legacy).

Chaque compteur électrique (locataire) a ainsi droit à la même part de courant solaire par 15 minutes, p. ex. 40% de sa consommation en kWh. Il n'est pas possible d'accorder une priorité à certains participants, p. ex. à la maison équipée de l'installation solaire.

Exemple d'attribution du courant solaire

- Consommation totale 10kWh

- Courant solaire 6kWh (60% solaire / 40% réseau)

- Locataire 1 consommation 6kWh (3,6kWh solaire / 2,4kWh réseau)

- Locataire 2 consommation 4kWh (2,4kWh solaire / 1,6 kWh réseau)

La précision peut être améliorée en configurant le compteur de bilan pour le tarif solaire.

<div className="bild--voll">

![Billing : décompter l'énergie – illustration 13](/img/konfiguration-billing/13.png)

</div>
