---
title: 'Messa in servizio dei dispositivi smart-me'
slug: '/konfiguration/inbetriebnahme/smart-me-geraete'
description: 'Requisiti, Installer App e istruzioni passo per passo per la messa in servizio dei contatori e delle stazioni di ricarica smart-me.'
sidebar_label: 'Dispositivi smart-me'
---
<NurSprache sprache="de">

## Video di installazione

Tre video mostrano la messa in servizio passo per passo. Sono in lingua tedesca e sono quindi presenti solo nella versione tedesca di questa pagina.

<div className="row">
<div className="col col--4">

**M-Bus Gateway e Sirius**

<Video src="p_IjROYj34c" title="Video YouTube, mettere online M-Bus Gateway e Sirius – spiegato in 8 passaggi" />

</div>
<div className="col col--4">

**Stazione di ricarica Pico**

<Video src="OQXx0WGF1G4" title="Video YouTube, mettere in servizio la stazione di ricarica Pico – online in 8 passaggi" />

</div>
<div className="col col--4">

**Telstar 80A e CT**

<Video src="3WTB4MQY-gY" title="Video YouTube, installare e mettere online Telstar 80A / CT" />

</div>
</div>

</NurSprache>

## Preparazione

I seguenti punti devono essere soddisfatti prima della messa in servizio

## Requisiti WiFi

- WiFi 802.11 b/g/n 2.4GHz (nessuna rete a 5GHz o rete combinata con lo stesso SSID)

- Le porte 80 UDP e 53 UDP/TCP devono essere aperte verso l'esterno. Nei firewall la porta 80 è spesso abilitata solo per TCP, ma i dispositivi necessitano di UDP.

- La rete necessita di una connessione a Internet.

- L'SSID non deve essere nascosto.

- L'SSID supporta solo simboli ASCII, escluso $ (Ä,Ö,Ü non funzionano)

- I filtri degli indirizzi MAC devono essere disattivati durante l'installazione. (Gli indirizzi MAC dei dispositivi possono essere letti solo tramite ARP)

- La rete necessita di un server DHCP

- La rete non deve utilizzare l'intervallo IP 192.168.4.0/24 (router/gateway 192.168.4.1). Il dispositivo utilizza internamente questo intervallo per il proprio access point.

- SSID max. 28 caratteri

- Password max. 63 caratteri

<details id="hinweis-ip-bereich-192-168-4">
<summary>Nota sull'intervallo IP 192.168.4.0/24</summary>

A ogni riavvio il dispositivo avvia un access point interno con l'indirizzo 192.168.4.1. Se la rete WLAN del cliente si trova nello stesso intervallo, il dispositivo scambia il router per sé stesso. La connessione alla WLAN e l'assegnazione dell'IP tramite DHCP funzionano, ma le richieste DNS e i dati verso il cloud non arrivano a destinazione.

Sintomi tipici:

- Il dispositivo si connette alla WLAN, trasmette solo pochi KB e rimane offline.

- Tramite l'hotspot di un cellulare va online e in seguito continua a funzionare anche nella WLAN del cliente.

- Dopo un riavvio o un'interruzione di corrente è di nuovo offline.

Soluzione: assegnare alla WLAN un altro intervallo IP, ad esempio 192.168.20.0/24. Il modo più semplice è utilizzare una rete o una VLAN separata solo per i dispositivi smart-me. La soluzione provvisoria tramite hotspot funziona solo fino al riavvio successivo.

</details>

## Account smart-me

Consigliamo di creare un account in anticipo e separatamente per ogni installazione. Per la messa in servizio non sono necessarie licenze.

## Installer App

La Installer App gratuita deve essere installata sullo smartphone e devono essere concesse le autorizzazioni necessarie.

IOS: posizione, rete locale, fotocamera

Android: posizione, fotocamera

## Attrezzi speciali

- Pico: una scheda RFID (inclusa nella fornitura)

- Telstar 80A, CT e M-Bus Gateway: un piccolo cacciavite per premere il tasto T1

![Simbolo della smart-me Installer App: due attrezzi incrociati su sfondo blu](/img/konfiguration-inbetriebnahme/01.png)

[App Store](https://apps.apple.com/ch/app/smart-me-installer/id6502614018)

[Play Store](https://play.google.com/store/apps/details?id=smartme.installer&hl=de_CH)

## Installazione

## Guida rapida

1.  Verificare i requisiti WiFi (vedi sopra)

2.  Scaricare l'app gratuita per [Android](https://play.google.com/store/apps/details?id=smartme.installer&hl=de_CH) o [iOS](https://apps.apple.com/ch/app/smart-me-installer/id6502614018).

3.  Concedere le autorizzazioni all'app

4.  Collega il tuo smartphone o tablet alla rete WiFi in cui desideri installare il dispositivo smart-me.

5.  Avvia l'app e accedi con l'account corrispondente oppure crea un account.

6.  Nel menu, verificare con Diagnosi (Diagnose) se i server sono raggiungibili.

7.  Clicca in basso a destra su «Installa dispositivo» («Gerät installieren») (+)

8.  In caso di installazione con WLAN, questa può essere aggiunta in alto.

9.  Clicca in basso a destra su «Aggiungi dispositivo» («Gerät hinzufügen») (+)

10.  Scansiona il codice QR

11.  Per Pico, scegli se desideri utilizzare WLAN o Mobile (4G).

12.  Selezionare «Connetti alla WLAN del dispositivo» («Verbinde mit WLAN des Gerätes»)

13.  Premere T1 o avvicinare la scheda RFID. Nota: la Pico deve essere installata entro 15 minuti dall'inserimento della corrente.

14.  Selezionare "WLAN quick connect"

15.  Attendi che compaia la richiesta di connetterti a smart-me\_xxxxxx.

16.  Attendere che l'installazione sia stata completata con successo.

17.  Assegnare un nome.

18.  Impostazione specifica del dispositivo

     - Telstar CT: impostare il rapporto di trasformazione (selezionare il CT / modificare / inserire il rapporto di trasformazione)

     - M-Bus: la ricerca deve essere avviata tramite il portale web (ingranaggio / avviare la ricerca)

     - Kamstrup:  chiave del contatore (tre ingranaggi / chiave del contatore (Zählerschlüssel) / salvare)

Se l'installazione non riesce, seguire le istruzioni dettagliate con descrizione degli errori.

## Istruzioni dettagliate con descrizione degli errori

<div className="row">
<div className="col col--4">

**1. Connessione WIFI**

Collega lo smartphone alla stessa WLAN a 2,4 GHz in cui dovranno trovarsi in seguito i dispositivi.

</div>
<div className="col col--4">

**2. Creazione / connessione**

<div className="text--center">

![Schermata di benvenuto della Installer App con i pulsanti LOG IN e Registrati (Registrieren)](/img/konfiguration-inbetriebnahme/02.jpg)

</div>

</div>
<div className="col col--4">

**3. Creazione dell'account**

<div className="text--center">

![Modulo di registrazione dell'app con e-mail, password e conferma](/img/konfiguration-inbetriebnahme/04_EN.jpg)

</div>

**Possibili problemi:** se l'indirizzo e-mail è già in uso, è necessario utilizzarne un altro.

</div>
</div>

<div className="row">
<div className="col col--4">

**4. Accesso all'account**

<div className="text--center">

![Modulo di accesso dell'app con e-mail e password](/img/konfiguration-inbetriebnahme/05_EN.jpg)

</div>

**Possibili problemi:** se non è possibile effettuare l'accesso, verifica che la WLAN disponga di una connessione a Internet e che nome utente e password siano corretti.

</div>
<div className="col col--4">

**5. Diagnosi**

<div className="text--center">

![Controllo WLAN con intensità del segnale, frequenza WLAN e raggiungibilità del server](/img/konfiguration-inbetriebnahme/06.png)

</div>

Questo passaggio è facoltativo. È importante che «Server raggiungibile» («Server erreichbar») sia su *Yes*.

Se compare l'avviso relativo alla rete a 5 GHz, deve essere disponibile anche una rete a 2,4 GHz. Non è possibile obbligare lo smartphone a utilizzarla — per questo si tratta solo di un avviso.

</div>
<div className="col col--4">

**6. Clicca su «Aggiungi dispositivo» («Gerät hinzufügen») (+)**

<div className="text--center">

![Elenco dei dispositivi vuoto dell'app con il pulsante più in basso a destra](/img/konfiguration-inbetriebnahme/07_EN.jpg)

</div>

</div>
</div>

<div className="row">
<div className="col col--4">

**7. Clicca su «Modifica» («Editieren»)**

<div className="text--center">

![Elenco dei dispositivi con Modifica (Editieren) evidenziato in verde accanto alla WLAN di installazione](/img/konfiguration-inbetriebnahme/08_EN.jpg)

</div>

**Nota:** questo passaggio non è necessario se le Pico vengono messe in servizio tramite 4G.

</div>
<div className="col col--4">

**8. Inserisci la password della WLAN**

<div className="text--center">

![Campo di immissione per la password della WLAN di installazione](/img/konfiguration-inbetriebnahme/09_EN.jpg)

</div>

**Possibili problemi:** se come SSID compare `<<unknown>>`, la posizione deve essere attivata e lo smartphone deve essere connesso a una WLAN.

</div>
<div className="col col--4">

**9. Clicca su «Aggiungi dispositivo» («Gerät hinzufügen») (+)**

<div className="text--center">

![Elenco dei dispositivi con WLAN di installazione impostata e il pulsante più in basso a destra](/img/konfiguration-inbetriebnahme/10.jpg)

</div>

</div>
</div>

<div className="row">
<div className="col col--4">

**10. Scansiona il codice QR**

<div className="text--center">

![Scanner di codici QR dell'app sopra la targhetta di un contatore](/img/konfiguration-inbetriebnahme/11.jpg)

</div>

**Possibili problemi:** se il codice QR non viene riconosciuto, il numero di serie può essere inserito anche manualmente.

</div>
<div className="col col--4">

**11. Connettiti alla WLAN del contatore**

<div className="text--center">

![Elenco dei dispositivi con l'indicazione di connettersi alla WLAN del dispositivo](/img/konfiguration-inbetriebnahme/12.jpg)

</div>

</div>
<div className="col col--4">

**12. Solo per Pico: «Seleziona tipo di connessione» («Verbindungsart auswählen»)**

<div className="text--center">

![Finestra di dialogo del tipo di connessione con i pulsanti WLAN e MOBILE](/img/konfiguration-inbetriebnahme/13.jpg)

</div>

</div>
</div>

<div className="row">
<div className="col col--4">

**13. Premere il tasto T1 o scansionare la scheda RFID**

<div className="text--center">

![Istruzioni con disegno per tenere premuto il tasto T1 sul dispositivo](/img/konfiguration-inbetriebnahme/14_EN.jpg)

</div>

**Nota per Pico:** per ogni Pico sono disponibili 15 minuti per completare l'installazione. Trascorso questo tempo, la Pico deve essere riavviata e la procedura ricominciata da capo.

</div>
<div className="col col--4">

**14. Attendere che la connessione sia stabilita**

<div className="text--center">

![Elenco dei dispositivi con il messaggio verde Riuscito (Erfolgreich)](/img/konfiguration-inbetriebnahme/15.jpg)

</div>

</div>
</div>

## Impostazione specifica del dispositivo

## Telstar CT

### Impostare il rapporto di trasformazione

<div className="row">
<div className="col col--8">

- Selezionare e modificare il contatore CT 

- Inserire il rapporto di trasformazione 

- Il rapporto di trasformazione può essere bloccato. Ciò serve come protezione contro modifiche indesiderate da parte di persone non autorizzate. Per poter sbloccare il rapporto di trasformazione, il dispositivo deve essere installato nuovamente con l'app smart-me.

</div>
<div className="col col--4 bild--mitte">

![Dettagli del dispositivo nell'app con il fattore di trasformazione 200:5 e l'interruttore «Blocca fattore di trasformazione» («Wandlerfaktor sperren»)](/img/konfiguration-inbetriebnahme/16_EN.jpg)

</div>
</div>

### Nota:

Il rapporto di trasformazione non modifica i dati storici. Questo passaggio dovrebbe quindi essere eseguito subito dopo la messa in servizio.

## M-Bus Gateway / Sirius

### Istruzioni per entrambi gli M-Bus Gateway

Passaggi per l'installazione dell'hardware:

1.  Installare il dispositivo (cablare l'M-Bus, applicare la tensione)

2.  Completare l'installazione con l'aiuto dell'app secondo le istruzioni.
    (Collegare l'hardware alla WLAN e all'account di destinazione. WLAN 2.4GHz)

3.  Nella configurazione, nell'app o sul desktop, avviare la «ricerca automatica» («automatischen Suchlauf») per trovare i dispositivi.

La messa in servizio dei contatori di calore e dell'acqua continua invece a essere eseguita dal fornitore (ad es. Neovac, Ista, GWF, Techem ecc.). Di solito, a tale scopo queste aziende collegano nel locale tecnico un proprio master M-Bus, per poter verificare se i contatori sono effettivamente raggiungibili sull'M-Bus.

Successivamente viene redatto un protocollo di messa in servizio e solo dopo il nostro M-Bus Gateway viene ricollegato.

Con la relativa documentazione è poi possibile assegnare i singoli contatori agli appartamenti corretti nel cloud smart-me e completare la configurazione.

Di seguito le informazioni necessarie

- Elenco di tutti i contatori installati

- Indirizzo M-Bus (ci serve solo l'indirizzo secondario, l'indirizzo primario non è rilevante per noi)

- Appartenenza all'appartamento (denominazione dell'appartamento)

- Tipo di contatore (calore, acqua calda o fredda ecc.)

Importante: l'indirizzo secondario deve essere univoco per ogni account smart-me; inoltre, per i contatori combinati calore/freddo, la combinazione delle ultime 4 cifre deve essere unica nell'account. La soluzione più semplice è utilizzare il numero di serie del dispositivo.

Risultato della ricerca automatica

![Risultato della ricerca nel portale: stato, ultima connessione e un elenco di 19 contatori trovati con il loro indirizzo secondario](/img/konfiguration-inbetriebnahme/17.png)

Creazione automatica dei contatori dopo la ricerca
(richiede alcuni minuti)

![Struttura ad albero dei contatori di un appartamento con le voci freddo, elettricità, calore e acqua calda sanitaria](/img/konfiguration-inbetriebnahme/18.png)

### Numerazione dei contatori combinati

L'M-Bus Gateway riconosce di volta in volta un solo contatore in base all'indirizzo secondario, che di norma è riportato anche sul protocollo di collaudo.

I contatori combinati vengono poi visualizzati separatamente sul portale. Per questa applicazione smart-me utilizza una propria logica di numerazione.

Tutti i contatori non rilevanti per il conteggio possono essere [disattivati](/konfiguration/inbetriebnahme/zaehler-loeschen) per risparmiare sui costi di licenza. L'eliminazione non è utile, poiché il contatore ricompare ogni volta.

Se un contatore contiene più di 1 contatore, questi vengono numerati come segue:

- Contatore principale = indirizzo secondario dall'elenco dell'M-Bus Gateway (ad es. 71440145)

- Altri contatori = indirizzo secondario derivato dal contatore principale: le prime 1 o 2 cifre vengono eliminate (ad es. 7) e alla fine viene aggiunto un numero progressivo (ad es. 14401451,14401452).

- Sottocontatori = contengono le ultime quattro cifre del contatore principale (ad es. 0145) e un numero progressivo di quattro cifre alla fine (ad es. 01450001)

Nota sugli 0 iniziali: se un contatore ha ad es. il numero 1000017, dopo il taglio gli 0 iniziali non vengono considerati, quindi ad es. 000017, e vengono aggiunti alla fine, ad es. 1700001

![Singolo contatore trovato «Heat 71440145» con il suo indirizzamento](/img/konfiguration-inbetriebnahme/19.png)

![Quattro contatori di un contatore combinato: due volte Cold, una volta Heat e una volta Water](/img/konfiguration-inbetriebnahme/20.png)

### Cercare i dispositivi dell'M-Bus Gateway

Ulteriori configurazioni devono essere effettuate nel portale web

Modificare

- Modificare l'intervallo. L'M-Bus necessita di 10 secondi per dispositivo per la lettura.

Avviare la ricerca dei dispositivi dell'M-Bus Gateway

1.  In alto a destra, cliccare sul simbolo dell'ingranaggio (impostazioni) 

2.  Cerca dispositivi (Geräte suchen)

3.  Confermare la ricerca con «Sì» («Ja»)

Nota: la ricerca può richiedere diversi minuti.

Il gateway non trova tutti i contatori

- Avvia nuovamente la ricerca (1-2 volte). È possibile che il contatore non venga sempre trovato alla prima ricerca.

- Altre cause sono riportate nella pagina [Guasti dell'M-Bus Gateway](/stoerungsbehebung/m-bus-gateway-stoerungen) 

Il gateway trova più contatori di quelli installati

- Di solito durante la messa in servizio: a seconda del contatore M-Bus, questo può creare diversi sottocontatori. Si riconoscono dal fatto che il numero di serie è spostato di una posizione verso sinistra, seguito da un numero crescente. A partire da 1. Es.: contatore principale 00200001, sottocontatore 02000011

- Altre cause sono riportate nella pagina [Guasti dell'M-Bus Gateway](/stoerungsbehebung/m-bus-gateway-stoerungen) 

![Menu dell'M-Bus Gateway nel portale con il pulsante «Cerca dispositivi» («Geräte suchen») evidenziato in verde](/img/konfiguration-inbetriebnahme/21.png)

### Impedire all'M-Bus Gateway il riconoscimento di nuovi dispositivi

Come si attiva l'opzione?

- Selezionare l'M-Bus Gateway.

- Seleziona l'ingranaggio dell'M-Bus Gateway (in alto a destra). Nota: non selezionare l'ingranaggio superiore, utilizzato per la configurazione dei contatori, bensì quello inferiore.

- Modifica (Bearbeiten)

- Spuntare la casella "Don't allow to add additional meters".

- Salva (Speichern)

Che effetto ha questa opzione?

- Attivando l'opzione "Don't allow to add additional meters" si impedisce che vengano salvati dispositivi non ancora presenti nel cloud. 

A cosa occorre prestare attenzione?

- Se vengono aggiunti nuovi dispositivi, questa opzione deve essere nuovamente disattivata prima della ricerca.

Quando è consigliata questa opzione?

- Quando nel portale compaiono ripetutamente dispositivi M-Bus che in realtà non esistono.

- Per motivi preventivi :-)

In quali casi può succedere?

- In caso di errori nella trasmissione dei dati. Ciò accade più spesso quando il cavo M-Bus è troppo lungo e la qualità della trasmissione dei dati diminuisce di conseguenza, oppure quando il cavo è schermato in modo insufficiente o esposto a interferenze esterne.

Spiegazione tecnica

- Il protocollo M-Bus standardizzato dispone di 1 solo byte per la somma di controllo. La somma di controllo serve a riconoscere determinati errori nella trasmissione dei dati. Purtroppo 1 byte è poco e può ripetutamente far sì che un pacchetto di dati errato venga considerato corretto e valido. In alcune installazioni in cui vengono impiegati M-Bus Gateway, ciò porta ripetutamente a classificare pacchetti corrotti come corretti e validi, che vengono quindi riconosciuti e aggiunti nel nostro cloud come nuovo dispositivo M-Bus. L'account passa allora da Professional a Basic, poiché la copertura delle licenze non è più garantita.

![Impostazioni dell'M-Bus Gateway con la casella «Don't allow to add additional meters» evidenziata e il pulsante Salva (Speichern)](/img/konfiguration-inbetriebnahme/22.png)

## Stazione di ricarica Pico

### Verificare la connessione WLAN

Dopo l'installazione della Pico, nell'angolo in alto a destra compare un simbolo che fornisce informazioni sul tipo di connessione.

Se la Pico deve essere connessa tramite WLAN, è consigliabile verificare brevemente che l'icona corrisponda a un simbolo WLAN e non a 4G. 

Se compare 4G anche se la Pico dovrebbe essere connessa tramite WLAN, è necessario reinstallare la Pico. Ciò può accadere se un passaggio dell'installazione non è stato eseguito correttamente, ad es. la password della WLAN.

![Indicatore di stato di una stazione di ricarica Pico nel portale con il simbolo WLAN evidenziato in rosso](/img/konfiguration-inbetriebnahme/23.png)

### Configurazione e gestione del carico della Pico

<Kacheln min="16rem">

<Kachel titel="Pico Konfiguration" href="/konfiguration/inbetriebnahme/pico-konfiguration">

Configura il design e il comportamento individuali della Pico e la sua appartenenza a un gruppo di carico.

</Kachel>
<Kachel titel="Multilevel Lastmanagement" href="/konfiguration/multilevel-lastmanagement/mlm-konfigurieren">

Configura la Pico in una gestione del carico sovraordinata per l'intero edificio o areale.

</Kachel>
</Kacheln>


![Indicatore di stato di una stazione di ricarica Pico nel portale con il simbolo WLAN evidenziato in rosso](/img/konfiguration-inbetriebnahme/23.png)

## Consigli e suggerimenti

### Mettere in servizio più dispositivi

<div className="row">
<div className="col col--8">

In questo passaggio hai la possibilità di mettere in servizio più contatori contemporaneamente, per accelerare la messa in servizio in presenza di molti contatori.

</div>
<div className="col col--4 bild--mitte">

![Elenco dei dispositivi con WLAN di installazione impostata e il pulsante più in basso a destra](/img/konfiguration-inbetriebnahme/10.jpg)

</div>
</div>

### Disconnettersi

<div className="row">
<div className="col col--4">

1.  In alto a sinistra, selezionare le tre linee e poi Profilo (Profil)

2.  In basso, selezionare Disconnetti (Ausloggen)

3.  Disconnesso

</div>
<div className="col col--4 bild--mitte">

![Menu laterale dell'app con la voce Profilo utente (Benutzer Profil) evidenziata](/img/konfiguration-inbetriebnahme/26_EN.jpg)

</div>
<div className="col col--4 bild--mitte">

![Pagina del profilo dell'app con il pulsante Esci (Abmelden) sul bordo inferiore](/img/konfiguration-inbetriebnahme/27_EN.jpg)

</div>
</div>

### Installazione non riuscita

Se l'installazione non riesce e desideri riprovare, chiudi completamente l'app e poi riaprila. In questo modo si garantisce che non vengano utilizzate informazioni memorizzate temporaneamente (cache).


## FAQ

<details id="der-internetanbieter-wird-gewechselt-was-muss-ich-machen">
<summary>Il fornitore di servizi Internet viene cambiato, cosa devo fare?</summary>

Se i contatori sono connessi a una WLAN tecnica e/o a un access point dedicato, di norma l'SSID e la password non cambiano. In tal caso, un cambio del fornitore di servizi Internet di solito non rappresenta un problema.

Se vengono utilizzati l'SSID e la password di una WLAN privata, ci sono due possibilità:

- Soluzione 1: creare sul nuovo router una WLAN per ospiti con lo stesso SSID e la stessa password di quella vecchia. I contatori si connettono poi automaticamente a questa WLAN, che è identica a quella vecchia.

- Soluzione 2: registrare nuovamente ogni singolo contatore, in modo che i nuovi dati vengano salvati localmente su ciascun contatore. L'installazione avviene esattamente come una nuova installazione. Il contatore non deve in nessun caso essere eliminato, altrimenti tutti i dati storici andranno persi. In caso di nuova installazione, il nostro ambiente cloud rileva che il numero di serie è già presente nell'account e aggiunge semplicemente i nuovi valori.

</details>

<details id="wie-kann-ich-ein-gerät-neu-starten-reboot">
<summary>Come posso riavviare un dispositivo (reboot)?</summary>

Tutti i dispositivi possono essere riavviati con un'interruzione di corrente.

Contatori trifase: premere contemporaneamente T1 e T2 per 10 secondi.

Pico: nel portale, selezionare l'ingranaggio in alto a destra, azioni avanzate (erweiterte Aktionen), Riavvio (Neustart). Funziona solo se la Pico è online.

Moduli Kamstrup: rimuovere il modulo dal contatore, attendere 10 secondi e reinserirlo.

M-Bus Gateway e contatori monofase: questi dispositivi possono essere riavviati solo con un'interruzione di corrente.

</details>

<details id="muessen-alle-geraete-im-selben-wlan-sein">
<summary>Tutti i dispositivi di un immobile devono trovarsi nella stessa WLAN?</summary>

No. Ogni dispositivo si connette autonomamente al cloud smart-me tramite Internet. I dispositivi di un immobile possono quindi trovarsi in WLAN diverse con SSID differenti, ad esempio in un complesso edilizio con una WLAN propria per ogni casa.

- Ogni WLAN deve soddisfare i [requisiti WiFi](#requisiti-wifi).

- Durante l'installazione, collega di volta in volta lo smartphone alla WLAN in cui deve trovarsi il dispositivo.

Anche le Pico di un gruppo di carico non devono necessariamente trovarsi nella stessa WLAN. Devono però potersi raggiungere tra loro tramite il MESH: [Gestione del carico Pico](/produkte/pico-ladestation/pico-lastmanagement)

</details>

<details id="kann-ich-mein-gerät-mit-mehreren-wifi-netzwerken-nutzen">
<summary>Posso utilizzare il mio dispositivo con più reti WiFi?</summary>

Sì, il dispositivo smart-me memorizza fino a 3 reti WiFi diverse. Eccezione: la [stazione di ricarica Pico](/produkte/pico-ladestation) memorizza solo 1 rete. Devi installarlo una sola volta per ogni rete, dopodiché il dispositivo sceglie sempre automaticamente la rete con la migliore connessione radio.

</details>

<details id="kann-ich-den-zählerstand-auf-null-zurücksetzten">
<summary>Posso azzerare la lettura del contatore?</summary>

No, poiché i nostri contatori vengono utilizzati per i conteggi, non è possibile azzerarli.

</details>

<details id="wo-wird-das-wifi-passwort-gespeichert">
<summary>Dove viene salvata la password WiFi?</summary>

La password WiFi viene salvata esclusivamente sul dispositivo smart-me e non viene mai trasmessa a un server. 

</details>

<details id="werden-die-einstellungen-und-zählerstände-gespeichert-falls-der-strom-ausfällt">
<summary>Le impostazioni e le letture del contatore vengono salvate in caso di interruzione di corrente?</summary>

Sì, in caso di interruzione di corrente il dispositivo salva tutte le impostazioni e tutti i valori. Non appena l'alimentazione viene ripristinata, il dispositivo si connette automaticamente al WiFi e torna allo stato precedente all'interruzione. 

</details>

<details id="daten-vor-der-installation">
<summary>Perché un nuovo contatore mostra dati risalenti a prima dell'installazione?</summary>

Non si tratta di un difetto. I valori sono stati misurati solo dopo il montaggio, ma salvati con una data errata.

Il contatore non ha una batteria che faccia continuare a funzionare l'orologio in assenza di corrente. Dopo la produzione viene scollegato dalla corrente e il suo orologio si ferma in quel momento. Non appena il contatore riceve di nuovo corrente, l'orologio riprende da lì. La data corretta viene recuperata tramite Internet. Senza connessione a Internet, il contatore misura e salva quindi con la vecchia data. Questi valori vengono trasmessi successivamente, non appena è connesso al cloud smart-me.

Esempio:

1. agosto: il contatore viene prodotto e poi scollegato dalla corrente. L'orologio si ferma.

1. settembre: il contatore viene montato e riceve corrente, ma non ha ancora il WiFi. Salva i valori a partire dal 1° agosto.

1. settembre: il contatore viene connesso al WiFi. Da questo momento l'orologio è corretto e i valori dei primi cinque giorni compaiono nel profilo di carico all'inizio di agosto.

Come evitarlo: connetti il contatore al WiFi possibilmente subito dopo il montaggio. I valori con data errata non possono essere né corretti né eliminati a posteriori, nemmeno dal supporto.

</details>

<details id="wie-kann-ich-eine-neues-wifi-hinterlegen-ohne-die-bestehenden-daten-zu-verlieren">
<summary>Come posso registrare un nuovo WiFi senza perdere i dati esistenti?</summary>

Per aggiungere un'altra rete, il dispositivo deve essere installato regolarmente con l'app smart-me. Se prima non viene eliminato dal cloud, i dati energetici e le impostazioni di configurazione vengono mantenuti.

</details>

<details id="können-die-gespeicherten-wifi-informationen-gelöscht-werden">
<summary>È possibile eliminare le informazioni WiFi salvate?</summary>

Le informazioni WiFi vengono salvate solo sul dispositivo. I dati possono essere eliminati come segue:

- Premere per 10s il pulsante del dispositivo smart-me. Per la Pico, la scheda RFID deve essere avvicinata al più tardi 15 minuti dopo il riavvio (scollegamento dalla corrente).

- Con uno smartphone, stabilire una connessione con il WiFi smart-me (il nome della rete WiFi è smart-me\_XXXXXX, dove la X sta per il numero di serie del dispositivo smart-me)

- Con un browser, stabilire una connessione con l'IP 192.168.1.1.

- Selezionare la WLAN indesiderata, premere remove e riavviare il dispositivo.

</details>

<details id="wie-finde-ich-die-mac-adresse-meines-smart-me-geräts-raus">
<summary>Come trovo l'indirizzo MAC del mio dispositivo smart-me?</summary>

Non esiste un modo diretto per trovare l'indirizzo MAC. Se disponi di una licenza Professional, nelle impostazioni avanzate del dispositivo smart-me puoi attivare il DNS e selezionare l'opzione IP interno (Interne IP). Con un ping al nome DNS è possibile determinare l'IP, che può poi essere confrontato sul router con la tabella IP / MAC.

</details>

<details id="kann-das-mesh-netzwerk-deaktiviert-werden">
<summary>È possibile disattivare la rete mesh?</summary>

I contatori trifase Telstar e Telstar CT generano una rete mesh. Questa non può essere disattivata.

</details>

<details id="kann-ich-ein-gerät-von-einem-smart-me-konto-zu-einem-anderen-schieben">
<summary>Posso spostare un dispositivo da un account smart-me a un altro?</summary>

Sì, con una nuova installazione. Questo è utile anche quando un dispositivo è stato installato per errore nell'account sbagliato.

- Accedi alla Installer App con l'account corretto ed esegui una normale [installazione](#guida-rapida). Ciò è possibile solo sul posto, presso il dispositivo, non nel portale dal PC.

- Il dispositivo non deve essere eliminato in precedenza. L'ultima installazione determina a quale account il dispositivo invia i propri dati.

- I dati storici non possono essere spostati.

</details>

<details id="mit-welchem-zählerstand-wird-ein-smart-me-zähler-ausgeliefert">
<summary>Con quale lettura del contatore viene fornito un contatore smart-me?</summary>

0

</details>

<details id="was-passiert-wenn-ich-ein-zähler-deaktiviere">
<summary>Cosa succede se disattivo un contatore?</summary>

Tutti i dati già salvati nel cloud vengono mantenuti. Dopo la disattivazione non vengono più salvati altri dati. Per i contatori disattivati non vengono addebitati costi di licenza.

</details>

<details id="kann-auf-den-smart-me-geräten-ein-proxy-konfiguriert-werden">
<summary>È possibile configurare un proxy sui dispositivi smart-me?</summary>

No

</details>
