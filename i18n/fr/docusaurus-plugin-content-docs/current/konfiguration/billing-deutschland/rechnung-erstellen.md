---
title: 'Créer une facture'
slug: '/konfiguration/billing-deutschland/rechnung-erstellen'
description: 'Créer une facture d''essai et les vraies factures pour l''électricité pour les locataires – la dernière étape de la configuration.'
sidebar_label: 'Créer une facture'
naechste_schritte: [konfiguration/benutzerkonfiguration]
vorheriger_schritt: konfiguration/billing-deutschland/sonstige-kosten
---
<Menueweg>Facturation → Nouvelle facture</Menueweg>

<div className="row">
<div className="col col--5">

Lorsque le cadre bleu des tarifs virtuels se trouve à la date du jour, vous pouvez créer une facture d'essai.

- Saisir la date

- Créer l'aperçu de la facture (Rechnungsvorschau erstellen)

Si l'aperçu vous convient, vous pouvez revenir en arrière et créer les vraies factures.

Félicitations, vous avez réussi ! Lorsque vous générez désormais des factures dans l'outil smart-me Billing, vous obtenez un document de facture contenant toutes les indications nécessaires ainsi que les représentations visuelles.

Sur cette page, vous trouverez une description des messages d'erreur les plus fréquents et des solutions possibles : [Messages d'erreur Billing](/stoerungsbehebung/billing-fehlermeldungen)

</div>
<div className="col col--7 bild--mitte">

![Boîte de dialogue « Créer une facture » (Rechnung erstellen) avec la période de décompte, le numéro de facture et les boutons Aperçu de la facture (Rechnungsvorschau), Créer une facture (Rechnung erstellen) et Exporter (Exportieren)](/img/konfiguration-billing/14_FR.png)

</div>
</div>

## Lire l'aperçu des factures

L'aperçu de la facture affiche en haut trois indicateurs : le nombre de factures destinataires, la consommation d'électricité de l'ensemble des destinataires et le montant total prévisionnel, réparti entre montant net et TVA.

En dessous figurent les recettes, séparées selon leur provenance :

- **Électricité du réseau (prestation supplémentaire comprise) (Netzstrom (einschliesslich Zusatzleistung))** — quantité, prix moyen et recette par tarif, par exemple heures pleines et heures creuses

- **Tarifs de pointe (Spitzenlasttarife)** — pour chaque mois de décompte, la pointe de réseau mesurée, le prix par kW et les coûts qui en résultent pour l'immeuble

- **Électricité locale (Lokaler Strom)** — la quantité provenant de la propre production, par exemple via le tarif solaire

- **Autres coûts (Weitere Kosten)** — ce qui est enregistré sous [Autres coûts](/konfiguration/billing-deutschland/sonstige-kosten), par exemple une taxe de base ou une taxe de raccordement au réseau

<div className="bild--voll">

![Aperçu des factures Électricité : en haut les indicateurs sur les factures destinataires, la consommation d'électricité et le montant total prévisionnel, en dessous les sections Électricité du réseau, Tarifs de pointe, Électricité locale et Autres coûts avec leurs sous-totaux](/img/konfiguration-billing/15.png)

</div>

Les quatre sous-totaux donnent ensemble le montant net du montant total prévisionnel.

## Vérifier par rapport à la facture du fournisseur d'énergie

Pour que la vérification soit rapide, additionnez ces trois postes :

**Électricité du réseau + Tarifs de pointe + Autres coûts**

La somme doit couvrir les factures du fournisseur d'énergie pour la même période. Si ce n'est pas le cas, il manque quelque chose dans la configuration — le plus souvent un tarif fixé trop bas ou une taxe qui n'a pas encore été saisie sous Autres coûts (Sonstige Kosten).

L'électricité locale n'entre volontairement pas dans ce calcul. Cette énergie provient de la propre production et n'apparaît sur aucune facture du fournisseur d'énergie.
