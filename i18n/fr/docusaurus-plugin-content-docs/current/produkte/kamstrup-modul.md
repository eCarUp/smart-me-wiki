---
title: 'Module Kamstrup'
slug: '/produkte/kamstrup-modul'
description: 'Module smart-me pour l''interface client du compteur Kamstrup Omnipower.'
sidebar_label: 'Module Kamstrup'
displayed_sidebar: wikiSidebar
---
Module smart-me pour l'interface client du compteur Kamstrup Omnipower.

Le module Kamstrup smart-me connecte les compteurs d'électricité au cloud. Vos clients bénéficient d'analyses détaillées, de visualisations et d'un suivi précis de leur propre consommation d'énergie. Aucun matériel supplémentaire n'est nécessaire. Le module Kamstrup smart-me utilise le réseau WiFi existant et se connecte directement au cloud smart-me.

Information d'arrêt de commercialisation en Suisse envoyée le 08.08.2023 (réseau de partenaires).

La vente en Suisse a été arrêtée au 31.12.2023, le support et la prise en charge du cloud restent assurés.

La vente hors de Suisse a été arrêtée le 1.1.2023, le support et la prise en charge du cloud restent assurés.

![Module Kamstrup – Illustration 1](/img/produkte-kamstrup-modul/01.jpg)

## Séquences LED du module Kamstrup avec description des erreurs

La plupart des sources d'erreur lors de l'installation d'un module Kamstrup peuvent être identifiées grâce à la séquence des LED :

Chapitres

[00:06](https://www.youtube.com/watch?v=CwS65mPsTws&t=6s) Les LED ne s'allument pas

[00:18](https://www.youtube.com/watch?v=CwS65mPsTws&t=18s) Le réseau WLAN n'est pas créé

[00:59](https://www.youtube.com/watch?v=CwS65mPsTws&t=59s) LED clignotant rapidement

[01:14](https://www.youtube.com/watch?v=CwS65mPsTws&t=74s) LED en chenillard

<Embed src="https://player.vimeo.com/video/688374505" aspect="1.601" title="smart-me Wiki DE - Module Kamstrup" />

Si le chenillard persiste après un redémarrage et une réinitialisation, le module est défectueux. Vous trouverez des alternatives sous [Produit successeur](#produit-successeur).

## Fonctions

- Différents diagrammes et analyses

- Mise à jour du firmware en ligne

- Enregistreur de données intégré pour un mois

- Utilisable comme capteur pour la commande d'appareils

- Connexion WLAN chiffrée directement vers le cloud smart-me

- Visualisation en temps réel de la puissance, du relevé du compteur, de la tension et du courant dans l'application et sur le web. Sans licence Pro, l'intervalle de lecture est limité à 60 secondes.

- Gestion complète de l'énergie : facturation automatique, commande, optimisation et alarmes

- [Installation](/konfiguration/inbetriebnahme) simple avec la smart-me Installer App

- Modbus-TCP à partir de la version de firmware 8.0 (info : sans connexion Internet continue, le module ne peut pas non plus offrir une communication Modbus stable) 

### Comment puis-je régler le facteur de correction sur le cloud ?

Pour régler le facteur de correction d'un module ou d'un compteur, veuillez procéder comme suit :

1.  Connectez-vous au portail smart-me 

2.  Ouvrez **Réglages → Compteurs et dossiers** (Konfiguration → Zähler und Ordner)

3.  Sélectionnez le compteur correspondant

4.  Cliquez sur Modifier le nœud (Knoten editieren)

5.  Saisissez la valeur de correction sous Correction de la valeur (Wert Korrektur). (Attention : uniquement sous Correction de la valeur (Wert Korrektur), pas sous Correction de la valeur du dossier parent (Überordner Wert Korrektur))

7.  Appuyez sur Enregistrer (Speichern).

### Déchiffrement du module Kamstrup

[Instructions vidéo](https://www.youtube.com/watch?v=bYoq9a142t8)

1.  En haut à droite, cliquez sur le symbole de la roue dentée (Paramètres (Einstellungen)) 

2.  Modifier (Editieren) 

3.  Saisir la clé du compteur

Attention : le module Kamstrup a besoin du code PIN de chiffrement du compteur pour pouvoir lire les données. Seul le fournisseur d'énergie dispose de ce code.

### Comment le facteur de correction est-il calculé ?

1.  Attention : ce texte ne se rapporte pas au rapport de transformation du Telstar CT, mais au facteur de correction que vous réglez sous **Réglages → Compteurs et dossiers** (Konfiguration → Zähler und Ordner). Le facteur de correction est principalement nécessaire lors de l'utilisation de compteurs Kamstrup en combinaison avec des transformateurs. 

2.  Exemple avec un transformateur 600:5 :
    Si un transformateur avec un rapport de 600:5 est utilisé, la valeur doit être adaptée d'un facteur de 600 : 5 = 120. Le facteur de correction doit être indiqué en pour cent dans le cloud smart-me. Il en résulte donc un facteur de correction de 120 \* 100 % = 12'000 %

3.  Exemple avec un transformateur 600:5 et un préréglage du compteur Kamstrup de 100:5 :
    Les compteurs Kamstrup ont parfois un rapport de transformation préréglé de 100:5. Si un transformateur avec un rapport de 600:5 est raccordé à ce compteur, le facteur de correction se calcule comme suit :
    Facteur de correction du compteur Kamstrup : 100 : 5 = 20
    Facteur de correction pour le transformateur : 600 : 5 = 120
    Facteur de correction total : 120 / 20 = 6
    Facteur de correction total en pour cent : 6 \* 100 % = 600 %
    Dans ce cas, il faudrait donc régler un facteur de correction de 600 % dans le portail smart-me. 

### À quelle fréquence les données sont-elles transmises

Cela peut être réglé manuellement pour chaque appareil. 

- L'intervalle peut être réduit jusqu'à 1 seconde.

Le réglage s'effectue comme suit

- Connexion

- Sélectionner le compteur

- Roue dentée en haut à droite

- Paramètres généraux (Allgemeine Einstellungen)

- Régler l'intervalle d'upload (Upload-Intervall) (&lt;60 secondes possible uniquement avec smart-me Professional)

- Enregistrer les paramètres (Einstellungen speichern)

## Compteur hors ligne

- Le numéro de série commence par 92\* : Kamstrup

Vous trouverez des informations générales sous [Compteur hors ligne](/stoerungsbehebung/zaehler-offline).

Les indications spécifiques au compteur se trouvent ici.

### Redémarrer le compteur

- Ceci est uniquement à titre d'information, pour montrer comment procéder.

- Procédure : retirer le module du compteur. Attendre que plus aucune LED ne soit allumée. Réinsérer le module dans le compteur.

### Comment reconnaître l'état de réception d'un compteur

- Connecté au WLAN : la LED orange à gauche et la LED verte à droite sont allumées en permanence.

- Ne peut pas se connecter au WLAN : to be defined

- Le compteur crée un WLAN local : la LED orange à gauche est allumée en permanence et. La LED rouge au milieu et la LED verte à droite s'allument en alternance toutes les 0.5 secondes.

### Contrôle à l'arrivée

Les points suivants peuvent être contrôlés à l'arrivée. Si une intervention a déjà été effectuée sur le compteur, il est important de ne rien faire sur le compteur pendant au moins 5 minutes. Il est également possible de demander au client sur place une vidéo du compteur (30 secondes) afin de mieux évaluer la situation.

- Contrôler l'état à l'aide de la vidéo : [https://www.youtube.com/watch?v=CwS65mPsTws](https://www.youtube.com/watch?v=CwS65mPsTws) ou [https://vimeo.com/688374505](https://vimeo.com/688374505)

    - Chapitre : [00:06](https://www.youtube.com/watch?v=CwS65mPsTws&t=6s) Les LED ne s'allument pas

    - Chapitre : [00:18](https://www.youtube.com/watch?v=CwS65mPsTws&t=18s) Le réseau WLAN n'est pas créé

    - Chapitre : [00:59](https://www.youtube.com/watch?v=CwS65mPsTws&t=59s) LED clignotant rapidement

    - Chapitre : [01:14](https://www.youtube.com/watch?v=CwS65mPsTws&t=74s) LED en chenillard

## Modifier l'intervalle d'upload

- se connecter au portail smart-me

- Sélectionner le compteur

- Sélectionner la roue dentée en haut à droite

- Paramètres généraux (Allgemeine Einstellungen)

![Module Kamstrup – Illustration 2](/img/produkte-kamstrup-modul/02.png)

## Produit successeur

smart-me ne propose pas de produit successeur pour les compteurs Kamstrup. 

Si vous exploitez un RCP smart-me (Suisse uniquement) et avez besoin d'une nouvelle solution pour votre mesure (p. ex. coffret de raccordement (HAK)), n'hésitez pas à nous contacter.

Si des mesures sont effectuées dans le domaine privé pour le monitoring, la domotique, etc., le [Telstar 80A](/produkte/telstar-80a) ou le [Telstar CT](/produkte/telstar-ct) peut être installé à tout moment. Si vous cherchez une solution avec votre compteur Kamstrup existant, nous vous recommandons de jeter un œil à cette page. [https://whatwatt.ch/de](https://whatwatt.ch/de) ou [https://gplug.ch/](https://gplug.ch/) (Réserve concernant gPlug : pour le module Kamstrup smart-me, il faut noter qu'une fonction non documentée de l'interface client (CII) est utilisée. Le gPlugK utilise en revanche la CII publiée officiellement. Il peut donc arriver que le gPlugK ne fonctionne pas sur un Omnipower, bien que le produit smart-me fonctionne avec celui-ci. Ce problème peut parfois être résolu par une modification de la configuration à distance par le gestionnaire de réseau de distribution.

## Clé de compteur non valide (CKW)

Problème

- Le module Kamstrup est hors ligne avec le message d'erreur Clé de compteur non valide (Ungültiger Zähler Schlüssel)

Solution

La cause du problème est connue depuis le 14.5.2025 13:43 : lors d'une maintenance du système de CKW, toutes les clés des compteurs Kamstrup ont été renouvelées par erreur et les précédentes sont devenues non valides.

Pour résoudre le problème, vous devez envoyer un e-mail à CKW à l'adresse [messtechnik@ckw.ch](mailto:messtechnik@ckw.ch) en indiquant le numéro du compteur (voir image en bas à droite). CKW vous enverra ensuite une nouvelle clé.

![Module Kamstrup – Illustration 3](/img/produkte-kamstrup-modul/03.png)

![Module Kamstrup – Illustration 4](/img/produkte-kamstrup-modul/04.png)

## Téléchargements

Fiche technique

[Anglais](https://docs.google.com/presentation/d/1MZwOPzxvFGYc0ABwUGkdSa5Ay1NUlRRAXrMTlrBY5lw/export/pdf)

Documents techniques

[Quick Starter Guide](https://drive.google.com/uc?export=download&id=1Iq9COF5y0LsKc1fSISNs2xG5KVEqlIMw)

## FAQ

<details id="in-welchem-intervall-senden-die-zähler-daten">
<summary>À quel intervalle les compteurs envoient-ils des données ?</summary>

- Toutes les 15 minutes, c'est-à-dire à xx:00:00, xx:15:00, xx:30:00 et xx:45:00. Les données nécessaires à la courbe de charge sont ainsi envoyées. En cas d'interruption de la connexion, ces données sont enregistrées localement et envoyées ultérieurement.

- En complément, une configuration individuelle peut être effectuée :

    - Avec les licences Basic ou Limited : max. 1x par minute.

    - Avec une licence Pro : max. 1x par seconde

</details>
