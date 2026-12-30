---
title: 'Compteurs virtuels'
slug: '/konfiguration/virtuelle-zaehler'
description: 'Les compteurs virtuels permettent d''effectuer des opérations mathématiques sur plusieurs compteurs physiques.'
sidebar_label: 'Compteurs virtuels'
---
<Menueweg>Réglages → Compteurs virtuels</Menueweg>

Les compteurs virtuels permettent d'effectuer des opérations mathématiques sur plusieurs compteurs physiques. Ils sont le plus souvent utilisés en lien avec smart-me Billing.

## Prérequis

Vous avez besoin de licences Professional aussi bien pour les compteurs réels à partir desquels vous créez le compteur virtuel que pour le compteur virtuel lui-même.

## Utilisation

Pour le tarif solaire vRCP dans le [Billing](/konfiguration/billing), vous n'avez pas besoin de compteur virtuel de consommation totale. Les compteurs de bilan et de production suffisent.

Dans le Billing, vous avez besoin d'un compteur virtuel dans les cas suivants :

- Plusieurs installations solaires ou plusieurs raccordements d'un immeuble sont mesurés séparément : faites-en la somme.

- Vous utilisez le tarif solaire (legacy) ou le tarif batterie (legacy) : faites la somme de tous les consommateurs (consommation totale).


Visualisations

- Si le compteur de bilan n'a pas été installé dans un immeuble, il peut être nécessaire de calculer la consommation totale pour certaines [visualisations](/konfiguration/visualisierung).

- Si un immeuble comporte des installations solaires mesurées séparément et qu'une visualisation avec le solaire est souhaitée.


### Restriction

Dans le Billing, les compteurs virtuels ne peuvent pas être attribués à une unité de décompte.

- Les compteurs virtuels peuvent certes être utilisés pour les structures tarifaires virtuelles dans le Billing, mais il n'est pas autorisé d'établir un décompte avec des compteurs calculés virtuellement. C'est pourquoi le choix d'un compteur virtuel n'est pas proposé dans le Billing.


## Créer un compteur virtuel

Pour créer un compteur virtuel, procédez comme suit :

- Connectez-vous sur le [site web](https://web.smart-me.com/login/) smart-me.

- Cliquez sur Réglages (Konfiguration)

- Sélectionnez Compteurs virtuels (Virtuelle Zähler)

- Cliquez sur Ajouter (Hinzufügen)

- Saisissez un nom pour le compteur virtuel.

- Un clic dans le champ de texte de la formule affiche tous les compteurs disponibles.

- Il faut ensuite insérer un opérateur et le confirmer avec Enter (p. ex. "+")

- Ajoutez tous les compteurs souhaités et complétez-les avec l'opérateur correspondant.


Remarque : si le compteur virtuel est créé comme compteur de consommation totale pour le Billing, nous recommandons de lui attribuer le nom Consommation totale (Gesamtverbrauch).

![Compteurs virtuels – Figure 1](/img/konfiguration-virtuelle-zaehler/01.png)

### Opérateurs pris en charge

- () Parenthèses

- + Plus

- − Moins

- \* Multiplication

- / Division

- abs() Valeur absolue


## Créer un compteur de consommation totale pour le tarif solaire et le tarif batterie

La fonction Additionner tous les compteurs d'électricité (Summiere alle Stromzähler) est utile lorsqu'un environnement comporte de nombreux compteurs. Elle permet de faire la somme de tous les compteurs.

- Saisissez un nom pour le compteur virtuel.

- Sous Formule (Formel), sélectionnez la flèche vers le bas à droite.

- Sélectionnez Additionner tous les compteurs d'électricité (Summieren alle Stromzähler).

- Si des compteurs (p. ex. solaire ou bilan) ne sont pas nécessaires, ils doivent être supprimés. Les compteurs et les "+" correspondants doivent être supprimés.


![Compteurs virtuels – Figure 2](/img/konfiguration-virtuelle-zaehler/02.png)

### Ajouter les bons compteurs à la consommation totale virtuelle

Cela concerne uniquement le tarif solaire (legacy) et le tarif batterie (legacy).

- Il faut veiller à ce que la somme des compteurs couvre exactement 100% des puissances soutirées.

- Pour les appareils en série, seuls sont pertinents les appareils situés le plus près de la sous-distribution ou du raccordement de l'immeuble. (Exemple mobilité électrique)
    Si le départ est référencé, il faut veiller à ce que les bornes de recharge situées en aval soient retirées de la somme.


![Compteurs virtuels – Figure 3](/img/konfiguration-virtuelle-zaehler/03.png)
