---
title: 'Solar Manager'
slug: '/drittsysteme/solarmanager'
description: 'Les appareils smart-me peuvent être intégrés dans Solar Manager directement via le cloud.'
sidebar_label: 'SolarManager'
---
Les appareils smart-me peuvent être intégrés dans Solar Manager directement via le cloud. Les [compteurs virtuels](/konfiguration/virtuelle-zaehler) peuvent également être repris. 

## Commander les Pico via le groupe de gestion de la charge

Depuis août 2026, SolarManager ne commande plus les Pico via le numéro de série, mais via l'ID du groupe de gestion de la charge Level 1.

Dans cette courte vidéo, je vous montre pas à pas comment cela fonctionne, afin que vous puissiez effectuer correctement les réglages du côté de smart-me.

Très bon à savoir : avec cette mise à jour, la recharge monophasée à 6 A (env. 1,4 kW) est désormais possible, ce qui est idéal pour les faibles excédents PV. Vous trouverez comment configurer cela dans la documentation de Solarmanager.

Si SolarManager commande vos Pico, désactivez la [gestion de la charge multiniveau](/konfiguration/multilevel-lastmanagement) dans smart-me. Sinon, deux systèmes régulent en même temps.

<Embed src="https://drive.google.com/file/d/1Oc3uuTCMusCJMHL7hjlJzFbkoFONHpm4/preview" aspect="1.350" title="Drive, solarmanager_update_2026.mp4" />

solarmanager\_update\_2026.mp4

Solar Manager offre plusieurs possibilités d'utiliser le compteur smart-me et les bornes de recharge Pico :

- Comme Smart Meter ou compteur de bilan, directement après le compteur du fournisseur d'électricité

- Comme mesure de la consommation d'appareils tels que bornes de recharge, pompes à chaleur, etc.

- Comme mesure de la production PV

- Comme interrupteur, pour utiliser le contact de relais du compteur.

- Comme fournisseur de données pour la gestion de la charge de l'e-mobilité

Groupe cible : maisons individuelles et immeubles collectifs

<Video src="D3Mh-cAyHvw" title="Vidéo YouTube, démo de l'intégration des compteurs smart-me dans Solar Manager" />

## Intégration en général

L'intégration nécessite les données d'accès au cloud (nom d'utilisateur et mot de passe) ainsi que le numéro de série du compteur. Le numéro de série est visible directement dans le portail smart-me et sur les appareils eux-mêmes. Pour le numéro de série, n'utilisez que les chiffres placés avant le trait d'union !

![Solar Manager – Illustration 1](/img/drittsysteme-solarmanager/01.png)

### Exemple :

Numéro de série portail web : 07907952

Numéro de série compteur : 07907952-123 (omettre -123)

## Compteur smart-me comme Smart Meter

Dans Solar Manager, il est possible d'ajouter un Smart Meter, qui peut être monté de deux manières :

- Directement après le compteur du fournisseur d'électricité (compteur de bilan), la production (-) et la consommation (+) étant mesurées directement 

- Mesure de la consommation uniquement, la production étant saisie séparément

Pour la configuration, ajoutez un Smart Meter et sélectionnez-y smart-me Cloud. Le Smart Meter est connecté à l'aide des données d'accès et du numéro de série à 8 chiffres. 

- Lieu d'installation : selon la description ci-dessus

- Inverser la mesure : si le compteur était monté à l'envers, il serait possible de modifier ici le signe. 

![Solar Manager – Illustration 2](/img/drittsysteme-solarmanager/02.png)

## Utiliser le relais smart-me

Le [compteur triphasé Telstar](/produkte/telstar-80a) dispose de deux sorties de contact libres de potentiel pour la commande d'appareils externes, dont l'une avec relais 8A intégré. Celui-ci peut être commuté dans Solar Manager. Pour chaque relais, un « interrupteur » est saisi et paramétré. Les interrupteurs doivent être définis au préalable comme sorties numériques dans le portail smart-me (voir [Entrées et sorties](/schnittstellen/ein-und-ausgaenge)) 

Pour la configuration, ajoutez un nouvel « interrupteur » sous Appareils et sélectionnez-y « Relais sur le compteur triphasé smart-me ». Le compteur est connecté à l'aide des données d'accès et du numéro de série à 8 chiffres. 

### Paramètres

Puissance d'enclenchement (W) :

Quelle puissance doit être disponible en excédent pour que la commutation ait lieu.

Temporisation d'enclenchement (min) :

Pendant combien de temps la puissance définie doit être disponible avant la commutation.

Temporisation de déclenchement (min) :

Combien de temps faut-il attendre avant l'arrêt une fois que la puissance est passée sous le seuil (p. ex. pour compenser le passage d'un nuage)

Durée de fonctionnement minimale (min) : 

Pendant combien de temps l'appareil doit fonctionner au minimum. Pratique pour les pompes à chaleur avec compresseur, etc.

![Solar Manager – Illustration 3](/img/drittsysteme-solarmanager/03.png)

![Solar Manager – Illustration 4](/img/drittsysteme-solarmanager/04.png)

## Contact :

<Kacheln min="20rem">
<Kachel titel="Solar Manager AG">

Schlyffistäg 36, CH-5630 Muri

[https://www.solarmanager.ch/](https://www.solarmanager.ch/) · [info@solarmanager.ch](mailto:info@solarmanager.ch) · +41 56 512 92 08

</Kachel>
</Kacheln>

## FAQ

<details id="stromfreigabe-pico-ladestation-funktioniert-nicht-ab-4200w">
<summary>La libération du courant de la borne de recharge Pico ne fonctionne pas à partir de 4200W</summary>

La borne de recharge Pico est livrée par défaut avec un courant minimal de 8A, afin de prendre en charge tous les types de véhicules possibles directement après l'installation.

Or, en interaction avec la borne, Solarmanager part par défaut d'un courant minimal de 6A pour commander la Pico.

Choisissez le cas qui correspond à votre véhicule afin de prendre en charge sans erreur la configuration que vous souhaitez :

Cas A : vous avez un véhicule qui accepte un courant de démarrage de 6A

- Réglez le courant minimal sur le matériel Pico à 6A.

![Solar Manager – Illustration 5](/img/drittsysteme-solarmanager/05.png)

Cas B : vous avez un véhicule dont on sait qu'il ne supporte pas un courant de démarrage de 6A (p. ex. Renault Zoe)

- Dans Solarmanager, sélectionnez le réglage "Renault Zoe 9A" dans le choix du véhicule

</details>
