---
title: 'Creare una fattura'
slug: '/konfiguration/billing-deutschland/rechnung-erstellen'
description: 'Creare una fattura di prova e le fatture effettive per l''elettricità per gli inquilini – l''ultimo passo della configurazione.'
sidebar_label: 'Creare una fattura'
naechste_schritte: [konfiguration/benutzerkonfiguration]
vorheriger_schritt: konfiguration/billing-deutschland/sonstige-kosten
---
<Menueweg>Fatturazione → Nuova fattura</Menueweg>

<div className="row">
<div className="col col--5">

Quando il riquadro blu nelle tariffe virtuali si trova sulla data odierna, è possibile creare una fattura di prova.

- Inserisci la data

- Crea l'anteprima della fattura (Rechnungsvorschau)

Se sei soddisfatto dell'anteprima, puoi tornare indietro e creare le fatture effettive.

Congratulazioni, ce l'hai fatta! Quando generi fatture nello smart-me Billing Tool, ottieni un documento di fattura con tutte le informazioni necessarie e le rappresentazioni grafiche.

In questa pagina trovi una descrizione dei messaggi di errore più frequenti e delle possibili soluzioni: [Messaggi di errore di Billing](/stoerungsbehebung/billing-fehlermeldungen)

</div>
<div className="col col--7 bild--mitte">

![Finestra di dialogo «Crea fattura» (Rechnung erstellen) con periodo di conteggio, numero di fattura e i pulsanti Anteprima fattura (Rechnungsvorschau), Crea fattura (Rechnung erstellen) ed Esporta (Exportieren)](/img/konfiguration-billing/14_IT.png)

</div>
</div>

## Leggere il riepilogo delle fatture

L'anteprima della fattura mostra in alto tre indicatori: il numero di fatture dei destinatari, il consumo di elettricità di tutti i destinatari e l'importo totale previsto, suddiviso in netto e IVA.

Sotto sono riportati i ricavi suddivisi per provenienza:

- **Elettricità di rete (incluse prestazioni aggiuntive) (Netzstrom (einschliesslich Zusatzleistung))** — quantità, prezzo medio e ricavo per tariffa, ad esempio ore di punta e ore fuori punta

- **Tariffe di picco (Spitzenlasttarife)** — per ogni mese di conteggio il picco di rete misurato, il prezzo per kW e i costi che ne derivano per la proprietà

- **Elettricità locale (Lokaler Strom)** — la quantità proveniente dalla produzione propria, ad esempio tramite la tariffa solare

- **Altri costi (Weitere Kosten)** — quanto registrato in [Altri costi (Sonstige Kosten)](/konfiguration/billing-deutschland/sonstige-kosten), ad esempio una tassa di base o una tassa di allacciamento alla rete

<div className="bild--voll">

![Riepilogo delle fatture Elettricità: in alto gli indicatori relativi a fatture dei destinatari, consumo di elettricità e importo totale previsto, sotto le sezioni Elettricità di rete, Tariffe di picco, Elettricità locale e Altri costi con i rispettivi subtotali](/img/konfiguration-billing/15.png)

</div>

I quattro subtotali, sommati, danno l'importo netto dell'importo totale previsto.

## Verificare con la fattura del fornitore di energia

Per una verifica rapida, somma queste tre voci:

**Elettricità di rete + Tariffe di picco + Altri costi**

La somma deve coprire le fatture del fornitore di energia per lo stesso periodo. Se non è così, manca qualcosa nella configurazione — di solito una tariffa impostata troppo bassa o una tassa non ancora registrata in Altri costi (Sonstige Kosten).

L'elettricità locale volutamente non rientra in questo calcolo. Questa energia proviene dalla produzione propria e non compare in nessuna fattura del fornitore di energia.
