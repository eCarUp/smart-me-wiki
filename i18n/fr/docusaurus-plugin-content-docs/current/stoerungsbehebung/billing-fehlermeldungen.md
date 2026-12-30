---
title: 'Dépannage Billing'
slug: '/stoerungsbehebung/billing-fehlermeldungen'
description: 'Cette section traite de manière méthodique les messages d''erreur du Billing.'
sidebar_label: 'Messages d''erreur Billing'
---
Cette section traite de manière méthodique les messages d'erreur du Billing.

## Généralités

La configuration du smart-me Billing est décrite ici : [Billing](/konfiguration/billing) 

Dans le smart-me Billing, des messages d'erreur s'affichent à deux endroits :

- Lors du calcul des tarifs virtuels (si configurés)

- Lors de l'établissement de factures


Calcul des tarifs virtuels

Où trouver les messages d'erreur lors du calcul des tarifs virtuels.
Connexion au portail :
Facturation --> Immeubles et tarifs --> Immeuble --> Tarifs virtuels --> Cadre bleu (Abrechnung --> Liegenschaften und Tarife --> Liegenschaft --> Virtuelle Tarife --> Blauer Kasten)

![Dépannage Billing – Figure 1](/img/stoerungsbehebung-billing-fehlermeldungen/01.png)

Factures établies

Où trouver les messages d'erreur et les avertissements lors de l'établissement de factures.
Connexion au portail :
Facturation --> Immeubles et tarifs --> Immeuble --> Factures --> Factures --> Champ orange avec avertissements (Abrechnung --> Liegenschaften und Tarife --> Liegenschaft --> Rechnungen --> Rechnungen --> Oranges Feld mit Warnungen)
(N'apparaît qu'en cas d'erreur)

![Dépannage Billing – Figure 2](/img/stoerungsbehebung-billing-fehlermeldungen/02.png)

## Liste des messages d'erreur

## Erreurs lors du calcul des tarifs virtuels

![Dépannage Billing – Figure 3](/img/stoerungsbehebung-billing-fehlermeldungen/03.png)

<details id="berechnung-startet-bald">
<summary>Le calcul va bientôt commencer ... (Berechnung startet bald ...)</summary>

Ce message s'affiche lorsqu'aucun tarif virtuel n'a été calculé. Les causes possibles sont les suivantes :

Le Billing vient d'être mis en place

- -   Cause : lorsque le Billing vient d'être créé, il faut cliquer manuellement la première fois sur recalculer (neu rechnen)

    - Solution : cliquer sur recalculer (neu rechnen)


Un autre message d'erreur s'affiche sous le message

- -   Cause : en cas de problème, les tarifs ne peuvent pas être calculés.

    - Solution : traiter le message d'erreur affiché en dessous.


Le bouton recalculer (neu rechnen) vient d'être actionné

- -   Cause : il faut un peu de temps (1-2min) avant que le calcul ne commence.

    - Solution : attendre 1-2min


Aucun tarif n'est enregistré pour l'année en cours

- -   Cause : le Billing a besoin de tarifs valables pour toute la durée du décompte

    - Solution : définir des tarifs de 2000 à 2099 ou au moins de la mise en service à la fin de l'année en cours


La période n'est pas entièrement couverte par un tarif. P. ex. aucun tarif n'existe pour l'année de mise en service du compteur, 2019.

- -   Cause : le Billing a besoin de tarifs valables pour toute la durée du décompte

    - Solution : définir des tarifs de 2000 à 2099 ou au moins de la mise en service à la fin de l'année en cours


Pour le tarif solaire ou le tarif batterie, le compteur solaire ou le compteur de consommation totale n'est pas ajouté.

- -   Cause : pour calculer la répartition entre réseau et solaire, les tarifs solaires ont besoin de certains compteurs.

    - Solution : vérifier que les compteurs nécessaires sont enregistrés pour tous les tarifs solaires et tarifs batterie.


La structure de dossiers de l'immeuble comporte un seul niveau (uniquement des unités de décompte), alors qu'elle devrait en comporter deux (immeuble et unités de décompte).

- -   Cause : la structure du Billing comporte deux niveaux et nécessite au moins une unité de décompte.

    - Solution : vérifier la structure de dossiers

</details>

<details id="evt001">
<summary>EVT001: There must be at least one normal virtual tariff active, but for ValuePeriod &#123; ... &#125; there is none</summary>

Ce message s'affiche lorsqu'il n'y a pas au moins un tarif réseau valable pour toute la période de décompte. Les accolades indiquent un moment auquel aucun tarif réseau n'est valable (indications en UTC). 

- Solution 1 : définir des tarifs pour la première valeur transmise. P. ex. à partir du 5.8.2022 ou plus tôt, 1.1.2000, puis cliquer sur « recalculer » (neu rechnen).

- Solution 2 : définir des tarifs pour l'année en cours (p. ex. jusqu'au 31.12.2027), puis cliquer sur « recalculer » (neu rechnen).

- Solution 3 : en cas de tarif heures pleines/heures creuses : vérifier que les tarifs couvrent 24h. [Définir les plages tarifaires](/konfiguration/wenndann-aktionen/tarifzeiten-definieren)

- Solution 4 : cliquer sur « recalculer » (neu rechnen) et ne saisir que la date à partir de laquelle un tarif valable est configuré.

</details>

<details id="evt002">
<summary>EVT002: Not more than one unconditional normal virtual tariff must be active at a time, but for ValuePeriod ... there are the following ones: - ...</summary>

Ce message s'affiche lorsque plus d'un tarif réseau est valable en même temps. Le Billing ne peut alors pas déterminer à quel tarif la consommation doit être imputée.

- Solution 1 : les dates de début et de fin de validité des tarifs se chevauchent.

- Solution 2 : en cas de tarif heures pleines/heures creuses : aucune condition n'est définie pour les deux tarifs. Au moins l'un des deux tarifs doit avoir une condition (p. ex. heures pleines).

- Solution 3 : les actions si/alors ont été mal configurées. Cela se produit surtout lorsque des tarifs heures pleines et heures creuses sont configurés pour le courant du réseau et le courant solaire.

</details>

<details id="evt003">
<summary>EVT003: For ValuePeriod ... the following virtual tariffs are active but erroneous: - Solar tariff ... is invalid because of: Solar Meter: Meter with id ....' does not exist</summary>

Ce message s'affiche lorsqu'un compteur enregistré pour un tarif solaire présente un problème.

- Solution 1 : aucun compteur n'a été enregistré -> enregistrer un compteur

- Solution 2 : un ancien compteur, supprimé entre-temps, a été enregistré -> enregistrer un nouveau compteur

</details>

<details id="evt004">
<summary>EVT004: The following residential commercial units are defective: - '....': the following assignments are defective: - Meter with id '....' does not exist</summary>

L'une des unités de décompte contient un compteur supprimé.

- Sélectionner l'unité de décompte indiquée dans le message d'erreur, supprimer le compteur effacé « not found » et enregistrer éventuellement un nouveau compteur

</details>

<details id="evt005">
<summary>EVT005: There is no residential commercial unit.</summary>

Ce message d'erreur apparaît lorsqu'aucune unité de décompte n'a été trouvée.

- Cause : la structure de dossiers à deux niveaux est absente. À gauche, sous l'immeuble, il n'y a qu'un dossier pour l'immeuble et aucune unité de décompte subordonnée 

- Solution 1 :  vérifier la structure de dossiers. [Configuration des compteurs et des dossiers](/konfiguration/ordnerkonfiguration)

- Solution 2 : créer à nouveau l'immeuble. Pour cela, dans le Billing, sous Réglages (Konfiguration), cliquer à nouveau sur Ajouter un immeuble (Liegenschaft hinzufügen) et sélectionner le même nœud. Aucune donnée n'est perdue.


Aucune unité de décompte n'est mentionnée dans les clés externes (en bas de la page).

- -   Cause : les unités de décompte ont été ajoutées à l'immeuble ultérieurement par glisser-déposer.

    - Solution : les unités de décompte doivent être recréées. Il est important de toujours sélectionner le dossier de l'immeuble, puis de choisir « Ajouter un nœud » (Knoten hinzufügen). Le nom du dossier de l'immeuble doit s'afficher sous « Dossier parent » (Übergeordneter Ordner).

</details>

<details id="evt006">
<summary>EVT006: Failed to load meters of folder '...': - Erroneous virtual meter '....: - Meter with id '....' does not exist</summary>

<div className="row">
<div className="col col--5">

Le compteur virtuel est composé de compteurs qui ont été supprimés.

</div>
<div className="col col--7 bild--mitte">

![Dépannage Billing – Figure 4](/img/stoerungsbehebung-billing-fehlermeldungen/04.png)

</div>
</div>

</details>

<details id="evt007">
<summary>EVT007: Il est possible que tous les compteurs de la configuration ne disposent pas de la certification de courbe de charge ou de série de relevés prescrite par la loi pour les tarifs virtuels. (Möglicherweise verfügen nicht alle Zähler in der Konfiguration über die für virtuelle Tarife gesetzlich vorgeschriebene Lastgang- oder Zählerstandgang-Zertifizierung.)</summary>

Cette remarque est purement informative et s'affiche lorsque des appareils tiers ou des compteurs non certifiés par smart-me sont utilisés. Elle n'a aucune influence sur le calcul.

Par cette remarque, nous voulons nous assurer que l'émetteur de la facture est conscient que la [conformité des instruments de mesure](/planung/zertifizierungen-schweiz) relève de sa propre responsabilité. Cela concerne tous les appareils tiers ainsi que le compteur monophasé smart-me.

Remarque : ce message ne peut pas être désactivé.

</details>

<details id="evt020">
<summary>EVT020: Waiting for meter values of .... Last values at.... (UTC))</summary>

Ce message apparaît lorsque toutes les données de courbe de charge nécessaires à la poursuite du calcul des tarifs ne sont pas disponibles.

- Tous les compteurs doivent être en ligne. [Compteur hors ligne](/stoerungsbehebung/zaehler-offline)

- Les compteurs démontés doivent être [désactivés](/konfiguration/inbetriebnahme/zaehler-loeschen). Ne les supprimez pas, sinon les données seront perdues.

- Pour les RCP virtuels (vRCP), les données ne sont envoyées qu'une fois par jour. Ce message s'affiche donc toujours jusqu'au prochain envoi. Si la date est celle d'aujourd'hui, il peut être ignoré.

- Les compteurs doivent envoyer des données de courbe de charge. En cas de défaut, il est possible que seules des données en direct soient envoyées ; celles-ci ne conviennent pas pour le décompte. (Des données de courbe de charge de 15min sont nécessaires.)

</details>

<details id="ebc010">
<summary>EBC010: Les coûts de la composante de prix batterie ne correspondent pas aux coûts des tarifs virtuels (Die Kosten der Batteriepreiskomponente stimmen nicht mit den virtuellen Tarifkosten überein)</summary>

Ce message n'apparaît que si l'électricité pour les locataires (Mieterstrom) est activée. Cela se produit lorsque la structure tarifaire a été modifiée, mais que les composantes de prix n'ont pas encore été mises à jour dans les Autres positions (Sonstige Positionen).

</details>

<details id="ebc011">
<summary>EBC011: Les coûts des composantes de prix réseau ou solaire ne correspondent pas aux coûts des tarifs virtuels (Die Kosten der Netz- oder Solar-Preiskomponenten stimmen nicht mit den virtuellen Tarifkosten überein)</summary>

Ce message n'apparaît que si l'électricité pour les locataires (Mieterstrom) est activée. Cela se produit lorsque la structure tarifaire a été modifiée, mais que les composantes de prix n'ont pas encore été mises à jour dans les Autres positions (Sonstige Positionen).

</details>

<details id="ebc012">
<summary>EBC012: Les coûts des composantes de prix solaire ne correspondent pas aux coûts des tarifs virtuels. (Die Kosten der Solar-Preiskomponenten stimmen nicht mit den virtuellen Tarifkosten überein.)</summary>

Ce message n'apparaît que si l'électricité pour les locataires (Mieterstrom) est activée. Cela se produit lorsque la structure tarifaire a été modifiée, mais que les composantes de prix n'ont pas encore été mises à jour dans les Autres positions (Sonstige Positionen).

</details>

## Erreurs dans les factures établies

![Dépannage Billing – Figure 5](/img/stoerungsbehebung-billing-fehlermeldungen/05.png)

<details id="ebc001">
<summary>EBC001: Les consommations des tarifs virtuels ne correspondent pas à la consommation. (Verbräuche der virtuellen Tarife stimmen nicht mit dem Verbrauch überein.)</summary>

Ce message s'affiche lorsque la somme des tarifs virtuels ne correspond pas à la consommation des compteurs. Ce problème survient lorsque l'attribution des tarifs virtuels ne s'effectue pas correctement. 

Causes possibles :

Les tarifs n'ont pas été calculés pour toute la période de décompte

- Cause : le calcul des tarifs virtuels s'est arrêté en raison d'un message d'erreur.

- Solution : vérifier les tarifs virtuels dans la configuration de l'immeuble dans le Billing. Si un message d'erreur s'affiche dans le cadre bleu, l'erreur doit être corrigée. Si aucun message ne s'affiche, mais que la date « Dernière valeur calculée » (Letzter berechneter Wert) se situe dans la période de décompte, le calcul est encore en cours et il faut patienter.
    Important : le calcul peut durer plusieurs heures, selon le nombre de tarifs et de compteurs.


Le jour de l'installation est compris dans la période de décompte

- Cause : notre Billing travaille sur des jours complets.

- Solution : le jour de l'installation ne doit pas se situer dans la période de décompte. Pour le vérifier, il est possible de créer un rapport des compteurs et de contrôler si des valeurs de mesure y sont indiquées pour toute la période.


Le jour actuel ou un jour futur est compris dans la période de décompte.

- Cause : notre Billing travaille sur des jours complets et calcule les tarifs virtuels en continu.

- Solution : pour le jour actuel, toutes les valeurs ne sont pas disponibles (la journée est encore en cours) et il n'existe pas de données pour le futur. Aucun tarif virtuel ne peut donc être calculé.


La facture générée est vide

- Cause : la structure de dossiers n'est pas correcte ou aucun tarif virtuel n'a été calculé pour l'ensemble de la période de décompte.

- Solution : vérifier les tarifs virtuels dans la configuration de l'immeuble dans le Billing. Si un message d'erreur s'affiche dans le cadre bleu, l'erreur doit être corrigée. Si le recalcul a été effectué à partir d'une date ultérieure (p. ex. le décompte est établi pour 2025 ; le recalcul a été effectué à partir de 2026), aucun tarif n'a été calculé pour la période. Il faut effectuer un nouveau recalcul incluant la période de décompte.


Un compteur a été hors ligne pendant plus de 2 mois

- Cause : en cas de lacune, aucun tarif virtuel ne peut être calculé.

- Solution : vérifier si toutes les données sont disponibles ; si c'est le cas, il faut effectuer un recalcul. Si des données manquent, aucune facture ne peut être établie pour cette période.


La configuration a changé (structure de dossiers, attribution des compteurs, structure/plages tarifaires)

- Cause : aucun recalcul n'a été effectué

- Solution : il faut effectuer un recalcul. Si les tarifs modifiés ne sont malgré tout pas repris, ouvrez chaque tarif avec « Modifier » (Bearbeiten), enregistrez-le et effectuez un nouveau recalcul.

Un compteur était hors ligne et a transmis ses valeurs ultérieurement

- Cause : les tarifs virtuels ont été calculés avant la transmission ultérieure. La facture est vide ou trop basse.

- Solution : recalculer à partir du début de la lacune. Attendez que le calcul soit terminé, puis établissez la facture.


Un compteur est facturé à plus ou moins de 100%.

- Cause : un compteur (p. ex. le compteur des communs) a été réparti en pourcentage, mais le total n'atteint pas 100%

- Solution : le compteur doit être facturé à 100%. Remarque : lorsqu'un compteur est réparti sur trois unités, l'une des unités doit avoir 33.34%. (3x 33.33% ne donne que 99.99%)


Les données du RCP virtuel (vRCP) ont été actualisées

- Causes : pour le vRCP, le fournisseur d'énergie envoie chaque mois des données corrigées.

- Solution : il faut effectuer un recalcul.

</details>

<details id="ebc002-ebc003">
<summary>EBC002/EBC003: Aucune valeur trouvée pour la date de début ou la date de fin. (Keine Werte zum Startdatum oder Enddatum gefunden.)</summary>

Ce message concerne les compteurs multi-énergies.

Causes possibles :

- Un compteur pertinent pour le décompte est hors ligne.

- La période de décompte (De) (Von) correspond au jour de l'installation et/ou la période de décompte (À) (Bis) est fixée à aujourd'hui.

- La période de décompte (De) (Von) est antérieure au jour de l'installation et/ou la période de décompte (À) (Bis) se situe dans le futur.

- Un compteur a été hors ligne pendant plus de 2 mois et la période de décompte commence ou se termine dans l'intervalle pour lequel les données ne sont plus disponibles. (Lacune)

- L'année sélectionnée est incorrecte.

</details>

<details id="ebc004">
<summary>EBC004: Les factures sont générées vides ou ne sont pas générées du tout. (Rechnungen werden leer oder gar nicht generiert.)</summary>

**Causes possibles :**

- Aucune adresse de facturation valable n'a été enregistrée pour l'unité de décompte concernée (tenir compte de la période) →  sinon, notre système part du principe qu'aucun locataire n'habite le logement et ne génère donc pas de facture. 

- Aucun compteur à décompter n'a été attribué à l'unité de décompte. 

- La structure de dossiers est incorrecte (voir [2\. Créer la structure de dossiers et attribuer les compteurs](/konfiguration/ordnerkonfiguration))

- Pour les tarifs virtuels : les tarifs ne sont pas valables pendant la période de facturation souhaitée (adapter le cas échéant la période des tarifs).

- Aucune adresse de facturation n'est enregistrée pour la période. 

</details>

<details id="ebc005">
<summary>EBC005: The added or subtracted value results in an un-representable DateTime. Parameter name: value Index was outside the bounds of the array.</summary>

Votre connexion bexio n'est plus valable. Vous devez vous reconnecter.

</details>

<details id="qr-bill-waehrung">
<summary>QR bill data is invalid: currency should be "CHF" or "EUR" (currency\_not\_chf\_or\_eur)</summary>

La monnaie n'est pas définie sur CHF ou EUR. 

Connexion → Facturation → Paramètres → Modifier la monnaie (Login → Abrechnung → Einstellungen → Währung ändern) et la définir sur « CHF » --> Enregistrer (Speichern).

</details>

<details id="qr-bill-betrag">
<summary>QR bill data is invalid: amount should be between 0.01 and 999 999 999.99 (amount\_outside\_valid\_range)</summary>

Le montant à facturer est négatif. Cela peut se produire avec une position sous Autres positions (Sonstige Positionen), p. ex. des remboursements.

Il n'est pas possible de contourner ce problème. La facture est tout de même établie (sans code QR).

</details>

## Messages d'erreur spécifiques aux tarifs de consommation de pointe

<details id="epk001">
<summary>EPK001: Le compteur pour le courant du réseau n'a pas été configuré (Zähler für Netzstrom wurde nicht konfiguriert)</summary>

**Causes possibles :**

- Dans le smart-me Billing, le compteur de bilan n'a pas été enregistré dans le tarif de pointe.




Résoudre le problème : 

- Facturation --> Immeubles et tarifs --> Tarifs de consommation de pointe --> Éditer --> Ajouter le compteur de bilan --> Enregistrer (Abrechnung --> Liegenschaften und Tarife --> Spitzenverbrauch Tarife --> Editieren --> Bilanzzähler hinzufügen --> Speichern).

</details>

<details id="epk002">
<summary>EPK002: Des entrées de coûts de charge de pointe manquent pour la période de décompte (Spitzenlastkosteneinträge fehlen für den Abrechnungszeitraum)</summary>

Les coûts du tarif de pointe n'ont pas été enregistrés dans le smart-me Billing.

Solution : Facturation --> Immeubles et tarifs --> Tarifs de consommation de pointe --> Ajouter des coûts --> Ajouter le prix / kW --> Enregistrer (Abrechnung --> Liegenschaften und Tarife --> Spitzenverbrauch Tarife --> Kosten hinzufügen --> Preis / kW hinzufügen --> Speichern).

</details>

<details id="epk003">
<summary>EPK003: La consommation du réseau pendant la période de décompte n'a pas pu être déterminée. (Der Netzverbrauch im Abrechnungszeitraum konnte nicht ermittelt werden.)</summary>

Le compteur de bilan n'a pas fourni de données.

- Cause : sans compteur de bilan, les pointes ne peuvent pas être calculées si le type est défini sur « Mesure de la consommation » (Verbrauchsmessung)

- Solution : vérifier si les valeurs sont disponibles.


Le compteur de bilan n'a pas fourni de données pour un mois entier.

- Cause : des valeurs sont nécessaires pour le mois entier afin de pouvoir facturer les pointes.

- Solution : ne configurer le tarif de pointe qu'à partir du mois suivant. Pour le mois présentant une lacune, il est possible de créer une consommation de pointe avec des « Coûts attribués » (Zugewiesenen Kosten). 

</details>

<details id="epk004">
<summary>EPK004: Au moins une unité de décompte doit avoir une consommation pendant la période de décompte. (Mindestens eine Abrechnungseinheit muss einen Verbrauch im Abrechnungszeitraum haben.)</summary>

Seul le tarif solaire est facturé

- Cause : la consommation de pointe n'est appliquée qu'au tarif réseau. 

- Solution : vérifier si le tarif solaire a été configuré correctement.


Aucune consommation n'a été mesurée

- Cause : les compteurs n'ont mesuré aucune consommation pendant la période

- Solution 1 : vérifier quand les compteurs ont été mis en service et si des données sont disponibles sur toute la période.

</details>

## Messages d'erreur spécifiques au DIFEE

<details id="werte-fehlen-auf-der-rechnung">
<summary>Les valeurs ne s'affichent pas du tout sur la facture ou s'affichent avec 0kWh, bien qu'il y ait eu une consommation.</summary>

Un tarif (espace réservé) doit être enregistré pour chacun des types d'énergie concernés. Chaleur, eau chaude sanitaire, etc.

Connexion → Facturation → Immeubles et tarifs → Éditer l'immeuble (Login → Abrechnung → Liegenschaften und Tarife → Liegenschaft editieren) → Enregistrer les tarifs pour chaleur / eau chaude sanitaire / etc. avec 0 CHF. --> Enregistrer (Speichern).

</details>

<details id="word-und-excel-leer">
<summary>Les fichiers Word & Excel générés sont vides (0 octet)</summary>

Ces fichiers ne sont utilisables qu'en dehors du DIFEE (Décompte individuel des frais d'énergie et d'eau). Lorsque le DIFEE est activé, les boutons correspondants restent certes visibles, mais ne produisent que des fichiers vides.

</details>

<details id="ersatzwerte">
<summary>Aucune valeur pour le compteur. Des valeurs de remplacement sont utilisées. (Keine Werte für Zähler. Es werden Ersatzwerte verwendet.)</summary>

Cette erreur peut se produire et n'est pas critique dans tous les cas. Il faut toutefois vérifier dans quelle mesure la valeur de remplacement s'écarte de la valeur demandée.

Le message d'erreur apparaît au plus tard après un écart de 48h.

Remarque : vérifiez éventuellement que l'intervalle de lecture de la passerelle M-Bus est plus fréquent que tous les 2 jours, afin d'exclure que l'erreur se produise de manière systématique.

</details>

<details id="evw001">
<summary>EVW001: Bail ou logement vacant manquant ! (Fehlendes Mietverhältnis oder Leerstand!)</summary>

Veuillez ajouter le bail ou la vacance manquants.

Sans cet ajout, les coûts sont intégralement facturés aux contrats saisis et l'énergie totale de référence n'est également formée qu'à partir de ces contrats. (Moins d'énergie que celle réellement consommée)

</details>

<details id="evw002">
<summary>EVW002: Double occupation de l'unité de décompte ! (Doppelbelegung der Abrechnungseinheit!)</summary>

Vérifiez que les vacances et les baux ne présentent pas de doubles occupations.

Sans cette correction, les coûts sont intégralement facturés aux contrats saisis et l'énergie totale de référence est formée à partir d'un trop grand nombre de contrats. (Plus d'énergie que celle réellement consommée)

</details>

## L'adresse ne peut pas être gérée

<details id="adresse-externe-schluessel">
<summary>ID Address Email Description Valid from Valid to Valid to (ISO) Valid from (ISO)Third party key</summary>

Causes possibles :

- Le smart-me Billing a été créé avec 3 niveaux.

- Un dossier a été déplacé ultérieurement et contient encore d'anciennes configurations enregistrées.


Solution : voir EVT005

</details>

## Explications plus détaillées :

Pourquoi le tarif virtuel génère-t-il une différence lorsque le compteur n'a pas fourni de données au début du décompte (De) (Von) ou à la fin du décompte (À) (Bis) ?

Raisons possibles :

- La mise en service n'était pas terminée

- Le compteur était hors ligne et n'a pas transmis ultérieurement les données de courbe de charge

- Le compteur était défectueux


Base de données pour la détection de l'erreur :

Le smart-me Billing effectue un contrôle lors de l'établissement d'une facture. La somme des tarifs virtuels (p. ex. tarif heures pleines, heures creuses, solaire) est alors comparée à la consommation d'électricité. S'il existe une différence, un message d'erreur s'affiche. 

![Dépannage Billing – Figure 6](/img/stoerungsbehebung-billing-fehlermeldungen/06.png)

Affichage des relevés du compteur

Lors de l'établissement d'une facture dans le smart-me Billing, la détermination des relevés du compteur s'affiche sans indication de l'heure. Pour vérifier si le compteur a fourni des données au moment souhaité, il faut créer un rapport.

Pour le rapport, il est possible de sélectionner l'immeuble et de générer un rapport de consommation détaillé au format PDF. Les données de toutes les unités de décompte (logements) sont alors exportées en une seule fois. 

Sélectionner l'immeuble --> Sélectionner Rapport en haut à droite --> Type de rapport --> Rapport de consommation détaillé (PDF) (Liegenschaft auswählen --> Rechts oben Report auswählen --> Reporttyp --> Verbrauchsreport detailliert (PDF))

Il est maintenant possible de vérifier si la période du rapport diffère de la période de la grandeur de référence, à savoir la somme d'un ou de plusieurs compteurs. Si c'est le cas, aucune donnée de courbe de charge n'est disponible pour la période sélectionnée.

![Dépannage Billing – Figure 7](/img/stoerungsbehebung-billing-fehlermeldungen/07.png)

Affichage des tarifs virtuels

Lors de l'établissement d'une facture dans le smart-me Billing, la détermination des tarifs virtuels s'affiche dans les tarifs.

![Dépannage Billing – Figure 8](/img/stoerungsbehebung-billing-fehlermeldungen/08.png)

Traitement différent des relevés du compteur et des tarifs virtuels :

Relevés du compteur : pour la consommation d'électricité, le smart-me Billing utilise les relevés physiques générés sur le compteur. Si aucun relevé du compteur n'est disponible au moment du début ou de la fin du décompte, le smart-me Billing utilise le relevé le plus proche de la date souhaitée.

Tarifs virtuels : le smart-me Billing calcule les tarifs virtuels sur la base des données de courbe de charge (relevés physiques du compteur). Si aucune donnée de courbe de charge n'est disponible, p. ex. pendant 1 semaine, les données sont interpolées. Autrement dit, notre système prend les relevés du compteur et part du principe que la consommation est constante toutes les 15 minutes (données de courbe de charge). Les consommations virtuelles sont ensuite calculées sur cette base.

Exemple de calcul simplifié avec des données correctes :

Le logement 1 a envoyé un relevé du compteur (données de courbe de charge) le 01.10.2023 00:00 et le 31.10.2023 00:00

- Relevé du compteur le 1.10.2023 00:00 : 5200 kWh

- Relevé du compteur le 31.10.2023 00:00 : 5250 kWh

- Le relevé du compteur est déterminé. 5250-5200 = 50 kWh


La consommation virtuelle est calculée. La répartition entre les tarifs heures pleines, heures creuses et solaire est de 50 kWh 

Exemple de calcul simplifié avec des données manquantes :

Le logement 1 a envoyé un relevé du compteur (données de courbe de charge) le 01.10.2023 00:00, et ce jusqu'au 25.10.2023 00:00 inclus. Du 25.10.2023 00:00 au 15.11.2023 00:00, aucune donnée de courbe de charge n'est disponible.

- Relevé du compteur le 1.10.2023 00:00 : 851 kWh

- Relevé du compteur le 25.10.2023 00:00 : 902 kWh

- Relevé du compteur le 15.11.2023 00:00 : 950 kWh


Le relevé du compteur pour le 31.10.2023 00:00 n'est pas disponible. Le relevé le plus proche de cette date est celui du 25.10.2023 00:00 ; c'est donc lui qui est utilisé pour l'affichage et le calcul dans le smart-me Billing.

Le relevé du compteur est déterminé. 902-851 = 51 kWh (la consommation de 51 kWh est indiquée sur la facture sous « Votre part » (Ihr Anteil))

La consommation virtuelle est calculée. Entre le 1.10.2023 00:00 et le 25.10.2023 00:00, une consommation de 51 kWh est répartie entre les tarifs heures pleines, heures creuses et solaire. Comme des données manquent à partir de ce moment, les données de courbe de charge manquantes sont interpolées. L'interruption est de 21 jours. Pendant cette période, 950-902 = 48 kWh ont été consommés. Par interpolation, cela donne 2,29 kWh par jour. Dans le smart-me Billing, 6 jours à 2.29 kWh sont donc facturés en plus des 51 kWh, ce qui donne 51 + 13.71 = 64.71 kWh.

Il existe alors une différence entre le relevé du compteur de 51 kWh et le tarif virtuel de 64.71 kWh dans le smart-me Billing. C'est ce qui déclenche le message d'erreur.
