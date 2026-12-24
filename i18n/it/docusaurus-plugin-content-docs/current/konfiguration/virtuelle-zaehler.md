---
title: 'Contatori virtuali'
slug: '/konfiguration/virtuelle-zaehler'
description: 'Con i contatori virtuali è possibile eseguire operazioni matematiche su più contatori fisici.'
sidebar_label: 'Contatori virtuali'
---
<Menueweg>Setup → Contatori virtuali</Menueweg>

Con i contatori virtuali è possibile eseguire operazioni matematiche su più contatori fisici. Nella maggior parte dei casi questa funzione viene utilizzata in combinazione con lo smart-me Billing.

## Requisiti

Ti servono licenze Professional sia per i contatori reali da cui crei il contatore virtuale, sia per il contatore virtuale stesso.

## Utilizzo

I contatori virtuali vengono utilizzati nel [Billing](/konfiguration/billing) per conteggiare la tariffa solare.

- Con essi si calcola la somma di tutti i consumatori (consumo totale nella tariffa solare).

- È possibile calcolare la somma di tutti gli impianti solari, se in una proprietà questi vengono misurati separatamente.


Visualizzazioni

- Se in una proprietà non è stato installato il contatore di bilancio, per alcune [visualizzazioni](/konfiguration/visualisierung) può essere necessario calcolare il consumo totale.

- Se in una proprietà sono presenti impianti solari misurati separatamente e si desidera una visualizzazione con il solare.


### Limitazione

Nel Billing i contatori virtuali non possono essere assegnati a un'unità di conteggio.

- I contatori virtuali possono essere utilizzati per le strutture tariffarie virtuali nel Billing, ma non è consentito effettuare il conteggio con contatori calcolati virtualmente. Per questo motivo, nel Billing non viene proposta la selezione di un contatore virtuale.


## Creare un contatore virtuale

Per creare un contatore virtuale, procedi come segue:

- Accedi al [sito web](https://web.smart-me.com/login/) di smart-me.

- Clicca su Setup (Konfiguration)

- Seleziona Contatori virtuali (Virtuelle Zähler)

- Clicca su Aggiungi (Hinzufügen)

- Inserisci un nome per il contatore virtuale.

- Con un clic nel campo di testo della formula vengono visualizzati tutti i contatori disponibili.

- Successivamente occorre inserire un operatore e confermarlo con Invio (ad es. "+")

- Aggiungi tutti i contatori desiderati e completali con l'operatore corrispondente.


Nota: se il contatore virtuale viene creato come contatore del consumo totale per il Billing, consigliamo di assegnargli il nome Consumo totale (Gesamtverbrauch).

![Contatori virtuali – Figura 1](/img/konfiguration-virtuelle-zaehler/01.png)

### Operatori supportati

- () Parentesi

- + Più

- − Meno

- \* Moltiplicazione

- / Divisione

- abs() Valore assoluto


## Creare il contatore del consumo totale per la tariffa solare e la tariffa batteria

La funzione Somma tutti i contatori elettrici (Summiere alle Stromzähler) è utile quando si ha un ambiente con molti contatori. Con essa è possibile calcolare la somma di tutti i contatori.

- Inserisci un nome per il contatore virtuale.

- Alla voce Formula (Formel) seleziona la freccia verso il basso a destra.

- Seleziona Somma tutti i contatori elettrici (Summieren alle Stromzähler).

- Se alcuni contatori (ad es. solare o bilancio) non sono necessari, devono essere rimossi. Occorre rimuovere i contatori e i relativi "+".


![Contatori virtuali – Figura 2](/img/konfiguration-virtuelle-zaehler/02.png)

### Aggiungere i contatori corretti al consumo totale virtuale

- Occorre assicurarsi che la somma dei contatori copra esattamente il 100% delle potenze prelevate.

- Per i dispositivi in serie sono rilevanti solo quelli più vicini alla sottodistribuzione o all'allacciamento dell'edificio. (Esempio: mobilità elettrica)
    Occorre fare attenzione che, se si fa riferimento alla partenza, le stazioni di ricarica che si trovano a valle vengano rimosse dalla somma.


![Contatori virtuali – Figura 3](/img/konfiguration-virtuelle-zaehler/03.png)
