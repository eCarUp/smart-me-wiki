---
title: 'Errori Pico'
slug: '/stoerungsbehebung/pico-fehler'
description: 'In questa pagina vengono spiegati gli errori noti di Pico.'
sidebar_label: 'Errori Pico'
---
In questa pagina vengono spiegati gli errori noti di Pico.

### L'RFID non viene riconosciuto.

Significato: 

- Durante la scansione dell'RFID non viene visualizzato né il codice QR né il logo RFID.




Possibili cause dell'errore:

- La carta RFID è difettosa

- Pico presenta un errore




Provvedimento:

- Riavviare Pico. Se il riavvio ha risolto il problema, saremmo grati di ricevere un'e-mail a [support@smart-me.com](mailto:support@smart-me.com). Indicare la data dell'evento e il numero di serie di Pico.

- Provare con una nuova carta RFID

### Potenza di ricarica ridotta

Se Pico eroga meno potenza del dovuto, è possibile che una fase non sia collegata correttamente o che sia scattato un fusibile. Cliccando su "Normale" ("Normal") è possibile visualizzare le tensioni e le correnti, in modo simile a quanto avviene per i contatori elettrici.

Verificare lì la tensione delle tre fasi: circa 230 V sono normali. Se una fase indica 0 V, è priva di corrente. In questo caso far controllare il fusibile e il collegamento da un elettricista qualificato.

### Schermo nero (nessuna visualizzazione)

<div className="row">
<div className="col col--8">

Significato: 

- Lo schermo di Pico non visualizza nulla. 

Possibili cause dell'errore:

- Pico non è alimentata

- L'interruttore differenziale (FI) è scattato

- Pico presenta un errore nel software locale

Provvedimento:

- Se Pico è offline

    - Passo 1: togliere la corrente e riaccendere.

    - Passo 2: verificare se la Application Version è 1.xx ([Verificare la versione hardware](https://webforms.smart-me.com/connect/deviceoverview.aspx)),  in caso affermativo, [compilare l'RMA](/rma-antragsformular-schweiz) con la descrizione dell'errore: schermo nero con Application Version 1.xx

    - Passo 3: se non è d'aiuto, rivolgersi al supporto.

- Se Pico è online, può essere riavviata tramite il portale smart-me. (Selezionare Pico / ingranaggio in alto a destra / Azioni avanzate (Erweiterte Aktionen) / Riavvio (Neustart))

- Se scatta l'interruttore differenziale, può trattarsi di un caso isolato. Se dovesse verificarsi più spesso, contattateci. Fanno eccezione "IONIQ 5" e "Zoé": con queste auto, in singoli casi, l'interruttore differenziale scatta al termine della sessione di ricarica; come produttori di stazioni di ricarica non possiamo farci nulla.

</div>
<div className="col col--4 bild--voll">

![Errori Pico – Figura 1](/img/stoerungsbehebung-pico-fehler/01.png)

</div>
</div>

### L'auto è collegata e la stazione di ricarica non reagisce

Quando si collega un'auto, normalmente con 

- Authentication None 

    - l'immagine di standby dovrebbe scomparire e dovrebbe apparire una sequenza con l'avvio della ricarica

- Authentication eCarUp Backend 

    - dovrebbe apparire l'immagine con "Auth RFID App".


Se ciò non avviene, procedere come segue

- Verificare sull'auto che il cavo sia inserito correttamente.

- Assicurarsi che sulla Pico il cavo sia inserito fino in fondo.


Se continua a non reagire, il gestore della stazione deve verificare se alla stazione è collegato un cavo fisso.

- In caso affermativo, assicurarsi che nel portale smart-me sia attivata l'opzione "Cavo sempre bloccato in modo fisso" ("Kabel immer fest verriegelt"). 

- In caso contrario, provvedere in tal senso.

### Warn RDC

<div className="row">
<div className="col col--8">

Cavo o auto (nella maggior parte dei casi)



Significato: 

- Problema con il sensore RDC (residual current device). L'RCD è un dispositivo di protezione delle persone nell'impianto elettrico.




Possibili cause dell'errore:

- Un cavo di ricarica umido, collegato in modo fisso.

- Un cavo di ricarica che si è congelato durante la notte e poi scongelato.

- Difetto del cavo o dell'auto. Lo si può verificare ricaricando un'altra auto alla stazione oppure ricaricando l'auto che causa l'errore a un'altra Pico.

- Difetto dell'elettronica di Pico, ad es. danni causati dall'acqua.




Provvedimento:

- Se l'errore è scattato, la stazione deve essere riavviata per ripristinare l'errore.

</div>
<div className="col col--4 bild--voll">

![Errori Pico – Figura 2](/img/stoerungsbehebung-pico-fehler/02.png)

</div>
</div>

### Cable Lock Error

<div className="row">
<div className="col col--8">

Significato: 

- Questo errore appare quando il cavo non può essere bloccato (ad es. se il connettore non è inserito correttamente).


Provvedimento: 

- Riavviare una volta  Pico, tramite il cloud oppure localmente. In questo modo il sensore per il blocco del cavo viene ricalibrato.

- Nella maggior parte dei casi è sufficiente anche inserire correttamente il cavo (con un po' di forza) e riprovare.


Visualizzazione nel portale

- Blocco del cavo non riuscito (Kabelverriegelung fehlgeschlagen)

</div>
<div className="col col--4 bild--voll">

![Errori Pico – Figura 3](/img/stoerungsbehebung-pico-fehler/03_EN.png)

</div>
</div>

![Errori Pico – Figura 4](/img/stoerungsbehebung-pico-fehler/04.png)

### Error 1

<div className="row">
<div className="col col--8">

Significato: 

- Non è stato trovato alcun modulo WiFi




Provvedimento: 

- Se un riavvio non porta al risultato desiderato, occorre compilare un RMA. Descrizione dell'errore: Error 1

</div>
<div className="col col--4 bild--voll">

![Errori Pico – Figura 5](/img/stoerungsbehebung-pico-fehler/05.png)

</div>
</div>

### Error 2

<div className="row">
<div className="col col--8">

Significato:  

- Errore di comunicazione interno




Provvedimento: 

- Se un riavvio non porta al risultato desiderato, occorre compilare un RMA. Descrizione dell'errore: Error 2

</div>
<div className="col col--4 bild--voll">

![Errori Pico – Figura 6](/img/stoerungsbehebung-pico-fehler/06.png)

</div>
</div>

### Error 3

<div className="row">
<div className="col col--8">

Significato:  

- Un errore del misuratore di corrente MID




Provvedimento: 

- Se un riavvio non porta al risultato desiderato, occorre compilare un RMA. Descrizione dell'errore: Error 3

</div>
<div className="col col--4 bild--voll">

![Errori Pico – Figura 7](/img/stoerungsbehebung-pico-fehler/07.png)

</div>
</div>

### Error 4

<div className="row">
<div className="col col--8">

Significato:  

- Il test RCD su Pico non è riuscito.




Provvedimento:

- Vedi WARN RDC

</div>
<div className="col col--4 bild--voll">

![Errori Pico – Figura 8](/img/stoerungsbehebung-pico-fehler/08.png)

</div>
</div>

### P-Limit

<div className="row">
<div className="col col--8">

Significato:

- Tensione troppo bassa &lt;200V

- Distacco del carico attivo: potenza limitata

</div>
<div className="col col--4 bild--voll">

![Errori Pico – Figura 9](/img/stoerungsbehebung-pico-fehler/09.png)

</div>
</div>

### Diode Error

<div className="row">
<div className="col col--8">

Possibili cause dell'errore:

- Il cavo di ricarica è difettoso


Provvedimento:

- Sostituire / controllare il cavo di ricarica

- Su Pico non è necessario alcun provvedimento. Dopo 30 secondi può essere riutilizzata normalmente.

- Verificare che su Pico sia installata almeno la versione 0.0.42. [Aggiornamento del firmware](/konfiguration/firmware-update) 

</div>
<div className="col col--4 bild--voll">

![Errori Pico – Figura 10](/img/stoerungsbehebung-pico-fehler/10_EN.png)

</div>
</div>

### L'auto non si ricarica (la barra è larga solo un pixel e rossa)

<div className="row">
<div className="col col--8">

Visualizzazione:

- La barra inferiore è larga solo un pixel e rossa


Significato: 

- La stazione di ricarica non eroga corrente.


Possibili cause dell'errore:

- La gestione della ricarica non può assegnare corrente alla stazione perché una Pico è sovraccarica.

- La Pico nel gruppo di ricarica non riesce a comunicare tramite mesh con altre Pico dello stesso gruppo di ricarica.


Provvedimenti:

- Verificare che i nodi dispongano di corrente sufficiente.

- Per un'analisi più approfondita, telefonare al supporto.

</div>
<div className="col col--4 bild--voll">

![Errori Pico – Figura 11](/img/stoerungsbehebung-pico-fehler/11.png)

</div>
</div>

### Temperatura elevata

Temperatura elevata (Temperatur hoch)



Significato: 

- L'elevata temperatura interna di Pico comporta una riduzione della potenza di ricarica massima.




Possibili cause dell'errore:

- Irraggiamento solare diretto: l'apparecchio è probabilmente esposto alla luce solare diretta, il che provoca un eccessivo sviluppo di calore.




Provvedimento:

- Eseguire l'aggiornamento del firmware se la versione è inferiore a 0.0.29.

- La luminosità del display di Pico dovrebbe essere impostata al minimo. Questo ha l'effetto maggiore, poiché in tal modo viene generata meno energia direttamente nell'involucro.


Problemi specifici delle auto

- Hyundai Ioniq 5: con quest'auto, in singoli casi, l'interruttore differenziale scatta al termine della sessione di ricarica; come produttori di stazioni di ricarica non possiamo farci nulla, poiché l'interruttore differenziale scatta indipendentemente dalla stazione di ricarica.

- Zoé: i modelli più vecchi devono essere configurati con una corrente di avvio di 10A, poiché con 6A non avviano la ricarica. Un test ha dimostrato che con un cavo di ricarica monofase la ricarica si avvia anche quando sono disponibili solo 6A di corrente di avvio. Con quest'auto, in singoli casi, l'interruttore differenziale scatta al termine della sessione di ricarica; come produttori di stazioni di ricarica non possiamo farci nulla, poiché l'interruttore differenziale scatta indipendentemente dalla stazione di ricarica.

- Renault Kangoo Electric: avvia la ricarica solo a partire da 8A

- Skoda Enyaq: a volte possono trascorrere fino a 1min 30sec prima che la sessione di ricarica si avvii. In alternativa, disattivare il Car-ID: nel portale smart-me sotto Pico → ingranaggio → Impostazioni avanzate (Erweiterte Einstellungen) → Riconoscimento automatico dell'auto (Automatische Auto Erkennung). Nell'app non è possibile. Avviare poi la ricarica con l'app eCarUp o con una carta RFID.

- Audi Q4: la ricarica non si avvia. 

    - Soluzione 1: secondo le prime esperienze del 23.01.2026, il problema potrebbe essere risolto anche con il software Audi più recente. 

    - Soluzione 2: installare su Pico almeno la versione 0.0.33 e disattivare il car-id.

- Dacia Spring: la ricarica non si avvia. Soluzione: installare la versione 0.0.33 e disattivare il car-id su Pico.

- Hyundai Ioniq: l'auto si avvia solo se prima si avvicina la carta RFID e poi si avvia la ricarica. In alternativa occorre disattivare il Car-ID.

- Leapmotor / T03: non gestisce correttamente la commutazione di fase. Se la ricarica viene interrotta dall'auto dopo un  minuto, occorre aprire e richiudere più volte la portiera dell'auto.

- Subaru Solterra: avvia la ricarica solo a partire da 8A e con Car-ID disattivato

- Mazda MX-30: avvia la ricarica solo se il Car-ID è disattivato.

- Honda E:ny1: avvia la ricarica solo a partire da 8A.

- dongfeng box: non gestisce correttamente la commutazione di fase. Se la ricarica viene interrotta dall'auto dopo un minuto, occorre sbloccare la portiera dell'auto dopo 7 minuti, dopodiché la ricarica riprende.
