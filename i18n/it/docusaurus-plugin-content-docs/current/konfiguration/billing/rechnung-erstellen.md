---
title: 'Creare una fattura'
slug: '/konfiguration/billing/rechnung-erstellen'
description: 'Creare una fattura di prova e le fatture reali – l''ultimo passo della configurazione di Billing.'
sidebar_label: 'Creare una fattura'
naechste_schritte: [konfiguration/benutzerkonfiguration]
vorheriger_schritt: konfiguration/billing/vewa-abrechnung
---
<Menueweg>Fatturazione → Nuova fattura</Menueweg>

<div className="row">
<div className="col col--5">

Quando il riquadro blu delle tariffe virtuali si trova sulla data odierna, è possibile creare una fattura di prova.

- Inserire la data

- Creare l'anteprima della fattura (Rechnungsvorschau erstellen)

Se l'anteprima ti soddisfa, puoi tornare indietro e creare le fatture reali.

In questa pagina trovi una descrizione dei messaggi di errore più frequenti e le possibili soluzioni: [Messaggi di errore Billing](/stoerungsbehebung/billing-fehlermeldungen)

</div>
<div className="col col--7 bild--mitte">

![Finestra di dialogo «Creare una fattura» con periodo di conteggio, numero di fattura e i pulsanti Anteprima fattura, Crea fattura ed Esporta](/img/konfiguration-billing/14_IT.png)

</div>
</div>

## Leggere la panoramica delle fatture

L'anteprima della fattura mostra in alto tre indicatori: il numero di fatture dei destinatari, il consumo di elettricità di tutti i destinatari e l'importo totale previsto, suddiviso in netto e IVA.

Sotto sono riportati i ricavi suddivisi per provenienza:

- **Elettricità di rete (incluse prestazioni aggiuntive) (Netzstrom (einschliesslich Zusatzleistung))** — quantità, prezzo medio e ricavo per tariffa, ad esempio ore di punta e ore fuori punta

- **Tariffe di punta (Spitzenlasttarife)** — per ogni mese di conteggio la punta di rete misurata, il prezzo per kW e i costi della proprietà che ne derivano

- **Elettricità locale (Lokaler Strom)** — la quantità proveniente dalla produzione propria, ad esempio tramite la tariffa solare

- **Altri costi (Weitere Kosten)** — quanto registrato in [Altri costi](/konfiguration/billing/sonstige-kosten), ad esempio una tassa di base o una tassa di allacciamento alla rete

<div className="bild--voll">

![Panoramica delle fatture Elettricità: in alto gli indicatori relativi a fatture dei destinatari, consumo di elettricità e importo totale previsto, sotto le sezioni Elettricità di rete, Tariffe di punta, Elettricità locale e Altri costi con i rispettivi subtotali](/img/konfiguration-billing/15.png)

</div>

I quattro subtotali sommati danno l'importo netto del totale previsto.

## Verificare rispetto alla fattura del fornitore di energia

Per una verifica rapida, somma queste tre voci:

**Elettricità di rete + Tariffe di punta + Altri costi**

La somma deve coprire le fatture del fornitore di energia per lo stesso periodo. Se non è così, manca qualcosa nella configurazione — di solito una tariffa impostata troppo bassa o una tassa non ancora registrata in Altri costi.

L'elettricità locale non rientra volutamente in questo calcolo. Questa energia proviene dalla produzione propria e non compare in nessuna fattura del fornitore di energia.

## Calore e acqua con CISE

Se è configurato il [conteggio CISE](/konfiguration/billing/vewa-abrechnung), sopra l'elenco dei destinatari compare un selettore tra **Elettricità (Elektrizität)** e **Calore (Wärme)**. Sotto Calore figurano la ripartizione dei costi CISE (conteggio individuale delle spese dell'energia e dell'acqua) su calore, freddo, acqua calda sanitaria e acqua fredda, nonché le quantità e i prezzi medi per calore, acqua e gas.

L'elenco dei destinatari stesso può essere letto in due viste:

- **Consumo e costi (Verbrauch und Kosten)** — le quantità misurate per destinatario e i costi che ne derivano

- **Permille e costi (Promille und Kosten)** — le chiavi di ripartizione in permille, suddivise per superficie e consumo, con i costi assegnati

<div className="bild--voll">

![Panoramica delle fatture Calore: la ripartizione dei costi CISE su calore, freddo, acqua calda sanitaria e acqua fredda, sotto le quantità per categoria e l'elenco dei destinatari nella vista Permille e costi](/img/konfiguration-billing/16.png)

</div>

### Salvare una vista come PDF

Entrambe le viste possono essere selezionate con il mouse e stampate con **Ctrl + P** (su Mac **Cmd + P**). Nella finestra di stampa, sotto le impostazioni aggiuntive, scegli **Solo selezione**: in questo modo nel PDF finisce esattamente l'area selezionata e non l'intera pagina.
