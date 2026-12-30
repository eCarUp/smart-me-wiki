---
title: 'Azioni se/allora'
slug: '/konfiguration/wenndann-aktionen'
description: 'Per poter utilizzare le azioni se/allora devi disporre di una licenza smart-me Limited o Professional.'
sidebar_label: 'Azioni se/allora'
---
<Menueweg>Automation → Azioni se-allora</Menueweg>

## Requisiti

Per poter utilizzare le azioni se/allora devi disporre di una licenza smart-me Limited o Professional.

Per poter utilizzare la regolazione Pico delle azioni se/allora devi disporre di una licenza smart-me Professional.

## A cosa servono le azioni SE / ALLORA

- Base delle fasce tariffarie per tariffe doppie e multiple nel Billing

- Comandi con gli ingressi e le uscite dei contatori

- Allarmi come interruzioni della connessione e arresti del contatore


[Definire le fasce tariffarie](/konfiguration/wenndann-aktionen/tarifzeiten-definieren)

[Comando del boiler SE / ALLORA](/konfiguration/wenndann-aktionen/beispiel-boilersteuerung)

[Definire gli allarmi](/konfiguration/wenndann-aktionen/alarme)

È possibile creare comandi automatici per ogni dispositivo nella piattaforma smart-me. Esistono due modi per definire tali azioni: si possono creare [azioni basate su eventi](/konfiguration/wenndann-aktionen/ereignisaktionen) oppure azioni se/allora. In questo articolo vengono spiegate le azioni se/allora. Rispetto alle azioni basate su eventi, è possibile definire trigger e azioni più complessi:

- -   sono possibili più trigger (combinazioni E e O)

    - sono possibili più azioni

    - è possibile monitorare / commutare un gruppo di contatori

    - monitoraggio della connessione

    - arresto del contatore


## Azioni se/allora

Le azioni se/allora vengono salvate nel cloud e funzionano quindi solo se il dispositivo interessato dispone di una connessione WLAN. Puoi creare un numero illimitato di azioni se/allora per tutti i dispositivi smart-me. Le azioni se/allora possono essere create e modificate solo nel portale web.

### Procedura

1.  Accedi al nostro [sito web](https://web.smart-me.com/login/) con il tuo nome utente e la tua password

2.  Apri **Automation → Azioni se-allora** (Automation → Wenn-dann Aktionen)

3.  Clicca sul simbolo + per creare una nuova azione oppure clicca su un'azione esistente per modificarla.


## Requisiti per il funzionamento delle azioni se/allora:

1.  Deve essere definito almeno un evento «se», poiché è questo ad attivare l'azione. Se sono stati definiti più eventi «se», questi possono essere combinati con operatori E e O.

2.  Deve essere definita almeno un'azione «allora» (eccezione: condizione per tariffe). Se sono state definite più azioni «allora», vengono eseguite tutte contemporaneamente non appena la condizione o le condizioni «se» sono soddisfatte.

3.  Un nome per questa azione


## Eventi «se»

Sono disponibili i seguenti eventi «se» (trigger):

![Valore misurato maggiore / minore](/img/konfiguration-wenndann-aktionen/02_EN.png)

Valore misurato maggiore/minore (Messwert grösser/kleiner)

- Definisci quale dispositivo di misurazione dell'energia deve essere monitorato.

    È possibile selezionare anche intere cartelle; in tal caso viene monitorato il valore medio di tutti i contatori presenti nella cartella. Puoi utilizzare tutti i contatori di energia collegati al cloud, quindi oltre ai contatori elettrici anche contatori del gas, di calore o dell'acqua (gateway).


Il valore di controllo si riferisce sempre all'attributo principale.

- Per il contatore elettrico, la potenza trifase in W o kW.

- Per il contatore di calore o di freddo, W o kW.

- Per il contatore dell'acqua e il contatore del gas, m3/h.


Stabilisci inoltre per quanto tempo il valore misurato deve rimanere al di sotto o al di sopra della soglia per attivare l'azione «allora».

![Azioni se/allora – Figura 3](/img/konfiguration-wenndann-aktionen/03.png)

![Data e ora](/img/konfiguration-wenndann-aktionen/04.png)

Data e ora (Datum und Uhrzeit)

Puoi impostare come evento «se» singoli eventi o intervalli di tempo.

Si distinguono le seguenti varianti:

- Eventi singoli

- Eventi a intervallo di tempo


Eventi singoli:

Gli eventi singoli vengono sempre eseguiti in un momento preciso. Se però in quel momento l'esecuzione non è stata possibile per motivi tecnici (ad es. assenza di internet), il comando viene ripetuto solo al successivo verificarsi della condizione. Questa variante è adatta quando nel frattempo altre fonti devono poter modificare lo stato di commutazione interessato.

Eventi a intervallo di tempo:

Gli eventi a intervallo di tempo vengono verificati e ripetuti ogni 5 minuti all'interno dell'intervallo definito. Lo stato di commutazione verrebbe modificato non appena risolti i problemi tecnici, ma ciò impedisce interventi esterni sugli stati di commutazione comandati.

![Azioni se/allora – Figura 5](/img/konfiguration-wenndann-aktionen/05.png)

![Nessuna connessione](/img/konfiguration-wenndann-aktionen/06.png)

Nessuna connessione (Keine Verbindung)

È possibile definire un evento «se» per i contatori scollegati dal cloud. Devono essere effettuate le seguenti impostazioni:

- Quale contatore / quale cartella deve essere monitorato

- Per quanto tempo, in minuti, la connessione deve essere interrotta


Suggerimento: se viene selezionata una cartella, vengono monitorati tutti i contatori gerarchicamente subordinati.

Nota:

Questa azione «se» viene eseguita una sola volta. Il comando viene eseguito nuovamente solo dopo che tutti i contatori (cartella) interessati da questo allarme sono tornati online.
(in caso di allarme, verifica quindi brevemente la connessione attuale di tutti i contatori)

![Arresto del contatore](/img/konfiguration-wenndann-aktionen/07.png)

Arresto del contatore (Zählerstillstand)

È possibile definire un evento «se» per un arresto del contatore. Devono essere effettuate le seguenti impostazioni:

- Quale contatore deve essere monitorato

- Per quanto tempo deve persistere l'arresto del contatore affinché la condizione sia soddisfatta.


Nota:

Come unità di tempo, imposta qui più di un giorno (1440 minuti) o almeno il doppio dell'intervallo di lettura più lungo dei contatori.

![Stati di commutazione](/img/konfiguration-wenndann-aktionen/08.png)

Stati di commutazione (Schaltzustände)

Invece di monitorare la potenza di un contatore, è possibile monitorarne anche lo stato di commutazione. Devono essere effettuate le seguenti impostazioni:

- Quale contatore deve essere monitorato

- Dove esattamente deve essere monitorato lo stato di commutazione (uscita o ingresso)

    - Fasi (solo contatore trifase 32A e Plug)

    - [Uscita a potenziale zero](/schnittstellen/ein-und-ausgaenge)

    - [Ingresso digitale](/schnittstellen/ein-und-ausgaenge)

- In quale stato deve attivarsi l'azione «allora»: "On" (Ein), "Off" (Aus) o al cambio di uno stato.

- Tempo minimo: per quanto tempo il contatore deve trovarsi in questo stato affinché la condizione per l'azione «allora» sia soddisfatta.


![Corrente maggiore / minore](/img/konfiguration-wenndann-aktionen/09.png)

La funzione Correnti maggiori / minori (Ströme grösser / kleiner) consente di comandare i carichi per evitare situazioni di sovraccarico nei punti di riferimento.

In particolare, può fungere da trigger per una regolazione Pico.

La funzione segue automaticamente la corrente positiva più elevata del dispositivo.

Nota: questo vale anche se viene selezionato il valore di soglia "sotto" (unter).

Esempio contatore trifase:

Fase 1: -5A
Fase 2: 3A
Fase 3: 7A

Corrente di controllo risultante per la valutazione: 7A

Successivamente si definisce la soglia di controllo (Threshold) e se l'attivazione avviene al superamento o al di sotto della soglia.

È possibile indicare anche un tempo minimo.

![Azioni se/allora – Figura 10](/img/konfiguration-wenndann-aktionen/10.png)

## Azioni «allora»

Non appena si verificano gli eventi «se», vengono attivate le azioni «allora».

Sono disponibili le seguenti azioni «allora»:

- Allarme (Alarm)

- Accensione/spegnimento (Ein-/Ausschalten)

- Regolazione Pico (Pico Regelung) (gestione dinamica del carico per le stazioni di ricarica e ottimizzazione solare)


![Allarme](/img/konfiguration-wenndann-aktionen/11.png)

[Allarme](/konfiguration/wenndann-aktionen/alarme)

Quando si verificano gli eventi «se», viene inviata un'e-mail. Devono essere effettuate le seguenti impostazioni:

- Nome dell'allarme

- Soggetto (Subjekt): oggetto delle e-mail di allarme

- Messaggio (Nachricht): testo contenuto nell'e-mail di allarme


Nel soggetto (oggetto) e nel messaggio è possibile definire dei segnaposto. AlarmnName e EventActionName vengono poi sostituiti, nell'e-mail inviata, rispettivamente dal "nome dell'allarme" e dal "nome dell'evento se-allora" inseriti.

![Accensione / spegnimento](/img/konfiguration-wenndann-aktionen/12.png)

Accensione/spegnimento (Ein- /Ausschalten)

Quando si verificano gli eventi «se», il dispositivo selezionato commuta. È possibile selezionare anche cartelle; in tal caso vengono commutati di conseguenza tutti i dispositivi commutabili presenti nella cartella.

Nota: i contatori dispongono di stati di commutazione solo se questi sono stati attivati anche nell'hardware.

Devono essere effettuate le seguenti impostazioni:

- Quale contatore o quale cartella deve essere commutato

- Come deve essere commutato?

    - On (Ein)

    - Off (Aus)

    - Commuta (Umschalten) (solo smart-me Plug)


![Azioni se/allora – Figura 13](/img/konfiguration-wenndann-aktionen/13.png)

## Esempi: comando del boiler con SE/ALLORA

[Esempio di comando del boiler](/konfiguration/wenndann-aktionen/beispiel-boilersteuerung)

## Esempi: comandi RCP

### Pompa di calore RCP con comando SG-Ready in base al valore di misura del bilancio

La configurazione illustra la struttura del comando di una pompa di calore in funzione della misurazione del bilancio con funzione SG-Ready.

Obiettivo: la pompa di calore deve poter essere comandata tramite due contatti elettrici (contatore Telstar S0\_0 e S1) in quattro livelli di potenza.

SG-Ready o Smartgrid-Ready è una logica di comando che con due segnali rappresenta 4 stati secondo lo schema seguente:

Stato operativo 1: S0\_0 OFF e S1 OFF --> pompa di calore OFF (0W)
Stato operativo 2: S0\_0 OFF e S1 ON --> pompa di calore livello di potenza 1 (800W)
Stato operativo 3: S0\_0 ON e S1 OFF --> pompa di calore livello di potenza 2 (2800W)
Stato operativo 4: S0\_0 ON e S1 ON --> pompa di calore livello di potenza 3 (5800W)

Per realizzare correttamente una configurazione di questo tipo è necessaria una cosiddetta statemachine (macchina a stati).
Per 4 livelli di potenza dobbiamo quindi disporre ogni volta di un'azione per passare da un livello al successivo e per tornare indietro.

La commutazione avviene nei livelli di potenza:

Livello 0--> 1: eccedenza di >800W
Livello 1--> 2: eccedenza di >2000W
Livello 2--> 3: eccedenza di >3000W

Livello 3 -->2: prelievo di >500W
Livello 2 -->1: prelievo di >500W
Livello 1-->0: prelievo di >200W

Per ogni livello, nell'istruzione «se» si verifica in quale livello ci troviamo e contemporaneamente si controlla anche il valore di bilancio.
Nell'azione «allora» indichiamo a quale livello si deve passare se tutte le azioni «se» sono soddisfatte.

Importante: la commutazione non deve avvenire immediatamente e, per ogni livello, dovrebbe essere impostata su ca. 5 minuti tramite il tempo minimo del valore misurato.

![Azioni se/allora – Figura 14](/img/konfiguration-wenndann-aktionen/14.png)

![Azioni se/allora – Figura 15](/img/konfiguration-wenndann-aktionen/15.png)

![Azioni se/allora – Figura 16](/img/konfiguration-wenndann-aktionen/16.png)

Azione 1: 1\_Livello 0 --> 1 ON

![Azioni se/allora – Figura 17](/img/konfiguration-wenndann-aktionen/17.png)

Azione 2: 1\_Livello 1 --> 2 ON

![Azioni se/allora – Figura 18](/img/konfiguration-wenndann-aktionen/18.png)

Azione 3: 1\_Livello 2 --> 3 ON

![Azioni se/allora – Figura 19](/img/konfiguration-wenndann-aktionen/19.png)

2\_Livello 3 --> 2 OFF

![Azioni se/allora – Figura 20](/img/konfiguration-wenndann-aktionen/20.png)

2\_Livello 2--> 1 OFF

![Azioni se/allora – Figura 21](/img/konfiguration-wenndann-aktionen/21.png)

2\_Livello 1 --> 0 OFF

![Azioni se/allora – Figura 22](/img/konfiguration-wenndann-aktionen/22.png)

[Definire le fasce tariffarie](/konfiguration/wenndann-aktionen/tarifzeiten-definieren)

[Comando del boiler SE / ALLORA](/konfiguration/wenndann-aktionen/beispiel-boilersteuerung)

[Definire gli allarmi](/konfiguration/wenndann-aktionen/alarme)
