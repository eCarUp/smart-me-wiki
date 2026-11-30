---
title: 'Reduxi'
slug: '/drittsysteme/reduxi'
description: 'Il sistema di gestione dell''energia basato sull''IA Reduxi legge i contatori e le stazioni di ricarica smart-me direttamente tramite Modbus TCP.'
sidebar_label: 'Reduxi'
---
<div className="row">
<div className="col col--7">

Il sistema di gestione dell'energia basato sull'IA Reduxi legge i contatori e le stazioni di ricarica smart-me direttamente tramite Modbus TCP.

Reduxi è un'azienda europea di tecnologie energetiche con sede a Vienna e sviluppo in Slovenia, con ulteriori filiali in Svezia e Germania. Il Reduxi Controller gestisce in modo coordinato impianti fotovoltaici, sistemi di accumulo a batteria, pompe di calore e stazioni di ricarica; la Reduxi App mostra i valori in tempo reale. Con un sovrapprezzo, l'AI Energy Manager assume la gestione basandosi su previsioni di consumo anziché su regole fisse. Secondo le indicazioni dell'azienda, Reduxi è in uso in oltre 20 Paesi europei e supporta oltre 2500 tipi di dispositivi.

</div>
<div className="col col--5 bild--mitte">

![Logo di Reduxi: un fulmine turchese accanto alla scritta reduxi](/img/drittsysteme-reduxi/logo.png)

</div>
</div>

**Gruppo target:**

- Casa unifamiliare

- Casa plurifamiliare

- Commercio e industria


**Tipo di connessione:**

Integrazione diretta tramite Modbus TCP per la comunicazione locale.


**Requisito:**

- Abbonamento smart-me Professional. [Per saperne di più](/planung/cloud-lizenzen)

## Dispositivi integrati

Questi dispositivi sono disponibili in Reduxi come integrazione standard tramite Modbus TCP:

- [Contatore trifase smart-me Telstar](/produkte/telstar-80a)

- [Contatore trifase Telstar CT](/produkte/telstar-ct)

- [Stazione di ricarica Pico](/produkte/pico-ladestation)

## Guida rapida

1.  [Attivare Modbus TCP sul dispositivo smart-me](/schnittstellen/modbus-tcp#attivare-modbus-tcp).

2.  Annotare l'indirizzo IP o il nome host del dispositivo. Entrambi si trovano nel portale in **Dispositivo → Configurazione → Impostazioni avanzate** (Gerät → Konfiguration → Erweiterte Einstellungen). Come determinare l'indirizzo in altro modo è descritto in [Individuare l'indirizzo del dispositivo](/schnittstellen/modbus-tcp#determinare-lindirizzo-del-dispositivo).

3.  In Reduxi, durante la creazione del dispositivo, cercare il produttore **smart-me** e selezionare il modello corrispondente.

4.  Inserire l'indirizzo IP o il nome host e salvare.

Per la Pico valgono alcune limitazioni nella gestione del carico: tramite Modbus TCP è raggiungibile solo un dispositivo singolo o il master di un gruppo. I dettagli sono riportati in [Particolarità di Pico e Modbus TCP](/schnittstellen/modbus-tcp#aspetti-specifici-di-pico-e-modbus-tcp).

## Contatto

<Kacheln min="20rem">

<Kachel titel="Reduxi FlexCo">

Produttore del Reduxi Controller e della piattaforma.

Europaplatz 2, A-1150 Wien

+43 676 3246681 · [info@reduxi.eu](mailto:info@reduxi.eu) · [www.reduxi.eu](https://www.reduxi.eu/du/)

</Kachel>

<Kachel titel="Bezugsquelle">

Reduxi vende tramite distributori. Per la Svizzera al momento non ne è elencato nessuno — le richieste vanno inoltrate direttamente a Reduxi.

[Panoramica dei distributori](https://www.reduxi.eu/du/wo-zu-kaufen/)

</Kachel>

</Kacheln>
