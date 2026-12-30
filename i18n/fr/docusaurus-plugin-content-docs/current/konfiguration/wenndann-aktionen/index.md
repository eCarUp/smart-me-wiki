---
title: 'Actions si/alors'
slug: '/konfiguration/wenndann-aktionen'
description: 'Pour pouvoir utiliser les actions si/alors, vous devez disposer d''une licence smart-me Limited ou Professional.'
sidebar_label: 'Actions si/alors'
---
<Menueweg>Automation → Actions si-alors</Menueweg>

## Conditions préalables

Pour pouvoir utiliser les actions si/alors, vous devez disposer d'une licence smart-me Limited ou Professional.

Pour pouvoir utiliser les actions si/alors de régulation Pico, vous devez disposer d'une licence smart-me Professional.

## À quoi servent les actions SI / ALORS

- Base des plages tarifaires pour les tarifs doubles et multiples dans le Billing

- Commandes avec les entrées et sorties des compteurs 

- Alarmes telles que les interruptions de connexion et les arrêts de compteur


[Définir les plages tarifaires](/konfiguration/wenndann-aktionen/tarifzeiten-definieren)

[Commande de chauffe-eau SI / ALORS](/konfiguration/wenndann-aktionen/beispiel-boilersteuerung)

[Définir des alarmes](/konfiguration/wenndann-aktionen/alarme)

Des commandes automatiques peuvent être créées pour chaque appareil de la plateforme smart-me. Il existe deux façons de définir de telles actions : créer soit des [actions déclenchées par un événement](/konfiguration/wenndann-aktionen/ereignisaktionen), soit des actions si/alors. Cet article explique les actions si/alors.  Par rapport aux actions déclenchées par un événement, il est possible de définir des déclencheurs et des actions plus complexes :

- -   plusieurs déclencheurs (liaisons ET ainsi que OU) sont possibles

    - plusieurs actions sont possibles

    - un groupe de compteurs peut être surveillé / commuté

    - surveillance de la connexion

    - arrêt du compteur


## Actions si/alors

Les actions si/alors sont enregistrées dans le cloud et ne fonctionnent donc que si l'appareil concerné dispose d'une connexion WLAN. Vous pouvez créer un nombre illimité d'actions si/alors pour tous les appareils smart-me. Les actions si/alors ne peuvent être créées et modifiées que dans le portail web. 

### Procédure

1.  Connectez-vous sur notre [site web](https://web.smart-me.com/login/) avec votre nom d'utilisateur et votre mot de passe

2.  Ouvrez **Automation → Actions si-alors** (Automation → Wenn-dann Aktionen)

3.  Cliquez sur le symbole + pour créer une nouvelle action ou cliquez sur une action existante pour la modifier.


## Conditions requises pour le fonctionnement des actions si/alors :

1.  Au moins un événement « si » doit être défini, car c'est lui qui déclenche l'action. Si plusieurs événements « si » ont été définis, ils peuvent être liés par des commandes ET ainsi que OU.

2.  Au moins une action « alors » doit être définie (exception : condition pour les tarifs). Si plusieurs actions « alors » ont été définies, elles sont toutes exécutées simultanément dès que la ou les conditions « si » sont remplies.

3.  Un nom pour cette action


## Événements « si »

Les événements « si » (déclencheurs) suivants sont disponibles :

![Valeur mesurée supérieure / inférieure](/img/konfiguration-wenndann-aktionen/02_EN.png)

Valeur mesurée supérieure/inférieure (Messwert grösser/kleiner)

- Définissez quel appareil de mesure d'énergie doit être surveillé.

    Il est également possible de sélectionner des dossiers entiers ; dans ce cas, c'est la valeur moyenne de tous les compteurs de ce dossier qui est surveillée. Vous pouvez utiliser tous les compteurs d'énergie connectés au cloud, c'est-à-dire, outre les compteurs d'électricité, également les compteurs de gaz, de chaleur ou d'eau (Gateway). 


La valeur de contrôle se rapporte toujours à l'attribut principal. 

- Pour le compteur d'électricité, la puissance triphasée en W ou kW.

- Pour le compteur de chaleur ou de froid, en W ou kW.

- Pour le compteur d'eau et le compteur de gaz, en m3/h.


Définissez en outre pendant combien de temps la valeur mesurée doit être inférieure ou supérieure au seuil pour déclencher l'action « alors ».

![Actions si/alors – Illustration 3](/img/konfiguration-wenndann-aktionen/03.png)

![Date et heure](/img/konfiguration-wenndann-aktionen/04.png)

Date et heure (Datum und Uhrzeit)

Vous pouvez définir des événements isolés ou des intervalles de temps comme événement « si ». 

On distingue les variantes suivantes :

- Événements isolés

- Événements par intervalle de temps


Événements isolés :

Les événements isolés sont toujours exécutés à un moment précis. Si cela n'a toutefois pas été possible à ce moment-là pour des raisons techniques (p. ex. pas d'Internet), la commande n'est répétée que lorsque la condition se présente à nouveau. Cette variante convient lorsque d'autres sources doivent pouvoir modifier entre-temps l'état de commutation concerné.

Événements par intervalle de temps :

Les événements par intervalle de temps sont vérifiés et répétés toutes les 5 minutes pendant l'intervalle défini. L'état de commutation serait modifié dès que les problèmes techniques seraient résolus, mais cette variante empêche toute intervention externe sur les états de commutation commandés.

![Actions si/alors – Illustration 5](/img/konfiguration-wenndann-aktionen/05.png)

![Aucune connexion](/img/konfiguration-wenndann-aktionen/06.png)

Aucune connexion (Keine Verbindung)

Un événement « si » peut être défini pour les compteurs déconnectés du cloud. Les réglages suivants doivent être effectués :

- Quel compteur / dossier doit être surveillé

- Pendant combien de temps la connexion doit être interrompue, en minutes


Conseil : si un dossier est sélectionné, tous les compteurs situés hiérarchiquement en dessous sont surveillés.

Remarque : 

Cette action « si » n'est exécutée qu'une seule fois. Cette commande n'est exécutée à nouveau qu'une fois que tous les compteurs (dossiers) concernés par cette alarme ont été de nouveau en ligne.
(en cas d'alarme, vérifiez donc brièvement la connexion actuelle de tous les compteurs)

![Arrêt du compteur](/img/konfiguration-wenndann-aktionen/07.png)

Arrêt du compteur (Zählerstillstand)

Un événement « si » peut être défini pour un arrêt du compteur. Les réglages suivants doivent être effectués :

- Quel compteur doit être surveillé

- Pendant combien de temps le compteur doit être à l'arrêt pour que la condition soit remplie.


Remarque : 

Choisissez ici une durée supérieure à un jour (1440 minutes) ou au moins le double de l'intervalle de relevé le plus long du compteur.

![États de commutation](/img/konfiguration-wenndann-aktionen/08.png)

États de commutation (Schaltzustände)

Au lieu de surveiller la puissance d'un compteur, il est également possible de surveiller l'état de commutation. Les réglages suivants doivent être effectués :

- Quel compteur doit être surveillé

- Où exactement l'état de commutation doit être surveillé (sortie ou entrée)

    - Phases (uniquement compteur triphasé 32A et Plug)

    - [Sortie sans potentiel](/schnittstellen/ein-und-ausgaenge)

    - [Entrée numérique](/schnittstellen/ein-und-ausgaenge)

- Pour quel état l'action « alors » doit se déclencher : « Activé » ("Ein"), « Désactivé » ("Aus") ou lors d'un changement d'état.

- Durée minimale : pendant combien de temps le compteur doit se trouver dans cet état pour que la condition de l'action « alors » soit remplie.


![Courant supérieur / inférieur](/img/konfiguration-wenndann-aktionen/09.png)

La fonction Courants supérieurs / inférieurs (Ströme grösser / kleiner) permet de commander des charges afin d'éviter les situations de surcharge à des points de référence. 

Elle peut notamment servir de déclencheur pour une régulation Pico.

La fonction suit automatiquement le courant positif le plus élevé de l'appareil. 

Remarque : cela s'applique également lorsque la valeur seuil « inférieur » ("unter") est sélectionnée.

Exemple compteur triphasé :

Phase 1 : -5A
Phase 2 : 3A
Phase 3 : 7A

Courant de contrôle résultant pour l'évaluation : 7A

On définit ensuite le seuil de contrôle (Threshold) et si le déclenchement a lieu en cas de dépassement ou de passage en dessous du seuil.

Une durée minimale peut également être indiquée.

![Actions si/alors – Illustration 10](/img/konfiguration-wenndann-aktionen/10.png)

## Actions « alors »

Dès que les événements « si » se produisent, les actions « alors » sont déclenchées.

Les actions « alors » suivantes sont disponibles :

- Alarme (Alarm)

- Activer/désactiver (Ein-/Ausschalten)

- Régulation Pico (Pico Regelung) (gestion dynamique de la charge pour les bornes de recharge et optimisation solaire)


![Alarme](/img/konfiguration-wenndann-aktionen/11.png)

[Alarme](/konfiguration/wenndann-aktionen/alarme)

Lorsque les événements « si » se sont produits, un e-mail est envoyé. Les réglages suivants doivent être effectués :

- Nom de l'alarme (Name des Alarms)

- Sujet (Subjekt) : objet des e-mails d'alarme

- Message (Nachricht) : texte contenu dans l'e-mail d'alarme


Des caractères de remplacement peuvent être définis dans le sujet (objet) et dans le message. AlarmnName et EventActionName sont alors remplacés, dans l'e-mail envoyé, par le « nom de l'alarme » ou le « nom de l'événement si-alors » saisi.

![Activer / désactiver](/img/konfiguration-wenndann-aktionen/12.png)

Activer/désactiver (Ein- /Ausschalten)

Lorsque les événements « si » se produisent, l'appareil sélectionné commute. Il est également possible de sélectionner des dossiers ; dans ce cas, tous les appareils commutables de ce dossier sont commutés en conséquence.

Remarque : les compteurs ne disposent d'états de commutation que si ceux-ci ont également été activés au niveau du matériel.

Les réglages suivants doivent être effectués :

- Quel compteur ou dossier doit être commuté

- Comment doit-il être commuté ?

    - Activer (Ein)

    - Désactiver (Aus)

    - Basculer (Umschalten) (uniquement smart-me Plug)


![Actions si/alors – Illustration 13](/img/konfiguration-wenndann-aktionen/13.png)

## Exemples : commande de chauffe-eau avec SI/ALORS

[Exemple de commande de chauffe-eau](/konfiguration/wenndann-aktionen/beispiel-boilersteuerung) 

## Exemples : commandes RCP

### Pompe à chaleur RCP avec commande SG-Ready selon la valeur de mesure du bilan

Cette configuration présente la structure d'une commande de pompe à chaleur en fonction de la mesure du bilan avec la fonction SG-Ready.

Objectif : la pompe à chaleur doit pouvoir être commandée sur quatre niveaux de puissance au moyen de deux contacts électriques (compteur Telstar S0\_0 et S1).

SG-Ready ou Smartgrid-Ready est une logique de commande qui représente 4 états à l'aide de deux signaux, selon le schéma suivant :

État de fonctionnement 1 : S0\_0 DÉSACTIVÉ et S1 DÉSACTIVÉ --> pompe à chaleur DÉSACTIVÉE (0W)
État de fonctionnement 2 : S0\_0 DÉSACTIVÉ et S1 ACTIVÉ --> pompe à chaleur niveau de puissance 1 (800W)
État de fonctionnement 3 : S0\_0 ACTIVÉ et S1 DÉSACTIVÉ --> pompe à chaleur niveau de puissance 2 (2800W)
État de fonctionnement 4 : S0\_0 ACTIVÉ et S1 ACTIVÉ --> pompe à chaleur niveau de puissance 3 (5800W)

Pour réaliser une telle configuration avec succès, il faut ce que l'on appelle une Statemachine (machine à états).
Pour 4 niveaux de puissance, il nous faut donc à chaque fois une action pour passer d'un niveau au suivant et pour revenir en arrière.

La commutation s'effectue entre les niveaux de puissance :

Niveau 0--> 1 : excédent de >800W
Niveau 1--> 2 : excédent de >2000W
Niveau 2--> 3 : excédent de >3000W

Niveau 3 -->2 : soutirage de >500W
Niveau 2 -->1 : soutirage de >500W
Niveau 1-->0 : soutirage de >200W

Pour chaque niveau, l'instruction « si » vérifie à quel niveau nous nous trouvons et contrôle en même temps la valeur du bilan.
Dans l'action « alors », nous indiquons à quel niveau il faut passer si toutes les actions « si » sont remplies.

Important : la commutation ne doit pas être immédiate et devrait être réglée à env. 5 minutes pour chaque niveau au moyen de la durée minimale de la valeur mesurée.

![Actions si/alors – Illustration 14](/img/konfiguration-wenndann-aktionen/14.png)

![Actions si/alors – Illustration 15](/img/konfiguration-wenndann-aktionen/15.png)

![Actions si/alors – Illustration 16](/img/konfiguration-wenndann-aktionen/16.png)

Action 1 : 1\_Niveau 0 --> 1 ON

![Actions si/alors – Illustration 17](/img/konfiguration-wenndann-aktionen/17.png)

Action 2 : 1\_Niveau 1 --> 2 ON

![Actions si/alors – Illustration 18](/img/konfiguration-wenndann-aktionen/18.png)

Action 3 : 1\_Niveau 2 --> 3 ON

![Actions si/alors – Illustration 19](/img/konfiguration-wenndann-aktionen/19.png)

2\_Niveau 3 --> 2 OFF

![Actions si/alors – Illustration 20](/img/konfiguration-wenndann-aktionen/20.png)

2\_Niveau 2--> 1 OFF

![Actions si/alors – Illustration 21](/img/konfiguration-wenndann-aktionen/21.png)

2\_Niveau 1 --> 0 OFF

![Actions si/alors – Illustration 22](/img/konfiguration-wenndann-aktionen/22.png)

[Définir les plages tarifaires](/konfiguration/wenndann-aktionen/tarifzeiten-definieren)

[Commande de chauffe-eau SI / ALORS](/konfiguration/wenndann-aktionen/beispiel-boilersteuerung)

[Définir des alarmes](/konfiguration/wenndann-aktionen/alarme)
