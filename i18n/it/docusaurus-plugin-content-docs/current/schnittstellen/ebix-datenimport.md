---
title: 'Importazione dati Ebix'
slug: '/schnittstellen/ebix-datenimport'
description: 'smart-me offre la possibilità di un''importazione automatica dei dati con il formato Ebix'
sidebar_label: 'Importazione dati Ebix'
---
smart-me offre la possibilità di un'importazione automatica dei dati con il formato Ebix

### Requisiti

Solo i partner Gold di smart-me possono utilizzare l'importazione automatica dei dati. Ulteriori informazioni su questo modello di licenza possono essere richieste al reparto vendite.

## Ebix (SDAT)

I file XML (Ebix) per lo scambio standardizzato di dati nel mercato dell'elettricità possono essere importati in smart-me.

### Schemi supportati

- ValidatedMeteredData\_1p1.xsd

- ValidatedMeteredData\_1p2.xsd

- ValidatedMeteredData\_1p3.xsd

- ValidatedMeteredData\_1p4.xsd

- ValidatedMeteredData\_1p5.xsd

- ValidatedMeteredData\_1p6.xsd

L'importazione funziona allo stesso modo se il fornitore di energia trasmette i file tramite Swisseldex, vedi [Importazione vRCP-Swisseldex (SDAT)](/schnittstellen/swisseldex-sdat-import).

### Contenuti supportati

Vengono importati esclusivamente i valori di misura (tipo di messaggio `ValidatedMeteredData`). Altri messaggi Ebix, ad esempio dati anagrafici, aggregati o richieste, non vengono elaborati.

| Caratteristica | Supportato |
| --- | --- |
| Tipo di punto di misura | Consumo, produzione, scambio (prelievo/immissione) |
| Energia attiva (EAN 8716867000030) | Prelievo (OBIS 1-1:1.29.0) o immissione (OBIS 1-1:2.29.0) |
| Energia reattiva (EAN 8716867000047, 8716867000139, 8716867000146) | Induttiva (OBIS 1-1:3.29.0) o capacitiva (OBIS 1-1:4.29.0), a seconda della direzione |
| Unità | kWh, MWh, GWh, kvarh |
| Risoluzione temporale | Secondi, minuti, giorni (abituale: 15 minuti) |

I valori di misura con altri prodotti energetici non vengono importati.

### Formato dei file

I file possono essere caricati come XML, come archivio ZIP (`.xml.zip`) o come file GZIP compresso in ZIP (`.xml.gz.zip`). I file CSV non possono essere importati. Richiedere al fornitore di energia file Ebix in formato XML.

### Caricamento dei dati

I file possono essere caricati sui server FTP di smart-me tramite FTP o tramite FTPS (TLS):

Server: ftp.smart-me.com

Percorso: /Ebix/

Nome utente: "E-mail di un sottoaccount del partner"

Password: "La password corrispondente"

La dimensione dei file per l'importazione è limitata a 50 megabyte.

### Assegnazione a un account utente

Non appena i file Ebix sono stati caricati sui server da un utente del partner, l'ID del punto di misura è visibile in "Setup->Partner->Importazione dati" (Konfiguration->Partner->Daten Import):

![Importazione dati Ebix – Figura 1](/img/schnittstellen-ebix-datenimport/01.jpg)

Il punto di misura può essere assegnato a un altro utente facendo clic su Modifica (editieren):

![Importazione dati Ebix – Figura 2](/img/schnittstellen-ebix-datenimport/02.jpg)
