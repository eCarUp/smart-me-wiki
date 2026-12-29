---
title: 'Connexion Internet'
slug: '/planung/internetverbindung'
description: 'Le système smart-me et son matériel nécessitent une connexion Internet directe au cloud.'
sidebar_label: 'Connexion Internet'
symbol: 'wlan'
---
Le système smart-me et son matériel nécessitent une connexion Internet directe au cloud. Sur place, vous devez donc mettre à disposition un réseau WLAN 2.4GHz avec connexion Internet. Le 5GHz n'est pas pris en charge en raison de sa faible portée.


L'accès à Internet peut être réalisé comme suit :

- Offre d'un fournisseur par câble de Swisscom, Sunrise ou d'un autre fournisseur d'accès Internet local et routeur WLAN 2.4GHz, généralement fourni par le fournisseur.

- Établir une connexion Internet via une carte SIM de téléphonie mobile et un routeur WLAN 2.4GHz. 


Les appareils d'un immeuble ne doivent pas nécessairement tous se trouver sur le même WLAN : [Tous les appareils d'un immeuble doivent-ils être sur le même WLAN ?](/konfiguration/inbetriebnahme/smart-me-geraete#muessen-alle-geraete-im-selben-wlan-sein)

Niveaux de secours

- Mettre à disposition plusieurs points d'accès avec le même SSID et le même mot de passe. Tous les produits smart-me sélectionnent automatiquement un point d'accès disposant d'une connexion Internet.

- Enregistrer plusieurs réseaux WiFi sur l'appareil smart-me : [Puis-je utiliser mon appareil avec plusieurs réseaux WiFi ?](/konfiguration/inbetriebnahme/smart-me-geraete#kann-ich-mein-gerät-mit-mehreren-wifi-netzwerken-nutzen)


<div className="bild--voll">

![Connexion Internet – Illustration 1](/img/planung-internetverbindung/01_FR.png)

</div>

## Fournisseurs de données mobiles (LTE)

Les abonnements de données : [Digital Republic - Internet mobile pour vos appareils](https://digitalrepublic.ch/)

[![Connexion Internet – Illustration 2](/img/planung-internetverbindung/02.png)](https://digitalrepublic.ch/)

## Exigences matérielles

Points principaux\* :

- Standard : 802.11 b / g / n 

- Fréquence WiFi : 2.4 GHz


\* De plus amples détails figurent dans les caractéristiques techniques des [produits](/produkte).

Spécifications selon les besoins :

- Nombre de clients pris en charge en parallèle.


Clients :
Les clients pris en charge définissent le nombre d'appareils pouvant communiquer en parallèle avec le point d'accès ou le routeur. Ce nombre doit être adapté à votre installation. Il existe des points d'accès économiques qui prennent en charge 200+ clients.
Le nombre est indiqué dans la fiche technique des appareils, généralement sous "Max. Clients" ou "Concurred Clients".

## Composants matériels possibles

### Routeur

Le routeur est la source qui est reliée à Internet/au fournisseur et qui convertit cette connexion en
LAN (RJ-45) ou Wifi 2.4 Ghz / 5 GHz.

### Points d'accès

Les points d'accès convertissent un signal du routeur transmis par LAN (RJ-45) en un WLAN 2.4 GHz / 5GHz.

### Répéteurs

Les répéteurs amplifient un signal WLAN existant afin d'étendre la zone de couverture.


### Routeur LTE de téléphonie mobile avec WLAN 2.4GHz

Teltonika RUT241 (max. 50 clients)

Un emplacement externe pour carte SIM et des LED d'intensité du signal permettent une mise en service simple. Le module 4G du routeur offre des vitesses LTE Cat 4 allant jusqu'à 300 Mbps. L'appareil peut également être utilisé comme routeur DSL ou client WLAN et dispose d'une fonction de secours permettant de basculer automatiquement sur LTE ou WLAN en cas de panne de la connexion DSL.  

Teltonika RUT241 (max. 50 clients)

Source d'approvisionnement possible : [Teltonika RUT241 - digitec](https://www.digitec.ch/de/search?q=Rut+241)



Teltonika RUT951 (max. 100 clients)

Source d'approvisionnement possible : [Teltonika RUT951 - digitec](https://www.digitec.ch/de/search?q=RUT951&take=6)

### Point d'accès W-LAN 2.4GHz

Ubiquiti U6-Lite

L'UniFi 6 Lite est un point d'accès Wi-Fi 6 2x2 qui offre un débit radio agrégé allant jusqu'à 1,5 Gbit/s grâce à des radios 5 GHz (MU-MIMO et OFDMA) et 2,4 GHz (MIMO).

Source d'approvisionnement possible : [Ubiquiti | UniFi | U6-Lite - Digitec](https://www.digitec.ch/de/s1/product/ubiquiti-u6-lite-1200-mbits-300-mbits-access-point-14489581?supplier=406802)

### Point d'accès WLAN 2.4Ghz pour rail DIN

**Point d'accès WLAN 3xUAE/USB ACR WLAN – Rutenbeck**

Point d'accès WLAN 3xUAE/USB ACR WLAN 22610408
- Débit de transmission max. 150Mbit/s
- Bande de fréquences 2,4 GHz
- Managed
- Protocole radio IEEE 802.11 b/g/n
- Chiffrement WPA2
- Ethernet
- Nombre de ports LAN 10/100 Mbps 2
- Sécurité VPN
- Raccordement pour antenne externe
- Fonction pont, fonction répéteur
- Power over Ethernet
- Largeur 72mm, hauteur 90mm, profondeur 65mm
- Indice de protection (IP) IP21
- Convient au montage sur rail DIN
- Point d'accès WLAN pour montage encastré en série (REG) 

### Prérequis WLAN

[Mise en service](/konfiguration/inbetriebnahme)
