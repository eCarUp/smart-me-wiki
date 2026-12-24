---
title: 'Décompte d''énergie (Suisse)'
slug: '/konfiguration/billing'
description: 'Vous avez besoin d''un abonnement smart-me Professional pour pouvoir établir des décomptes de frais d''énergie.'
sidebar_label: 'Facturation'
naechste_schritte: [konfiguration/billing/einstellungen]
vorheriger_schritt: konfiguration/wenndann-aktionen/alarme
---
<Menueweg>Facturation</Menueweg>

<Knopf href="/konfiguration/billing-deutschland">Vers le décompte pour l'Allemagne</Knopf>

### Prérequis

Vous avez besoin d'un abonnement smart-me Professional pour pouvoir établir des décomptes de frais d'énergie. 

## Configurer le décompte étape par étape

Avec ce guide étape par étape, nous souhaitons vous aider à configurer votre Billing. Veuillez noter qu'il s'agit uniquement d'un exemple dont vous pouvez vous inspirer. Selon la structure de votre immeuble, il y aura des différences par rapport à notre exemple. 

Chaque étape a sa propre page. Vous pouvez les parcourir dans l'ordre — au bas de chaque page, vous trouverez la suite — ou accéder directement ici à l'étape où vous en êtes.

<Ablauf land="ch" bis="konfiguration/billing/rechnung-erstellen" />

## Outils

[Calculateur de tarifs d'électricité smart-me](/konfiguration/billing/stromtarife-definieren/stromtarif-rechner)

## Webinaire smart-me Billing de A à Z

Notre webinaire explique étape par étape comment établir des décomptes de frais d'énergie avec l'outil Billing :

<div className="row">
<div className="col col--6">

<Video src="0AvKOogoW5Q" title="Vidéo YouTube, smart-me Billing pour utilisateurs avancés" />

</div>
<div className="col col--6">

<Video src="mK1HYLRtBUI" title="Vidéo YouTube, smart-me Billing - tarifs virtuels, puissance de pointe, modifier la location du compteur" />

Contenu de la vidéo

- Configuration des heures pleines et des heures creuses en tarif unique

- Adaptation des prix des tarifs virtuels

- Puissance de pointe

- Location du compteur

</div>
</div>

## Exemples de factures smart-me Billing

<div className="row">
<div className="col col--6 bild--mitte">

<Embed src="https://drive.google.com/file/d/1vVJ5y0_sV8l2NgH8Pf-gJCn36MmDXWfe/preview" height="340px" title="Drive, exemple de décompte des frais d'énergie.pdf" />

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

Dans la vue standard du dossier de l'unité de décompte (p. ex. un appartement), une nouvelle tuile s'affiche désormais. Elle indique les relevés du compteur pour les tarifs virtuels. Un clic sur cette tuile affiche la courbe de charge des tarifs virtuels. 

</div>
<div className="col col--5 bild--mitte">

![Billing : décompte d'énergie – Illustration 12](/img/konfiguration-billing/12.jpg)

</div>
</div>

### Comment l'électricité solaire est-elle répartie

La plateforme smart-me utilise le compteur de production (compteur PV) pour déterminer la quantité d'électricité produite et le compteur virtuel de consommation totale pour déterminer la quantité d'électricité consommée. Une part en pourcentage de l'électricité solaire en est déduite. 

Chaque compteur d'électricité (locataire) a ainsi droit à la même part d'électricité solaire par tranche de 15 minutes, p. ex. 40% de sa consommation en kWh.

Exemple de répartition de l'électricité solaire

- Consommation totale 10kWh

- Électricité solaire 6kWh (60% solaire / 40% réseau)

- Consommation locataire 1 6kWh (3,6kWh solaire / 2,4kWh réseau)

- Consommation locataire 2 4kWh (2,4kWh solaire / 1,6 kWh réseau)

La précision peut être améliorée en configurant le compteur de bilan pour le tarif solaire.

<div className="bild--voll">

![Billing : décompte d'énergie – Illustration 13](/img/konfiguration-billing/13.png)

</div>
