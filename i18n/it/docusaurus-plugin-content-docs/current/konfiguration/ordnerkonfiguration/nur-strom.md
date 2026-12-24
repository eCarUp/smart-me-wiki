---
title: 'Proprietà solo con elettricità'
slug: '/konfiguration/ordnerkonfiguration/nur-strom'
description: 'Solo elettricità con o senza mobilità elettrica in edifici singoli o complessi residenziali'
sidebar_label: 'Proprietà solo con elettricità'
naechste_schritte: [konfiguration/wenndann-aktionen/alarme]
---
<Menueweg>Setup → Contatori e cartelle</Menueweg>

### Solo elettricità con o senza mobilità elettrica in edifici singoli o complessi residenziali

Rilevante per i RCP (raggruppamento ai fini del consumo proprio) con contatori elettrici e, facoltativamente, stazioni di ricarica.

Struttura delle cartelle per lo smart-me Billing elettricità

Struttura delle cartelle: la struttura su due livelli è obbligatoria.

A questo livello viene impostato un conteggio, che comprende tutti gli appartamenti, i locali e i posteggi come cartelle subordinate e i relativi contatori elettrici.

- 1 cartella per la proprietà (ad es. Altgasse ZEV)

    - 1 sottocartella per ogni unità di conteggio, cioè per ogni appartamento o destinatario della fattura. La nostra proposta per la denominazione delle cartelle


Denominazione delle unità di conteggio (consigli):

- -   RCP con un edificio: denominazione dell'appartamento (ad es. WHG OG Links, WHG OG, rechts, ecc....)

    - RCP con più edifici:  denominazione della casa e denominazione dell'appartamento (ad es. Altgasse 13 WHG OG Links, Altgasse13 WHG OG, rechts, ecc....)


3a. Struttura di base

![Proprietà solo con elettricità – Figura 1](/img/konfiguration-ordnerkonfiguration-nur-strom/01.png)

### Assegnazione dei contatori

Assegna i contatori rilevanti ai nodi con la funzione drag and drop.

Informazioni importanti sull'assegnazione:

Elettricità / calore / acqua

Assegna i punti di misura direttamente alle unità di conteggio solo se il destinatario della fattura dovrà poi pagare il 100% del prelievo.

Se vuoi assegnare un contatore solo in parte a una singola unità di conteggio, sposta il contatore in un nodo all'interno del nodo "Contatori tecnici" ("Technische Zähler").

In seguito, nel Billing, un contatore di questo tipo può essere ripartito in percentuale.

Esempi:

- Contatore delle parti comuni

- Contatore di calore di un piano che serve 4 unità di conteggio


Stazioni di ricarica con smart-me Pico / Zaptec / Easee

Non assegnare le stazioni di ricarica direttamente agli appartamenti: crea piuttosto un'unità di conteggio separata per la stazione di ricarica. In questo modo i cambi di inquilino si gestiscono più facilmente.

Stazioni di ricarica di altri produttori

Le stazioni di ricarica di altri produttori non vengono gestite né conteggiate direttamente in smart-me. In questo caso crea un nodo per la partenza della mobilità elettrica come unità di conteggio e assegna il contatore di partenza al nodo. Così ottieni il consumo complessivo di tutte le stazioni di ricarica.



3a. Struttura dettagliata con contatori

![Proprietà solo con elettricità – Figura 2](/img/konfiguration-ordnerkonfiguration-nur-strom/02.png)

### Infine, crea gli allarmi per un'interruzione della connessione.

In questo modo ti accorgi per tempo se un contatore smette di funzionare e riduci al minimo la lacuna nei dati di misura che ne deriva.
