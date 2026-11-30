---
title: 'Emettere una fattura'
slug: '/konfiguration/billing-deutschland/rechnung-erstellen'
description: 'Creare una fattura di prova e le fatture reali per l''elettricità per gli inquilini – l''ultimo passo della configurazione.'
sidebar_label: 'Emettere una fattura'
naechste_schritte: [konfiguration/benutzerkonfiguration]
vorheriger_schritt: konfiguration/billing-deutschland/sonstige-kosten
---
<Menueweg>Fatturazione → Emettere una fattura</Menueweg>

<div className="row">
<div className="col col--5">

Quando il riquadro blu delle tariffe virtuali si trova sulla data odierna, è possibile creare una fattura di prova.

- Inserisci la data

- Crea l'anteprima della fattura (Rechnungsvorschau erstellen)

Se l'anteprima ti soddisfa, puoi tornare indietro e creare le fatture reali.

Congratulazioni, ce l'hai fatta! Quando generi fatture nello strumento smart-me Billing, ottieni un documento di fattura con tutte le indicazioni necessarie e le rappresentazioni grafiche.

In questa pagina trovi una descrizione dei messaggi di errore più frequenti e le possibili soluzioni: [Messaggi di errore del Billing](/stoerungsbehebung/billing-fehlermeldungen)

</div>
<div className="col col--7 bild--mitte">

![Finestra di dialogo „Emettere una fattura" con periodo di conteggio, numero di fattura e i pulsanti Anteprima fattura, Emettere una fattura ed Esporta](/img/konfiguration-billing/14_IT.png)

</div>
</div>

## Leggere la panoramica delle fatture

In alto, l'anteprima della fattura mostra tre indicatori: il numero di fatture dei destinatari, il consumo di elettricità di tutti i destinatari e il totale previsto, suddiviso in importo netto e IVA.

Sotto sono elencati i ricavi, separati per provenienza:

- **Elettricità di rete (inclusa prestazione aggiuntiva) (Netzstrom (einschliesslich Zusatzleistung))** — quantità, prezzo medio e ricavo per ogni tariffa, ad esempio ore di punta e ore fuori punta

- **Tariffe di picco (Spitzenlasttarife)** — per ogni mese di conteggio il picco di rete misurato, il prezzo per kW e i costi che ne derivano per l'immobile

- **Elettricità locale (Lokaler Strom)** — la quantità proveniente dalla produzione propria, ad esempio tramite la tariffa solare

- **Ulteriori costi (Weitere Kosten)** — quanto registrato in [Altri costi](/konfiguration/billing-deutschland/sonstige-kosten), ad esempio una tassa di base o un contributo di allacciamento alla rete

<div className="bild--voll">

![Panoramica delle fatture Elettricità: in alto gli indicatori relativi a fatture dei destinatari, consumo di elettricità e totale previsto, sotto le sezioni Elettricità di rete, Tariffe di picco, Elettricità locale e Ulteriori costi con i rispettivi subtotali](/img/konfiguration-billing/15.png)

</div>

I quattro subtotali sommati danno l'importo netto del totale previsto.

## Verificare rispetto alla fattura del fornitore di energia

Per una verifica rapida, somma queste tre voci:

**Elettricità di rete + Tariffe di picco + Ulteriori costi**

La somma deve coprire le fatture del fornitore di energia per lo stesso periodo. Se non è così, manca qualcosa nella configurazione — di solito una tariffa impostata troppo bassa o una tassa non ancora registrata in Altri costi.

L'elettricità locale volutamente non rientra in questo calcolo. Questa energia proviene dalla produzione propria e non compare in nessuna fattura del fornitore di energia.
