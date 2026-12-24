---
title: 'Gestione del carico multilivello: teoria'
slug: '/konfiguration/multilevel-lastmanagement'
description: 'Come funziona la gestione del carico multilivello (MLM): albero, contatore di riferimento, ottimizzazione solare, priorità, interruzione di Internet, distacco del carico e valori limite.'
sidebar_label: 'Gestione del carico multilivello: teoria'
---

Questa pagina spiega come funziona la gestione del carico multilivello (MLM). Vuoi configurare un MLM? Allora vai direttamente alle istruzioni passo per passo: [Configurazione della gestione del carico multilivello](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren).

## Cosa fa l'MLM

L'MLM distribuisce la corrente disponibile tra più gruppi di carico Pico. Misura costantemente quanta corrente è ancora libera su un allacciamento e la assegna alle stazioni di ricarica a valle. In questo modo nessuna protezione viene sovraccaricata, anche quando nell'edificio si cucina, si riscalda e si ricarica contemporaneamente.

Inoltre l'MLM può:

- distribuire l'eccedenza solare tra le stazioni di ricarica
- ridurre i picchi di carico
- privilegiare singoli gruppi di carico
- ridurre la potenza di ricarica in presenza di un segnale dell'azienda elettrica (distacco del carico)

Un singolo gruppo di carico che non deve tenere conto di altri utilizzatori non richiede un MLM. In questo caso basta la [gestione del carico Pico](/produkte/pico-ladestation/pico-lastmanagement) statica.

## Struttura ad albero

L'MLM rappresenta l'impianto elettrico come un albero. La corrente scorre dall'alto verso il basso.

| Termine | Che cos'è nell'impianto | Esempi |
| --- | --- | --- |
| Tronco | punto di allacciamento più in alto | allacciamento domestico, allacciamento dell'areale |
| Ramo | partenza con protezione propria | allacciamento domestico nell'areale, sottodistribuzione, partenza per il garage |
| Foglia | gruppo di carico Pico | stazioni di ricarica su un cavo piatto |

![Albero di un MLM con allacciamento dell'areale, tre edifici e più gruppi di carico](/img/konfiguration-multilevel-lastmanagement/01.png)

Il tronco e i rami hanno ciascuno un limite di corrente. Corrisponde alla protezione della linea di alimentazione in ampere per fase ed è il limite massimo assoluto. L'MLM rispetta il limite in ogni punto dell'albero.

## Carichi non misurati e contatori di riferimento

L'MLM conosce il consumo delle stazioni di ricarica Pico. Tutto il resto deve essere misurato da un contatore: appartamenti, pompa di calore, illuminazione, impianto solare o accumulatore a batteria. Nell'MLM questi utilizzatori e produttori si chiamano "Carichi non misurati" (Nicht gemessene Lasten).

Ne derivano due tipi di rami.

### Ramo con contatore di riferimento

Al ramo sono collegati, oltre ai gruppi di carico, altri utilizzatori o produttori. Un contatore di riferimento misura la corrente totale in questo punto.

Casi tipici:

- Allacciamento domestico con appartamenti, impianto solare, accumulatore a batteria e illuminazione esterna
- Sottodistribuzione che alimenta più edifici
- Partenza per la mobilità elettrica a cui è collegata anche l'illuminazione del garage

Come contatori di riferimento sono adatti [Telstar 80A](/produkte/telstar-80a), [Telstar CT](/produkte/telstar-ct) e [Nimbus 100A](/produkte/nimbus-100a).

Senza contatore di riferimento l'MLM non conosce questi carichi. In tal caso puoi limitare il ramo solo in modo statico: imposta il limite di corrente a un valore abbastanza basso da lasciare sempre spazio al carico di base degli altri utilizzatori.

### Ramo virtuale senza contatore

Al ramo sono collegati solo gruppi di carico o rami già misurati. L'MLM somma questi valori e conosce così la corrente totale. Non è necessario un contatore dedicato.

Casi tipici:

- Limitare un areale quando ogni edificio ha un contatore di riferimento. Il contatore dell'areale non serve.
- Proteggere più cavi piatti che si diramano da una partenza protetta comune.

![Ramo virtuale (viola) sopra due gruppi di carico e un ramo misurato](/img/konfiguration-multilevel-lastmanagement/03.png)

### Esempio di un complesso edilizio

In questo complesso edilizio i quattro edifici e le partenze per la mobilità elettrica hanno ciascuno un contatore di riferimento. I rami "Nord" e "Süd" e il tronco "Areal" sono virtuali e calcolano con la somma degli edifici.

![Complesso edilizio con rami virtuali (viola) e rami con contatore di riferimento](/img/konfiguration-multilevel-lastmanagement/04.png)

## Ottimizzazione solare

Con l'ottimizzazione solare i gruppi di carico ricevono l'eccedenza solare disponibile in un punto dell'albero. Il requisito è almeno un ramo con contatore di riferimento.

Dall'alto verso il basso, attivi l'ottimizzazione solare su un solo livello. I rami affiancati possono averla attiva contemporaneamente.

| Attiva su | Effetto |
| --- | --- |
| Allacciamento dell'areale (tronco) | Tutti gli edifici condividono l'eccedenza. Le stazioni di ricarica nell'edificio A ricaricano anche con la corrente solare dell'edificio B. |
| Allacciamento domestico (rami) | L'eccedenza rimane nel rispettivo edificio. |

![Due edifici con impianto solare, contatore e gruppi di carico propri](/img/konfiguration-multilevel-lastmanagement/05.png)

## Corrente di ricarica minima

Per ogni gruppo di carico definisci una corrente di ricarica minima per ogni ora del giorno. Essa determina quanta corrente il gruppo di carico preleva al massimo dalla rete in quell'ora.

Se l'impianto solare fornisce più di questo valore, la corrente di ricarica aumenta con l'eccedenza. Il limite di corrente dei rami vale in ogni caso e ha la precedenza sulla corrente di ricarica minima.

![Corrente di ricarica nell'arco della giornata: quota di rete in verde scuro, quota solare in verde chiaro](/img/konfiguration-multilevel-lastmanagement/06.png)

In questo modo risolvi tre compiti:

- **Ricaricare più corrente solare:** valore basso di giorno, valore alto di notte
- **Ridurre i picchi di carico:** valore basso a mezzogiorno o durante gli orari di produzione
- **Privilegiare gruppi di carico:** valore più alto per il gruppo che deve ricaricare per primo

### Priorità tra gruppi di carico

Se la corrente non basta per tutti, l'MLM alimenta per primo il gruppo di carico con la corrente di ricarica minima più alta.

Esempio: sono disponibili 26 A per fase.

| Gruppo di carico | Corrente di ricarica minima | Riceve |
| --- | ---: | ---: |
| B | 20 A | 20 A |
| A | 10 A | 6 A |

## Comportamento in caso di interruzione di Internet

L'MLM esegue i calcoli nel cloud. Se un gruppo di carico perde la connessione, torna al valore "Corrente max. (per gruppo)" (Max. Strom (pro Gruppe)) impostato sulle Pico. Le stazioni ripartiscono tra loro questa corrente sulle sessioni di ricarica attive.

L'MLM presuppone che il gruppo di carico prelevi interamente questo valore e lo sottrae dalla corrente disponibile. Tutti i gruppi di carico connessi continuano a ricaricare normalmente con la corrente restante.

Per questo l'MLM accetta solo gruppi di carico con l'impostazione "Corrente max. (per gruppo)" (Max. Strom (pro Gruppe)). Le impostazioni "Nessuna azione" (Keine Aktion) e "Corrente minima" (Minimal Strom) sono possibili solo senza MLM.

## Distacco del carico

Le aziende elettriche inviano un segnale quando le stazioni di ricarica devono ridurre la propria potenza (segnale RSE). Puoi collegare questo segnale in due modi.

| | Ingresso della Pico | Ingresso di un contatore (tramite MLM) |
| --- | --- | --- |
| Agisce su | un gruppo di carico | tutti i gruppi di carico nell'MLM |
| Cablaggio | almeno una Pico per gruppo di carico | uno o due contatori |
| Entità della riduzione | predefinita e fissa | impostabile nell'MLM |
| In caso di interruzione di Internet | continua a funzionare | i gruppi di carico tornano a "Corrente max. (per gruppo)" (Max. Strom (pro Gruppe)) |
| Apparecchi adatti | Pico | Telstar 80A, Telstar CT |

Il Nimbus 100A non ha un ingresso digitale. È adatto come contatore di riferimento, ma non per il distacco del carico.

Ecco come configurare il distacco del carico:

- [Distacco del carico tramite l'MLM](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren#configurazione-del-distacco-del-carico)
- [Distacco del carico tramite gli ingressi della Pico](/produkte/pico-ladestation#distacco-del-carico-ingressi-esterni)

## Valori limite

| Elemento | Minimo | Massimo |
| --- | ---: | ---: |
| Pico e contatori di riferimento insieme | | 1000 |
| Punti di riferimento (con contatore o virtuali) | 1 | 50 |
| Punti di riferimento in serie | | 6 |
| Gruppi di carico | | 60 |
| Pico per gruppo di carico | 1 | 200 |

Esempi di dimensionamento:

- Impianto più piccolo: 1 partenza con 1 fino a 200 stazioni di ricarica e 1 punto di riferimento
- Grande complesso edilizio con RCP (raggruppamento ai fini del consumo proprio): 60 partenze con 16 stazioni di ricarica ciascuna e 8 punti di riferimento
- Parcheggio pubblico: 6 partenze con 150 stazioni di ricarica ciascuna e 50 punti di riferimento
- Parcheggio pubblico: 4 partenze con 200 stazioni di ricarica ciascuna e 50 punti di riferimento

## Webinar

Il webinar illustra la gestione del carico multilivello in 50 minuti.

<Video src="YiiACL00jko" title="Video YouTube, registrazione del webinar sul rilascio della gestione del carico multilivello" />

## Prossimo passo

[Configurare l'MLM passo per passo](/konfiguration/multilevel-lastmanagement/mlm-konfigurieren)
