---
title: 'Contatore offline'
slug: '/stoerungsbehebung/zaehler-offline'
description: 'In questa pagina vengono illustrati i passaggi noti per riportare online un contatore di elettricità smart-me che si trova offline.'
sidebar_label: 'Contatore offline'
---
In questa pagina vengono illustrati i passaggi noti per riportare online un contatore di elettricità smart-me che si trova offline. 

## Buono a sapersi

### Come riconosco se un contatore è offline?

<div className="row">
<div className="col col--8">

Un contatore smart-me è offline quando non si è più annunciato nel cloud da oltre 15 minuti. Lo si può stabilire verificando l'ultima connessione sul contatore.

</div>
<div className="col col--4 bild--mitte">

![Ultima connessione](/img/stoerungsbehebung-zaehler-offline/01.png)

</div>
</div>

![Contatore offline – Figura 2](/img/stoerungsbehebung-zaehler-offline/02.png)

Inoltre, **Sistema → Stato** (System → Status) offre una panoramica di tutti i dispositivi

### Versione firmware (Telstar 80A e Telstar CT)

Fino alle versioni FW 1.16 e 1.17 comprese, sul Telstar CT e sul Telstar 80A sono stati apportati diversi adeguamenti per migliorare la stabilità della connessione WiFi. Per questo motivo consigliamo sempre di verificare brevemente se sul contatore è installata la versione più recente e, se necessario, di aggiornarla. [Aggiornamento del firmware](/konfiguration/firmware-update) 

Se un contatore con la versione firmware più recente è offline nonostante i contatori vicini siano online, ti preghiamo di segnalarcelo.

### Come salvo una nuova rete sul dispositivo smart-me?

Vedi sotto Reinstallare il contatore

### Reinstallare il contatore

Con una reinstallazione è possibile salvare un nuovo WiFi sul contatore. L'installazione deve essere eseguita dall'account in cui il contatore è offline. Il cloud smart-me riconosce i dispositivi noti e aggiunge i nuovi dati senza modificare quelli esistenti.

La reinstallazione avviene con la stessa procedura descritta nella [messa in servizio](/konfiguration/inbetriebnahme). Nell'app selezionare il + in alto a destra e reinstallare il dispositivo. Il nuovo SSID e la nuova password vengono salvati automaticamente sul dispositivo. È importante assicurarsi di aver effettuato l'accesso con l'account corretto.

### Circoscrivere il problema

È importante innanzitutto individuare a grandi linee la causa del problema di connessione. Se più contatori perdono la connessione (sono offline) quasi nello stesso momento, ciò indica probabilmente problemi con l'access point, il router o la connessione Internet.

I possibili problemi potrebbero essere:

- L'access point o il router ha un problema. In questi casi può essere utile riavviare il router o l'access point. Dopo il riavvio, i nostri dispositivi dovrebbero normalmente ristabilire una connessione con il cloud smart-me entro pochi minuti.

- È stato attivato un nuovo provider Internet o è stato definito un nuovo SSID (nome della rete WLAN). In questo caso devi salvare la nuova rete su ogni dispositivo smart-me, affinché possano connettersi di nuovo.

- Con le connessioni Internet mobili è possibile che l'abbonamento non sia stato pagato. Assicurati che i pagamenti per l'Internet mobile siano in regola.


Se solo un singolo contatore o un piccolo gruppo di contatori ha perso la connessione, il problema risiede di norma piuttosto nel contatore smart-me interessato.

## Riportare online il contatore

La seguente guida propone una procedura uniforme per riportare online un contatore. 

Tieni conto dei seguenti requisiti:

- Questa procedura presuppone che Internet sia configurato correttamente e soddisfi tutti i requisiti necessari.

- Assicurati che un altro contatore nello stesso account, che secondo la pianificazione dovrebbe essere connesso allo stesso router o access point, sia online. In questo modo si garantisce che il problema non sia causato né dall'hardware Internet né dai relativi requisiti.


### Telstar 80A e Telstar CT

- Il numero di serie inizia con 63\*: Telstar 80A

- Il numero di serie inizia con 62\*: Telstar CT

#### 1\. Riavviare il contatore

Queste indicazioni servono solo a spiegare come si procede; più avanti può essere richiesto di riavviare il contatore per riportarlo online. 

Forzare il riavvio: 

- Premere T1 e T2 per 10 secondi. Durante il riavvio il display si spegne brevemente.

Come riconosco il riavvio:

- Il contatore si spegne brevemente e sul display non viene più visualizzato nulla.

Comportamento quando il contatore torna online:

- In alto a destra sullo schermo, subito dopo il riavvio, il segnale di ricezione alterna tra X e ricezione. 

- Il contatore è online quando, dopo circa 1 minuto, il segnale di ricezione in alto a destra sul display è acceso in modo permanente e nero.

- Verificare brevemente se il contatore è online nel cloud.

- Verificare se è disponibile un [aggiornamento del firmware](/konfiguration/firmware-update). In caso affermativo, aggiornare tutti i contatori.

Comportamento quando il contatore non torna online:

- In alto a destra sullo schermo, dopo il riavvio, il segnale di ricezione alterna tra X e ricezione per più di 2 minuti, senza che il contatore torni online.

- Se ciò non aiuta, chiamare il supporto.

![Contatore offline – Figura 3](/img/stoerungsbehebung-zaehler-offline/03.gif)

#### 2\. Verifica all'arrivo

<div className="row">
<div className="col col--7">

All'arrivo si possono verificare i seguenti punti. Se è già stato modificato qualcosa sul contatore, è importante non apportare ulteriori modifiche al contatore per almeno 5 minuti. È anche possibile chiedere al cliente sul posto un video di 30 secondi del contatore, per poter valutare meglio la situazione. 

</div>
<div className="col col--5 bild--mitte">

![Contatore offline – Figura 4](/img/stoerungsbehebung-zaehler-offline/04.gif)

</div>
</div>

#### 3\. Il contatore alterna tra X e simbolo di ricezione:

- Verificare se, premendo il tasto T1 per 10 secondi, il simbolo di ricezione sul display alterna tra chiaro e scuro. In caso contrario, chiama il supporto.

- Soluzione 1: premi contemporaneamente T1 e T2: il contatore dovrebbe spegnersi brevemente. Attendi 1 minuto e verifica se il contatore è di nuovo online.

- Soluzione 2: reinstalla il contatore. Seleziona l'account di destinazione e non eliminare in nessun caso il contatore nell'account.

- Soluzione 3: chiamare il supporto 


#### 4\. Il display è spento:

- Soluzione 1: verificare che sia collegata almeno la fase 1

- Soluzione 2: verificare che il conduttore neutro sia collegato correttamente. 

- Soluzione 3: se è possibile senza grande dispendio, rimuovere il fusibile e reinserirlo. 

- Soluzione 4: se dopo le soluzioni 1 e 2 il display è ancora permanentemente nero, il contatore è difettoso. In questo caso si può compilare un [modulo di richiesta RMA](/rma-antragsformular-schweiz) (descrizione dell'errore: display spento Code:dd).


#### 5\. Il display si spegne ripetutamente:

- Descrizione del problema: il contatore visualizza qualcosa. Dopo un momento non visualizza più nulla per alcuni secondi. Poi si riaccende, ecc...

- Soluzione 1: verificare se il conduttore neutro è collegato e cablato correttamente. 

- Soluzione 2: chiamare il supporto 


#### 6\. Il contatore genera una WLAN locale per più di 5 minuti:

- Come riconosco questo stato: il segnale di ricezione in alto a destra sul display alterna tra ricezione chiara e scura.

- In questo caso, ciò indica che il tasto T1 è bloccato.

- Soluzione 1: provare a sbloccare il tasto T1. 

- Soluzione 2: compilare un [modulo di richiesta RMA](/rma-antragsformular-schweiz) (descrizione dell'errore: tasto T1 bloccato Code:tk).


#### 7\. Il contatore visualizza permanentemente una X in alto a destra:

- Soluzione 1: verificare se il display si spegne ripetutamente. In tal caso, consultare la soluzione nella sezione precedente "Il display si spegne ripetutamente".

- Soluzione 2: riavviare il contatore (vedi descrizione sopra)

- Soluzione 3: se è possibile senza grande dispendio, rimuovere il fusibile e reinserirlo. 

- Soluzione 4: se dopo le soluzioni 1 e 2 viene ancora visualizzata permanentemente una X, il contatore è difettoso. In questo caso si può compilare un [modulo di richiesta RMA](/rma-antragsformular-schweiz) (descrizione dell'errore: la X viene sempre visualizzata Code:xx).


#### 8\. Il contatore non riesce a connettersi alla WLAN:

- Il segnale di ricezione in alto a destra sul display alterna tra ricezione e X.


- Soluzione 1: riavviare il contatore (vedi descrizione sopra)

- Soluzione 2: questa va applicata solo se nelle vicinanze non c'è nessun altro contatore online. Con lo smartphone creare un hotspot con lo stesso SSID e la stessa password del WiFi esistente. Poi riavviare nuovamente il contatore e verificare se si connette tramite l'hotspot dello smartphone. Se il contatore si connette tramite l'hotspot, ciò indica un problema con il router WLAN o l'access point. Va tenuto presente che la maggior parte degli smartphone consente a un massimo di cinque dispositivi di stabilire una connessione tramite l'hotspot.

- Soluzione 3: se è possibile senza grande dispendio, rimuovere il fusibile e reinserirlo. 

- Soluzione 4: chiamare il supporto 


### Trifase 80A (vecchia versione)

- Il numero di serie inizia con 60\*: trifase 80A


#### 1. Riavviare il contatore


Queste indicazioni servono solo a spiegare come si procede. Più avanti può essere richiesto di riavviare il contatore per riportarlo online. 

Forzare il riavvio: 

- Premere T1 e T2 per 10 secondi. Il display visualizza 888888 per 1-2 secondi.


Come riconosco il riavvio?

- Il display del contatore visualizza 888888 per 1-2 secondi.


Comportamento quando il contatore torna online:

- In alto a sinistra sullo schermo, subito dopo il riavvio, il segnale WiFi alterna tra WiFi con e senza punto esclamativo.

- Il contatore è online quando, dopo circa 1 minuto, il segnale WiFi in alto a sinistra sul display viene visualizzato permanentemente senza punto esclamativo.

- Verificare brevemente se il contatore è online nel cloud.

- Verificare se è disponibile un [aggiornamento del firmware](/konfiguration/firmware-update). In caso affermativo, aggiornare tutti i contatori.


Comportamento quando il contatore non torna online:

- In alto a sinistra sullo schermo, dopo il riavvio, il segnale WiFi alterna tra WiFi con e senza punto esclamativo per più di 2 minuti, senza che il contatore torni online.

- Se ciò non aiuta, chiamare il supporto.


#### Verifica all'arrivo

<div className="row">
<div className="col col--6">

All'arrivo si possono verificare i seguenti punti. Se è già stato modificato qualcosa sul contatore, è importante non apportare ulteriori modifiche al contatore per almeno 5 minuti. È anche possibile chiedere al cliente sul posto un video di 30 secondi del contatore, per poter valutare meglio la situazione. 

</div>
<div className="col col--6 bild--mitte">

![Contatore offline – Figura 5](/img/stoerungsbehebung-zaehler-offline/05.gif)

</div>
</div>

Il contatore è spento:

- Soluzione 1: verificare che almeno la fase 1 e il conduttore neutro siano collegati correttamente. 

- Soluzione 2: se è possibile senza grande dispendio, rimuovere il fusibile e reinserirlo. 

- Soluzione 3: se dopo le soluzioni 1 e 2 il display è ancora permanentemente nero, il contatore è difettoso.


Sul display viene visualizzato 888888:

- Soluzione 1: riavviare il contatore

- Soluzione 2: se è possibile senza grande dispendio, rimuovere il fusibile e reinserirlo. 

- Soluzione 3: se dopo le soluzioni 1 e 2 viene ancora visualizzato 888888, il contatore è difettoso.


Il contatore genera una WLAN locale per più di 5 minuti:

- Come riconosco questo stato: il segnale WiFi in alto a sinistra sul display viene visualizzato alternativamente con e senza punto esclamativo.

- In questo caso, ciò indica che il tasto T1 è bloccato.

- Soluzione 1: provare a sbloccare il tasto T1

- Soluzione 2: se dopo la soluzione 1 viene ancora generata una WLAN locale, il contatore è difettoso.


Il contatore non riesce a connettersi alla WLAN:

- Come riconosco questo stato: il segnale WiFi in alto a sinistra sul display viene visualizzato con il punto esclamativo.


- Soluzione 1: riavviare il contatore (vedi descrizione sopra)

- Soluzione 2: con lo smartphone creare un hotspot con lo stesso SSID e la stessa password del WiFi esistente. Poi riavviare nuovamente il contatore e verificare se si connette tramite l'hotspot dello smartphone. Se il contatore si connette tramite l'hotspot, ciò indica un problema con il router WLAN o l'access point. Va tenuto presente che la maggior parte degli smartphone consente a un massimo di cinque dispositivi di stabilire una connessione tramite l'hotspot.

- Soluzione 3: se è possibile senza grande dispendio, rimuovere il fusibile e reinserirlo. 

- Soluzione 4: chiamare il supporto


### Stazione Bauer

- Il simbolo nel portale smart-me è quello di un distributore di carburante e non un fulmine

- Il numero di serie inizia con 60\*: contatore trifase 80A (vecchio)

- Il numero di serie inizia con 62\*: Telstar 80A (nuovo)


#### Verifica all'arrivo

- -   Chiamare il supporto. Guida in preparazione.


## Qualità della connessione

### Qualità di ricezione WLAN del Pico

<div className="row">
<div className="col col--5">

A partire dalla versione FW 0.0.18, la qualità di ricezione WLAN viene visualizzata nel portale smart-me. [Aggiornamento del firmware](/konfiguration/firmware-update) 

Questa informazione può essere richiamata da tutti gli account tramite l'[API](/schnittstellen/api) con il comando "GET /api/AdditionalDeviceInformation/&#123;id&#125;".

- -   Pico: WiFi (0 = unknown, da -1 a -49 = excellent, da -50 a -59 = very good, da -60 a -69 = good, da -70 a -99 = low) (-99 scarsa, -1 buona)

    - Pico: Mobile (0 = unknown, da 1 a -74 = excellent, da -75 a -84 = good, da -85 a -94 = low) (-99 scarsa, -1 buona)

</div>
<div className="col col--7 bild--mitte">

![Contatore offline – Figura 6](/img/stoerungsbehebung-zaehler-offline/06.png)

</div>
</div>

### I partner Gold possono verificare online il tipo e la qualità della connessione di Telstar e Pico.

<div className="row">
<div className="col col--7">

- Accedere all'account partner Gold

- Setup (Konfiguration)

- Partner (Partner)

- Gestione dei dispositivi (Geräteverwaltung) (con molti dispositivi può richiedere un po' di tempo)

- Viene visualizzata una nuova colonna con il tipo di connessione

- La qualità viene visualizzata tra parentesi.

    - Telstar: WiFi &lt;= 40 può causare connessioni instabili (0 scarsa / 100 buona)

    - Pico: WiFi (0 = unknown, da -1 a -49 = excellent, da -50 a -59 = very good, da -60 a -69 = good, da -70 a -99 = low) (-99 scarsa, -1 buona)

    - Pico: Mobile (0 = unknown, da 1 a -74 = excellent, da -75 a -84 = good, da -85 a -94 = low) (-99 scarsa, -1 buona)

Questa informazione può essere richiamata da tutti gli account tramite l'[API](/schnittstellen/api) con il comando "GET /api/AdditionalDeviceInformation/&#123;id&#125;".

</div>
<div className="col col--5 bild--mitte">

![Contatore offline – Figura 7](/img/stoerungsbehebung-zaehler-offline/07.png)

</div>
</div>
