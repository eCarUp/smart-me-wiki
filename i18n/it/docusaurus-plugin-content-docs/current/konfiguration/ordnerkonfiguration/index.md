---
title: 'Configurazione dei contatori e delle cartelle'
slug: '/konfiguration/ordnerkonfiguration'
description: 'Video tutorial: creare cartelle e assegnare i contatori'
sidebar_label: 'Configurazione delle cartelle'
naechste_schritte: [konfiguration/ordnerkonfiguration/nur-strom, konfiguration/ordnerkonfiguration/strom-und-eine-heizung, konfiguration/ordnerkonfiguration/strom-und-mehrere-heizungen, konfiguration/ordnerkonfiguration/mieterstrom-standard, konfiguration/ordnerkonfiguration/mieterstrom-nicht-teilnehmer]
---
<Menueweg>Setup → Contatori e cartelle</Menueweg>

<div className="row">
<div className="col col--6">

## Funzioni dei nodi

![Configurazione dei contatori e delle cartelle – Figura 2](/img/konfiguration-ordnerkonfiguration/02.png)

### Aggiungere un nodo (Knoten Hinzufügen):

Aggiunge un nodo con un nome e un simbolo a scelta.

Il nome influisce sull'ordine in cui il nodo viene visualizzato nell'albero. 

1.  Ordine numerico

2.  Ordine alfabetico


### Modificare un nodo cartella (Ordner Knoten Editieren) 

Consente di modificare il nome, il simbolo e la subordinazione del nodo.

</div>
<div className="col col--6 text--center">

<Embed src="https://player.vimeo.com/video/661999827" aspect="1.291" title="Configurazione delle cartelle" />
Video tutorial: creare cartelle e assegnare i contatori

</div>
</div>

### Modificare un nodo contatore (Zähler Knoten editieren)

Nome (Name):  Definisci il nome del contatore.
Descrizione (Beschreibung):
Aggiungi facoltativamente una descrizione per il contatore.
Correzione del valore (Wert Korrektur): 
Corregge nel cloud il valore misurato del contatore. (Calcoli in base alla posizione)
Correzione del valore della cartella superiore (Überordner Wert Korrektur):
Definisce in percentuale quanta parte del valore misurato deve essere sommata nella cartella superiore.
Contatore attivo (Zähler aktiv):
Attiva o disattiva un contatore per risparmiare licenze. I contatori disattivati non mostrano più alcun dato. Ulteriori informazioni sui contatori disattivati sono disponibili nelle nostre FAQ alla voce [Come disattivo il mio contatore?](/faq#wie-deaktiviere-ich-meinen-zähler)

Per attivare o disattivare più contatori contemporaneamente, puoi spostarli in una cartella in **Setup → Contatori e cartelle**, fare clic con il tasto destro sulla cartella e scegliere un'azione di massa. 

![Disattivare i contatori](/img/konfiguration-ordnerkonfiguration/03.jpg)

### Eliminare un nodo (Knoten Löschen)

Elimina dall'albero il nodo o il punto contatore selezionato. 

I contatori tornano quindi sul lato sinistro come contatori non assegnati.

![Configurazione dei contatori e delle cartelle – Figura 4](/img/konfiguration-ordnerkonfiguration/04.png)

## Denominare i contatori

<div className="row">
<div className="col col--8">

- Tutti i contatori devono essere installati nell'account corrispondente. [Messa in servizio](/konfiguration/inbetriebnahme) 

- Tutti i contatori devono essere denominati. Le nostre proposte per le denominazioni dei contatori 

    - Unità d'uso Numero del contatore (ad es. APP 1 6352415)

    - Mezzo Unità d'uso Numero del contatore (ad es. Calore APP 1)

</div>
<div className="col col--4 bild--mitte">

![Configurazione dei contatori e delle cartelle – Figura 5](/img/konfiguration-ordnerkonfiguration/05.png)

</div>
</div>

## Convertire i contatori dell'acqua fredda in contatori dell'acqua calda

<div className="row">
<div className="col col--7">

Alcuni produttori di contatori M-Bus indicano, nella trasmissione dei dati, che si tratta di un contatore dell'acqua fredda, anche se dovrebbe essere un contatore dell'acqua calda. In questo caso il tipo di contatore deve essere sovrascritto in smart-me.

- Vai alla Dashboard

- Seleziona il contatore nel menu Dashboard

- Seleziona l'ingranaggio in alto a destra

- Impostazioni avanzate (Erweiterte Einstellungen)

- Modifica il tipo di apparecchio (Geräte Type).

- Salva (Speichern)

Nota: questo adeguamento comporta il supporto in smart-me Billing. L'Auto Export per i fornitori di energia non viene modificato.

Nota: per motivi tecnici questa manipolazione non è possibile con i contatori di calore e di freddo.

</div>
<div className="col col--5 bild--mitte">

![Configurazione dei contatori e delle cartelle – Figura 6](/img/konfiguration-ordnerkonfiguration/06.png)

</div>
</div>

## Strutture delle cartelle e loro influsso sui processi successivi

Il sistema attuale consente la creazione automatizzata dei conteggi dell'elettricità. Affinché ciò riesca, il calore e l'acqua devono rimanere separati dall'elettricità. I sistemi misti sono comunque possibili, per ridurre il lavoro legato agli elenchi degli inquilini, ma purtroppo in questo modo si perde l'automazione della creazione delle fatture.

Nei sistemi con più riscaldamenti, tuttavia, una separazione in più immobili è inevitabile.

Ogni immobile creato individualmente è in linea di principio in grado di rappresentare 1x elettricità e 1x calore/acqua.

<Embed src="/embeds/konfiguration-ordnerkonfiguration-02.html" aspect="2.308" title="Configurazione delle cartelle" />

## Nozioni di base sulla struttura ad albero e creazione dei nodi

Per preparare un edificio al conteggio, è necessario creare gli immobili e le unità di conteggio corrispondenti.

Struttura di base delle cartelle di ogni singolo immobile

La struttura di base per ogni forma di energia e ogni edificio è composta da due nodi fondamentali e da molteplici sottonodi:

- Immobile (successiva configurazione di un conteggio)

    - -   Unità di conteggio 1 dell'immobile (appartamento o locali)

            - -   Contatore dell'appartamento (quote del 100%)

        - Unità di conteggio 2 dell'immobile (appartamento o locali)

        - ...

- Contatori tecnici (raccolta di punti contatore non conteggiati direttamente)

    Qui si può creare un numero qualsiasi di sottocartelle per la strutturazione. 

    - -   -   Contatore di bilancio

            - Contatore dell'impianto solare

            - Contatori generali, ripartiti in percentuale sulle unità di conteggio

            - Contatori di calore, ripartiti in percentuale sulle unità di conteggio

            - Contatori dell'acqua, ripartiti in percentuale sulle unità di conteggio

![Configurazione dei contatori e delle cartelle – Figura 7](/img/konfiguration-ordnerkonfiguration/07.png)

## Crea la struttura per il tuo progetto

In base al tuo progetto, scegli ora alla fine della pagina quale guida desideri seguire.


## Caricamento CSV di strutture di cartelle

<details id="ordner-mit-csv-erstellen">
<summary>Creazione automatica di cartelle con file CSV</summary>

### Creazione automatica di cartelle con file CSV

smart-me offre la possibilità di automatizzare la creazione di cartelle, le assegnazioni e la ridenominazione dei contatori mediante un file CSV. Per questa funzione è necessario un abbonamento smart-me Professional.

I file CSV contengono dati tabellari salvati in forma di testo. Possono essere modificati con un editor di testo (ad es. notepad++).

Attenzione: utilizzando questa funzione, le cartelle già esistenti vengono eliminate. Ciò significa che tutte le funzioni utilizzate con queste cartelle non funzionano più (ad es. azioni se/allora, configurazioni di smart-me billing ecc.). 



<Video src="YQVcTxPgdzM" title="Video YouTube, creazione di cartelle mediante file csv" />

![Configurazione dei contatori e delle cartelle – Figura 8](/img/konfiguration-ordnerkonfiguration/08.png)

Un file CSV di configurazione contiene le seguenti colonne (non modificare l'ordine):

<Embed src="https://docs.google.com/spreadsheets/d/1Ft_fg6mxKZCpPND-i5ZoWN6kAKacnDXD8rJGeOB40KM/htmlembed?gid=0" height="252px" title="Foglio di calcolo, tabelle wiki 2.0" />

Tabelle wiki 2.0

I separatori ";" e "//" non possono essere utilizzati nei nomi. Sono riservati alla separazione delle colonne e delle cartelle nei percorsi.

Se sono presenti le 4 colonne "MeterPointId", "ExportFormat", "UploadType" e "ExportInterval", il contatore viene inoltre registrato per l'Auto Export.

Un esempio di configurazione senza Auto Export:

```
MeterSerialNumber;MeterName;FolderPath
102177;Büro 100;Wohnung 1. Stock Links // Büro
636731327420929937;Wohnzimmer 101;Wohnung 1. Stock Links // Wohnzimmer
101163;Schlafzimmer 102;Wohnung 1. Stock Links // Schlafzimmer
```

Un esempio di configurazione con Auto Export:

```
MeterSerialNumber;MeterName;FolderPath;MeterPointId;ExportFormat;UploadType;ExportInterval
102177;Büro 100;Wohnung 1. Stock Links // Büro;CH100;CSV_1;FTP_2;Weekly
636731327420929937;Wohnzimmer 101;Wohnung 1. Stock Links // Wohnzimmer;CH101;CSV_1;FTP_2;Daily
101163;Schlafzimmer 102;Wohnung 1. Stock Links // Schlafzimmer;CH102;CSV_1;FTP_2;Monthly
```

### Modifica di file CSV in Excel

Anche Excel supporta la modifica di file CSV. Occorre prestare attenzione a due punti:

1.  È necessario evitare che Excel arrotondi il numero di serie del contatore o lo rappresenti in forma esponenziale (ad es. trattando i numeri come testo in Excel).

2.  Il file CSV deve essere nel set di caratteri UTF-8. Excel non visualizza correttamente le dieresi. In un editor di testo (ad es. notepad++) questi caratteri vengono invece visualizzati correttamente.


![Configurazione dei contatori e delle cartelle – Figura 9](/img/konfiguration-ordnerkonfiguration/09.png)

La procedura consigliata è la seguente:

1.  Accedi al [sito web smart-me](https://web.smart-me.com/login/).

2.  Apri **Setup → Contatori e cartelle**

3.  Fai clic su Configurazione dei nodi tramite CSV (Knoten Konfiguration über CSV)

4.  Fai clic su Download configurazione dei nodi (Download Knoten Konfiguration) per scaricare la configurazione attuale come file CSV

6.  Modifica la configurazione

7.  Verifica la configurazione in un editor di testo che supporta il set di caratteri UTF-8, controllando che i numeri di serie dei contatori e i nomi siano visualizzati correttamente

8.  Fai clic su Sfoglia (Durchsuchen) e seleziona il file CSV modificato

9.  Fai clic su Upload configurazione dei nodi (Upload Knoten Konfiguration) per applicare la configurazione
    Attenzione: le modifiche risultanti non possono essere annullate

</details>
