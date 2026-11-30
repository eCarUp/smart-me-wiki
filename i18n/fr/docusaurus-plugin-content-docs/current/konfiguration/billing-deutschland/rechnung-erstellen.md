---
title: 'Établir une facture'
slug: '/konfiguration/billing-deutschland/rechnung-erstellen'
description: 'Établir une facture d''essai et les factures réelles pour l''électricité pour les locataires – la dernière étape de la configuration.'
sidebar_label: 'Établir une facture'
naechste_schritte: [konfiguration/benutzerkonfiguration]
vorheriger_schritt: konfiguration/billing-deutschland/sonstige-kosten
---
<Menueweg>Facturation → Établir une facture</Menueweg>

<div className="row">
<div className="col col--5">

Lorsque le cadre bleu des tarifs virtuels se trouve à la date du jour, vous pouvez établir une facture d'essai.

- Saisir la date

- Créer un aperçu de la facture (Rechnungsvorschau erstellen)

Si l'aperçu vous convient, vous pouvez revenir en arrière et établir les factures réelles.

Félicitations, vous y êtes arrivé ! Lorsque vous générez désormais des factures dans l'outil smart-me Billing, vous obtenez un document de facture contenant toutes les informations nécessaires ainsi que les représentations graphiques.

Vous trouverez sur cette page une description des messages d'erreur les plus fréquents et des solutions possibles : [Messages d'erreur Billing](/stoerungsbehebung/billing-fehlermeldungen)

</div>
<div className="col col--7 bild--mitte">

![Boîte de dialogue « Établir une facture » (Rechnung erstellen) avec la période de décompte, le numéro de facture et les boutons Aperçu de la facture, Établir une facture et Exporter](/img/konfiguration-billing/14_FR.png)

</div>
</div>

## Lire l'aperçu des factures

L'aperçu de la facture affiche en haut trois indicateurs : le nombre de factures destinataires, la consommation d'électricité de l'ensemble des destinataires et le montant total prévisionnel, réparti entre montant net et TVA.

En dessous, les recettes sont présentées séparément selon leur provenance :

- **Électricité du réseau (y compris prestation supplémentaire) (Netzstrom (einschliesslich Zusatzleistung))** — quantité, prix moyen et recette par tarif, par exemple heures pleines et heures creuses

- **Tarifs de pointe (Spitzenlasttarife)** — pour chaque mois de décompte, la pointe de réseau mesurée, le prix par kW et les coûts qui en résultent pour l'immeuble

- **Électricité locale (Lokaler Strom)** — la quantité issue de la production propre, par exemple via le tarif solaire

- **Autres coûts (Weitere Kosten)** — ce qui est enregistré sous [Autres coûts](/konfiguration/billing-deutschland/sonstige-kosten), par exemple une taxe de base ou une taxe de raccordement au réseau

<div className="bild--voll">

![Aperçu des factures Électricité : en haut les indicateurs relatifs aux factures destinataires, à la consommation d'électricité et au montant total prévisionnel, en dessous les sections Électricité du réseau, Tarifs de pointe, Électricité locale et Autres coûts avec leurs sous-totaux](/img/konfiguration-billing/15.png)

</div>

Additionnés, les quatre sous-totaux donnent le montant net du montant total prévisionnel.

## Vérifier par rapport à la facture du fournisseur d'énergie

Pour que la vérification soit rapide, additionnez ces trois postes :

**Électricité du réseau + Tarifs de pointe + Autres coûts**

La somme doit couvrir les factures du fournisseur d'énergie pour la même période. Si ce n'est pas le cas, il manque quelque chose dans la configuration — le plus souvent un tarif fixé trop bas ou une taxe qui n'a pas encore été saisie sous Autres coûts.

L'électricité locale n'entre volontairement pas dans ce calcul. Cette énergie provient de la production propre et n'apparaît sur aucune facture du fournisseur d'énergie.
