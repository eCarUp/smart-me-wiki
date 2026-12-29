---
title: 'Créer des utilisateurs'
slug: '/konfiguration/benutzerkonfiguration'
description: 'Vous avez besoin d''un abonnement smart-me Professional pour utiliser cette fonction.'
sidebar_label: 'Créer des utilisateurs'
naechste_schritte: [konfiguration/visualisierung]
vorheriger_schritt: [konfiguration/billing/rechnung-erstellen, konfiguration/billing-deutschland/rechnung-erstellen]
---
<Menueweg>Réglages → Utilisateurs</Menueweg>

### Condition préalable

Vous avez besoin d'un abonnement smart-me Professional pour utiliser cette fonction.

Dans smart-me, vous pouvez créer de nouveaux utilisateurs et leur attribuer les autorisations correspondantes sur des compteurs ou des dossiers. Ces utilisateurs ne disposent que de droits de lecture.

Vous pouvez ainsi donner aux locataires l'accès à leurs données aussi longtemps qu'ils habitent l'immeuble.


<div className="row">
<div className="col col--8">

Pour créer de nouveaux utilisateurs, procédez comme suit :

Veuillez noter que vous devez d'abord [créer des dossiers](/konfiguration/ordnerkonfiguration).

1.  Connectez-vous sur le [site web](https://web.smart-me.com/login/) smart-me.

2.  Dans le menu, ouvrez le groupe **Réglages** (Konfiguration).

3.  Sélectionnez **Utilisateurs** (Benutzer).

4.  Créez un nouvel utilisateur en cliquant sur Ajouter un utilisateur (Benutzer hinzufügen).

5.  Avec la souris, faites glisser l'utilisateur sur le dossier qui doit être visible pour cet utilisateur.

</div>
<div className="col col--4 bild--mitte">

![Créer des utilisateurs – Illustration 2](/img/konfiguration-benutzerkonfiguration/02.png)

</div>
</div>

### Niveaux d'autorisation

<div className="row">
<div className="col col--4">

Les utilisateurs sont toujours de simples accès en lecture. Ils n'ont pas accès à l'API et ne conviennent donc pas comme compte cible pour l'[importation 15 minutes des bornes de recharge](/schnittstellen/ladestation-15-minuten-import). Pour cela, vous avez besoin d'un compte smart-me complet.

Les partenaires Gold créent des comptes complets sous **Réglages → Partenaire → Gestion des utilisateurs** (Konfiguration → Partner → Benutzerverwaltung).

Il est possible de partager soit uniquement le nœud explicite, soit le nœud avec tous ses sous-nœuds.

Si une visualisation accédant à des données de compteurs est utilisée sur le nœud, l'utilisateur doit être autorisé à voir ces compteurs.

</div>
<div className="col col--8 bild--mitte">

![Créer des utilisateurs – Illustration 3](/img/konfiguration-benutzerkonfiguration/03_EN.png)

</div>
</div>

Créez maintenant les visualisations pour les locataires ou pour le propriétaire de l'immeuble.

### Vue pour les locataires

Pour les tarifs virtuels, une vue spéciale est disponible pour les locataires. Elle affiche la consommation d'énergie actuelle (électricité) et sa provenance (solaire ou réseau). En outre, la barre indique la source actuelle de soutirage d'électricité dans le passé.

Cette vue doit être configurée en plus pour chaque nœud d'appartement.

La visualisation s'appelle : "Tarifs virtuels simples appartement" (Einfache virtuelle Tarife Wohnung)

![Créer des utilisateurs – Illustration 4](/img/konfiguration-benutzerkonfiguration/04.png)
