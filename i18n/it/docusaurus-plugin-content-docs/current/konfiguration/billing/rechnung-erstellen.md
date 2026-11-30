---
title: 'Emettere una fattura'
slug: '/konfiguration/billing/rechnung-erstellen'
description: 'Creare una fattura di prova e le fatture effettive – l''ultimo passo della configurazione del Billing.'
sidebar_label: 'Emettere una fattura'
naechste_schritte: [konfiguration/benutzerkonfiguration]
vorheriger_schritt: konfiguration/billing/vewa-abrechnung
---
<Menueweg>Fatturazione → Emettere una fattura</Menueweg>

<div className="row">
<div className="col col--5">

Quando il riquadro blu nelle tariffe virtuali (Virtuelle Tarife) si trova sulla data odierna, puoi creare una fattura di prova.

- Inserisci la data

- Crea l'anteprima della fattura (Rechnungsvorschau erstellen)

Se l'anteprima ti soddisfa, puoi tornare indietro e creare le fatture effettive.

In questa pagina trovi una descrizione dei messaggi di errore più frequenti e le possibili soluzioni: [Messaggi di errore del Billing](/stoerungsbehebung/billing-fehlermeldungen)

</div>
<div className="col col--7 bild--mitte">

![Finestra «Emettere una fattura» con periodo di conteggio, numero di fattura e i pulsanti Anteprima fattura, Emettere una fattura ed Esporta](/img/konfiguration-billing/14_IT.png)

</div>
</div>

## Leggere il riepilogo delle fatture

L'anteprima della fattura mostra in alto tre indicatori: il numero di fatture dei destinatari, il consumo di elettricità di tutti i destinatari e l'importo totale previsto, suddiviso in netto e IVA.

Sotto sono riportati i ricavi, suddivisi per provenienza:

- **Elettricità di rete (incluse prestazioni aggiuntive) (Netzstrom (einschliesslich Zusatzleistung))** — quantità, prezzo medio e ricavo per tariffa, ad esempio ore di punta e ore fuori punta

- **Tariffe di picco (Spitzenlasttarife)** — per ogni mese di conteggio il picco di rete misurato, il prezzo per kW e i costi che ne derivano per l'immobile

- **Elettricità locale (Lokaler Strom)** — la quantità proveniente dalla produzione propria, ad esempio tramite la tariffa solare

- **Altri costi (Weitere Kosten)** — quanto registrato in [Altri costi](/konfiguration/billing/sonstige-kosten), ad esempio una tassa di base o una tassa di allacciamento alla rete

<div className="bild--voll">

![Riepilogo delle fatture Elettricità: in alto gli indicatori relativi a fatture dei destinatari, consumo di elettricità e importo totale previsto, sotto le sezioni Elettricità di rete, Tariffe di picco, Elettricità locale e Altri costi con i rispettivi subtotali](/img/konfiguration-billing/15.png)

</div>

I quattro subtotali sommati danno l'importo netto dell'importo totale previsto.

## Verificare rispetto alla fattura del fornitore di energia

Per una verifica rapida, somma queste tre voci:

**Elettricità di rete + Tariffe di picco + Altri costi**

La somma deve coprire le fatture del fornitore di energia per lo stesso periodo. Se non le copre, manca qualcosa nella configurazione — di solito una tariffa impostata troppo bassa o una tassa non ancora registrata in Altri costi (Sonstige Kosten).

L'elettricità locale volutamente non rientra in questo calcolo. Questa energia proviene dalla produzione propria e non compare in nessuna fattura del fornitore di energia.

## Calore e acqua con il CISE

Se il [conteggio CISE](/konfiguration/billing/vewa-abrechnung) è configurato, sopra l'elenco dei destinatari compare un selettore tra **Elettricità (Elektrizität)** e **Calore (Wärme)**. Sotto Calore sono riportati la ripartizione dei costi CISE su calore, freddo, acqua calda sanitaria e acqua fredda, nonché le quantità e i prezzi medi per calore, acqua e gas.

L'elenco dei destinatari stesso può essere consultato in due viste:

- **Consumo e costi (Verbrauch und Kosten)** — le quantità misurate per destinatario e i costi che ne derivano

- **Per mille e costi (Promille und Kosten)** — le chiavi di ripartizione in per mille, suddivise per superficie e consumo, oltre ai costi assegnati

<div className="bild--voll">

![Riepilogo delle fatture Calore: la ripartizione dei costi CISE su calore, freddo, acqua calda sanitaria e acqua fredda, sotto le quantità per categoria e l'elenco dei destinatari nella vista Per mille e costi](/img/konfiguration-billing/16.png)

</div>

### Salvare una vista come PDF

Entrambe le viste possono essere selezionate con il mouse e stampate con **Ctrl + P** (su Mac **Cmd + P**). Nella finestra di stampa, sotto le impostazioni aggiuntive, scegli **Solo selezione**: in questo modo nel PDF finisce esattamente l'area selezionata e non l'intera pagina.
