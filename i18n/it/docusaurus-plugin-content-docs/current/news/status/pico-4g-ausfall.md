---
title: 'Interruzione della comunicazione Pico tramite 4G'
slug: '/news/status/pico-4g-ausfall'
description: 'Aggiornamento di stato 16.01.2026 14h45'
sidebar_label: 'Interruzione della comunicazione Pico tramite 4G'
---
## Aggiornamento di stato 16.01.2026 14h45

Purtroppo dobbiamo comunicarvi che alcune stazioni di ricarica sono ancora interessate dal guasto delle SIM 1nce (fornitore della scheda). 

Poiché una risoluzione del guasto da parte del fornitore esterno non è realistica, abbiamo agito in modo proattivo per mettervi a disposizione una soluzione affidabile.

Esiste una piccola possibilità che la stazione di ricarica torni online durante la notte, cioè a partire dal 17.01.2025 alle 6h00. Non è chiaro quanto sia alta questa probabilità; secondo le conoscenze attuali è considerata bassa.

## Soluzione del problema

Quando applicarla

Se la stazione è attualmente ancora offline e non è connessa a una rete WLAN temporanea.

Soluzione 1: portare online la stazione tramite WLAN o hotspot con la Installer App e poi eseguire un aggiornamento del firmware. 

Soluzione 2: portare online la stazione tramite WLAN o hotspot senza la Installer App e poi eseguire un aggiornamento del firmware. (Non è possibile con alcuni modelli di smartphone)

Soluzione 3: inviate la stazione di ricarica Pico a smart-me AG, RMA-Pico-4G, Riedstrasse 18, 6343 Rotkreuz. Eseguiamo un aggiornamento del firmware e vi rispediamo la Pico. Aggiungete RMA-Pico-4G all'indirizzo per una risoluzione più rapida del problema. Con questa procedura i dati di configurazione non vanno persi. Se ci inviate una Pico, inviate il numero di tracking della Posta a [support@smart-me.com](mailto:support@smart-me.com).

Soluzione 4: compilate una RMA e vi inviamo in anticipo una Pico equivalente. Nel modulo utilizzate la descrizione del guasto "Pico Offline 4G". [Modulo di richiesta RMA](/rma-antragsformular-schweiz). Con questa procedura la nuova Pico deve essere configurata nuovamente.



### Descrizione della soluzione 1: portare online la stazione tramite WLAN o hotspot con la Installer App e poi eseguire un aggiornamento del firmware.

Condizioni quadro

- Raccomandiamo di far eseguire questi passaggi da un partner smart-me.

- Sul posto deve essere creata una rete WLAN temporanea. (ad es. WLAN, router LTE o hotspot dello smartphone).

- Per l'installazione è necessario uno smartphone. Se per l'installazione si crea un hotspot con lo smartphone, sono necessari due smartphone.

- I dati di accesso all'account devono essere noti, poiché il collegamento del dispositivo deve obbligatoriamente avvenire con l'account smart-me esistente.

- L'installazione deve avvenire con la Installer App di smart-me. [Istruzioni Installer App](/konfiguration/inbetriebnahme/smart-me-geraete)  

- Deve essere disponibile una carta RFID per attivare la modalità di installazione.

- Deve essere possibile togliere la corrente alla stazione di ricarica, tramite i fusibili oppure svitandola brevemente.


Procedura

Collegare la Pico alla WLAN temporanea.

- Mettere a disposizione una WLAN temporanea. La WLAN temporanea non deve contenere caratteri come ä, ö, ü e $. Caratteri da a a z e da A a Z, da 0 a 9, -, \_ o uno spazio sono consentiti senza problemi. 

    - Caratteri consentiti: l'SSID supporta solo caratteri ASCII, escluso il carattere $.  [Link a Wikipedia](https://de.wikipedia.org/wiki/American_Standard_Code_for_Information_Interchange) 

    - Info sull'hotspot iOS: con iOS l'hotspot viene creato con il nome dello smartphone. Se il nome dello smartphone viene modificato, cambia anche il nome dell'hotspot.

- Per poter eseguire un'installazione, occorre togliere la corrente alla stazione di ricarica. La connessione alla WLAN temporanea deve poi avvenire entro 15 minuti, altrimenti la modalità di installazione non è più attiva. 

- Se dopo aver tolto la corrente la stazione rimane nera per almeno 5 minuti o resta bloccata su HI, occorre compilare una RMA. Vedi soluzione 4.

- Importante per il passaggio successivo: l'installazione deve avvenire nell'account in cui la Pico è attualmente offline.

- Eseguire l'installazione con la Installer App di smart-me. [Istruzioni Installer App](/konfiguration/inbetriebnahme/smart-me-geraete).

    - Se al passaggio 5 non compare l'SSID ma ad es. &lt;&lt;unknown>>, occorre attivare la localizzazione e l'app deve potervi accedere.

    - Se al passaggio 6 l'app non reagisce correttamente, occorre attivare esplicitamente la fotocamera nelle autorizzazioni delle impostazioni.

    - Se l'app è stata appena reinstallata, a volte la prima volta può non funzionare: in tal caso chiudete l'app e riapritela.

- Dopo l'installazione la stazione dovrebbe essere di nuovo online.


Eseguire l'aggiornamento della Pico. 

- Accedere alla piattaforma smart-me con un browser: [https://portalweb.smart-me.com/Login](https://portalweb.smart-me.com/Login) 

- Aprire il link [https://webforms.smart-me.com/Connect/DeviceOverview.aspx](https://webforms.smart-me.com/Connect/DeviceOverview.aspx).

- Cercare la stazione ed eseguire "update communication". Quando la versione più recente è installata, questa è la 0.0.36 o la 0.0.37

- Lasciare aperta la finestra per seguire l'avanzamento. 

- Attendere il completamento, che può richiedere fino a 30 minuti.

- Quando le installazioni sulle Pico sono terminate, la WLAN temporanea può essere disattivata e le stazioni di ricarica si riconnettono al 4G entro 5 minuti


Procedura con più stazioni nella stessa ubicazione

- Limitazione con l'hotspot dello smartphone: la maggior parte degli smartphone supporta solo 5 dispositivi connessi contemporaneamente. Un'installazione con l'hotspot dello smartphone è quindi possibile solo con max. 5 dispositivi contemporaneamente.

- In questo caso è meglio, come primo passaggio, collegare tutte le stazioni alla WLAN temporanea


- In questo caso è meglio, come secondo passaggio per l'aggiornamento della Pico, aprire più volte il link ([https://webforms.smart-me.com/Connect/DeviceOverview.aspx](https://webforms.smart-me.com/Connect/DeviceOverview.aspx)) per eseguire gli aggiornamenti contemporaneamente.


### Descrizione della soluzione 2: portare online la stazione tramite WLAN o hotspot senza la Installer App e poi eseguire un aggiornamento del firmware.

Per chi la soluzione 2 è migliore della soluzione 1.

- Per persone tecnicamente esperte può essere, a seconda dei casi, un po' più rapida.

- Se non siete sicuri, eseguite la soluzione 1.


Condizioni quadro

- Raccomandiamo di far eseguire questi passaggi da un partner smart-me.

- Sul posto deve essere creata una rete WLAN temporanea. (ad es. WLAN, router LTE o hotspot dello smartphone).

- Per l'installazione è necessario uno smartphone. Se per l'installazione si crea un hotspot con lo smartphone, sono necessari due smartphone.

- I dati di accesso all'account devono essere noti.

- Deve essere disponibile una carta RFID per attivare la modalità di installazione.

- Deve essere possibile togliere la corrente alla stazione di ricarica, tramite i fusibili oppure svitandola brevemente.


Procedura

Scrivere la connessione WLAN sulla Pico.

- Mettere a disposizione una WLAN temporanea. (Può essere messa a disposizione anche solo all'ultimo passaggio prima dell'aggiornamento, se è disponibile un solo smartphone) La WLAN temporanea non deve contenere caratteri come ä, ö, ü e $. Caratteri da a a z e da A a Z, da 0 a 9, -, \_ o uno spazio sono consentiti senza problemi. 

    - Caratteri consentiti: l'SSID supporta solo caratteri ASCII, escluso il carattere $.  Link a Wikipedia 

    - Info sull'hotspot iOS: con iOS l'hotspot viene creato con il nome dello smartphone. Se il nome dello smartphone viene modificato, cambia anche il nome dell'hotspot.

- Per poter eseguire un'installazione, occorre togliere la corrente alla stazione di ricarica. La connessione alla WLAN temporanea deve poi avvenire entro 15 minuti, altrimenti la modalità di installazione non è più attiva. 

- Se dopo aver tolto la corrente la stazione rimane nera per almeno 5 minuti o resta bloccata su HI, occorre compilare una RMA. Vedi soluzione 4.

- Avvicinare la carta RFID affinché si avvii la modalità di installazione.

- Connettersi alla WLAN della Pico, ad es. smart-me\_7002222

- Attendere 30 secondi e verificare se sullo smartphone compare un pop-up in cui occorre confermare di mantenere la connessione anche se questa non dispone di una connessione Internet.

- Con il browser andare su 192.198.1.1.

    - Con alcuni smartphone, per questo passaggio il 4G deve essere disattivato.

- Inserire SSID e password

- Selezionare Add Profile

- Selezionare Reboot

- Dopo la configurazione la stazione dovrebbe tornare online.


Eseguire l'aggiornamento della Pico. 

- Accedere alla piattaforma smart-me con un browser: [https://portalweb.smart-me.com/Login](https://portalweb.smart-me.com/Login) 

- Aprire il link [https://webforms.smart-me.com/Connect/DeviceOverview.aspx](https://webforms.smart-me.com/Connect/DeviceOverview.aspx).

- Cercare la stazione ed eseguire "update communication". Quando la versione più recente è installata, questa è la 0.0.36 o la 0.0.37

- Lasciare aperta la finestra per seguire l'avanzamento. 

- Attendere il completamento, che può richiedere fino a 30 minuti.

- Quando le installazioni sulle Pico sono terminate, la WLAN temporanea può essere disattivata e le stazioni di ricarica si riconnettono al 4G entro 5 minuti


Procedura con più stazioni nella stessa ubicazione

- Limitazione con l'hotspot dello smartphone: la maggior parte degli smartphone supporta solo 5 dispositivi connessi contemporaneamente. Un'installazione con l'hotspot dello smartphone è quindi possibile solo con max. 5 dispositivi contemporaneamente.

- In questo caso è meglio, come primo passaggio, collegare tutte le stazioni alla WLAN temporanea


- In questo caso è meglio, come secondo passaggio per l'aggiornamento della Pico, aprire più volte il link ([https://webforms.smart-me.com/Connect/DeviceOverview.aspx](https://webforms.smart-me.com/Connect/DeviceOverview.aspx)) per eseguire gli aggiornamenti contemporaneamente.
