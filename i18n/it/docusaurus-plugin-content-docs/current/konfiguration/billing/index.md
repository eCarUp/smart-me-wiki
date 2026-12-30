---
title: 'Conteggio dell''energia (Svizzera)'
slug: '/konfiguration/billing'
description: 'Per poter creare conteggi dei costi energetici ti serve un abbonamento smart-me Professional.'
sidebar_label: 'Fatturazione'
naechste_schritte: [konfiguration/billing/einstellungen]
vorheriger_schritt: konfiguration/wenndann-aktionen/alarme
---
<Menueweg>Fatturazione</Menueweg>

<Knopf href="/konfiguration/billing-deutschland">Al conteggio per la Germania</Knopf>

### Requisito

Per poter creare conteggi dei costi energetici ti serve un abbonamento smart-me Professional. 

## Configurare il conteggio passo dopo passo

**Suggerimento:** l'Assistente di configurazione (Einrichtungsassistent) ti guida attraverso la configurazione. Lo trovi nell'[AppLAB](/konfiguration/applab) sotto «Configurazione Billing» (Billing-Konfiguration).

Con questa guida passo dopo passo desideriamo aiutarti a configurare il tuo Billing. Tieni presente che si tratta solo di un esempio a cui puoi fare riferimento. A seconda della struttura del tuo immobile ci saranno differenze rispetto al nostro esempio. 

Ogni passo ha la propria pagina. Puoi seguirle nell'ordine – in fondo a ogni pagina è indicato come proseguire – oppure passare da qui direttamente al punto in cui ti trovi.

<Ablauf land="ch" bis="konfiguration/billing/rechnung-erstellen" />

## Strumenti

[Calcolatore della tariffa elettrica smart-me](/konfiguration/billing/stromtarife-definieren/stromtarif-rechner)

## Webinar smart-me Billing dalla A alla Z

Nel nostro webinar viene spiegato passo dopo passo come creare conteggi dei costi energetici con lo strumento Billing:

<div className="row">
<div className="col col--6">

<Video src="0AvKOogoW5Q" title="Video YouTube, smart-me Billing per utenti avanzati" />

</div>
<div className="col col--6">

<Video src="mK1HYLRtBUI" title="Video YouTube, smart-me Billing - modificare tariffe virtuali, potenza di picco e noleggio del contatore" />

Contenuto del video

- Configurazione da ore di punta e ore fuori punta a tariffa unica

- Adeguamento dei prezzi delle tariffe virtuali

- Potenza di picco

- Noleggio del contatore

</div>
</div>

## Esempi di fatture smart-me Billing

<div className="row">
<div className="col col--6 bild--mitte">

<Embed src="https://drive.google.com/file/d/1vVJ5y0_sV8l2NgH8Pf-gJCn36MmDXWfe/preview" height="340px" title="Drive, esempio di conteggio dei costi energetici.pdf" />

[Esempio: conteggio dell'elettricità (.pdf)](https://drive.google.com/file/d/1vVJ5y0_sV8l2NgH8Pf-gJCn36MmDXWfe/view?usp=sharing)

</div>
<div className="col col--6 bild--mitte">

<Embed src="https://drive.google.com/file/d/1-YR543M1bawFrKgrj-MsQR5Es_wKFzRu/preview" height="340px" title="Drive, esempio di fattura CISE spese di riscaldamento.pdf" />

[Esempio: conteggio CISE (.pdf)](https://drive.google.com/file/d/1-YR543M1bawFrKgrj-MsQR5Es_wKFzRu/view?usp=sharing)

</div>
</div>

## Indicazioni utili sui dati tariffari

### Visualizzazione

<div className="row">
<div className="col col--7">

Nella vista standard della cartella dell'unità di conteggio (ad es. un appartamento) viene ora visualizzato un nuovo riquadro. Questo indica le letture del contatore per le tariffe virtuali. Cliccando su questo riquadro viene visualizzato il profilo di carico per le tariffe virtuali. 

</div>
<div className="col col--5 bild--mitte">

![Billing: conteggio dell'energia – Figura 12](/img/konfiguration-billing/12.jpg)

</div>
</div>

### Come viene ripartita l'energia solare

Per la tariffa solare vRCP (Solartarif vZEV) la piattaforma smart-me utilizza il contatore di produzione (contatore FV) e il contatore di bilancio sull'allacciamento domestico. Da questi calcola il consumo e la quota percentuale di energia solare.

Un contatore virtuale del consumo totale ti serve ormai solo per la tariffa solare (legacy) (Solartarif (legacy)) e la tariffa batteria (legacy) (Batterietarif (legacy)).

Ogni contatore elettrico (inquilino) ha quindi diritto alla stessa quota di energia solare ogni 15 minuti, ad es. il 40% del proprio consumo in kWh. Non è possibile dare la precedenza a singoli partecipanti, ad es. alla casa con l'impianto solare.

Esempio di ripartizione dell'energia solare

- Consumo totale 10kWh

- Energia solare 6kWh (60% solare / 40% rete)

- Inquilino 1 consumo 6kWh (3,6kWh solare / 2,4kWh rete)

- Inquilino 2 consumo 4kWh (2,4kWh solare / 1,6 kWh rete)

La precisione può essere migliorata configurando il contatore di bilancio per la tariffa solare.

<div className="bild--voll">

![Billing: conteggio dell'energia – Figura 13](/img/konfiguration-billing/13.png)

</div>
