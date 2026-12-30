---
title: 'Contatori virtuali'
slug: '/konfiguration/virtuelle-zaehler'
description: 'Con i contatori virtuali è possibile eseguire operazioni matematiche su più contatori fisici.'
sidebar_label: 'Contatori virtuali'
---
<Menueweg>Setup → Contatori virtuali</Menueweg>

Con i contatori virtuali è possibile eseguire operazioni matematiche su più contatori fisici. Nella maggior parte dei casi vengono utilizzati in combinazione con smart-me Billing.

## Requisiti

Ti occorrono licenze Professional sia per i contatori reali a partire dai quali crei il contatore virtuale, sia per il contatore virtuale stesso.

## Scopo d'impiego

Per la tariffa solare vRCP nel [Billing](/konfiguration/billing) non ti serve un contatore virtuale del consumo totale. Sono sufficienti il contatore di bilancio e il contatore di produzione.

Nel Billing ti serve un contatore virtuale nei seguenti casi:

- Più impianti solari o più allacciamenti domestici di un immobile vengono misurati separatamente: calcola la somma.

- Utilizzi la tariffa solare (legacy) o la tariffa batteria (legacy): calcola la somma di tutti i consumatori (consumo totale).


Visualizzazioni

- Se in un immobile non è stato installato il contatore di bilancio, per singole [visualizzazioni](/konfiguration/visualisierung) può essere necessario calcolare il consumo totale.

- Se in un immobile sono presenti impianti solari misurati separatamente e si desidera una visualizzazione con il solare.


### Limitazione

Nel Billing i contatori virtuali non possono essere assegnati a un'unità di conteggio.

- I contatori virtuali possono essere utilizzati per le strutture tariffarie virtuali nel Billing, ma non è consentito effettuare conteggi con contatori calcolati virtualmente. Per questo motivo, nel Billing non viene proposta la scelta di un contatore virtuale.


## Creare un contatore virtuale

Per creare un contatore virtuale, procedi come segue:

- Accedi al [sito web](https://web.smart-me.com/login/) di smart-me.

- Fai clic su Setup (Konfiguration)

- Seleziona Contatori virtuali (Virtuelle Zähler)

- Fai clic su Aggiungi (Hinzufügen)

- Inserisci un nome per il contatore virtuale.

- Con un clic nel campo di testo della formula vengono visualizzati tutti i contatori disponibili.

- Successivamente occorre inserire un operatore e confermarlo con Invio (ad es. "+")

- Aggiungi tutti i contatori desiderati e completali con un operatore corrispondente.


Nota: se il contatore virtuale viene creato come contatore del consumo totale per il Billing, consigliamo di assegnare il nome Consumo totale (Gesamtverbrauch).

![Contatori virtuali – Figura 1](/img/konfiguration-virtuelle-zaehler/01.png)

### Operatori supportati

- () Parentesi

- + Più

- − Meno

- \* Moltiplicazione

- / Divisione

- abs() Valore assoluto


## Creare un contatore del consumo totale per la tariffa solare e la tariffa batteria

La funzione Somma tutti i contatori di elettricità (Summiere alle Stromzähler) è utile in un ambiente con molti contatori. Consente di calcolare la somma di tutti i contatori.

- Inserisci un nome per il contatore virtuale.

- In Formula (Formel) seleziona a destra la freccia verso il basso.

- Seleziona Somma tutti i contatori di elettricità (Summieren alle Stromzähler).

- Se alcuni contatori (ad es. solare o bilancio) non sono necessari, devono essere rimossi. Occorre rimuovere i contatori e i relativi "+".


![Contatori virtuali – Figura 2](/img/konfiguration-virtuelle-zaehler/02.png)

### Aggiungere i contatori corretti al consumo totale virtuale

Questo riguarda solo la tariffa solare (legacy) e la tariffa batteria (legacy).

- Occorre assicurarsi che la somma dei contatori copra esattamente il 100% delle potenze prelevate.

- Per gli apparecchi in serie sono rilevanti solo quelli più vicini alla sottodistribuzione o all'allacciamento domestico. (Esempio: mobilità elettrica)
    Se si fa riferimento alla partenza, occorre assicurarsi che le stazioni di ricarica situate a valle vengano rimosse dalla somma.


![Contatori virtuali – Figura 3](/img/konfiguration-virtuelle-zaehler/03.png)
