---
title: 'Supprimer / désactiver un compteur'
slug: '/konfiguration/inbetriebnahme/zaehler-loeschen'
description: 'Cette page décrit comment supprimer ou désactiver un compteur.'
sidebar_label: 'Supprimer / désactiver un compteur'
displayed_sidebar: wikiSidebar
---
<Menueweg>Suivi → Dashboard → Appareil → Paramètres (roue dentée)</Menueweg>

Cette page décrit comment supprimer ou désactiver un compteur.

## Généralités

Les données d'un compteur supprimé sont effacées de manière irrévocable et ne peuvent pas être restaurées.

En principe, smart-me déconseille de supprimer des compteurs. Nous recommandons de manière générale de désactiver les compteurs. Les compteurs désactivés n'entraînent aucun coût de licence et il est possible d'accéder à tout moment aux données historiques.

Pour les compteurs M-Bus, la suppression n'est pas efficace, car les compteurs réapparaissent dans le portail lors du relevé suivant s'ils sont toujours en ligne ; dans ce cas, la désactivation est la seule possibilité.

Si un appareil a été installé dans le mauvais compte, vous n'avez pas besoin de le supprimer. Réinstallez-le dans le bon compte : [Puis-je déplacer un appareil d'un compte smart-me à un autre ?](/konfiguration/inbetriebnahme/smart-me-geraete#kann-ich-ein-gerät-von-einem-smart-me-konto-zu-einem-anderen-schieben)

## Remplacer un compteur

Ne supprimez pas l'ancien compteur lorsque vous le remplacez par un nouveau. Vous avez besoin de ses données pour le décompte en cours, et elles ne peuvent pas être transférées sur le nouvel appareil.

1.  Renommez l'ancien compteur, p. ex. «Appartement 1 (jusqu'au 15.12.2026)».

2.  Installez le nouveau compteur et faites-le glisser dans le même dossier.

3.  Attribuez le nouveau compteur partout où l'ancien était utilisé : unité de décompte, tarifs virtuels (compteurs solaires et compteurs de bilan), compteurs virtuels et visualisation.

4.  Recalculez les tarifs virtuels à partir de la date de remplacement.

5.  Ne désactivez l'ancien compteur qu'une fois la période en cours décomptée.

## Désactiver un compteur

- Se connecter au portail

- Sélectionner le compteur

- Sélectionner la roue dentée en haut à droite

- Paramètres avancés (Erweiterte Einstellungen)

- Régler Compteur actif (Zähler aktiv) sur non (nein)

- Enregistrer (Speichern)

- Sélectionnez la flèche en haut à gauche pour revenir à la vue d'ensemble principale

- Le compteur est maintenant grisé


![Supprimer / désactiver un compteur – Illustration 1](/img/konfiguration-inbetriebnahme-zaehler-loeschen/01.png)

## Désactiver une Pico

- Se connecter au portail

- Ouvrir **Réglages → Compteurs et dossiers (Konfiguration → Zähler und Ordner)**

- Sélectionner la Pico dans l'arborescence

- Modifier le nœud (Knoten editieren)

- Désélectionner Compteur actif (Zähler aktiv)

- Oui (Ja)

- Enregistrer (Speichern)

- La Pico est maintenant grisée


![Supprimer / désactiver un compteur – Illustration 2](/img/konfiguration-inbetriebnahme-zaehler-loeschen/02.png)

## Supprimer un compteur

- La suppression est irrévocable

- Se connecter au portail

- Sélectionner le compteur

- Sélectionner la roue dentée en haut à droite

- Vérifier que le numéro de série est correct. Le champ ne doit pas être vide.

- Supprimer l'appareil (Gerät Löschen)

- Vérifier que le numéro de série est correct. Le champ ne doit pas être vide.

- Oui (Ja)

- Sélectionnez la flèche en haut à gauche pour revenir à la vue d'ensemble principale.

- Le compteur est maintenant supprimé.

![Supprimer / désactiver un compteur – Illustration 3](/img/konfiguration-inbetriebnahme-zaehler-loeschen/03.png)
