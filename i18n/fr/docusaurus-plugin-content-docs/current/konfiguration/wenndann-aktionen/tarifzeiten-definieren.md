---
title: 'Définir les plages tarifaires'
slug: '/konfiguration/wenndann-aktionen/tarifzeiten-definieren'
description: 'Structure de l''action Si pour les tarifs virtuels'
sidebar_label: 'Définir les plages tarifaires'
naechste_schritte: [konfiguration/billing/stromtarife-definieren/index]
---
<Menueweg>Automation → Actions si-alors</Menueweg>

## Structure de l'action Si pour les tarifs virtuels

<div className="row">
<div className="col col--6">

Une condition supplémentaire vous permet de définir à partir de quand ce tarif doit être valable. Il peut s'agir d'une plage horaire (p. ex. pour les heures pleines / heures creuses) ou de toute autre condition. La condition doit avoir été définie au préalable en tant qu'[action si/alors](/konfiguration/wenndann-aktionen). Les exemples les plus courants sont décrits ci-dessous.

Remarques :

- Une fois tous les tarifs définis, vous devez impérativement cliquer sur Recalculer (Neu rechnen). Tous les tarifs virtuels sont ainsi calculés correctement. Cette opération peut durer quelques heures.

</div>
<div className="col col--6">

<Video src="0LTDpKKA3-k" title="Vidéo YouTube, facturer le solaire en heures pleines et en heures creuses" />

</div>
</div>

### Interface Si / Alors

![Définir les plages tarifaires – Figure 2](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/02.png)

## Créer un double tarif étape par étape

Consultez sur la fiche tarifaire les horaires applicables aux heures pleines. Dans notre exemple, la situation est la suivante :

<div className="row">
<div className="col col--6">

**Heures pleines (HP) :**

Lu-Ve : 7:00 à 22:00

Sa : 7:00 à 13:00

</div>
<div className="col col--6">

**Heures creuses (HC) :**

Lu-Ve : 22:00 à 7:00

Sa : 13:00 à 00:00

Di : toute la journée

</div>
</div>

### Créer les heures pleines (HP)

<div className="row">
<div className="col col--6">

Cliquez sur le "+" pour créer un nouveau timing.

Sélectionnez la liaison Ou (Oder-Verknüpfung)

Fonction OU (ODER) :

Si l'une des conditions SI (WENN) est remplie, les heures pleines s'appliquent.

Sous Événements SI (WENN Ereignisse), cliquez sur le "+" pour créer les heures pleines Lu-Ve.

</div>
<div className="col col--6 bild--mitte">

![Définir les plages tarifaires – Figure 3](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/03.png)

</div>
</div>

#### Heures pleines Lu-Ve

![Date et heure](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/04.png)

<div className="row">
<div className="col col--6">

Sélectionnez Date et heure (Datum & Uhrzeit)

Définissez les horaires pour Lu-Ve

7:00 à 22:00

et enregistrez le réglage.

</div>
<div className="col col--6 bild--mitte">

![Définir les plages tarifaires – Figure 5](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/05.png)

</div>
</div>

#### Heures pleines samedi

![Date et heure](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/04.png)

<div className="row">
<div className="col col--6">

Sous les Événements SI (WENN Ereignisse), cliquez à nouveau sur "+" pour définir le samedi.

Sélectionnez Date et heure (Datum & Uhrzeit)

Définissez les horaires pour le samedi

7:00 à 13:00

et enregistrez le réglage.

Les heures pleines sont maintenant définies.

</div>
<div className="col col--6 bild--mitte">

![Définir les plages tarifaires – Figure 6](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/06.png)

![Définir les plages tarifaires – Figure 8](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/08.png)

![Définir les plages tarifaires – Figure 9](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/09.png)

</div>
</div>

### Créer les heures creuses (HC)

<div className="row">
<div className="col col--6">

Cliquez sur le "+" pour créer un nouveau timing.

Cliquez sur "+" pour saisir une action supplémentaire pour les heures creuses

</div>
<div className="col col--6 bild--mitte">

![Définir les plages tarifaires – Figure 10](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/10.png)

![Définir les plages tarifaires – Figure 11](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/11.png)

</div>
</div>

#### Heures creuses Lu-Ve

![Date et heure](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/04.png)

<div className="row">
<div className="col col--6">

Sélectionnez Date et heure (Datum & Uhrzeit)

Définissez les heures creuses pour Lu-Ve

Dans ce cas, elles correspondent à la période de 22:00 à 7:00

Enregistrez le réglage.

</div>
<div className="col col--6 bild--mitte">

![Définir les plages tarifaires – Figure 13](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/13.png)

</div>
</div>

#### Heures creuses samedi

![Date et heure](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/04.png)

<div className="row">
<div className="col col--6">

Cliquez sur "+" pour définir le samedi

Sélectionnez Date et heure (Datum & Uhrzeit)

Le samedi se définit comme suit :

13:00 à 00:00 de la journée

Enregistrez le réglage.

</div>
<div className="col col--6 bild--mitte">

![Définir les plages tarifaires – Figure 14](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/14.png)

![Définir les plages tarifaires – Figure 16](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/16.png)

</div>
</div>

#### Heures creuses dimanche

![Date et heure](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/04.png)

<div className="row">
<div className="col col--6">

Cliquez sur "+" pour définir le dimanche, qui manque encore

Sélectionnez Date et heure (Datum & Uhrzeit)

Pour appliquer les heures creuses toute la journée du dimanche, saisissez 00:00 à 00:00 pour le dimanche.

Enregistrez le réglage

</div>
<div className="col col--6 bild--mitte">

![Définir les plages tarifaires – Figure 17](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/17.png)

![Définir les plages tarifaires – Figure 19](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/19.png)

</div>
</div>

### Attribuer les timings aux tarifs

<div className="row">
<div className="col col--6">

Maintenant que vous avez défini les plages tarifaires pertinentes, retournez à la définition des tarifs pour attribuer les timings aux tarifs.

</div>
<div className="col col--6 bild--mitte">

![Définir les plages tarifaires – Figure 20](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/20.png)

</div>
</div>

## Autres exemples

L'action Si varie selon le modèle tarifaire de votre fournisseur d'énergie. Dépliez la structure qui correspond à votre cas.

<details id="hoch-und-niedertarif-netzstrom-einheitstarif-solar">
<summary>Heures pleines et heures creuses pour le courant du réseau et tarif unique pour le courant solaire</summary>

- Courant solaire, tarif unique : définir un tarif solaire sans action Si

- Courant du réseau, heures pleines : définir un tarif normal avec action Si

    - Exemple : Lu à Ve 7h00 à 22h00 ou Sa 7h00 à 13h00

- Courant du réseau, heures creuses : définir un tarif normal sans action Si


Logique : le courant solaire disponible est d'abord réparti. S'il est insuffisant ou indisponible, le tarif normal qui remplit une condition est utilisé. Enfin, le tarif sans condition est utilisé pour le courant restant.

</details>

<details id="hoch-und-niedertarif-netz-und-solarstrom">
<summary>Heures pleines et heures creuses pour le courant du réseau et le courant solaire</summary>

- Courant solaire, heures pleines : définir un tarif solaire avec action Si

    - Exemple : Lu à Ve 7h00 à 22h00 ou Sa 7h00 à 13h00

- Courant solaire, heures creuses : définir un tarif solaire avec action Si

    - Exemple : Lu à Ve 22h00 à 7h00 ou Sa 13h00 à 7h00 ou Di 0h00 à 0h00

- Courant du réseau, heures pleines : définir un tarif normal avec action Si

    - Utiliser la même action Si que pour le courant solaire en heures pleines

- Courant du réseau, heures creuses : définir un tarif normal avec action Si

    - Utiliser la même action Si que pour le courant solaire en heures creuses


Logique : le courant solaire disponible dont la condition est valable est d'abord utilisé. S'il est insuffisant ou indisponible, le tarif normal dont la condition est valable est utilisé. Dans ce cas d'application, il est important que 24h/jour soient couvertes par une condition Si.

</details>

<details id="sommer-winter-netzstrom-einheitstarif-solar">
<summary>Été et hiver avec heures pleines et heures creuses pour le courant du réseau et tarif unique pour le courant solaire</summary>

- Courant solaire, tarif unique : définir un tarif solaire sans action Si

- Courant du réseau, heures pleines été : définir un tarif normal avec action Si

    - Exemple : plage horaire Chaque jour (Jeden Tag) : Lu à Di 7h00 à 22h00 et plage horaire Chaque année (Jedes Jahr) du 1 / 04 / 00:00 au 1 / 10 / 00:00.

- Courant du réseau, heures creuses été : définir un tarif normal avec action Si

    - Exemple : plage horaire Chaque jour (Jeden Tag) : Lu à Di 22h00 à 07h00 et plage horaire Chaque année (Jedes Jahr) du 1 / 04 / 00:00 au 1 / 10 / 00:00.

- Courant du réseau, heures pleines hiver : définir un tarif normal avec action Si

    - Exemple : plage horaire Chaque jour (Jeden Tag) : Lu à Di 7h00 à 22h00 et plage horaire Chaque année (Jedes Jahr) du 1 / 10 / 00:00 au 1 / 4 / 00:00.

- Courant du réseau, heures creuses hiver : définir un tarif normal avec action Si

    - Exemple : plage horaire Chaque jour (Jeden Tag) : Lu à Di 22h00 à 07h00 et plage horaire Chaque année (Jedes Jahr) du 1 / 10 / 00:00 au 1 / 4 / 00:00.


Logique : le courant solaire disponible est d'abord utilisé. S'il est insuffisant ou indisponible, le tarif normal dont la condition est valable est utilisé. Dans ce cas d'application, il est important que 24h/jour soient couvertes par une condition Si.

</details>

<details id="sommer-winter-mit-mittagsniedertarif-im-winter">
<summary>Été et hiver avec heures pleines et heures creuses pour le courant du réseau, tarif unique pour le courant solaire et heures creuses à midi uniquement en été (p. ex. EWS/EBS)</summary>

Exemple

- Courant du réseau et courant solaire, heures creuses hiver

    - Exemple : hiver HC 22h00 à 07h00 entre le 1.10 et le 1.4.

    - Action si/alors avec liaison ET (UND Verknüpfung)

        - Plage horaire Chaque jour (Jeden Tag) : Lu à Di 22h00 à 07h00

        - Plage horaire Chaque année (Jedes Jahr) du 1 / 10 / 00:00 au 1 / 04 / 00:00.

- Courant du réseau et courant solaire, heures pleines hiver

    - Exemple : hiver HP 07h00 à 22h00 entre le 1.10 et le 1.4.

    - Action si/alors avec liaison ET (UND Verknüpfung)

        - Plage horaire Chaque jour (Jeden Tag) : Lu à Di 7h00 à 22h00

        - Plage horaire Chaque année (Jedes Jahr) du 1 / 10 / 00:00 au 1 / 04 / 00:00.

- Courant du réseau et courant solaire, heures creuses été

    - Exemple : été HC 00h00 à 06h00 et 12h00 à 15h00 entre le 1.4 et le 1.10

    - Action si/alors avec liaison ET (UND Verknüpfung)

        - Plage horaire Chaque jour (Jeden Tag) : Lu à Di 12h00 à 06h00

        - Plage horaire Chaque jour (Jeden Tag) : Lu à Di 00h00 à 15h00

        - Plage horaire Chaque année (Jedes Jahr) du 1 / 4 / 00:00 au 1 / 10 / 00:00.

- Courant du réseau et courant solaire, heures pleines été

    - Exemple : été HP 06h00 à 12h00 et 15h00 à 00h00 entre le 1.4 et le 1.10

    - Action si/alors avec liaison ET (UND Verknüpfung)

        - Plage horaire Chaque jour (Jeden Tag) : Lu à Di 06h00 à 00h00

        - Plage horaire Chaque jour (Jeden Tag) : Lu à Di 15h00 à 12h00

        - Plage horaire Chaque année (Jedes Jahr) du 1 / 4 / 00:00 au 1 / 10 / 00:00.


Logique : le courant solaire disponible est d'abord utilisé. S'il est insuffisant ou indisponible, le tarif normal dont la condition est valable est utilisé. Dans ce cas d'application, il est important que 24h/jour soient couvertes par une condition Si.

</details>

<details id="sommer-winter-tagsueber-wechselnd-energie-uri">
<summary>Été et hiver avec heures pleines et heures creuses pour le courant du réseau et le courant solaire, en journée heures creuses en été et heures pleines en hiver (p. ex. Energie Uri à partir du 1.10.2025)</summary>

Description : il faut ici procéder en deux étapes. 1x avec Si/Alors et 1x avec les périodes dans les tarifs virtuels

Premièrement, les actions Si doivent être définies.

- Courant du réseau et courant solaire été HC

    - Exemple : été HC Lu à Ve 06h00 à 22h00 Lu à Ve et Sa et Di toujours

    - Nom : Uri été HC

    - Action si/alors avec liaison OU (ODER Verknüpfung)

        - Plage horaire Lu à Ve : 6h00 à 22h00

        - Plage horaire Sa et Di : 00h00 à 00h00




- Courant du réseau et courant solaire été HP

    - Exemple : été HP Lu à Ve 22h00 à 06h00

    - Nom : Uri été HP

    - Action si/alors

        - Plage horaire Lu à Ve : 22h00 à 06h00




- Courant du réseau et courant solaire hiver HC

    - Exemple : hiver HC Lu à Ve 22h00 à 06h00 Lu à Ve et Sa et Di toujours

    - Nom : Uri hiver HC

    - Action si/alors avec liaison OU (ODER Verknüpfung)

        - Plage horaire Lu à Ve : 22h00 à 06h00

        - Plage horaire Sa et Di : 00h00 à 00h00




- Courant du réseau et courant solaire hiver HP

    - Exemple : hiver HP Lu à Ve 06h00 à 22h00

    - Nom : Uri hiver HP

    - Action si/alors avec liaison OU (ODER Verknüpfung)

        - Plage horaire Lu à Ve : 06h00 à 22h00


Ensuite, les prix par période doivent être définis.

Les périodes ou durées doivent être enregistrées dans ce cas. Ce modèle tarifaire nécessite une combinaison de Si/Alors et de période.

- Nom : Uri été HP réseau

    - Type : tarif réseau (Netztarif)

    - Durée (Dauer) : 1.4.2026 au 30.9.2026

    - Condition supplémentaire (Zusätzliche Bedingung) : Uri été HP

- Nom : Uri été HP solaire


- Type : tarif solaire, vRCP inclus (Solartarif inkl. vZEV)

- Durée (Dauer) : 1.4.2026 au 30.9.2026

- Condition supplémentaire (Zusätzliche Bedingung) : Uri été HP


- Nom : Uri été HC réseau

    - Type : tarif réseau (Netztarif)

    - Durée (Dauer) : 1.4.2026 au 30.9.2026

    - Condition supplémentaire (Zusätzliche Bedingung) : Uri été HC

- Nom : Uri été HC solaire

    - Type : tarif solaire, vRCP inclus (bilan/productions) (Solartarif inkl. vZEV (Bilanz/Produktionen))

    - Durée (Dauer) : 1.4.2026 au 30.9.2026

    - Condition supplémentaire (Zusätzliche Bedingung) : Uri été HC

- Nom : Uri hiver HP réseau

    - Type : tarif réseau (Netztarif)

    - Durée (Dauer) : 1.10.2025 au 31.3.2026

    - Condition supplémentaire (Zusätzliche Bedingung) : Uri hiver HP

- Nom : Uri hiver HP solaire

    - Type : tarif solaire, vRCP inclus (bilan/productions) (Solartarif inkl. vZEV (Bilanz/Produktionen))

    - Durée (Dauer) : 1.10.2025 au 31.3.2026

    - Condition supplémentaire (Zusätzliche Bedingung) : Uri hiver HP

- Nom : Uri hiver HC réseau

    - Type : tarif réseau (Netztarif)

    - Durée (Dauer) : 1.10.2025 au 31.3.2026

    - Condition supplémentaire (Zusätzliche Bedingung) : Uri hiver HC

- Nom : Uri hiver HC solaire

    - Type : tarif solaire, vRCP inclus (bilan/productions) (Solartarif inkl. vZEV (Bilanz/Produktionen))

    - Durée (Dauer) : 1.10.2025 au 31.3.2026

    - Condition supplémentaire (Zusätzliche Bedingung) : Uri hiver HC


<Embed src="https://drive.google.com/file/d/1qFuisQkiLisSbWTh8Avhrf7gIXOfxjjn/preview" aspect="1.350" title="Drive, Wiki Tarife Enerige Uri Tarife 2026.mp4" />

Wiki Tarife Enerige Uri Tarife 2026.mp4

</details>
