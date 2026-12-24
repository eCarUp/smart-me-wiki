---
title: 'Exemples de commande de boiler avec des actions si/alors'
slug: '/konfiguration/wenndann-aktionen/beispiel-boilersteuerung'
description: 'Des exemples de configuration sont décrits en détail sur cette page.'
sidebar_label: 'Exemple de commande de boiler'
---
<Menueweg>Automation → Actions si-alors</Menueweg>

Des exemples de configuration sont décrits en détail sur cette page.

## Conditions préalables

Pour pouvoir utiliser les actions si/alors, vous devez disposer d'une licence smart-me Limited ou Professional.

## Notions de base

Les données techniques se trouvent sur les pages des différents [produits](/produkte) (p. ex. puissance de commutation maximale).

La configuration des sorties est décrite sur la page [Entrées et sorties](/schnittstellen/ein-und-ausgaenge) (p. ex. activation de la sortie 1).

Les notions de base sont décrites sous [Actions si/alors](/konfiguration/wenndann-aktionen) (p. ex. où trouver les actions si/alors).

Notez que les [actions si/alors](/konfiguration/wenndann-aktionen) ne fonctionnent correctement que si la connexion au cloud smart-me est assurée. Les [actions déclenchées par un événement](/konfiguration/wenndann-aktionen/ereignisaktionen)  sont plus limitées, mais elles sont enregistrées et exécutées localement.

Lors de la configuration des actions si/alors, vérifiez toujours si l'unité affichée est le watt ou le kilowatt.

Les compteurs smart-me sont équipés de relais bistables : si une mise en marche est configurée, l'arrêt doit toujours être configuré également.

## Introduction

Déterminer la consommation et prévoir une réserve pour les variations de consommation

Pour configurer une bonne commande, il est important de connaître la puissance consommée par les consommateurs. Il faut aussi prévoir une réserve dans chaque cas. Si, par exemple, le boiler des combles (DG) a besoin de 3 kW, il est mis en marche lorsque le compteur de bilan mesure moins de -3,5 kW et n'est arrêté que lorsqu'il mesure plus de 0 kW. La différence de 0,5 kW sert alors de tampon lorsque quelqu'un allume p. ex. un ordinateur (60 watts), afin que l'énergie disponible ne devienne pas immédiatement insuffisante.

Mise en marche ou arrêt temporisé

Il faut en outre prévoir un délai avant la mise en marche ou l'arrêt. Ainsi, le boiler n'est p. ex. arrêté que si la valeur de 0 kW est dépassée pendant plus de 5 minutes. On s'assure ainsi qu'un consommateur de courte durée, comme un four ou une bouilloire, n'oblige pas immédiatement à arrêter puis remettre en marche le consommateur. Cela est d'autant plus important que le bâtiment est grand.

Déterminer combien de consommateurs peuvent être en marche simultanément 

Vérifiez toujours le dimensionnement des fusibles. Il faut en tenir compte lorsque tous les consommateurs fonctionnent en même temps, p. ex. la nuit. Si le fusible est trop petit, vous devez configurer les actions si/alors de manière à ce que les consommateurs ne soient pas mis en marche simultanément.

Déterminer les temps de mise en marche et d'arrêt des consommateurs pour une mise en marche échelonnée

Lors de la mise en marche échelonnée de consommateurs, p. ex. de plusieurs boilers, il faut s'assurer que le délai entre le premier et le deuxième consommateur est suffisamment long pour que le premier consommateur tire sa pleine puissance. Si, par exemple, il ne faut que 20 secondes aux consommateurs pour tirer leur pleine puissance, ils peuvent être mis en marche avec un délai d'une minute. Pour autant qu'il y ait suffisamment de courant.

S'il existe des heures fixes de mise en marche et d'arrêt, veillez à ce qu'elles soient décalées d'au moins 1 minute. Par exemple, mise en marche entre 5:00 et 8:00 et arrêt entre 8:01 et 4:59

Arrêt des consommateurs

Lors de l'arrêt de consommateurs, p. ex. de plusieurs boilers, il est possible de tout arrêter en une fois. Donc p. ex. avec un délai de 5 minutes (arrêt temporisé). Il est cependant aussi possible d'arrêter les boilers de manière échelonnée.

Exemple d'arrêt échelonné avec délai : 

- Le premier boiler s'arrête avec un délai de 5 minutes, afin que quelqu'un puisse p. ex. allumer la bouilloire sans que cela arrête le boiler. 

- Le deuxième boiler est arrêté après 7 minutes de soutirage accru sur le réseau (donc 5 minutes après le premier + 2 minutes d'attente)

- Le troisième boiler est ensuite arrêté après 9 minutes de soutirage accru sur le réseau


Optimisé pour le réseau ou optimisé pour l'autoconsommation

Lors de la configuration des seuils de mise en marche et d'arrêt, il faut décider s'il s'agit d'une installation optimisée pour le réseau, c'est-à-dire que les consommateurs se mettent en marche et s'arrêtent autant que possible lorsque du courant est soutiré du réseau. Ou si l'installation doit être optimisée pour l'autoconsommation. Cela signifie qu'il faut utiliser autant que possible le courant produit sur le toit.

- Exemple pour un consommateur de 2,5 kW avec une réserve de 0,5 kW pour les variations de consommation.

    - Optimisé pour le réseau : mettre le boiler en marche à -3 kW et l'arrêter à 0 kW. 

    - Optimisé pour l'autoconsommation : mettre le boiler en marche à -1,5 kW et l'arrêter à +1,5 kW.

    - Mixte : mettre le boiler en marche à -2.5 kW et l'arrêter à + 0.5 kW.


Lors de la configuration, notez que la variante optimisée pour l'autoconsommation est plus rentable en hiver, mais qu'en été, par beau temps, les consommateurs sont mis en marche très tôt et sont déjà pleins l'après-midi lorsque le soleil brille.

Nous avons fait de bonnes expériences lorsque les consommateurs se mettent en marche au moment où ils peuvent être alimentés à 100 % en courant solaire, en tenant compte de la réserve pour les petites variations de la part du réseau. Donc l'exemple « Mixte » ci-dessus.

Bouton booster

La mise en place d'un bouton booster pour un consommateur est certes possible, mais rend la configuration plus laborieuse et plus compliquée. Notez en outre que seul le propriétaire du compte smart-me a la possibilité d'activer un bouton booster. 

Pour cette fonction, nous devons utiliser une sortie numérique qui n'est pas physiquement reliée à un consommateur. Nous utilisons alors le bouton uniquement comme état pour les actions si/alors.

Réchauffage avec heures pleines et heures creuses ou réchauffage avec tarif unique. 

Pour les boilers réchauffés à l'aide des actions si/alors, la structure tarifaire locale peut être prise en compte. 

Si le courant est moins cher la nuit, il est courant de réchauffer pendant la nuit. Cela a toutefois pour conséquence que le boiler atteint en général sa température maximale au lever du soleil. 

Si un tarif unique s'applique, le mieux est d'échelonner le réchauffage à partir de 12 heures. Ainsi, en été, le boiler peut être chargé de manière optimale le matin et, le cas échéant, chauffé l'après-midi. De cette manière, le rendement solaire pour le boiler est meilleur. Dans les exemples suivants, le réchauffage a lieu la nuit. S'il doit avoir lieu pendant la journée, modifiez simplement les heures de mise en marche des exemples. Veillez à ce que l'arrêt soit également pris en compte.

Commande de boiler à 3 niveaux

L'exemple ci-dessous pour la commande de 3 boilers peut aussi être utilisé pour la commande d'1 boiler à 3 phases. La configuration est exactement la même.

![Exemples de commande de boiler avec des actions si/alors – figure 1](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/01.png)

Image : RCP (regroupement dans le cadre de la consommation propre) avec 3 boilers, y compris réchauffage la nuit (rectangles verts)

## Exemple optimisé pour le solaire avec réchauffage et 1 boiler (explication détaillée avec images et explication sous forme de tableau)

Lors de la configuration des actions si/alors, vérifiez toujours si l'unité affichée est le watt ou le kilowatt.

Les relais sont reliés au boiler et ont été nommés « Boiler ».

Durée jusqu'à ce que la pleine puissance soit tirée : 20 secondes

Le boiler se met en marche de lui-même lorsqu'une température minimale est atteinte : non

Puissance du boiler EG : 6 kW

![Exemples de commande de boiler avec des actions si/alors – figure 2](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/02.png)

Configuration : boiler 1 marche (EG)

Action si/alors : Boiler EG Ein

Cette action si/alors remplit la fonction suivante :

- mettre le boiler en marche lorsque le compteur de bilan fournit suffisamment de courant pendant plus d'une minute.

Ou

- une heure définie est atteinte et le boiler est chauffé dans tous les cas pendant trois heures.

![Exemples de commande de boiler avec des actions si/alors – figure 3](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/03.png)

Si valeur mesurée supérieure/inférieure (Wenn Messwert grösser/kleiner) :

- Compteur (Zähler) : Bilanz 

- Seuil (Schwellwert) : en dessous (unter) 

- Puissance (Leistung) : -6000 Watt

- Durée minimale (Mindestzeit) : 1 minute


![Exemples de commande de boiler avec des actions si/alors – figure 4](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/04.png)

<div className="row">
<div className="col col--5">

Si date et heure (Wenn Datum & Uhrzeit) :

- Type (Typ) : plage horaire / chaque jour (Zeitspanne / Jeden Tag)

- De (Von) : 22:00

- Jours de la semaine (Wochentage) : tout sélectionner (Alle Wählen)

- À (Bis) : 01:00

</div>
<div className="col col--7 bild--mitte">

![Exemples de commande de boiler avec des actions si/alors – figure 5](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/05.png)

</div>
</div>

Si événement (Wenn Ereignis)

- Type (Typ) : liaison OU (Oder Verknüpfung)


![Exemples de commande de boiler avec des actions si/alors – figure 6](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/06.png)

Alors mettre en marche / arrêter (Dann Ein / ausschalten)

- Compteur (Zähler) : EG

- Boiler : marche (Ein)


![Exemples de commande de boiler avec des actions si/alors – figure 7](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/07.png)

### Configuration : boiler arrêt, vue tabulaire (courte)



Action si/alors : Boiler EG Aus

Cette action si/alors remplit la fonction suivante :

- Arrêter le boiler lorsque le compteur de bilan ne fournit pas suffisamment de courant pendant plus de trois minutes.

- Et

- Lorsque le boiler ne se trouve pas dans la plage horaire définie pendant laquelle il est réchauffé dans tous les cas pendant trois heures.


La configuration est expliquée ci-dessous dans la vue tabulaire. Il est important de noter qu'il s'agit d'une action ET, que le seuil est désormais « au-dessus » et non plus « en dessous », et que les heures sont l'inverse de celles de la mise en marche (réchauffage), avec un décalage d'1 minute.

Configuration : boiler 1 arrêt (EG)

Action si/alors : Boiler EG Aus

Si valeur mesurée supérieure/inférieure (Wenn Messwert grösser/kleiner) :

- Compteur (Zähler) : Bilanz 

- Seuil (Schwellwert) : au-dessus (über)

- Puissance (Leistung) : 500 Watt

- Durée minimale (Mindestzeit) : 4 minutes


Si date et heure (Wenn Datum & Uhrzeit) :

- Type (Typ) : plage horaire / chaque jour (Zeitspanne / Jeden Tag)

- De (Von) : 01:01

- Jours de la semaine (Wochentage) : tout sélectionner (Alle Wählen)

- À (Bis) : 21:59


Si événement (Wenn Ereignis)

- Type (Typ) : liaison ET (Und Verknüpfung)


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : EG

- Boiler : arrêt (Aus)


![Exemples de commande de boiler avec des actions si/alors – figure 8](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/08.png)

## Exemple optimisé pour le solaire avec réchauffage et 3 boilers (explication sous forme de tableau)

Lors de la configuration des actions si/alors, vérifiez toujours si l'unité affichée est le watt ou le kilowatt

Les relais sont reliés aux boilers et ont été nommés « Boiler ».

Durée jusqu'à ce que la pleine puissance soit tirée : 20 secondes

Le boiler se met en marche de lui-même lorsqu'une température minimale est atteinte : non

Puissance : 

- Boiler EG : 6 kW

- Boiler DG : 3 kW

- Boiler UG : 2 kW


Pour garantir que les boilers ne soient pas mis en marche simultanément, nous allons prévoir un délai avant la mise en marche de chaque boiler. Le boiler dont le délai est le plus court profite le plus de l'énergie solaire, puisqu'il est mis en marche en premier. Dans cet exemple, nous mettrons en marche en premier le boiler qui consomme le plus, afin qu'il ait la possibilité d'être mis en marche en premier après une longue période de forte consommation, p. ex. à midi.

### Configuration : boiler marche, vue tabulaire (courte)

Nous abordons ici encore la configuration. Un exemple plus simple est expliqué en détail plus haut.

La présentation sous forme de tableau permet de repérer plus rapidement les différences sur les écrans d'ordinateur, et donc aussi la logique sous-jacente.

Configuration : boiler 1 marche (EG)

Action si/alors : Boiler EG Ein

Si valeur mesurée supérieure/inférieure (Wenn Messwert grösser/kleiner) :

- Compteur (Zähler) : Bilanz 

- Seuil (Schwellwert) : en dessous (unter) 

- Puissance (Leistung) : \-6000 Watt

- Durée minimale (Mindestzeit) : 1 minute


Si date et heure (Wenn Datum & Uhrzeit) :

- Type (Typ) : plage horaire / chaque jour (Zeitspanne / Jeden Tag)

- De (Von) : 22:00

- Jours de la semaine (Wochentage) : tout sélectionner (Alle wählen)

- À (Bis) : 01:00


Si événement (Wenn Ereignis)

- Type (Typ) : liaison OU (Oder Verknüpfung)


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : EG

- Boiler : marche (Ein)


Configuration : boiler 2 marche (DG)

Action si/alors : Boiler DG Ein

Si valeur mesurée supérieure/inférieure (Wenn Messwert grösser/kleiner) :

- Compteur (Zähler) : Bilanz 

- Seuil (Schwellwert) : en dessous (unter)

- Puissance (Leistung) : \-3000 Watt

- Durée minimale (Mindestzeit) : 2 minutes


Si date et heure (Wenn Datum & Uhrzeit) :

- Type (Typ) : plage horaire / chaque jour (Zeitspanne / Jeden Tag)

- De (Von) : 01:00

- Jours de la semaine (Wochentage) : tout sélectionner (Alle wählen)

- À (Bis) : 05:00


Si événement (Wenn Ereignis)

- Type (Typ) : liaison OU (Oder Verknüpfung)


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : DG

- Boiler : marche (Ein)


Configuration : boiler 3 marche (UG)

Action si/alors : Boiler UG Ein

Si valeur mesurée supérieure/inférieure (Wenn Messwert grösser/kleiner) :

- Compteur (Zähler) : Bilanz 

- Seuil (Schwellwert) : en dessous (unter) 

- Puissance (Leistung) : \-2000 Watt

- Durée minimale (Mindestzeit) : 3 minutes


Si date et heure (Wenn Datum & Uhrzeit) :

- Type (Typ) : plage horaire / chaque jour (Zeitspanne / Jeden Tag)

- De (Von) : 02:00

- Jours de la semaine (Wochentage) : tout sélectionner (Alle wählen)

- À (Bis) : 06:00


Si événement (Wenn Ereignis)

- Type (Typ) : liaison OU (Oder Verknüpfung)


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : UG

- Boiler : marche (Ein)


### Configuration : boiler arrêt, vue tabulaire (courte)

Configuration : boiler 1 arrêt (EG)

Action si/alors : Boiler EG Aus

Si valeur mesurée supérieure/inférieure (Wenn Messwert grösser/kleiner) :

- Compteur (Zähler) : Bilanz 

- Seuil (Schwellwert) : au-dessus (über)

- Puissance (Leistung) : 500 Watt

- Durée minimale (Mindestzeit) : 4 minutes


Si date et heure (Wenn Datum & Uhrzeit) :

- Type (Typ) : plage horaire / chaque jour (Zeitspanne / Jeden Tag)

- De (Von) : 01:01

- Jours de la semaine (Wochentage) : tout sélectionner (Alle Wählen)

- À (Bis) : 21:59


Si événement (Wenn Ereignis)

- Type (Typ) : liaison ET (Und Verknüpfung)


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : EG

- Boiler : arrêt (Aus)


Configuration : boiler 2 arrêt (DG)

Action si/alors : Boiler DG Aus

Si valeur mesurée supérieure/inférieure (Wenn Messwert grösser/kleiner) :

- Compteur (Zähler) : Bilanz 

- Seuil (Schwellwert) : au-dessus (über)

- Puissance (Leistung) : 500 Watt

- Durée minimale (Mindestzeit) : 5 minutes


Si date et heure (Wenn Datum & Uhrzeit) :

- Type (Typ) : plage horaire / chaque jour (Zeitspanne / Jeden Tag)

- De (Von) : 05:01

- Jours de la semaine (Wochentage) : tout sélectionner (Alle Wählen)

- À (Bis) : 00:59


Si événement (Wenn Ereignis)

- Type (Typ) : liaison ET (Und Verknüpfung)


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : DG

- Boiler : arrêt (Aus)


Configuration : boiler 3 arrêt (UG)

Action si/alors : Boiler UG Aus

Si valeur mesurée supérieure/inférieure (Wenn Messwert grösser/kleiner) :

- Compteur (Zähler) : Bilanz 

- Seuil (Schwellwert) : au-dessus (über)

- Puissance (Leistung) : 500 Watt

- Durée minimale (Mindestzeit) : 6 minutes


Si date et heure (Wenn Datum & Uhrzeit) :

- Type (Typ) : plage horaire / chaque jour (Zeitspanne / Jeden Tag)

- De (Von) : 06:01

- Jours de la semaine (Wochentage) : tout sélectionner (Alle Wählen)

- À (Bis) : 01:59


Si événement (Wenn Ereignis)

- Type (Typ) : liaison ET (Und Verknüpfung)


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : UG

- Boiler : arrêt (Aus)


## Exemple optimisé pour le solaire sans réchauffage avec 1 boiler

Identique à l'« Exemple optimisé pour le solaire sans réchauffage avec 3 boilers (explication sous forme de tableau) » ci-dessous. Vous devez simplement faire la configuration pour un seul boiler.

## Exemple optimisé pour le solaire sans réchauffage avec 3 boilers (explication sous forme de tableau)

Lors de la configuration des actions si/alors, vérifiez toujours si l'unité affichée est le watt ou le kilowatt.

Les relais sont reliés aux boilers et ont été nommés « Boiler ».

Durée jusqu'à ce que la pleine puissance soit tirée : 20 secondes

Le boiler se met en marche de lui-même lorsqu'une température minimale est atteinte : oui

Puissance : 

- Boiler EG : 6 kW

- Boiler DG : 3 kW

- Boiler UG : 2 kW


Pour garantir que les boilers ne soient pas mis en marche simultanément, nous allons prévoir un délai avant la mise en marche de chaque boiler. Le boiler dont le délai est le plus court profite le plus de l'énergie solaire, puisqu'il est mis en marche en premier. Dans cet exemple, nous mettrons en marche en premier le boiler qui consomme le plus, afin qu'il ait la possibilité d'être mis en marche en premier après une longue période de forte consommation, p. ex. à midi.

### Configuration : boiler marche, vue tabulaire (courte)

Nous abordons ici encore la configuration. Un exemple plus simple est expliqué en détail plus haut.

La présentation sous forme de tableau permet de repérer plus rapidement les différences sur les écrans d'ordinateur, et donc aussi la logique sous-jacente.

![Exemples de commande de boiler avec des actions si/alors – figure 9](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/09.png)

Configuration : boiler 1 marche (EG)

Action si/alors : Boiler EG Ein

Si valeur mesurée supérieure/inférieure (Wenn Messwert grösser/kleiner) :

- Compteur (Zähler) : Bilanz 

- Seuil (Schwellwert) : en dessous (unter) 

- Puissance (Leistung) : \-6000 Watt

- Durée minimale (Mindestzeit) : 1 minute


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : EG

- Boiler : marche (Ein)


Configuration : boiler 2 marche (DG)

Action si/alors : Boiler DG Ein

Si valeur mesurée supérieure/inférieure (Wenn Messwert grösser/kleiner) :

- Compteur (Zähler) : Bilanz 

- Seuil (Schwellwert) : en dessous (unter)

- Puissance (Leistung) : \-3000 Watt

- Durée minimale (Mindestzeit) : 2 minutes


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : DG

- Boiler : marche (Ein)


Configuration : boiler 3 marche (UG)

Action si/alors : Boiler UG Ein

Si valeur mesurée supérieure/inférieure (Wenn Messwert grösser/kleiner) :

- Compteur (Zähler) : Bilanz 

- Seuil (Schwellwert) : en dessous (unter) 

- Puissance (Leistung) : \-2000 Watt

- Durée minimale (Mindestzeit) : 3 minutes


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : UG

- Boiler : marche (Ein)


### Configuration : boiler arrêt, vue tabulaire (courte)

![Exemples de commande de boiler avec des actions si/alors – figure 10](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/10.png)

Configuration : boiler 1 arrêt (EG)

Action si/alors : Boiler EG Aus

Si valeur mesurée supérieure/inférieure (Wenn Messwert grösser/kleiner) :

- Compteur (Zähler) : Bilanz 

- Seuil (Schwellwert) : au-dessus (über)

- Puissance (Leistung) : 500 Watt

- Durée minimale (Mindestzeit) : 4 minutes


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : EG

- Boiler : arrêt (Aus)


Configuration : boiler 2 arrêt (DG)

Action si/alors : Boiler DG Aus

Si valeur mesurée supérieure/inférieure (Wenn Messwert grösser/kleiner) :

- Compteur (Zähler) : Bilanz 

- Seuil (Schwellwert) : au-dessus (über)

- Puissance (Leistung) : 500 Watt

- Durée minimale (Mindestzeit) : 5 minutes


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : DG

- Boiler : arrêt (Aus)


Configuration : boiler 3 arrêt (UG)

Action si/alors : Boiler UG Aus

Si valeur mesurée supérieure/inférieure (Wenn Messwert grösser/kleiner) :

- Compteur (Zähler) : Bilanz 

- Seuil (Schwellwert) : au-dessus (über)

- Puissance (Leistung) : 500 Watt

- Durée minimale (Mindestzeit) : 6 minutes


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : UG

- Boiler : arrêt (Aus)


## Exemple optimisé pour le solaire sans réchauffage avec 1 boiler et booster / légionelles

Lors de la configuration des actions si/alors, vérifiez toujours si l'unité affichée est le watt ou le kilowatt.

Les relais sont reliés aux boilers et ont été nommés « Boiler ».

Le MOSFET est configuré conformément aux [Entrées et sorties](/schnittstellen/ein-und-ausgaenge) et porte le nom « Booster und Legionelle ».

Durée jusqu'à ce que la pleine puissance soit tirée : 20 secondes

Le boiler se met en marche de lui-même lorsqu'une température minimale est atteinte : oui

Puissance : 

- Boiler : 7 kW


### Configuration : légionelles marche

Cela ne doit être configuré que si la protection contre les légionelles doit être activée, p. ex. 1x par semaine le vendredi à partir de 3:15. Une durée est indiquée ici, de 30 minutes (par défaut), afin de garantir que l'état soit mis sur « marche » même si un paquet de données se perd.

Action si/alors : Legionelle Ein

Si date et heure (Wenn Datum & Uhrzeit) :

- Type (Typ) : plage horaire / chaque jour (Zeitspanne / Jeden Tag)

- De (Von) : 03:15

- Jours de la semaine (Wochentage) : tout sélectionner (Alle Wählen)

- À (Bis) : 03:45


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : EG

- Sortie Booster und Legionelle (Ausgang Booster und Legionelle) : marche (Ein)

- Durée minimale (Mindestzeit) : non (Nein)


![Exemples de commande de boiler avec des actions si/alors – figure 11](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/11.png)

### Configuration : booster et légionelles arrêt

Cela correspond au délai après lequel le booster (activé manuellement par l'utilisateur dans l'interface smart-me) ou la commutation anti-légionelles (configurée comme ci-dessus) doit être arrêté automatiquement, parce que le boiler est alors chaud, p. ex. 90 minutes. 

Action si/alors : Booster Legionelle Aus

Si états de commutation (Wenn Schaltzustände) :

- Compteur (Zähler) : EG

- Sortie Booster und Legionelle (Ausgang Booster und Legionelle) : marche (Ein)

- Durée minimale (Mindestzeit) : oui, 90 minutes (Ja, 90 Minuten)


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : EG

- Sortie Booster und Legionelle (Ausgang Booster und Legionelle) : arrêt (Aus)


![Exemples de commande de boiler avec des actions si/alors – figure 12](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/12.png)

### Configuration : boiler marche, vue tabulaire (courte)

Configuration : boiler marche

Action si/alors : Boiler Ein

Si valeur mesurée supérieure/inférieure (Wenn Messwert grösser/kleiner) :

- Compteur (Zähler) : Bilanz 

- Seuil (Schwellwert) : en dessous (unter) 

- Puissance (Leistung) : \-7000 Watt

- Durée minimale (Mindestzeit) : 1 minute


Si états de commutation (Wenn Schaltzustände) :

- Compteur (Zähler) : EG

- Sortie Booster und Legionelle (Ausgang Booster und Legionelle) : marche (Ein)

- Durée minimale (Mindestzeit) : non (Nein)


Si événement (Wenn Ereignis)

- Type (Typ) : liaison OU (ODER Verknüpfung)


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : EG

- Boiler : marche (Ein)


![Exemples de commande de boiler avec des actions si/alors – figure 13](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/13.png)

### Configuration : boiler arrêt, vue tabulaire (courte)

Configuration : boiler 1 arrêt (EG)

Action si/alors : Boiler EG Aus

Si valeur mesurée supérieure/inférieure (Wenn Messwert grösser/kleiner) :

- Compteur (Zähler) : Bilanz 

- Seuil (Schwellwert) : au-dessus (über)

- Puissance (Leistung) : 500 Watt

- Durée minimale (Mindestzeit) : 1 minute


Si états de commutation (Wenn Schaltzustände) :

- Compteur (Zähler) : EG

- Sortie Booster und Legionelle (Ausgang Booster und Legionelle) : arrêt (Aus)

- Durée minimale (Mindestzeit) : non (Nein)


Si événement (Wenn Ereignis)

- Type (Typ) : liaison ET (UND Verknüpfung)


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : EG

- Boiler : arrêt (Aus)


![Exemples de commande de boiler avec des actions si/alors – figure 14](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/14.png)

## Exemple optimisé pour le solaire avec réchauffage et bouton booster avec 1 boiler

Identique à l'« Exemple optimisé pour le solaire avec réchauffage et bouton booster avec 3 boilers (explication sous forme de tableau) » ci-dessous. Vous devez simplement faire la configuration pour un seul boiler.

## Exemple optimisé pour le solaire avec réchauffage et bouton booster avec 3 boilers (explication sous forme de tableau)

<div className="row">
<div className="col col--6">

Lors de la configuration des actions si/alors, vérifiez toujours si l'unité affichée est le watt ou le kilowatt.

Les relais sont reliés aux boilers et ont été nommés « Boiler ».

Le MOSFET est configuré conformément aux [Entrées et sorties](/schnittstellen/ein-und-ausgaenge) et porte le nom « Boiler Booster ».

</div>
<div className="col col--6 bild--mitte">

![Exemples de commande de boiler avec des actions si/alors – figure 15](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/15.png)

</div>
</div>

Durée jusqu'à ce que la pleine puissance soit tirée : 20 secondes

Le boiler se met en marche de lui-même lorsqu'une température minimale est atteinte : oui

Puissance : 

- Boiler EG : 6 kW

- Boiler DG : 3 kW

- Boiler UG : 2 kW


Pour garantir que les boilers ne soient pas mis en marche simultanément, nous allons prévoir un délai avant la mise en marche de chaque boiler. Le boiler dont le délai est le plus court profite le plus de l'énergie solaire, puisqu'il est mis en marche en premier. Dans cet exemple, nous mettrons en marche en premier le boiler qui consomme le plus, afin qu'il ait la possibilité d'être mis en marche en premier après une longue période de forte consommation, p. ex. à midi.

### Configuration : boiler marche, vue tabulaire (courte)

Nous abordons ici encore la configuration. Un exemple plus simple est expliqué en détail plus haut.

La présentation sous forme de tableau permet de repérer plus rapidement les différences sur les écrans d'ordinateur, et donc aussi la logique sous-jacente.

![Exemples de commande de boiler avec des actions si/alors – figure 16](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/16.png)

Configuration : boiler 1 marche (EG)

Action si/alors : Boiler EG Ein

Si valeur mesurée supérieure/inférieure (Wenn Messwert grösser/kleiner) :

- Compteur (Zähler) : Bilanz 

- Seuil (Schwellwert) : en dessous (unter) 

- Puissance (Leistung) : \-6000 Watt

- Durée minimale (Mindestzeit) : 1 minute


Si date et heure (Wenn Datum & Uhrzeit) :

- Type (Typ) : plage horaire / chaque jour (Zeitspanne / Jeden Tag)

- De (Von) : 22:00

- Jours de la semaine (Wochentage) : tout sélectionner (Alle Wählen)

- À (Bis) : 01:00


Si états de commutation (Wenn Schaltzustände) :

- Compteur (Zähler) : EG

- Sortie Boiler Booster (Ausgang Boiler Booster) : marche (Ein)

- Durée minimale (Mindestzeit) : non (Nein)


Si événement (Wenn Ereignis)

- Type (Typ) : liaison OU (Oder Verknüpfung)


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : EG

- Boiler Booster : ne rien sélectionner (Nichts wählen)

- Boiler : marche (Ein)


Configuration : boiler 2 marche (DG)

Action si/alors : Boiler DG Ein

Si valeur mesurée supérieure/inférieure (Wenn Messwert grösser/kleiner) :

- Compteur (Zähler) : Bilanz 

- Seuil (Schwellwert) : en dessous (unter)

- Puissance (Leistung) : \-3000 Watt

- Durée minimale (Mindestzeit) : 2 minutes


Si date et heure (Wenn Datum & Uhrzeit) :

- Type (Typ) : plage horaire / chaque jour (Zeitspanne / Jeden Tag)

- De (Von) : 01:00

- Jours de la semaine (Wochentage) : tout sélectionner (Alle Wählen)

- À (Bis) : 05:00


Si états de commutation (Wenn Schaltzustände) :

- Compteur (Zähler) : DG

- Sortie Boiler Booster (Ausgang Boiler Booster) : marche (Ein)

- Durée minimale (Mindestzeit) : non (Nein)


Si événement (Wenn Ereignis)

- Type (Typ) : liaison OU (Oder Verknüpfung)


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : DG

- Boiler Booster : ne rien sélectionner (Nichts wählen)

- Boiler : marche (Ein)


Configuration : boiler 3 marche (UG)

Action si/alors : Boiler UG Ein

Si valeur mesurée supérieure/inférieure (Wenn Messwert grösser/kleiner) :

- Compteur (Zähler) : Bilanz 

- Seuil (Schwellwert) : en dessous (unter) 

- Puissance (Leistung) : \-2000 Watt

- Durée minimale (Mindestzeit) : 3 minutes


Si date et heure (Wenn Datum & Uhrzeit) :

- Type (Typ) : plage horaire / chaque jour (Zeitspanne / Jeden Tag)

- De (Von) : 02:00

- Jours de la semaine (Wochentage) : tout sélectionner (Alle Wählen)

- À (Bis) : 06:00


Si états de commutation (Wenn Schaltzustände) :

- Compteur (Zähler) : UG

- Sortie Boiler Booster (Ausgang Boiler Booster) : marche (Ein)

- Durée minimale (Mindestzeit) : non (Nein)


Si événement (Wenn Ereignis)

- Type (Typ) : liaison OU (Oder Verknüpfung)


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : UG

- Boiler Booster : ne rien sélectionner (Nichts wählen)

- Boiler : marche (Ein)


### Configuration : boiler arrêt, vue tabulaire (courte)

![Exemples de commande de boiler avec des actions si/alors – figure 17](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/17.png)

Configuration : boiler 1 arrêt (EG)

Action si/alors : Boiler EG Aus

Si valeur mesurée supérieure/inférieure (Wenn Messwert grösser/kleiner) :

- Compteur (Zähler) : Bilanz 

- Seuil (Schwellwert) : au-dessus (über)

- Puissance (Leistung) : 500 Watt

- Durée minimale (Mindestzeit) : 4 minutes


Si date et heure (Wenn Datum & Uhrzeit) :

- Type (Typ) : plage horaire / chaque jour (Zeitspanne / Jeden Tag)

- De (Von) : 01:01

- Jours de la semaine (Wochentage) : tout sélectionner (Alle Wählen)

- À (Bis) : 21:59


Si états de commutation (Wenn Schaltzustände) :

- Compteur (Zähler) : EG

- Sortie Boiler Booster (Ausgang Boiler Booster) : arrêt (Aus)

- Durée minimale (Mindestzeit) : non (Nein)


Si événement (Wenn Ereignis)

- Type (Typ) : liaison ET (Und Verknüpfung)


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : EG

- Boiler : arrêt (Aus)


Configuration : boiler 2 arrêt (DG)

Action si/alors : Boiler DG Aus

Si valeur mesurée supérieure/inférieure (Wenn Messwert grösser/kleiner) :

- Compteur (Zähler) : Bilanz 

- Seuil (Schwellwert) : au-dessus (über)

- Puissance (Leistung) : 500 Watt

- Durée minimale (Mindestzeit) : 5 minutes


Si date et heure (Wenn Datum & Uhrzeit) :

- Type (Typ) : plage horaire / chaque jour (Zeitspanne / Jeden Tag)

- De (Von) : 05:01

- Jours de la semaine (Wochentage) : tout sélectionner (Alle Wählen)

- À (Bis) : 00:59


Si états de commutation (Wenn Schaltzustände) :

- Compteur (Zähler) : EG

- Sortie Boiler Booster (Ausgang Boiler Booster) : arrêt (Aus)

- Durée minimale (Mindestzeit) : non (Nein)


Si événement (Wenn Ereignis)

- Type (Typ) : liaison ET (Und Verknüpfung)


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : DG

- Boiler : arrêt (Aus)


Configuration : boiler 3 arrêt (UG)

Action si/alors : Boiler UG Aus

Si valeur mesurée supérieure/inférieure (Wenn Messwert grösser/kleiner) :

- Compteur (Zähler) : Bilanz 

- Seuil (Schwellwert) : au-dessus (über)

- Puissance (Leistung) : 500 Watt

- Durée minimale (Mindestzeit) : 6 minutes


Si date et heure (Wenn Datum & Uhrzeit) :

- Type (Typ) : plage horaire / chaque jour (Zeitspanne / Jeden Tag)

- De (Von) : 06:01

- Jours de la semaine (Wochentage) : tout sélectionner (Alle Wählen)

- À (Bis) : 01:59


Si états de commutation (Wenn Schaltzustände) :

- Compteur (Zähler) : EG

- Sortie Boiler Booster (Ausgang Boiler Booster) : arrêt (Aus)

- Durée minimale (Mindestzeit) : non (Nein)


Si événement (Wenn Ereignis)

- Type (Typ) : liaison ET (Und Verknüpfung)


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : UG

- Boiler : arrêt (Aus)


### Configuration : réinitialisation du booster de boiler, vue tabulaire (courte)

Cette section est facultative. Si elle n'est pas configurée, cela signifie que le bouton booster n'est jamais réinitialisé et reste toujours valable.

Dans cet exemple, le bouton « Boiler Booster » est remis sur « arrêt » après 300 minutes, soit 5 heures.

![Exemples de commande de boiler avec des actions si/alors – figure 18](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/18.png)

Configuration : réinitialisation du booster du boiler 1 (EG)

Action si/alors : Boiler EG Booster Reset

Si états de commutation (Wenn Schaltzustände) :

- Compteur (Zähler) : EG

- Sortie Boiler Booster (Ausgang Boiler Booster) : marche (Ein)

- Durée minimale (Mindestzeit) : 300 minutes


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : EG

- Boiler : arrêt (Aus)


Configuration : réinitialisation du booster du boiler 2 (DG)

Action si/alors : Boiler DG Booster Reset

Si états de commutation (Wenn Schaltzustände) :

- Compteur (Zähler) : DG

- Sortie Boiler Booster (Ausgang Boiler Booster) : marche (Ein)

- Durée minimale (Mindestzeit) : 300 minutes


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : DG

- Boiler : arrêt (Aus)


Configuration : réinitialisation du booster du boiler 3 (UG)

Action si/alors : Boiler UG Booster Reset

Si états de commutation (Wenn Schaltzustände) :

- Compteur (Zähler) : UG

- Sortie Boiler Booster (Ausgang Boiler Booster) : marche (Ein)

- Durée minimale (Mindestzeit) : 300 minutes


Alors mettre en marche / arrêter (Dann ein- / ausschalten)

- Compteur (Zähler) : UG

- Boiler : arrêt (Aus)
