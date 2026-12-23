---
title: 'Sistema smart-me e Pico'
slug: '/planung/elektromobilitaet/smart-me-zev-und-pico'
description: 'Mobilità elettrica nel RCP smart-me con l''hardware di ricarica Pico'
sidebar_label: 'Sistema smart-me e Pico'
---
Mobilità elettrica nel RCP / elettricità per gli inquilini smart-me con l'hardware di ricarica Pico

### Schema di principio di un complesso edilizio in RCP / elettricità per gli inquilini

<div className="bild--voll">

![RCP smart-me e Pico – Figura 1](/img/planung-elektromobilitaet-smart-me-zev-und-pico/01_IT.png)

</div>

### Descrizione della soluzione di gestione del carico nello schema di misura di un oggetto RCP / elettricità per gli inquilini

La gestione del carico della stazione di ricarica Pico si basa sull'hardware dei contatori smart-me. Questo hardware può essere utilizzato direttamente come punto di riferimento.

Se è già presente un'installazione con contatori di terzi, la gestione del carico per i Pico può essere realizzata anche tramite un software di terzi, al posto della gestione del carico multilivello smart-me.
Ulteriori informazioni in merito sono disponibili qui sotto alla voce "Informazioni avanzate".

Vantaggi della gestione del carico smart-me:

- Nessun hardware di misura supplementare necessario

- Stesso produttore per l'hardware di misura e la stazione di ricarica: massima compatibilità e affidabilità

- Gestione del carico multilivello a controllo dinamico: perdite di potenza minime ed elevata disponibilità

- Distacco del carico dell'intero impianto a controllo centralizzato

- Funzione di ottimizzazione solare a livello di areale o di edificio

- Prioritizzazione dei gruppi di ricarica e riduzione passiva dei picchi di carico


Punti hardware necessari dal punto di vista funzionale per la gestione complessiva del carico nel RCP / elettricità per gli inquilini con hardware smart-me (frecce rosse):

- 2x contatori dell'edificio ([Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) o [Nimbus 100A](/produkte/nimbus-100a))
    \- Punto di ottimizzazione solare, necessario per la ripartizione della capacità all'interno dell'areale.

- Opzionale ma consigliato: 2x contatori per la mobilità elettrica ([Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) o [Nimbus 100A](/produkte/nimbus-100a))
    \- Riferimento quando più gruppi di ricarica sono collegati a una stessa partenza e si dividono la capacità.
    \- Misura per il conteggio delle perdite e dell'energia di standby
    \- È possibile considerare anche altri consumatori che non sono stazioni di ricarica Pico, ad es. illuminazione del garage, prese, ecc.

- Opzionale ma espressamente consigliato: 1x contatore dell'areale ([Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) o [Nimbus 100A](/produkte/nimbus-100a))
    \- Se già presente nel RCP, questo punto può essere considerato. Se il contatore dell'areale manca, può essere rappresentato virtualmente.

Nota: per il distacco del carico a controllo centralizzato è necessario almeno un Telstar 80A o un Telstar CT, perché il Nimbus 100A non dispone di un ingresso digitale. [Ulteriori informazioni](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren#configurazione-del-distacco-del-carico)


### Informazioni avanzate sulla gestione del carico della stazione di ricarica Pico

[Descrizione del funzionamento della gestione del carico Pico](/produkte/pico-ladestation/pico-lastmanagement)

[Software di gestione del carico di terzi compatibili](/drittsysteme)

[Pico: pianificazione generale dell'installazione, partenze e protezioni.](/produkte/pico-ladestation/installationsplanung)

### Conteggio della mobilità elettrica nel RCP / elettricità per gli inquilini

Il conteggio può avvenire in diversi modi, ciascuno con i propri vantaggi e svantaggi specifici:

- Conteggio con sistema a tariffa unica o a più tariffe nel RCP con [smart-me Billing](https://web.smart-me.com/energiekostenabrechnung/), separatamente o insieme al consumo dell'appartamento.

- Conteggio con sistema a tariffa unica tramite il metodo post-payment e il [backend eCarUp](https://web.ecarup.com/referenzen/).

- Conteggio a tariffa unica tramite addebito su carta di credito altamente automatizzato con il [backend eCarUp](https://web.ecarup.com/referenzen/).
