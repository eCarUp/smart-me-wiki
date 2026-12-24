---
title: 'Configurazione della gestione del carico multilivello'
slug: '/konfiguration/multilevel-lastmanagement/mlm-konfigurieren'
description: 'Configurare la gestione del carico multilivello (MLM) in sei passaggi, attivarla e impostare il distacco del carico.'
sidebar_label: 'Configurazione della gestione del carico multilivello'
---
<Menueweg>Automation → Gestione del carico</Menueweg>

Con questa guida configuri una gestione del carico multilivello (MLM) in sei passaggi. Il funzionamento dell'MLM è descritto nella pagina [Gestione del carico multilivello: teoria](/konfiguration/multilevel-lastmanagement).

## Requisiti

Verifica questi punti prima di iniziare. Se ne manca uno, l'MLM non può essere attivato o non funziona correttamente.

- Ogni Pico ha il firmware 0.0.25 o superiore: [Aggiornamento del firmware](/konfiguration/firmware-update)
- Ogni Pico appartiene a un gruppo di carico: [Creare un gruppo di carico](/konfiguration/inbetriebnahme/pico-konfiguration#gestione-del-carico-statica-gruppo-di-stazioni)
- Per ogni gruppo di carico, in caso di interruzione della connessione è impostato "Corrente max. (per gruppo)" (Max. Strom (pro Gruppe)). Trovi l'impostazione nella configurazione della Pico alla voce "Gestione del carico (Level 1)" (Lastmanagement (Level 1)).
- Tutte le regolazioni se/allora con Pico sono state eliminate. Altrimenti inviano comandi in contrasto con l'MLM.
- Come contatore di riferimento è installato un [Telstar 80A](/produkte/telstar-80a), un [Telstar CT](/produkte/telstar-ct) o un [Nimbus 100A](/produkte/nimbus-100a).
- Tutte le Pico e tutti i contatori di riferimento sono online.

![Gruppo di carico di una Pico con l'azione "Corrente max. (per gruppo)" (Max. Strom (pro Gruppe)) in caso di interruzione della connessione](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/06.png)

Tieni inoltre a portata di mano il valore della protezione in ampere per fase: per l'allacciamento domestico o l'allacciamento dell'areale, per ogni partenza e per ogni gruppo di carico.

## Configurare l'MLM

### Passaggio 1: aprire la gestione del carico

Nel portale apri "Automation" (Automation) e poi "Gestione del carico" (Lastmanagement).

### Passaggio 2: configurare il tronco

Il tronco è l'allacciamento domestico o l'allacciamento dell'areale.

1. Seleziona il tronco. Si apre la configurazione del ramo.
2. Inserisci un nome. Senza nome l'MLM non può essere salvato.
3. Alla voce "Imposta limite di corrente del ramo" (Ast Stromlimit setzen) inserisci la protezione in ampere per fase.
4. Decidi in base alla tabella se attivare "Carichi non misurati presenti" (Nicht gemessene Lasten vorhanden).
5. Se hai attivato l'opzione, seleziona il contatore di riferimento che misura in questo punto.

| Che cosa è collegato a questo punto? | Carichi non misurati |
| --- | --- |
| Appartamenti, pompa di calore, illuminazione, impianto solare o batteria senza un ramo proprio | attivare e selezionare il contatore di riferimento |
| solo gruppi di carico o rami con un proprio contatore di riferimento | lasciare disattivato |

![Configurazione del ramo con nome, limite di corrente, ottimizzazione della corrente solare e contatore di riferimento](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/16.png)

### Passaggio 3: aggiungere i rami

Crea un ramo per ogni partenza con una protezione propria, ad esempio per la partenza della mobilità elettrica. Se i gruppi di carico sono collegati direttamente all'allacciamento domestico, salta questo passaggio.

1. Seleziona il tronco o il ramo da cui si dirama la partenza.
2. Fai clic su "Aggiungi ramo" (Ast hinzufügen).
3. Imposta nome, limite di corrente e "Carichi non misurati presenti" (Nicht gemessene Lasten vorhanden) come nel passaggio 2.

![Albero della gestione del carico con il pulsante per aggiungere un ramo](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/04.png)

### Passaggio 4: assegnare i gruppi di carico

A destra, alla voce "Gruppi non assegnati" (Nicht zugewiesene Gruppen), vedi tutti i gruppi di carico ancora liberi. Trascina ogni gruppo di carico con drag & drop sul ramo a cui è collegato.

Se nell'elenco manca un gruppo di carico, verifica la sua impostazione in caso di interruzione della connessione. Deve essere impostata su "Corrente max. (per gruppo)" (Max. Strom (pro Gruppe)).

![Elenco dei gruppi di carico non assegnati](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/05.png)

### Passaggio 5: impostare la corrente di ricarica e l'ottimizzazione solare

Seleziona un gruppo di carico. Nella configurazione del gruppo, alla voce "Corrente di ricarica minima temporale" (Zeitlicher Minimaler Ladestrom), imposti per ogni ora quanta corrente il gruppo di carico può prelevare al massimo dalla rete.

**Senza ottimizzazione solare:** imposta tutte le ore sul valore della protezione del gruppo di carico.

**Con ottimizzazione solare:**

1. Attiva "Ottimizzazione della corrente solare" (Solarstrom Optimierung) sul tronco o sugli allacciamenti domestici, ma mai su due livelli sovrapposti. Sul tronco, l'eccedenza è condivisa da tutto l'areale. Sugli allacciamenti domestici, resta nella rispettiva casa.
2. Riduci la corrente di ricarica minima dei gruppi di carico per le ore di sole. Se la lasci al massimo, le stazioni ricaricano con corrente di rete e l'ottimizzazione solare resta senza effetto.

Con 0 A, in quell'ora le stazioni ricaricano solo con l'eccedenza solare.

![Configurazione del gruppo con 15 A di giorno e 63 A di notte](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/08.png)

### Passaggio 6: attivare e salvare

1. Fai clic in alto sull'ingranaggio.
2. Imposta la "Modalità albero" (Baum-Modus) su attivo.
3. Salva le modifiche.

Le modifiche sono salvate solo quando l'attivazione è riuscita. Se la modalità albero non è attiva, i gruppi di carico ricevono solo la corrente impostata per l'interruzione di Internet.

![Menu dietro l'ingranaggio con la modalità albero](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/14.png)

## L'attivazione non riesce

Verifica questi punti nell'ordine indicato:

1. Tutte le Pico e tutti i contatori di riferimento sono online?
2. Per ogni gruppo di carico, in caso di interruzione della connessione è impostato "Corrente max. (per gruppo)" (Max. Strom (pro Gruppe))?
3. Ogni Pico ha il firmware 0.0.25 o superiore?
4. Il tronco e tutti i rami hanno un nome?

I singoli messaggi sono spiegati nella pagina [Messaggi di errore della gestione del carico multilivello](/stoerungsbehebung/multilevel-lastmanagement-fehlermeldung).

## Configurazione del distacco del carico

Questa parte ti serve solo se il tuo fornitore di energia prescrive un segnale per il distacco del carico. In tal caso l'MLM riduce la potenza di ricarica di tutti i gruppi di carico.

Tieni presente prima di iniziare:

- È necessario un Telstar 80A o un Telstar CT in prossimità del segnale. Il Nimbus 100A non dispone di un ingresso digitale.
- La funzione richiede una connessione Internet. In caso di interruzione vale il valore "Corrente max. (per gruppo)" (Max. Strom (pro Gruppe)).
- L'MLM non ha la precedenza sui segnali cablati direttamente a una Pico.

### Configurare il distacco del carico

1. Cabla il segnale sull'ingresso E1 del contatore. Se ci sono due segnali, cabla il secondo su E1 di un secondo contatore.
2. Nelle impostazioni del contatore imposta E1 su "Ingresso digitale" (Digitaler Eingang): [Cablaggio e configurazione degli ingressi del contatore](/schnittstellen/ein-und-ausgaenge)
3. Nell'MLM fai clic sull'ingranaggio e apri il distacco del carico.
4. Attiva il distacco del carico e seleziona uno o due contatori.
5. Imposta l'interpretazione del segnale.
6. Imposta la riduzione in percentuale secondo le indicazioni del tuo fornitore di energia.
7. Conferma le impostazioni e salva l'MLM.

<div className="row">
<div className="col col--7 bild--mitte">

![Menu dietro l'ingranaggio con la voce per il distacco del carico](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/12.png)

</div>
<div className="col col--5 bild--mitte">

![Impostazioni del distacco del carico con un ingresso del contatore e una riduzione del 90 per cento](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/13.png)

</div>
</div>

### Interpretazione del segnale

| In caso di distacco del carico | Impostazione |
| --- | --- |
| Il fornitore di energia toglie la tensione (230 V → 0 V) | Attivo basso (Low-Aktiv) |
| Il fornitore di energia applica tensione (0 V → 230 V) | Attivo alto (High-Aktiv) |

### Livelli di riduzione

Con un segnale ci sono due stati: nessuna riduzione o una riduzione dal 10 al 100 %.

Con due segnali ci sono fino a quattro stati. Un esempio:

| Segnale attivo | Riduzione |
| --- | ---: |
| nessuno | 0 % |
| solo contatore 2 | 10 % |
| solo contatore 1 | 50 % |
| entrambi | 100 % |

I due valori intermedi sono liberamente selezionabili. Se assegni a entrambi lo stesso valore, ottieni tre livelli.

### Valori per il § 14a EnWG in Germania

Questa riduzione corrisponde alla potenza minima garantita di 4200 W per apparecchio:

| Impianto | Riduzione |
| --- | ---: |
| 22 kW | 82 % |
| 11 kW | 73 % |

## Modificare, disattivare o eliminare l'MLM

### Spostare o eliminare un ramo

Sposti i rami e i gruppi di carico con drag & drop. Se elimini un ramo, elimini anche tutti i rami sottostanti. Se vuoi conservarli, trascinali prima su un altro ramo.

### Rimuovere un gruppo di carico

Rimuovi sempre un gruppo di carico prima dall'MLM ed eliminalo solo dopo sulle Pico. Nell'ordine inverso l'MLM diventa non valido e devi riconfigurarlo.

### Disattivare l'MLM

Imposta la "Modalità albero" (Baum-Modus) su inattivo e salva. L'MLM non distribuisce quindi più corrente. Ogni gruppo di carico ricarica con il valore impostato per l'interruzione di Internet. Puoi riattivare l'MLM in qualsiasi momento.

### Eliminare l'MLM

Fai clic sull'ingranaggio e seleziona la voce per eliminare l'albero. Questa operazione rimuove l'intero albero e non può essere annullata.

![Menu dietro l'ingranaggio con la voce per eliminare l'albero](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/10.png)

## Esempio: casa con impianto solare e garage

Una casa con un allacciamento da 100 A ha un impianto solare e una partenza della mobilità elettrica da 63 A. Alla partenza è collegata anche l'illuminazione del garage.

<div className="row">
<div className="col col--3 bild--mitte">

![Albero con allacciamento domestico, partenza della mobilità elettrica e un gruppo di carico](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/17.png)

</div>
<div className="col col--9">

| | Tronco: allacciamento domestico | Ramo: partenza della mobilità elettrica |
| --- | --- | --- |
| Limite di corrente | 100 A | 63 A |
| Ottimizzazione della corrente solare | attiva | disattivata |
| Carichi non misurati | attivo | attivo |
| Motivo | Appartamenti e impianto solare | Illuminazione del garage |
| Contatore di riferimento | Telstar 80A sull'allacciamento domestico | Telstar 80A sulla partenza |

</div>
</div>

Affinché l'ottimizzazione solare abbia effetto, la corrente di ricarica minima del gruppo di carico è ridotta durante il giorno:

| Orario | Corrente di ricarica minima | Effetto |
| --- | ---: | --- |
| dalle 07:00 alle 18:00 | 15 A | poco prelievo dalla rete, più l'eccedenza solare |
| dalle 12:00 alle 13:00 | 0 A | solo eccedenza solare, attenua il picco di mezzogiorno |
| dalle 18:00 alle 22:00 | 30 A | circa metà potenza |
| dalle 22:00 alle 07:00 | 63 A | piena potenza, ad esempio nelle ore fuori punta |

![Configurazione del gruppo di carico con i valori orari della tabella](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/20.png)

## Esempio: areale con tre case

Un areale RCP (raggruppamento ai fini del consumo proprio) ha tre case, ciascuna con un'autorimessa sotterranea. Due case hanno un impianto solare. L'ottimizzazione solare è impostata sull'areale, affinché anche la terza casa riceva corrente solare.

![Albero con allacciamento dell'areale, tre allacciamenti domestici, tre partenze della mobilità elettrica e sette gruppi di carico](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/21.png)

| | Tronco: areale | Ramo: allacciamento domestico HAK TG1 | Ramo: partenza della mobilità elettrica TG1 |
| --- | --- | --- | --- |
| Limite di corrente | 300 A | 180 A | 63 A |
| Ottimizzazione della corrente solare | attiva | disattivata | disattivata |
| Carichi non misurati | disattivato | attivo | attivo |
| Motivo | tutte le case sono misurate | Appartamenti, riscaldamento, illuminazione, impianto solare | Illuminazione del garage e ventilazione |
| Contatore di riferimento | nessuno (virtuale) | Contatore sull'allacciamento domestico | Contatore sulla partenza |

Le case 2 e 3 sono strutturate allo stesso modo.

Nell'autorimessa sotterranea 1 ci sono due gruppi di carico con priorità diversa:

| | Parcheggi per visitatori | Parcheggi per inquilini |
| --- | --- | --- |
| Protezione | 63 A | 32 A |
| Obiettivo | sempre molta corrente, priorità alta | di giorno soprattutto corrente solare |
| Corrente di ricarica minima di giorno | 63 A | 16 A |
| Corrente di ricarica minima dalle 12:00 alle 13:00 | 23 A | 0 A |
| Corrente di ricarica minima di notte | 63 A | 32 A |

<div className="row">
<div className="col col--6 bild--mitte">

![Configurazione del gruppo dei parcheggi per visitatori](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/29.png)

</div>
<div className="col col--6 bild--mitte">

![Configurazione del gruppo dei parcheggi per inquilini](/img/konfiguration-multilevel-lastmanagement-mlm-konfigurieren/31.png)

</div>
</div>

I quattro gruppi di carico nell'autorimessa sotterranea 3 sono impostati in modo simile ai parcheggi per inquilini. Ogni gruppo di carico può avere valori propri, anche per l'interruzione di Internet.
