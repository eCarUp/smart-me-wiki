---
title: 'Mise en service des appareils smart-me'
slug: '/konfiguration/inbetriebnahme/smart-me-geraete'
description: 'Conditions préalables, Installer App et instructions pas à pas pour la mise en service des compteurs et des bornes de recharge smart-me.'
sidebar_label: 'Appareils smart-me'
---
<NurSprache sprache="de">

## Vidéos d'installation

Trois vidéos montrent la mise en service étape par étape. Elles sont en allemand et ne figurent donc que dans la version allemande de cette page.

<div className="row">
<div className="col col--4">

**Passerelle M-Bus et Sirius**

<Video src="p_IjROYj34c" title="Vidéo YouTube, mettre en ligne la passerelle M-Bus et Sirius – expliqué en 8 étapes" />

</div>
<div className="col col--4">

**Borne de recharge Pico**

<Video src="OQXx0WGF1G4" title="Vidéo YouTube, mettre en service la borne de recharge Pico – en ligne en 8 étapes" />

</div>
<div className="col col--4">

**Telstar 80A et CT**

<Video src="3WTB4MQY-gY" title="Vidéo YouTube, installer et mettre en ligne le Telstar 80A / CT" />

</div>
</div>

</NurSprache>

## Préparation

Les éléments suivants doivent être disponibles avant la mise en service

## Exigences WiFi

- WiFi 802.11 b/g/n 2.4GHz (pas de 5GHz ni de réseau combiné avec le même SSID)

- Les ports 80 UDP et 53 UDP/TCP doivent être ouverts vers l'extérieur. Dans les pare-feu, le port 80 n'est souvent autorisé que pour TCP, mais les appareils ont besoin d'UDP.

- Le réseau doit disposer d'une connexion Internet.

- Le SSID ne doit pas être masqué.

- Le SSID ne prend en charge que les symboles ASCII, à l'exception de $ (Ä,Ö,Ü ne fonctionnent pas)

- Les filtres d'adresses MAC doivent être désactivés lors de l'installation. (Les adresses MAC des appareils ne peuvent être lues que par ARP)

- Le réseau doit disposer d'un serveur DHCP

- Le réseau ne doit pas utiliser la plage IP 192.168.4.0/24 (routeur/passerelle 192.168.4.1). L'appareil utilise cette plage en interne pour son propre point d'accès.

- SSID max. 28 caractères

- Mot de passe max. 63 caractères

<details id="hinweis-ip-bereich-192-168-4">
<summary>Remarque concernant la plage IP 192.168.4.0/24</summary>

À chaque redémarrage, l'appareil active un point d'accès interne avec l'adresse 192.168.4.1. Si le WLAN du client se trouve dans la même plage, l'appareil prend le routeur pour lui-même. La connexion au WLAN et l'attribution de l'adresse IP par DHCP fonctionnent certes, mais les requêtes DNS et les données destinées au cloud n'arrivent pas.

Symptômes typiques :

- L'appareil se connecte au WLAN, ne transmet que quelques KB et reste hors ligne.

- Via le partage de connexion d'un téléphone portable, il passe en ligne et continue ensuite de fonctionner dans le WLAN du client.

- Après un redémarrage ou une coupure de courant, il est de nouveau hors ligne.

Solution : attribuer une autre plage IP au WLAN, par exemple 192.168.20.0/24. Le plus simple est d'utiliser un réseau ou un VLAN distinct, réservé aux appareils smart-me. Le détour par le partage de connexion n'aide que jusqu'au prochain redémarrage.

</details>

## Compte smart-me

Nous recommandons de créer un compte à l'avance et séparément pour chaque installation. Aucune licence n'est nécessaire pour la mise en service.

## Installer App

L'Installer App gratuite doit être installée sur votre smartphone et les autorisations nécessaires doivent être accordées.

IOS : localisation, réseau local, caméra

Android : localisation, caméra

## Outillage spécial

- Pico : une carte RFID (fournie)

- Telstar 80A, CT et passerelle M-Bus : un petit tournevis pour appuyer sur la touche T1

![Icône de la smart-me Installer App : deux outils croisés sur fond bleu](/img/konfiguration-inbetriebnahme/01.png)

[App Store](https://apps.apple.com/ch/app/smart-me-installer/id6502614018)

[Play Store](https://play.google.com/store/apps/details?id=smartme.installer&hl=de_CH)

## Installation

## Instructions abrégées

1.  Vérifier les exigences WiFi (voir ci-dessus)

2.  Télécharger l'application gratuite pour [Android](https://play.google.com/store/apps/details?id=smartme.installer&hl=de_CH) ou [iOS](https://apps.apple.com/ch/app/smart-me-installer/id6502614018).

3.  Accorder les autorisations à l'application

4.  Connectez votre smartphone ou votre tablette au WiFi dans lequel vous souhaitez installer l'appareil smart-me.

5.  Démarrez l'application, connectez-vous avec le compte correspondant ou créez un compte.

6.  Dans le menu, vérifier avec Diagnostic (Diagnose) si les serveurs sont accessibles.

7.  Cliquez en bas à droite sur « Installer un appareil » (Gerät installieren) (+)

8.  Pour une installation avec WLAN, celui-ci peut être ajouté en haut.

9.  Cliquez en bas à droite sur « Ajouter un appareil » (Gerät hinzufügen) (+)

10.  Scannez le code QR

11.  Pour Pico, choisissez si vous souhaitez utiliser le WLAN ou Mobile (4G).

12.  Sélectionner « Se connecter au WLAN de l'appareil » (Verbinde mit WLAN des Gerätes)

13.  Appuyer sur T1 ou présenter la carte RFID. Remarque : la Pico doit être installée dans les 15 minutes suivant la mise sous tension.

14.  Sélectionner « WLAN quick connect »

15.  Attendez que l'invitation à vous connecter à smart-me\_xxxxxx s'affiche.

16.  Attendre que l'installation soit terminée avec succès.

17.  Attribuer un nom.

18.  Réglage spécifique à l'appareil

     - Telstar CT : définir le rapport de transformation (sélectionner le CT / éditer / saisir le rapport de transformation)

     - M-Bus : la recherche doit être lancée via le portail web (roue dentée / lancer la recherche)

     - Kamstrup :  clé du compteur (trois roues dentées / clé du compteur / enregistrer)

Si l'installation échoue, veuillez suivre les instructions détaillées avec description des erreurs.

## Instructions détaillées avec description des erreurs

<div className="row">
<div className="col col--4">

**1. Connexion WIFI**

Connectez le smartphone au même WLAN 2,4 GHz que celui dans lequel les appareils devront se trouver par la suite.

</div>
<div className="col col--4">

**2. Création / connexion**

<div className="text--center">

![Écran d'accueil de l'Installer App avec les boutons LOG IN et S'inscrire (Registrieren)](/img/konfiguration-inbetriebnahme/02.jpg)

</div>

</div>
<div className="col col--4">

**3. Création du compte**

<div className="text--center">

![Formulaire d'inscription de l'application avec e-mail, mot de passe et confirmation](/img/konfiguration-inbetriebnahme/04_EN.jpg)

</div>

**Problèmes possibles :** si l'adresse e-mail est déjà utilisée, il faut en choisir une autre.

</div>
</div>

<div className="row">
<div className="col col--4">

**4. Connexion au compte**

<div className="text--center">

![Formulaire de connexion de l'application avec e-mail et mot de passe](/img/konfiguration-inbetriebnahme/05_EN.jpg)

</div>

**Problèmes possibles :** si la connexion est impossible, vérifiez que le WLAN dispose d'une connexion Internet et que le nom d'utilisateur et le mot de passe sont corrects.

</div>
<div className="col col--4">

**5. Diagnostic**

<div className="text--center">

![Contrôle du WLAN avec la puissance du signal, la fréquence WLAN et l'accessibilité du serveur](/img/konfiguration-inbetriebnahme/06.png)

</div>

Cette étape est facultative. L'important est que « Serveur accessible » (Server erreichbar) soit sur *Yes*.

Si l'avertissement concernant le réseau 5 GHz s'affiche, un réseau 2,4 GHz doit également être disponible. Il n'est pas possible de forcer le smartphone à utiliser ce dernier — c'est pourquoi il ne s'agit que d'un avertissement.

</div>
<div className="col col--4">

**6. Cliquez sur « Ajouter un appareil » (Gerät hinzufügen) (+)**

<div className="text--center">

![Liste d'appareils vide de l'application avec le bouton plus en bas à droite](/img/konfiguration-inbetriebnahme/07_EN.jpg)

</div>

</div>
</div>

<div className="row">
<div className="col col--4">

**7. Cliquez sur « Éditer » (Editieren)**

<div className="text--center">

![Liste d'appareils avec Éditer (Editieren) marqué en vert à côté du WLAN d'installation](/img/konfiguration-inbetriebnahme/08_EN.jpg)

</div>

**Remarque :** cette étape est supprimée si les Picos sont mises en service via 4G.

</div>
<div className="col col--4">

**8. Saisissez le mot de passe du WLAN**

<div className="text--center">

![Champ de saisie du mot de passe du WLAN d'installation](/img/konfiguration-inbetriebnahme/09_EN.jpg)

</div>

**Problèmes possibles :** si le SSID affiché est `<<unknown>>`, la localisation doit être activée et le smartphone doit être connecté à un WLAN.

</div>
<div className="col col--4">

**9. Cliquez sur « Ajouter un appareil » (Gerät hinzufügen) (+)**

<div className="text--center">

![Liste d'appareils avec le WLAN d'installation défini et le bouton plus en bas à droite](/img/konfiguration-inbetriebnahme/10.jpg)

</div>

</div>
</div>

<div className="row">
<div className="col col--4">

**10. Scannez le code QR**

<div className="text--center">

![Scanner de code QR de l'application au-dessus de la plaque signalétique d'un compteur](/img/konfiguration-inbetriebnahme/11.jpg)

</div>

**Problèmes possibles :** si le code QR n'est pas reconnu, le numéro de série peut aussi être saisi à la main.

</div>
<div className="col col--4">

**11. Connectez-vous au WLAN du compteur**

<div className="text--center">

![Liste d'appareils avec l'invitation à se connecter au WLAN de l'appareil](/img/konfiguration-inbetriebnahme/12.jpg)

</div>

</div>
<div className="col col--4">

**12. Uniquement pour Pico : « Sélectionner le type de connexion » (Verbindungsart auswählen)**

<div className="text--center">

![Boîte de dialogue du type de connexion avec les boutons WLAN et MOBILE](/img/konfiguration-inbetriebnahme/13.jpg)

</div>

</div>
</div>

<div className="row">
<div className="col col--4">

**13. Appuyer sur la touche T1 ou scanner la carte RFID**

<div className="text--center">

![Instructions avec dessin indiquant de maintenir enfoncée la touche T1 de l'appareil](/img/konfiguration-inbetriebnahme/14_EN.jpg)

</div>

**Remarque pour Pico :** vous disposez de 15 minutes par Pico pour terminer l'installation. Passé ce délai, la Pico doit être redémarrée et la procédure reprise depuis le début.

</div>
<div className="col col--4">

**14. Attendre que la connexion soit établie**

<div className="text--center">

![Liste d'appareils avec le message vert Réussi (Erfolgreich)](/img/konfiguration-inbetriebnahme/15.jpg)

</div>

</div>
</div>

## Réglage spécifique à l'appareil

## Telstar CT

### Définir le rapport de transformation

<div className="row">
<div className="col col--8">

- Sélectionner le compteur CT et l'éditer

- Saisir le rapport de transformation

- Le rapport de transformation peut être verrouillé. Cela sert de protection contre les modifications involontaires par des personnes non autorisées. Pour pouvoir déverrouiller le rapport de transformation, l'appareil doit être installé à nouveau avec la smart-me Installer App.

</div>
<div className="col col--4 bild--mitte">

![Détails de l'appareil dans l'application avec le facteur de transformation 200:5 et le commutateur « Verrouiller le facteur de transformation » (Wandlerfaktor sperren)](/img/konfiguration-inbetriebnahme/16_EN.jpg)

</div>
</div>

### Remarque :

Le rapport de transformation ne modifie pas les données historiques. Cette étape devrait donc être effectuée immédiatement après la mise en service.

## Passerelle M-Bus / Sirius

### Instructions pour les deux passerelles M-Bus

Étapes d'installation du matériel :

1.  Installer l'appareil (câbler le M-Bus, appliquer la tension)

2.  Terminer l'installation à l'aide de l'application, conformément aux instructions.
    (Associer le matériel au WLAN et au compte cible. WLAN 2.4GHz)

3.  Sous Configuration (Konfiguration), dans l'application ou sur l'ordinateur, lancer la « recherche automatique » (automatischen Suchlauf) afin de trouver les appareils.

La mise en service des compteurs de chaleur et des compteurs d'eau continue en revanche d'être effectuée par le fournisseur (p. ex. Neovac, Ista, GWF, Techem, etc.). La plupart du temps, ces entreprises raccordent à cet effet leur propre maître M-Bus dans le local technique, afin de pouvoir vérifier que les compteurs sont bien visibles sur le M-Bus.

Un procès-verbal de mise en service est ensuite établi, et ce n'est qu'après cela que notre passerelle M-Bus est à nouveau raccordée.

À l'aide des documents correspondants, les différents compteurs peuvent ensuite être attribués aux bons appartements dans le cloud smart-me et la configuration peut être terminée.

Voici les informations nécessaires

- Liste de tous les compteurs installés

- Adresse M-Bus (nous n'avons besoin que de l'adresse secondaire, l'adresse primaire n'est pas pertinente pour nous)

- Attribution à l'appartement (désignation de l'appartement)

- Type de compteur (chaleur, eau chaude sanitaire ou eau froide, etc.)

Important : l'adresse secondaire doit être unique par compte smart-me ; de plus, la combinaison des 4 derniers chiffres doit être unique dans le compte pour les compteurs combinés chaleur/froid. Le plus simple est d'utiliser le numéro de série de l'appareil.

Résultat de la recherche automatique

![Résultat de la recherche dans le portail : état, dernière connexion et une liste de 19 compteurs trouvés avec leur adresse secondaire](/img/konfiguration-inbetriebnahme/17.png)

Création automatique des compteurs après la recherche
(nécessite quelques minutes)

![Arborescence des compteurs d'un appartement avec les entrées froid, électricité, chaleur et eau chaude sanitaire](/img/konfiguration-inbetriebnahme/18.png)

### Numérotation des compteurs combinés

La passerelle M-Bus ne reconnaît à chaque fois qu'un seul compteur, sur la base de l'adresse secondaire, qui figure en règle générale aussi sur le procès-verbal de réception.

Les compteurs combinés sont ensuite affichés séparément sur le portail. Pour cette application, smart-me utilise sa propre logique de numérotation.

Tous les compteurs non pertinents pour le décompte peuvent être [désactivés](/konfiguration/inbetriebnahme/zaehler-loeschen) afin d'économiser des frais de licence. La suppression n'est pas utile, car le compteur réapparaît sans cesse.

Si un compteur contient plus de 1 compteur, ceux-ci sont numérotés comme suit :

- Compteur principal = adresse secondaire figurant dans la liste de la passerelle M-Bus (p. ex. 71440145)

- Autres compteurs = adresse annexe du compteur principal, les 1 ou 2 premiers chiffres sont supprimés (p. ex. 7) et un chiffre est incrémenté à la fin (p. ex. 14401451,14401452).

- Sous-compteurs = ils contiennent les quatre derniers chiffres du compteur principal (p. ex. 0145) et un numéro d'ordre à quatre chiffres à la fin (p. ex. 01450001)

Remarque concernant les 0 initiaux : si un compteur porte p. ex. le numéro 1000017, les 0 initiaux ne sont pas pris en compte après la coupe, donc p. ex. 000017, et sont ajoutés à la fin, p. ex. 1700001

![Un seul compteur trouvé « Heat 71440145 » avec son adressage](/img/konfiguration-inbetriebnahme/19.png)

![Quatre compteurs d'un compteur combiné : deux fois Cold, une fois Heat et une fois Water](/img/konfiguration-inbetriebnahme/20.png)

### Rechercher les appareils de la passerelle M-Bus

Les autres configurations doivent être effectuées dans le portail web

Éditer

- Modifier l'intervalle. Le M-Bus a besoin de 10 secondes par appareil pour la lecture.

Lancer la recherche d'appareils sur la passerelle M-Bus

1.  En haut à droite, cliquer sur le symbole de la roue dentée (paramètres)

2.  Rechercher des appareils (Geräte suchen)

3.  Confirmer la recherche avec « Oui » (Ja)

Remarque : la recherche peut durer plusieurs minutes.

La passerelle ne trouve pas tous les compteurs

- Relancez la recherche (1-2x). Il se peut que le compteur ne soit pas toujours trouvé lors de la première recherche.

- Vous trouverez d'autres causes sur la page [Dérangements de la passerelle M-Bus](/stoerungsbehebung/m-bus-gateway-stoerungen)

La passerelle trouve plus de compteurs qu'il n'en a été installé

- Le plus souvent pendant la mise en service : selon le compteur M-Bus, celui-ci peut créer plusieurs sous-compteurs. On les reconnaît au fait que le numéro de série est décalé d'une position vers la gauche, suivi d'un chiffre croissant. En commençant par 1. Ex. : compteur principal 00200001, sous-compteur 02000011

- Vous trouverez d'autres causes sur la page [Dérangements de la passerelle M-Bus](/stoerungsbehebung/m-bus-gateway-stoerungen)

![Menu de la passerelle M-Bus dans le portail avec le bouton « Rechercher des appareils » (Geräte suchen) mis en évidence en vert](/img/konfiguration-inbetriebnahme/21.png)

### Empêcher la détection de nouveaux appareils par la passerelle M-Bus

Comment activer l'option ?

- Sélectionner la passerelle M-Bus.

- Sélectionnez la roue dentée de la passerelle M-Bus (en haut à droite). Remarque : ne sélectionnez pas la roue dentée supérieure, qui sert à la configuration des compteurs, mais celle du dessous.

- Modifier (Bearbeiten)

- Cocher la case « Don't allow to add additional meters ».

- Enregistrer (Speichern)

Quel est l'effet de cette option ?

- L'activation de l'option « Don't allow to add additional meters » empêche l'enregistrement d'appareils qui ne sont pas encore présents dans le cloud.

À quoi faut-il faire attention ?

- Si de nouveaux appareils sont ajoutés, cette option doit être désactivée avant la recherche.

Quand cette option est-elle recommandée ?

- Lorsque des appareils M-Bus qui n'existent pas apparaissent sans cesse dans le portail.

- À titre préventif :-)

Dans quels cas cela peut-il se produire ?

- En cas d'erreurs dans la transmission des données. Cela se produit plus souvent lorsque le câble M-Bus est trop long et que la qualité de la transmission des données diminue de ce fait, ou lorsque le câble est trop mal blindé ou exposé à des perturbations externes.

Explication technique

- Le protocole M-Bus standardisé ne dispose que de 1 byte pour la somme de contrôle. La somme de contrôle est destinée à détecter certaines erreurs dans la transmission des données. Malheureusement, 1 byte, c'est peu, et cela peut régulièrement conduire à ce qu'un paquet de données erroné soit considéré comme correct et valable. Dans certaines installations équipées de passerelles M-Bus, il arrive ainsi régulièrement que des paquets corrompus soient jugés corrects et valables, puis reconnus comme nouvel appareil M-Bus dans notre cloud et ajoutés. Le compte passe alors de Professional à Basic, car la couverture des licences n'est plus assurée.

![Paramètres de la passerelle M-Bus avec la case « Don't allow to add additional meters » marquée et le bouton Enregistrer (Speichern)](/img/konfiguration-inbetriebnahme/22.png)

## Borne de recharge Pico

### Vérifier la connexion WLAN

Après l'installation de la Pico, un symbole indiquant le type de connexion apparaît dans le coin supérieur droit.

Si la Pico doit être connectée au WLAN, il est conseillé de vérifier brièvement que l'icône correspond à un symbole WLAN et non à 4G.

Si 4G s'affiche alors que la Pico devrait être connectée au WLAN, il faut réinstaller la Pico. Cela peut se produire si une étape de l'installation n'a pas été effectuée correctement, p. ex. le mot de passe du WLAN.

![Affichage de l'état d'une borne de recharge Pico dans le portail avec le symbole WLAN marqué en rouge](/img/konfiguration-inbetriebnahme/23.png)

### Configuration Pico et gestion de la charge

<Kacheln min="16rem">

<Kachel titel="Pico Konfiguration" href="/konfiguration/inbetriebnahme/pico-konfiguration">

Configurez le design et le comportement individuels de la Pico ainsi que son appartenance à un groupe de charge.

</Kachel>
<Kachel titel="Multilevel Lastmanagement" href="/konfiguration/multilevel-lastmanagement/mlm-konfigurieren">

Configurez la Pico dans une gestion de la charge de niveau supérieur pour l'ensemble du bâtiment ou du site.

</Kachel>
</Kacheln>


![Affichage de l'état d'une borne de recharge Pico dans le portail avec le symbole WLAN marqué en rouge](/img/konfiguration-inbetriebnahme/23.png)

## Conseils et astuces

### Mettre en service plusieurs appareils

<div className="row">
<div className="col col--8">

À cette étape, vous avez la possibilité de mettre en service plusieurs compteurs simultanément, afin d'accélérer la mise en service lorsque les compteurs sont nombreux.

</div>
<div className="col col--4 bild--mitte">

![Liste d'appareils avec le WLAN d'installation défini et le bouton plus en bas à droite](/img/konfiguration-inbetriebnahme/10.jpg)

</div>
</div>

### Se déconnecter

<div className="row">
<div className="col col--4">

1.  En haut à gauche, cliquer sur les trois traits et sélectionner Profil

2.  En bas, sélectionner Se déconnecter (Ausloggen)

3.  Déconnecté

</div>
<div className="col col--4 bild--mitte">

![Menu latéral de l'application avec l'entrée Profil d'utilisateur (Benutzer Profil) marquée](/img/konfiguration-inbetriebnahme/26_EN.jpg)

</div>
<div className="col col--4 bild--mitte">

![Page de profil de l'application avec le bouton Se déconnecter (Abmelden) en bas de l'écran](/img/konfiguration-inbetriebnahme/27_EN.jpg)

</div>
</div>

### Échec de l'installation

Si l'installation échoue et que vous souhaitez réessayer, veuillez fermer complètement l'application, puis la rouvrir. Cela garantit qu'aucune information mise en mémoire tampon (cache) n'est utilisée.


## FAQ

<details id="der-internetanbieter-wird-gewechselt-was-muss-ich-machen">
<summary>Le fournisseur d'accès Internet change, que dois-je faire ?</summary>

Si les compteurs sont connectés à un WLAN technique et/ou à un point d'accès dédié, le SSID et le mot de passe ne changent en règle générale pas. Un changement de fournisseur d'accès Internet ne pose alors généralement aucun problème.

Si le SSID et le mot de passe d'un WLAN privé sont utilisés, il existe deux possibilités :

- Solution 1 : créer sur le nouveau routeur un WLAN invité ayant le même SSID et le même mot de passe que l'ancien. Les compteurs se connectent ensuite automatiquement à ce WLAN, qui est identique à l'ancien.

- Solution 2 : enregistrer à nouveau chaque compteur individuellement, afin que les nouvelles données soient enregistrées localement sur chaque compteur. L'installation s'effectue exactement comme une nouvelle installation. Le compteur ne doit en aucun cas être supprimé, car toutes les données historiques seraient sinon perdues. Lors d'une nouvelle installation, notre environnement cloud détecte que le numéro de série est déjà présent dans le compte et ajoute simplement les nouvelles valeurs.

</details>

<details id="wie-kann-ich-ein-gerät-neu-starten-reboot">
<summary>Comment puis-je redémarrer un appareil (reboot) ?</summary>

Tous les appareils peuvent être redémarrés par une coupure de courant.

Compteur triphasé : appuyer simultanément sur T1 et T2 pendant 10 secondes.

Pico : dans le portail, sélectionner la roue dentée en haut à droite, actions avancées (erweiterte Aktionen), redémarrage (Neustart). Ne fonctionne que si la Pico est en ligne.

Module Kamstrup : retirer le module du compteur, attendre 10 secondes et le remettre en place.

Passerelle M-Bus et compteur monophasé : ces appareils ne peuvent être redémarrés que par une coupure de courant.

</details>

<details id="muessen-alle-geraete-im-selben-wlan-sein">
<summary>Tous les appareils d'un immeuble doivent-ils se trouver dans le même WLAN ?</summary>

Non. Chaque appareil se connecte lui-même au cloud smart-me via Internet. Les appareils d'un immeuble peuvent donc se trouver dans différents WLAN avec des SSID différents, par exemple dans un lotissement avec un WLAN propre à chaque bâtiment.

- Chaque WLAN doit satisfaire aux [exigences WiFi](#exigences-wifi).

- Lors de l'installation, connectez à chaque fois le smartphone au WLAN dans lequel l'appareil doit se trouver.

Les Picos d'un groupe de charge ne doivent pas non plus nécessairement se trouver dans le même WLAN. Elles doivent toutefois pouvoir communiquer entre elles via le MESH : [Gestion de la charge Pico](/produkte/pico-ladestation/pico-lastmanagement)

</details>

<details id="kann-ich-mein-gerät-mit-mehreren-wifi-netzwerken-nutzen">
<summary>Puis-je utiliser mon appareil avec plusieurs réseaux WiFi ?</summary>

Oui, l'appareil smart-me enregistre jusqu'à 3 réseaux WiFi différents. Exception : la [borne de recharge Pico](/produkte/pico-ladestation) n'enregistre que 1 réseau. Il vous suffit de l'installer une seule fois sur chaque réseau ; l'appareil choisit ensuite toujours automatiquement le réseau offrant la meilleure liaison radio.

</details>

<details id="kann-ich-den-zählerstand-auf-null-zurücksetzten">
<summary>Puis-je remettre à zéro le relevé du compteur ?</summary>

Non, comme nos compteurs sont utilisés pour des décomptes, il n'est pas possible de les remettre à zéro.

</details>

<details id="wo-wird-das-wifi-passwort-gespeichert">
<summary>Où le mot de passe WiFi est-il enregistré ?</summary>

Le mot de passe WiFi est enregistré exclusivement sur l'appareil smart-me et n'est jamais transmis à un serveur.

</details>

<details id="werden-die-einstellungen-und-zählerstände-gespeichert-falls-der-strom-ausfällt">
<summary>Les réglages et les relevés du compteur sont-ils conservés en cas de panne de courant ?</summary>

Oui, l'appareil enregistre tous les réglages et toutes les valeurs en cas de panne de courant. Dès que l'alimentation électrique est rétablie, l'appareil se connecte automatiquement au WiFi et revient à l'état antérieur à la panne.

</details>

<details id="daten-vor-der-installation">
<summary>Pourquoi un nouveau compteur affiche-t-il des données antérieures à l'installation ?</summary>

Il ne s'agit pas d'un défaut. Les valeurs n'ont été mesurées qu'après le montage, mais elles ont été enregistrées avec une date erronée.

Le compteur n'a pas de batterie permettant à l'horloge de continuer à fonctionner sans courant. Après la production, il est mis hors tension et son horloge s'arrête à ce moment-là. Dès que le compteur est de nouveau alimenté, elle repart de ce point. Il obtient la date correcte via Internet. Sans connexion Internet, il mesure et enregistre donc avec l'ancienne date. Il transmet ces valeurs ultérieurement, dès qu'il est connecté au cloud smart-me.

Exemple :

- 1er août : le compteur est produit, puis mis hors tension. L'horloge s'arrête.

- 1er septembre : le compteur est monté et alimenté, mais n'a pas encore de WiFi. Il enregistre les valeurs à partir du 1er août.

- 6 septembre : le compteur est connecté au WiFi. L'horloge est désormais à l'heure, et les valeurs des cinq premiers jours apparaissent dans la courbe de charge début août.

Pour éviter cela : connectez le compteur au WiFi si possible directement après le montage. Les valeurs dont la date est erronée ne peuvent être ni corrigées ni supprimées après coup, pas même par le support.

</details>

<details id="wie-kann-ich-eine-neues-wifi-hinterlegen-ohne-die-bestehenden-daten-zu-verlieren">
<summary>Comment puis-je enregistrer un nouveau WiFi sans perdre les données existantes ?</summary>

Pour ajouter un autre réseau, l'appareil doit être installé correctement avec la smart-me Installer App. S'il n'est pas supprimé du cloud au préalable, les données énergétiques et les paramètres de configuration sont conservés.

</details>

<details id="können-die-gespeicherten-wifi-informationen-gelöscht-werden">
<summary>Les informations WiFi enregistrées peuvent-elles être supprimées ?</summary>

Les informations WiFi sont enregistrées uniquement sur l'appareil. Les données peuvent être supprimées comme suit :

- Appuyer pendant 10s sur le bouton de l'appareil smart-me. Pour la Pico, la carte RFID doit être présentée au plus tard 15 minutes après le redémarrage (mise hors tension).

- Établir une connexion avec le WiFi smart-me à l'aide d'un smartphone (le nom du réseau WiFi est smart-me\_XXXXXX, le X correspondant au numéro de série de l'appareil smart-me)

- Établir une connexion avec l'IP 192.168.1.1 à l'aide d'un navigateur.

- Sélectionner le WLAN indésirable, appuyer sur remove et redémarrer l'appareil.

</details>

<details id="wie-finde-ich-die-mac-adresse-meines-smart-me-geräts-raus">
<summary>Comment trouver l'adresse MAC de mon appareil smart-me ?</summary>

Il n'existe pas de moyen direct de trouver l'adresse MAC. Si vous disposez d'une licence Professional, vous pouvez activer DNS dans les paramètres avancés de l'appareil smart-me et sélectionner l'option IP interne (Interne IP). Un ping sur le nom DNS permet de déterminer l'IP, qui peut ensuite être comparée sur le routeur avec la table IP / MAC.

</details>

<details id="kann-das-mesh-netzwerk-deaktiviert-werden">
<summary>Le réseau Mesh peut-il être désactivé ?</summary>

Les compteurs triphasés Telstar et Telstar CT génèrent un réseau Mesh. Celui-ci ne peut pas être désactivé.

</details>

<details id="kann-ich-ein-gerät-von-einem-smart-me-konto-zu-einem-anderen-schieben">
<summary>Puis-je déplacer un appareil d'un compte smart-me vers un autre ?</summary>

Oui, au moyen d'une nouvelle installation. Cela est également utile lorsqu'un appareil a été installé par erreur dans le mauvais compte.

- Connectez-vous à l'Installer App avec le bon compte et effectuez une [installation](#instructions-abrégées) normale. Cela n'est possible que sur place, à proximité de l'appareil, et non dans le portail sur le PC.

- L'appareil ne doit pas être supprimé au préalable. C'est la dernière installation qui détermine le compte auquel l'appareil envoie ses données.

- Les données historiques ne peuvent pas être déplacées.

</details>

<details id="mit-welchem-zählerstand-wird-ein-smart-me-zähler-ausgeliefert">
<summary>Avec quel relevé un compteur smart-me est-il livré ?</summary>

0

</details>

<details id="was-passiert-wenn-ich-ein-zähler-deaktiviere">
<summary>Que se passe-t-il si je désactive un compteur ?</summary>

Toutes les données déjà enregistrées dans le cloud sont conservées. Après la désactivation, plus aucune donnée n'est enregistrée. Les compteurs désactivés n'entraînent pas de frais de licence.

</details>

<details id="kann-auf-den-smart-me-geräten-ein-proxy-konfiguriert-werden">
<summary>Est-il possible de configurer un proxy sur les appareils smart-me ?</summary>

Non

</details>
