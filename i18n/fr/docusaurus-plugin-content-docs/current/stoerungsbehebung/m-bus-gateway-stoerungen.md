---
title: 'Pannes de la passerelle M-Bus'
slug: '/stoerungsbehebung/m-bus-gateway-stoerungen'
description: 'Cette page traite des erreurs les plus fréquentes liées à la passerelle M-Bus'
sidebar_label: 'Pannes de la passerelle M-Bus'
---
Cette page traite des erreurs les plus fréquentes liées à la passerelle M-Bus

<details id="nicht-alle-zaehler-gefunden">
<summary>La passerelle ne trouve pas tous les compteurs</summary>

De nombreux compteurs M-Bus sont alimentés par la passerelle. La passerelle M-Bus prend en charge 50 charges standard, la Sirius 250.

La passerelle peut également afficher ce message : « Trop d'erreurs de lecture. Peut-être trop d'appareils ou de charges M-BUS » (Zu viele Auslesefehler. Möglicherweise zu viele Geräte oder M-BUS Lasten). 

- Relancez la recherche 1 à 2 fois. Il est possible que le compteur ne réponde pas toujours dès la première recherche.

- Vérifiez que la somme des charges ne dépasse pas la valeur de votre passerelle.

- Contrôlez le câblage et les raccordements. Des câbles trop longs ou de section trop faible entraînent des pertes.

- Un seul maître peut être raccordé au même bus. Déconnectez tout deuxième appareil de lecture.

- Tous les compteurs M-Bus ne sont pas compatibles avec notre passerelle. Vous trouverez la liste des compteurs compatibles sur la [page produit de la passerelle M-Bus](/produkte/m-bus-gateway)

</details>

<details id="nur-ordner-statt-zaehler">
<summary>Seuls des dossiers apparaissent dans le portail au lieu des compteurs M-Bus</summary>

La passerelle trouve les compteurs, mais seuls des dossiers sans valeurs de compteur apparaissent dans le portail. Les autres compteurs raccordés à la même passerelle fonctionnent normalement.

Cause : les compteurs ont été interrogés trop souvent. Certains compteurs, par exemple les compteurs d'eau d'ista, n'autorisent qu'un nombre limité de lectures et ne fournissent ensuite plus de valeurs.

Solution :

1. Augmentez l'intervalle de lecture sur la passerelle M-Bus à 6 ou 12 heures, afin que les compteurs ne soient pas à nouveau interrogés trop souvent par la suite.

2. Mettez les compteurs concernés hors tension et ne les interrogez pas pendant 24 heures.

3. Raccordez à nouveau les compteurs et lancez une nouvelle recherche.

</details>

<details id="zu-viele-zaehler-inbetriebnahme">
<summary>La passerelle trouve plus de compteurs qu'il n'en a été installé (lors de la mise en service)</summary>

Cause : numérotation des compteurs combinés

La passerelle M-Bus ne reconnaît à chaque fois qu'un seul compteur, sur la base de l'adresse secondaire, qui figure en général aussi sur le procès-verbal de réception.

Les compteurs combinés sont ensuite affichés séparément sur le portail. Pour cette application, smart-me utilise sa propre logique de numérotation.

Tous les compteurs non pertinents pour le décompte peuvent être [désactivés](/konfiguration/inbetriebnahme/zaehler-loeschen) afin d'économiser des frais de licence. La suppression n'est pas une solution, car le compteur réapparaît à chaque fois.

Si un compteur contient plus de 1 compteur, ceux-ci sont numérotés comme suit :

- Compteur principal = adresse secondaire figurant dans la liste de la passerelle M-Bus (p. ex. 71440145)

- Autres compteurs = adresse dérivée du compteur principal, le premier chiffre est supprimé (p. ex. 7) et un chiffre est incrémenté à la fin (p. ex. 14401451,14401452).

- Sous-compteurs = ils contiennent les quatre derniers chiffres du compteur principal (p. ex. 0145) et un numéro d'ordre à quatre chiffres à la fin (p. ex. 01450001)

![Pannes de la passerelle M-Bus – Illustration 1](/img/stoerungsbehebung-m-bus-gateway-stoerungen/01.png)

![Pannes de la passerelle M-Bus – Illustration 2](/img/stoerungsbehebung-m-bus-gateway-stoerungen/02.png)

</details>

<details id="zu-viele-zaehler-betrieb">
<summary>La passerelle trouve plus de compteurs qu'il n'en a été installé (en cours d'exploitation)</summary>

Une connexion instable peut entraîner une transmission erronée du numéro de série. 

- -   Solution 1 : ces compteurs peuvent être désactivés, ce qui évite qu'ils n'utilisent une licence.

    - Solution 2 : empêcher la détection de nouveaux appareils


Comment empêcher la détection de nouveaux appareils

- Sélectionner la passerelle M-Bus.


- Sélectionnez la roue dentée de la passerelle M-Bus (en haut à droite). Remarque : ne sélectionnez pas la roue dentée supérieure, qui sert à la configuration des compteurs, mais celle du bas.

- Modifier (Bearbeiten)

- Cocher la case "Don't allow to add additional meters".

- Enregistrer (Speichern)


Quel est l'effet de cette option ?

- L'activation de l'option "Don't allow to add additional meters" empêche l'enregistrement d'appareils qui ne sont pas encore présents dans le cloud. 


À quoi faut-il faire attention ?

- Si de nouveaux appareils sont ajoutés, cette option doit être désactivée avant la recherche.


Quand cette option est-elle recommandée ?

- Lorsque des appareils M-Bus qui n'existent pas apparaissent régulièrement dans le portail.

- À titre préventif :-)


Dans quels cas cela peut-il se produire ?

- En cas d'erreurs dans la transmission des données. Cela se produit plus fréquemment lorsque le câble M-Bus est trop long et que la qualité de la transmission des données diminue de ce fait, ou lorsque le câble est insuffisamment blindé ou exposé à des perturbations externes.


Explication technique

- Le protocole M-Bus standardisé ne dispose que de 1 byte pour la somme de contrôle. La somme de contrôle est destinée à détecter certaines erreurs dans la transmission des données. Malheureusement, 1 byte est peu et il peut arriver régulièrement qu'un paquet de données erroné soit considéré comme correct et valable. Dans certaines installations utilisant des passerelles M-Bus, il arrive ainsi régulièrement que des paquets corrompus soient considérés comme corrects et valables, puis qu'ils soient détectés comme un nouvel appareil M-Bus dans notre cloud et ajoutés. Le compte passe alors de Professional à Basic, car la couverture par les licences n'est plus assurée.


![Pannes de la passerelle M-Bus – Illustration 3](/img/stoerungsbehebung-m-bus-gateway-stoerungen/03.png)

</details>

<details id="zaehler-offline">
<summary>Le compteur M-Bus est hors ligne</summary>

- Des compteurs tombent en panne de manière irrégulière, ce ne sont pas toujours les mêmes compteurs.

    - Les compteurs ont besoin d'environ 10 secondes pour répondre. Si l'intervalle de lecture réglé est trop court, ils n'en ont pas la possibilité. 

        - Solution : l'intervalle de lecture peut être augmenté sur la passerelle M-Bus. Il est recommandé de prévoir 10 secondes par appareil.




- Des compteurs perdent la connexion toujours à la même heure de la journée (heure et minute). 

    - Dans ce cas, il est possible que les compteurs soient alimentés par batterie et n'autorisent qu'un certain nombre de lectures par jour afin de ménager la batterie. 

        - Solution : l'intervalle de lecture peut ici être augmenté à 6 ou 12 heures.




- Des compteurs tombent en panne de manière irrégulière, ce sont en majorité les mêmes compteurs.

    - Des perturbations externes sur les câbles, surtout lorsqu'ils sont longs, peuvent entraîner des transmissions erronées.

        - Solution : veiller à un câblage court des compteurs.




- Seuls les compteurs d'un type donné sont concernés.

    - Certains types de compteurs nécessitent un autre réglage M-Bus pour la lecture. 

        - Solution : recherchez votre compteur dans la [liste de compatibilité](/produkte/m-bus-gateway#compteurs-délectricité-de-chaleur-deau-et-de-gaz-compatibles) et reprenez le réglage indiqué dans la colonne « Remarques spéciales » pour chaque compteur concerné.

</details>

<details id="werte-stimmen-nicht">
<summary>Les valeurs du compteur ne correspondent pas à celles du compteur physique</summary>

- Vérifiez les paramètres sous **Réglages → Compteurs et dossiers** (Konfiguration → Zähler und Ordner).

- Contrôlez le câblage entre le compteur et la passerelle.

- Tous les compteurs M-Bus ne sont pas compatibles avec notre passerelle. Vous trouverez la liste des compteurs compatibles sur la [page produit de la passerelle M-Bus](/produkte/m-bus-gateway)

</details>

<details id="gateway-austauschen">
<summary>Remplacer la passerelle M-Bus</summary>

- Installer la nouvelle passerelle M-Bus et raccorder le câblage à la nouvelle passerelle.

- Mettre le M-Bus en service.

- Définir l'intervalle de lecture sur le portail.

- Rechercher les appareils.

- Vérifier que tous les compteurs M-Bus ont fourni des valeurs actuelles.


Remarque : aucune modification des compteurs M-Bus existants n'est nécessaire dans la configuration smart-me ni dans le Billing.

</details>
