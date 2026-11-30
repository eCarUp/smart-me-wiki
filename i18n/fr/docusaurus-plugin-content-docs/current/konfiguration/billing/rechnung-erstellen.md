---
title: 'Établir une facture'
slug: '/konfiguration/billing/rechnung-erstellen'
description: 'Établir une facture d''essai et les factures définitives – la dernière étape de la configuration de Billing.'
sidebar_label: 'Établir une facture'
naechste_schritte: [konfiguration/benutzerkonfiguration]
vorheriger_schritt: konfiguration/billing/vewa-abrechnung
---
<Menueweg>Facturation → Établir une facture</Menueweg>

<div className="row">
<div className="col col--5">

Lorsque le cadre bleu des tarifs virtuels se trouve à la date du jour, vous pouvez établir une facture d'essai.

- Saisir la date

- Créer l'aperçu de la facture (Rechnungsvorschau erstellen)

Si l'aperçu vous convient, vous pouvez revenir en arrière et établir les factures définitives.

Cette page décrit les messages d'erreur les plus fréquents et les solutions possibles : [Messages d'erreur Billing](/stoerungsbehebung/billing-fehlermeldungen)

</div>
<div className="col col--7 bild--mitte">

![Boîte de dialogue « Établir une facture » avec la période de décompte, le numéro de facture et les boutons Aperçu de la facture, Établir une facture et Exporter](/img/konfiguration-billing/14_FR.png)

</div>
</div>

## Lire l'aperçu des factures

En haut, l'aperçu des factures affiche trois indicateurs : le nombre de factures des destinataires, la consommation d'électricité de tous les destinataires et le montant total prévisionnel, réparti entre montant net et TVA.

En dessous, les recettes sont présentées séparément selon leur provenance :

- **Électricité du réseau (y compris prestations supplémentaires)** (Netzstrom (einschliesslich Zusatzleistung)) — quantité, prix moyen et recette par tarif, par exemple heures pleines et heures creuses

- **Tarifs de puissance de pointe** (Spitzenlasttarife) — pour chaque mois de décompte, la pointe mesurée sur le réseau, le prix par kW et les coûts qui en résultent pour l'immeuble

- **Électricité locale** (Lokaler Strom) — la quantité issue de la production propre, par exemple via le tarif solaire

- **Autres coûts** (Weitere Kosten) — ce qui est enregistré sous [Coûts divers](/konfiguration/billing/sonstige-kosten), par exemple une taxe de base ou une taxe de raccordement au réseau

<div className="bild--voll">

![Aperçu des factures Électricité : en haut, les indicateurs relatifs aux factures des destinataires, à la consommation d'électricité et au montant total prévisionnel, en dessous les sections Électricité du réseau, Tarifs de puissance de pointe, Électricité locale et Autres coûts avec leurs sous-totaux](/img/konfiguration-billing/15.png)

</div>

Additionnés, les quatre sous-totaux donnent le montant net du montant total prévisionnel.

## Vérifier par rapport à la facture du fournisseur d'énergie

Pour une vérification rapide, additionnez ces trois postes :

**Électricité du réseau + Tarifs de puissance de pointe + Autres coûts**

La somme doit couvrir les factures du fournisseur d'énergie pour la même période. Si ce n'est pas le cas, il manque quelque chose dans la configuration — le plus souvent un tarif fixé trop bas ou une taxe qui n'a pas encore été saisie sous Coûts divers (Sonstige Kosten).

L'électricité locale n'entre volontairement pas dans ce calcul. Cette énergie provient de la production propre et n'apparaît sur aucune facture du fournisseur d'énergie.

## Chaleur et eau avec le DIFEE

Si le [décompte DIFEE (décompte individuel des frais d'énergie et d'eau)](/konfiguration/billing/vewa-abrechnung) est configuré, un commutateur entre **Électricité** (Elektrizität) et **Chaleur** (Wärme) apparaît au-dessus de la liste des destinataires. Sous Chaleur figurent la répartition des coûts DIFEE entre chaleur, froid, eau chaude sanitaire et eau froide, ainsi que les quantités et les prix moyens pour la chaleur, l'eau et le gaz.

La liste des destinataires elle-même peut être consultée selon deux vues :

- **Consommation et coûts** (Verbrauch und Kosten) — les quantités mesurées par destinataire et les coûts qui en résultent

- **Pour mille et coûts** (Promille und Kosten) — les clés de répartition en pour mille, séparées selon la surface et la consommation, ainsi que les coûts attribués

<div className="bild--voll">

![Aperçu des factures Chaleur : la répartition des coûts DIFEE entre chaleur, froid, eau chaude sanitaire et eau froide, en dessous les quantités par catégorie et la liste des destinataires dans la vue Pour mille et coûts](/img/konfiguration-billing/16.png)

</div>

### Enregistrer une vue au format PDF

Les deux vues peuvent être sélectionnées avec la souris et imprimées avec **Ctrl + P** (sur Mac **Cmd + P**). Dans la boîte de dialogue d'impression, choisissez **Sélection uniquement** dans les paramètres supplémentaires : seule la zone sélectionnée figurera alors dans le PDF, et non la page entière.
