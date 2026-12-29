---
title: 'Licences cloud'
slug: '/planung/cloud-lizenzen'
description: 'Notez que le statut Professional du compte n''est atteint que si chaque point de mesure dispose d''une licence équivalente.'
sidebar_label: 'Licences cloud'
symbol: 'lizenz'
---
Notez que le statut Professional du compte n'est atteint que si chaque point de mesure dispose d'une licence équivalente.

## Les trois niveaux de licence

<Kacheln min="14rem">

<Kachel titel="Basic">

Standard pour les compteurs API, OCPP et M-Bus :

- [Passerelle M-Bus](/produkte/m-bus-gateway)

**Étendue**

- Rapports : export CSV manuel
- 1 valeur de mesure toutes les 15 minutes (API)
- API : usage privé et commande uniquement \*\*

</Kachel>

<Kachel titel="Limited">

Standard pour :

- [Compteur monophasé](/produkte/1-phasen-zaehler-80a)
- [Compteur triphasé Telstar](/produkte/telstar-80a)
- [Compteur triphasé Telstar CT](/produkte/telstar-ct)
- [Module Kamstrup](/produkte/kamstrup-modul) (abandonné)
- [Borne de recharge Pico](/produkte/pico-ladestation)

**Étendue**

- [Actions si/alors](/konfiguration/wenndann-aktionen) (sans régulation Pico)
- Rapports
- Profils de charge
- Gestion avancée des dossiers et des compteurs
- [Liens publics](/konfiguration/visualisierung)
- 1 valeur de mesure par minute (API)
- API : usage privé et commande uniquement \*\*

</Kachel>

<Kachel titel="Professional *">

Extension possible pour tous les points de mesure dans le cloud smart-me.

**Étendue : tout ce que comprend Limited, plus**

- [Facturation](/konfiguration/billing)
- [Compteurs virtuels](/konfiguration/virtuelle-zaehler)
- [Auto Export](/schnittstellen/auto-export)
- [Utilisateurs](/konfiguration/benutzerkonfiguration)
- [Gestion dynamique de la charge Pico](/produkte/pico-ladestation/pico-lastmanagement)
- Si/alors → régulation Pico
- oAuth
- [Modbus TCP](/schnittstellen/modbus-tcp)
- [État du système](/stoerungsbehebung/systemgesundheit)
- 1 valeur de mesure par seconde (API)
- API : pour un usage privé **et commercial**

</Kachel>

</Kacheln>

\*Le niveau d'abonnement concerné n'est atteint que si chaque point de comptage du compte possède le même niveau de licence.

\*\* Un usage commercial de l'API nécessite toujours le niveau d'abonnement Professional.

Professional = tous les compteurs du compte possèdent une licence Professional.

Le compteur ayant le niveau d'abonnement le plus bas du compte détermine le niveau d'abonnement global du compte.

Les comptes mixtes ne sont pas possibles et restent au statut Basic ou Limited si le nombre de licences est insuffisant.

## Calculer le bon nombre de licences Professional

Pour que votre compte passe au statut Professional, vous avez besoin d'au moins une licence Professional pour chaque compteur (y compris virtuel) du compte.

Il n'est pas possible de mélanger des compteurs avec licence et des compteurs sans licence dans un même compte.

Règle empirique pour les RCP et vRCP avec un tarif solaire et / ou de batterie unique :

- RCP avec 1x installation PV : nombre de compteurs = nombre de licences
- RCP avec \>1x installation PV (visualisations) : nombre de compteurs + 1 (virtuel)

Règle empirique pour les systèmes RCP avec tarif solaire et tarif de batterie séparés (uniquement systèmes couplés en AC) :

- RCP avec 1x installation PV : nombre de compteurs + 1 (virtuel)
- RCP avec >1x installation PV : nombre de compteurs + 2 (virtuels)

### Exemple électricité avec compteurs smart-me (1x PV)

- 3x Telstar 80A
- 2x Telstar CT

Total Professional tous types d'énergie : 5 pièces

### Exemple électricité avec compteurs smart-me + chaleur / eau avec M-Bus (1x PV)

- 3x Telstar 80A
- 2x Telstar CT

Licences Professional tous types d'énergie : 5 pièces

1x passerelle M-Bus avec compteurs de chaleur / d'eau raccordés

- 3x chaleur
- 3x froid
- 3x compteurs d'eau chaude sanitaire
- 3x compteurs d'eau froide

Licences Professional pour chaleur / eau / gaz : 12 pièces

**Total licences Professional : 17 pièces**

**Remarque :** la passerelle M-Bus elle-même ne nécessite pas de licence.

## Acquisition des licences

L'installation décrite ci-dessus, avec différents agents énergétiques, peut être mise sous licence de deux manières.

### Abonnement mensuel

L'installation nécessite 18 licences Professional.

Celles-ci peuvent être achetées pour un montant mensuel et couvrent à tout moment tous les types d'énergie.

- 18x licence Professional mensuelle tous types d'énergie

L'abonnement mensuel est soumis aux effets de l'inflation et de la déflation.

**Monnaie :** le pays que vous indiquez lors de l'achat détermine la monnaie. Avec le pays Suisse, l'abonnement est facturé en CHF, avec tous les autres pays en EUR. La monnaie est enregistrée et s'applique ensuite à chaque paiement mensuel.

Si la mauvaise monnaie est enregistrée, résiliez d'abord l'abonnement existant afin de ne pas payer deux fois. Achetez-le ensuite à nouveau en indiquant le bon pays.

**Résiliation :** [Comment puis-je résilier mon abonnement ?](/faq#wie-kann-ich-mein-abonnement-kündigen)

### Modèle de licence pluriannuelle

L'installation nécessite au total 18 licences Professional.

- 6x licence Professional tous types d'énergie, 10 ans (électricité + compteurs virtuels)
- 12x licence Professional chaleur / eau / gaz, 10 ans


Les licences pluriannuelles sont en moyenne plus avantageuses et ne sont soumises à aucun effet d'inflation ou de déflation pendant la durée d'utilisation.

## Êtes-vous un client « Professional » ?

Les illustrations ci-dessous vous permettent de déterminer facilement si vous avez besoin de licences Professional dans votre compte.

### Décompte RCP

Pour le décompte RCP, les éléments déterminants sont le système tarifaire à représenter et le fait que le décompte doive ou non être automatisé.

<div className="bild--voll">

![Licences cloud – Illustration 1](/img/planung-cloud-lizenzen/01_FR.png)

</div>

### Commande RCP

<div className="bild--voll">

![Licences cloud – Illustration 2](/img/planung-cloud-lizenzen/02_FR.png)

</div>
