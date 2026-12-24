---
title: 'Importazione / esportazione file DTA-VHKA (Beta)'
slug: '/schnittstellen/dta-vhka-files'
description: 'Descrizione generale dell''interfaccia'
sidebar_label: 'File DTA-VHKA'
---
<Menueweg>Fatturazione → Fatture → Esporta</Menueweg>

## Descrizione generale dell'interfaccia

DTA-VHKA (Daten Träger Austausch der verbrauchsabhängigen Heiz- und Warmwasserkostenabrechnung, ovvero scambio di supporti dati per il conteggio dei costi di riscaldamento e di acqua calda sanitaria in base al consumo) è il nome dell'interfaccia per lo scambio elettronico di dati legati al consumo tra le società di conteggio e gli amministratori immobiliari.

Un'interfaccia uniforme a livello svizzero per l'importazione dei dati di consumo nei software di amministrazione garantisce efficienza e flessibilità.
In questo modo le amministrazioni immobiliari possono collaborare con tutte le società di lettura, indipendentemente dal software che utilizzano.

## Indicazioni operative relative ai file VHKA

- L'elenco degli inquilini viene gestito nel software immobiliare. Nel portale smart-me, sotto "Destinatari della fattura" ("Rechnungsempfänger"), i contratti e gli sfitti vengono ripresi automaticamente.

- L'elenco degli inquilini nel software immobiliare deve essere completo; gli sfitti devono obbligatoriamente essere trasmessi.


## Descrizione del processo di importazione ed esportazione DTA-VHKA

1.  Esportare dal software immobiliare il file di richiesta VHKA per la proprietà.
    Il file viene creato sulla base di un periodo di conteggio (data di inizio, data di fine) di una proprietà.
    Questo file contiene quindi una richiesta per ogni inquilino della proprietà all'interno di questo periodo per ogni unità di conteggio esistente per:


- Il consumo dell'unità di contatore in kWh o m3

- Il valore in per mille della somma dei costi ripartiti
    (il CISE (Conteggio individuale delle spese dell'energia e dell'acqua) deve essere configurato in smart-me)

- Il valore in per mille per i costi di base e i costi variabili
    (il CISE deve essere configurato in smart-me)

- Il prezzo in una valuta dei costi maturati come somma oppure suddiviso in costi di base e costi variabili.
    (il CISE deve essere configurato in smart-me)


2.  Le unità di conteggio e i relativi centri di costo devono poter essere allineati in entrambi i software. Ciò avviene tramite le chiavi esterne in smart-me.

3.  Il file di richiesta VHKA esportato può quindi essere caricato nello smart-me Billing.

4.  Lo smart-me Billing calcola i consumi delle singole unità di conteggio per tipo di energia e compila il file caricato con i dati.

5.  Il file completato con i dati viene nuovamente esportato.

6.  Il file VHKA completato può ora essere ricaricato nel software immobiliare.


![Importazione / esportazione file DTA-VHKA (Beta) – Figura 1](/img/schnittstellen-dta-vhka-files/01.png)

## Formati attualmente supportati

- XML (standard DTA-VHKA)


### Caricare e scaricare il file

![Importazione / esportazione file DTA-VHKA (Beta) – Figura 2](/img/schnittstellen-dta-vhka-files/02.png)

![Importazione / esportazione file DTA-VHKA (Beta) – Figura 3](/img/schnittstellen-dta-vhka-files/03.png)

1.  Nel Billing, vai su "Fatture" ("Rechnungen") e poi nella sezione "Esporta" ("Exportieren")


2\. Seleziona il tipo di esportazione e carica il file tramite "Esporta" ("Exportieren").

3\. Scarica il file completato sul tuo computer tramite "Scarica" ("Herunterladen").

## Collegamento dei centri di costo con le tariffe energetiche e le unità abitative smart-me

Affinché il collegamento tra il software di amministrazione e la proprietà smart-me funzioni, è necessario creare centri di costo e unità abitative corrispondenti in entrambi i sistemi.

Questi vengono a loro volta collegati una sola volta, tramite i numeri ID del file d'incarico, alle tariffe e alle unità abitative in smart-me.

In linea di principio, la panoramica seguente vale per tutti i sistemi di amministrazione immobiliare.

### Centri di costo e collegamenti alle tariffe quando un centro di costo corrisponde a un sistema tariffario

Centri di costo per calore, freddo, acqua calda sanitaria e acqua fredda

![Importazione / esportazione file DTA-VHKA (Beta) – Figura 4](/img/schnittstellen-dta-vhka-files/04.png)

Centri di costo per l'elettricità

![Importazione / esportazione file DTA-VHKA (Beta) – Figura 5](/img/schnittstellen-dta-vhka-files/05.png)

### Centri di costo e collegamenti alle tariffe quando un centro di costo combina più tariffe

Centri di costo per calore, freddo, acqua calda sanitaria e acqua fredda in caso di combinazione

Combinazioni:

- Calore e acqua calda sanitaria

- Calore + acqua calda sanitaria + freddo


![Importazione / esportazione file DTA-VHKA (Beta) – Figura 6](/img/schnittstellen-dta-vhka-files/06.png)

Centri di costo per elettricità combinata

Combinazioni più frequenti:

- Centro di costo elettricità di rete: tariffe HT e NT + elettricità di picco

- Centro di costo elettricità locale: tariffe elettricità solare HT + elettricità solare NT 


![Importazione / esportazione file DTA-VHKA (Beta) – Figura 7](/img/schnittstellen-dta-vhka-files/07.png)

### Collegare i centri di costo alle tariffe energetiche (definire la chiave VKA)

Le chiavi esterne sono necessarie per allineare le unità di conteggio e i centri di costo del file di richiesta con le tariffe e le unità di conteggio della piattaforma smart-me. 

Nota:
Finché non intervengono modifiche sul lato del software immobiliare (locali o centri di costo aggiuntivi), le chiavi esterne sono statiche e non devono essere rinnovate ogni volta.

![Importazione / esportazione file DTA-VHKA (Beta) – Figura 8](/img/schnittstellen-dta-vhka-files/08.png)

Affinché i centri di costo nel file d'incarico VHKA possano essere assegnati in modo univoco, per ogni vettore energetico richiesto deve essere definita e collegata una tariffa corrispondente nel portale smart-me.

Il collegamento avviene tramite la rispettiva chiave esterna della tariffa creata.

Se più tariffe vengono collegate allo stesso centro di costo, più tariffe ricevono semplicemente lo stesso ID del centro di costo.

Singolo:
Centro di costo elettricità di rete (ID= 6) --> Tariffa unica rete ( chiave esterna = 6)

Combinato:
Centro di costo elettricità di rete (ID= 6) \-->  Ore di punta ( chiave esterna = 6) e ore fuori punta (chiave esterna = 6)

Nota: 

- Se le tariffe elettriche vengono trasmesse in forma combinata, in smart-me devono essere inseriti i prezzi delle tariffe elettriche!

- Per le tariffe di calore e acqua in combinazione, i costi non sono necessari in smart-me.


![Importazione / esportazione file DTA-VHKA (Beta) – Figura 9](/img/schnittstellen-dta-vhka-files/09.png)

## Software compatibili e indicazioni di configurazione specifiche

Software immobiliari che supportano lo standard DTA-VHKA.
Elenco secondo Qualipool: [https://qualipool.ch/projekt/](https://qualipool.ch/projekt/) 

- [Immotop2](/schnittstellen/dta-vhka-files/immotop2)

- Rimo R5 (istruzioni Immotop2 )

- [Garaio REM](/schnittstellen/dta-vhka-files/garaio-rem)

- [Abaimmo](/schnittstellen/dta-vhka-files/abaimmo)


## Gestione dei messaggi di errore
