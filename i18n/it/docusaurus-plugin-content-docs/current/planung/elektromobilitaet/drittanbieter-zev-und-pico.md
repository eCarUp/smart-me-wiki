---
title: 'Sistema di terzi e Pico'
slug: '/planung/elektromobilitaet/drittanbieter-zev-und-pico'
description: 'Mobilità elettrica con la stazione di ricarica smart-me Pico senza RCP smart-me'
sidebar_label: 'Sistema di terzi e Pico'
---
Mobilità elettrica con la stazione di ricarica smart-me Pico senza RCP (raggruppamento ai fini del consumo proprio) smart-me / elettricità per gli inquilini

### Schema di principio di un complesso edilizio senza RCP smart-me / elettricità per gli inquilini

![RCP di terzi e Pico – Figura 1](/img/planung-elektromobilitaet-drittanbieter-zev-und-pico/01_IT.png)

### Descrizione della soluzione di gestione del carico nello schema di misura senza RCP / elettricità per gli inquilini o con fornitore terzo

La gestione del carico della stazione di ricarica Pico si basa sull'hardware dei contatori smart-me. Questo hardware può essere utilizzato direttamente come punto di riferimento.

Se è già presente un'installazione con contatori di terzi, la gestione del carico per i Pico può essere realizzata anche tramite un software di terzi, al posto della gestione del carico multilivello smart-me.
Ulteriori informazioni al riguardo sono disponibili qui sotto "Informazioni avanzate".

Vantaggi della gestione del carico smart-me:

- Stesso produttore per l'hardware di misura e la stazione di ricarica: compatibilità e affidabilità ottimali

- Gestione del carico a più livelli con controllo dinamico: perdite di potenza minime ed elevata disponibilità

- Distacco del carico dell'intero impianto con controllo centralizzato

- Funzione di ottimizzazione solare a livello di areale o di edificio

- Assegnazione di priorità ai gruppi di ricarica e riduzione passiva dei picchi di carico


Punti hardware necessari dal punto di vista funzionale per la gestione del carico complessiva con hardware smart-me (frecce rosse):

- 2x contatori dell'edificio ([Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) o [Nimbus 100A](/produkte/nimbus-100a))
    \- Punto di ottimizzazione solare, necessario per la ripartizione della capacità all'interno dell'areale.

- Opzionale: 2x contatori per la mobilità elettrica ([Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) o [Nimbus 100A](/produkte/nimbus-100a))
    \- Riferimento, se più gruppi di ricarica sono collegati a una stessa partenza e si dividono la capacità.
    \- Misura per il conteggio delle perdite e dell'energia in standby
    \- È possibile considerare anche altri consumatori che non sono stazioni di ricarica Pico, ad es. l'illuminazione del garage

- Opzionale, se tutti gli edifici sono misurati: 1x contatore dell'areale ([Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) o [Nimbus 100A](/produkte/nimbus-100a))
    \- Questo punto può essere creato virtualmente a partire dai due contatori degli edifici. Il presupposto è che il 100% dei carichi nell'areale sia misurato dai contatori degli edifici.

Nota: per il distacco del carico con controllo centralizzato è necessario almeno un Telstar 80A o un Telstar CT, perché il Nimbus 100A non dispone di un ingresso digitale. [Per saperne di più](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren#configurazione-del-distacco-del-carico)


### Informazioni avanzate sulla gestione del carico della stazione di ricarica Pico

[Descrizione del funzionamento della gestione del carico smart-me Pico](/produkte/pico-ladestation/pico-lastmanagement)

[Software di gestione del carico di terzi compatibili](/drittsysteme)

### Conteggio della mobilità elettrica senza RCP / elettricità per gli inquilini

Il conteggio può essere effettuato in diversi modi, ciascuno con i propri vantaggi e svantaggi specifici:

- Conteggio con sistema a tariffa unica o a più tariffe nell'RCP con [smart-me Billing](https://web.smart-me.com/energiekostenabrechnung/).

- Conteggio con sistema a tariffa unica tramite il metodo Post-Payment e l'[eCarUp Backend](https://web.ecarup.com/referenzen/).

- Conteggio a tariffa unica tramite conteggio con carta di credito altamente automatizzato e l'[eCarUp Backend](https://web.ecarup.com/referenzen/).
