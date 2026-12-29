---
title: 'Messa in servizio dispositivi smart-me'
slug: '/konfiguration/inbetriebnahme/smart-me-geraete'
description: 'Requisiti, Installer App e istruzioni passo passo per la messa in servizio dei contatori e delle stazioni di ricarica smart-me.'
sidebar_label: 'Dispositivi smart-me'
---
<NurSprache sprache="de">

## Video di installazione

Tre video mostrano la messa in servizio passo dopo passo. Sono parlati in tedesco e sono quindi disponibili solo nella versione tedesca di questa pagina.

<div className="row">
<div className="col col--4">

**M-Bus Gateway e Sirius**

<Video src="p_IjROYj34c" title="Video YouTube, mettere online M-Bus Gateway e Sirius – spiegato in 8 passi" />

</div>
<div className="col col--4">

**Stazione di ricarica Pico**

<Video src="OQXx0WGF1G4" title="Video YouTube, messa in servizio della stazione di ricarica Pico – online in 8 passi" />

</div>
<div className="col col--4">

**Telstar 80A e CT**

<Video src="3WTB4MQY-gY" title="Video YouTube, installare Telstar 80A / CT e metterlo online" />

</div>
</div>

</NurSprache>

## Preparazione

Prima della messa in servizio devono essere soddisfatti i seguenti punti

## Requisiti WiFi

- WiFi 802.11 b/g/n 2.4GHz (nessuna rete a 5GHz o rete combinata con lo stesso SSID)

- Le porte 80 UDP e 53 UDP/TCP devono essere aperte verso l'esterno. Nei firewall la porta 80 è spesso abilitata solo per TCP, ma i dispositivi necessitano di UDP.

- La rete necessita di una connessione Internet.

- L'SSID non deve essere nascosto.

- L'SSID supporta solo caratteri ASCII, escluso $ (Ä, Ö, Ü non funzionano)

- I filtri degli indirizzi MAC devono essere disattivati durante l'installazione. (Gli indirizzi MAC dei dispositivi possono essere letti solo tramite ARP)

- La rete necessita di un server DHCP

- La rete non deve utilizzare l'intervallo IP 192.168.4.0/24 (router/gateway 192.168.4.1). Questo intervallo è utilizzato internamente dal dispositivo per il proprio access point.

- SSID max. 28 caratteri

- Password max. 63 caratteri

<details id="hinweis-ip-bereich-192-168-4">
<summary>Nota sull'intervallo IP 192.168.4.0/24</summary>

A ogni riavvio il dispositivo avvia un access point interno con l'indirizzo 192.168.4.1. Se la WLAN del cliente si trova nello stesso intervallo, il dispositivo scambia il router per sé stesso. La connessione alla WLAN e l'assegnazione dell'IP tramite DHCP funzionano, ma le richieste DNS e i dati verso il cloud non arrivano a destinazione.

Sintomi tipici:

- Il dispositivo si connette alla WLAN, trasmette solo pochi KB e rimane offline.

- Tramite un hotspot dello smartphone va online e in seguito continua a funzionare anche nella WLAN del cliente.

- Dopo un riavvio o un'interruzione di corrente è di nuovo offline.

Soluzione: assegnare alla WLAN un altro intervallo IP, ad esempio 192.168.20.0/24. Il modo più semplice è una rete propria o una VLAN dedicata esclusivamente ai dispositivi smart-me. La soluzione provvisoria tramite hotspot aiuta solo fino al riavvio successivo.

</details>

## Account smart-me

Raccomandiamo di creare un account in anticipo e separatamente per ogni installazione. Per la messa in servizio non sono necessarie licenze.

## Installer App

La Installer App gratuita deve essere installata sullo smartphone e devono essere concesse le autorizzazioni necessarie.

IOS: posizione, rete locale, fotocamera

Android: posizione, fotocamera

## Attrezzi speciali

- Pico: una carta RFID (in dotazione)

- Telstar 80A, CT e M-Bus Gateway: un piccolo cacciavite per premere il tasto T1

![Icona della smart-me Installer App: una coppia di attrezzi incrociati su sfondo blu](/img/konfiguration-inbetriebnahme/01.png)

[App Store](https://apps.apple.com/ch/app/smart-me-installer/id6502614018)

[Play Store](https://play.google.com/store/apps/details?id=smartme.installer&hl=de_CH)

## Installazione

## Guida rapida

1.  Verificare i requisiti WiFi (vedi sopra)

2.  Scaricare l'app gratuita per [Android](https://play.google.com/store/apps/details?id=smartme.installer&hl=de_CH) o [iOS](https://apps.apple.com/ch/app/smart-me-installer/id6502614018).

3.  Concedere le autorizzazioni all'app

4.  Connettere lo smartphone o il tablet alla WiFi in cui si desidera installare il dispositivo smart-me.

5.  Avviare l'app, effettuare il login con l'account corrispondente oppure creare un account.

6.  Nel menu, verificare con Diagnostica («Diagnose») che i server siano raggiungibili.

7.  Fare clic in basso a destra su «Installa dispositivo» („Gerät installieren“) (+)

8.  In caso di installazione con WLAN, questa può essere aggiunta in alto.

9.  Fare clic in basso a destra su «Aggiungi dispositivo» („Gerät hinzufügen“) (+)

10.  Scansionare il codice QR

11.  Per la Pico, selezionare se si desidera utilizzare WLAN o rete mobile (4G).

12.  Selezionare «Connetti alla WLAN del dispositivo» ("Verbinde mit WLAN des Gerätes")

13.  Premere T1 o avvicinare la carta RFID. Nota: la Pico deve essere installata entro 15 minuti dall'accensione della corrente.

14.  Selezionare "WLAN quick connect"

15.  Attendere che compaia la richiesta di connettersi a smart-me\_xxxxxx.

16.  Attendere che l'installazione sia stata completata con successo.

17.  Assegnare un nome.

18.  Impostazione specifica del dispositivo

     - Telstar CT: impostare il rapporto di trasformazione (selezionare CT / modificare / inserire il rapporto di trasformazione)

     - M-Bus: la ricerca deve essere avviata tramite il portale web (ruota dentata / avvia ricerca)

     - Kamstrup:  chiave del contatore (tre ruote dentate / chiave del contatore / salvare)

Se l'installazione non dovesse riuscire, seguire le istruzioni dettagliate incl. descrizione degli errori.

## Istruzioni dettagliate incl. descrizione degli errori

<div className="row">
<div className="col col--4">

**1. Connessione WIFI**

Connettere lo smartphone alla stessa WLAN a 2,4 GHz in cui verranno inseriti in seguito i dispositivi.

</div>
<div className="col col--4">

**2. Creazione / connessione**

<div className="text--center">

![Schermata di benvenuto della Installer App con i pulsanti LOG IN e Registrati](/img/konfiguration-inbetriebnahme/02.jpg)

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

**Possibili problemi:** se il login non è possibile, verificare che la WLAN disponga di una connessione Internet e che nome utente e password siano corretti.

</div>
<div className="col col--4">

**5. Diagnostica**

<div className="text--center">

![Controllo WLAN con potenza del segnale, frequenza WLAN e raggiungibilità del server](/img/konfiguration-inbetriebnahme/06.png)

</div>

Questo passo è facoltativo. È importante che «Server raggiungibile» („Server erreichbar") sia su *Yes*.

Se compare l'avviso relativo alla rete a 5 GHz, deve essere disponibile anche una rete a 2,4 GHz. Non è possibile forzare lo smartphone a utilizzarla — per questo si tratta solo di un avviso.

</div>
<div className="col col--4">

**6. Fare clic su «Aggiungi dispositivo» („Gerät hinzufügen") (+)**

<div className="text--center">

![Elenco dei dispositivi vuoto nell'app con il pulsante più in basso a destra](/img/konfiguration-inbetriebnahme/07_EN.jpg)

</div>

</div>
</div>

<div className="row">
<div className="col col--4">

**7. Fare clic su «Modifica» („Editieren")**

<div className="text--center">

![Elenco dei dispositivi con Modifica evidenziato in verde accanto alla WLAN di installazione](/img/konfiguration-inbetriebnahme/08_EN.jpg)

</div>

**Nota:** questo passo non è necessario se le Pico vengono messe in servizio tramite 4G.

</div>
<div className="col col--4">

**8. Inserire la password della WLAN**

<div className="text--center">

![Campo di inserimento per la password della WLAN di installazione](/img/konfiguration-inbetriebnahme/09_EN.jpg)

</div>

**Possibili problemi:** se come SSID compare `<<unknown>>`, la posizione deve essere attivata e lo smartphone deve essere connesso a una WLAN.

</div>
<div className="col col--4">

**9. Fare clic su «Aggiungi dispositivo» („Gerät hinzufügen") (+)**

<div className="text--center">

![Elenco dei dispositivi con la WLAN di installazione impostata e il pulsante più in basso a destra](/img/konfiguration-inbetriebnahme/10.jpg)

</div>

</div>
</div>

<div className="row">
<div className="col col--4">

**10. Scansionare il codice QR**

<div className="text--center">

![Scanner di codici QR dell'app sopra la targhetta di un contatore](/img/konfiguration-inbetriebnahme/11.jpg)

</div>

**Possibili problemi:** se il codice QR non viene riconosciuto, il numero di serie può essere inserito anche manualmente.

</div>
<div className="col col--4">

**11. Connettersi alla WLAN del contatore**

<div className="text--center">

![Elenco dei dispositivi con l'indicazione di connettersi alla WLAN del dispositivo](/img/konfiguration-inbetriebnahme/12.jpg)

</div>

</div>
<div className="col col--4">

**12. Solo per Pico: «Seleziona tipo di connessione» („Verbindungsart auswählen")**

<div className="text--center">

![Finestra di dialogo Tipo di connessione con i pulsanti WLAN e MOBILE](/img/konfiguration-inbetriebnahme/13.jpg)

</div>

</div>
</div>

<div className="row">
<div className="col col--4">

**13. Premere il tasto T1 o scansionare la carta RFID**

<div className="text--center">

![Istruzioni con disegno per tenere premuto il tasto T1 sul dispositivo](/img/konfiguration-inbetriebnahme/14_EN.jpg)

</div>

**Nota per la Pico:** per ogni Pico si hanno 15 minuti per completare l'installazione. Trascorso questo tempo, la Pico deve essere riavviata e la procedura deve essere ricominciata da capo.

</div>
<div className="col col--4">

**14. Attendere che la connessione sia stabilita**

<div className="text--center">

![Elenco dei dispositivi con il messaggio verde Riuscito](/img/konfiguration-inbetriebnahme/15.jpg)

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

- Il rapporto di trasformazione può essere bloccato. Questo serve come protezione da modifiche indesiderate da parte di persone non autorizzate. Per sbloccare il rapporto di trasformazione, il dispositivo deve essere installato nuovamente con l'app smart-me.

</div>
<div className="col col--4 bild--mitte">

![Dettagli del dispositivo nell'app con il fattore di trasformazione 200:5 e l'interruttore «Blocca fattore di trasformazione» („Wandlerfaktor sperren")](/img/konfiguration-inbetriebnahme/16_EN.jpg)

</div>
</div>

### Nota:

Il rapporto di trasformazione non modifica i dati storici. Per questo motivo, questo passo dovrebbe essere eseguito subito dopo la messa in servizio.

## M-Bus Gateway / Sirius

### Istruzioni per entrambi gli M-Bus Gateway

Passi di installazione dell'hardware:

1.  Installare il dispositivo (cablare l'M-Bus, applicare la tensione)

2.  Completare l'installazione con l'aiuto dell'app secondo le istruzioni.
    (Collegare l'hardware alla WLAN e all'account di destinazione. WLAN 2.4GHz)

3.  Sotto Configurazione nell'app o sul desktop, avviare la «ricerca automatica» ("automatischer Suchlauf") per trovare i dispositivi.

La messa in servizio dei contatori di calore e dei contatori dell'acqua continua invece a essere eseguita dal fornitore (ad es. Neovac, Ista, GWF, Techem ecc.). Di solito queste aziende collegano nel locale tecnico un proprio M-Bus Master, per poter verificare che i contatori arrivino effettivamente sull'M-Bus.

Successivamente viene redatto un verbale di messa in servizio e solo dopo il nostro M-Bus Gateway viene ricollegato.

Con la relativa documentazione è poi possibile assegnare i singoli contatori agli appartamenti corretti nel cloud smart-me e completare la configurazione.

Di seguito le informazioni necessarie

- Elenco di tutti i contatori installati

- Indirizzo M-Bus (ci serve solo l'indirizzo secondario, l'indirizzo primario non è rilevante per noi)

- Appartenenza all'appartamento (denominazione dell'appartamento)

- Tipo di contatore (calore, acqua calda sanitaria o acqua fredda ecc.)

Importante: l'indirizzo secondario deve essere univoco per ogni account smart-me; inoltre, per i contatori combinati calore/freddo, la combinazione delle ultime 4 cifre deve essere unica nell'account. Il modo più semplice è utilizzare il numero di serie del dispositivo.

Risultato della ricerca automatica

![Risultato della ricerca nel portale: stato, ultima connessione e un elenco di 19 contatori trovati con il loro indirizzo secondario](/img/konfiguration-inbetriebnahme/17.png)

Creazione automatica dei contatori dopo la ricerca
(richiede alcuni minuti)

![Albero dei contatori di un appartamento con le voci freddo, elettricità, calore e acqua calda sanitaria](/img/konfiguration-inbetriebnahme/18.png)

### Numerazione dei contatori combinati

L'M-Bus Gateway riconosce ogni volta un solo contatore in base all'indirizzo secondario, che di regola è riportato anche nel verbale di collaudo.

I contatori combinati vengono poi visualizzati separatamente sul portale. Per questa applicazione smart-me utilizza una propria logica di numerazione.

Tutti i contatori non rilevanti per il conteggio possono essere [disattivati](/konfiguration/inbetriebnahme/zaehler-loeschen) per risparmiare sui costi di licenza. L'eliminazione non è utile, poiché il contatore ricompare ogni volta.

Se un contatore contiene più di 1 contatore, questi vengono numerati come segue:

- Contatore principale = indirizzo secondario dall'elenco dell'M-Bus Gateway (ad es. 71440145)

- Altri contatori = indirizzo secondario del contatore principale, le prime 1 o 2 cifre vengono eliminate (ad es. 7) e alla fine viene aggiunto un numero progressivo (ad es. 14401451,14401452).

- Sottocontatori = contengono le ultime quattro cifre del contatore principale (ad es. 0145) e un numero progressivo a quattro cifre alla fine (ad es. 01450001)

Nota sugli zeri iniziali: se un contatore ha ad es. il numero 1000017, dopo il troncamento gli zeri iniziali non vengono considerati, quindi ad es. 000017, e vengono aggiunti alla fine, ad es. 1700001

![Singolo contatore trovato «Heat 71440145» con il suo indirizzamento](/img/konfiguration-inbetriebnahme/19.png)

![Quattro contatori di un contatore combinato: due volte Cold, una volta Heat e una volta Water](/img/konfiguration-inbetriebnahme/20.png)

### Cercare dispositivi con l'M-Bus Gateway

Le ulteriori configurazioni devono essere effettuate nel portale web

Modificare

- Modificare l'intervallo. L'M-Bus necessita di 10 secondi per dispositivo per la lettura.

Avviare la ricerca dei dispositivi sull'M-Bus Gateway

1.  In alto a destra sul simbolo della ruota dentata (impostazioni) 

2.  Cerca dispositivi („Geräte suchen")

3.  Confermare la ricerca con «Sì» ("Ja")

Nota: la ricerca può richiedere diversi minuti.

Il gateway non trova tutti i contatori

- Avviare nuovamente la ricerca (1-2 volte). Può succedere che il contatore non venga sempre trovato alla prima ricerca.

- Altre cause sono descritte nella pagina [Guasti dell'M-Bus Gateway](/stoerungsbehebung/m-bus-gateway-stoerungen) 

Il gateway trova più contatori di quelli installati

- Per lo più durante la messa in servizio: a seconda del contatore M-Bus, questo può creare diversi sottocontatori. Questi si riconoscono dal fatto che il numero di serie è spostato di una posizione a sinistra, seguito da un numero crescente, a partire da 1. Es.: contatore principale 00200001, sottocontatore 02000011

- Altre cause sono descritte nella pagina [Guasti dell'M-Bus Gateway](/stoerungsbehebung/m-bus-gateway-stoerungen) 

![Menu dell'M-Bus Gateway nel portale con il pulsante «Cerca dispositivi» („Geräte suchen") evidenziato in verde](/img/konfiguration-inbetriebnahme/21.png)

### Impedire il riconoscimento di nuovi dispositivi sull'M-Bus Gateway

Come si attiva l'opzione?

- Selezionare l'M-Bus Gateway.

- Selezionare la ruota dentata dell'M-Bus Gateway (in alto a destra). Nota: non selezionare la ruota dentata superiore, utilizzata per la configurazione dei contatori, ma quella inferiore.

- Modificare

- Spuntare "Don't allow to add additional meters".

- Salvare

Che effetto ha questa opzione?

- Attivando l'opzione "Don't allow to add additional meters" si impedisce che vengano salvati dispositivi non ancora presenti nel cloud. 

A cosa bisogna prestare attenzione?

- Se vengono aggiunti nuovi dispositivi, questa opzione deve essere nuovamente disattivata prima della ricerca.

Quando è consigliata questa opzione?

- Quando nel portale compaiono ripetutamente dispositivi M-Bus che in realtà non esistono.

- Per motivi preventivi :-)

In quali casi può succedere?

- In caso di errori nella trasmissione dei dati. Ciò accade più spesso quando il cavo M-Bus è troppo lungo e di conseguenza la qualità della trasmissione dei dati diminuisce, oppure quando il cavo è schermato in modo insufficiente o è esposto a disturbi esterni.

Spiegazione tecnica

- Il protocollo M-Bus standardizzato dispone di un solo byte per il checksum. Il checksum serve a rilevare determinati errori nella trasmissione dei dati. Purtroppo 1 byte è poco e può portare ripetutamente a considerare corretto e valido un pacchetto di dati errato. In alcune installazioni in cui vengono impiegati M-Bus Gateway, ciò porta ripetutamente a classificare come corretti e validi dei pacchetti corrotti, che vengono poi riconosciuti e aggiunti nel nostro cloud come nuovo dispositivo M-Bus. L'account passa quindi da Professional a Basic, poiché la copertura delle licenze non è più garantita.

![Impostazioni dell'M-Bus Gateway con la spunta «Don't allow to add additional meters» evidenziata e il pulsante Salva](/img/konfiguration-inbetriebnahme/22.png)

## Stazione di ricarica Pico

### Verificare la connessione WLAN

Dopo l'installazione della Pico, nell'angolo in alto a destra compare un simbolo che fornisce informazioni sul tipo di connessione.

Se la Pico deve essere connessa alla WLAN, è consigliabile verificare brevemente che l'icona corrisponda a un simbolo WLAN e non al 4G. 

Se compare il 4G, sebbene la Pico debba essere connessa alla WLAN, è necessario reinstallare la Pico. Ciò può accadere se un passo dell'installazione non è stato eseguito correttamente, ad es. la password della WLAN.

![Indicatore di stato di una stazione di ricarica Pico nel portale con il simbolo WLAN evidenziato in rosso](/img/konfiguration-inbetriebnahme/23.png)

### Configurazione Pico e gestione del carico

<Kacheln min="16rem">

<Kachel titel="Pico Konfiguration" href="/konfiguration/inbetriebnahme/pico-konfiguration">

Configurare il design e il comportamento individuali della Pico e la sua appartenenza al gruppo di carico.

</Kachel>
<Kachel titel="Multilevel Lastmanagement" href="/konfiguration/multilevel-lastmanagement/mlm-konfigurieren">

Configurare la Pico in una gestione del carico di livello superiore per l'intero edificio o area.

</Kachel>
</Kacheln>


![Indicatore di stato di una stazione di ricarica Pico nel portale con il simbolo WLAN evidenziato in rosso](/img/konfiguration-inbetriebnahme/23.png)

## Suggerimenti e trucchi

### Mettere in servizio più dispositivi

<div className="row">
<div className="col col--8">

In questo passo è possibile mettere in servizio più contatori contemporaneamente, per accelerare la messa in servizio in presenza di molti contatori.

</div>
<div className="col col--4 bild--mitte">

![Elenco dei dispositivi con la WLAN di installazione impostata e il pulsante più in basso a destra](/img/konfiguration-inbetriebnahme/10.jpg)

</div>
</div>

### Logout

<div className="row">
<div className="col col--4">

1.  In alto a sinistra sulle tre linee e selezionare Profilo („Profil")

2.  In basso selezionare Logout („Ausloggen")

3.  Disconnesso

</div>
<div className="col col--4 bild--mitte">

![Menu laterale dell'app con la voce Profilo utente („Benutzer Profil") evidenziata](/img/konfiguration-inbetriebnahme/26_EN.jpg)

</div>
<div className="col col--4 bild--mitte">

![Pagina del profilo dell'app con il pulsante Disconnetti („Abmelden") sul bordo inferiore](/img/konfiguration-inbetriebnahme/27_EN.jpg)

</div>
</div>

### Installazione non riuscita

Se l'installazione non dovesse riuscire e si desidera riprovare, chiudere completamente l'app e riaprirla. In questo modo si garantisce che non vengano utilizzate informazioni memorizzate temporaneamente (cache).


## FAQ

<details id="der-internetanbieter-wird-gewechselt-was-muss-ich-machen">
<summary>Il provider Internet viene cambiato, cosa devo fare?</summary>

Se i contatori sono connessi a una WLAN tecnica e/o a un access point dedicato, di regola l'SSID e la password non cambiano. In tal caso il cambio di provider Internet di regola non è un problema.

Se vengono utilizzati l'SSID e la password di una WLAN privata, ci sono due possibilità:

- Soluzione 1: creare sul nuovo router una WLAN ospiti con lo stesso SSID e la stessa password della vecchia. In seguito i contatori si connettono automaticamente a questa WLAN, che è identica alla vecchia.

- Soluzione 2: registrare di nuovo ogni singolo contatore, in modo che i nuovi dati vengano salvati localmente su ciascun contatore. L'installazione avviene esattamente come una nuova installazione. Il contatore non deve in nessun caso essere eliminato, altrimenti tutti i dati storici vanno persi. In caso di nuova installazione, il nostro ambiente cloud riconosce che il numero di serie è già presente nell'account e aggiunge semplicemente i nuovi valori.

</details>

<details id="wie-kann-ich-ein-gerät-neu-starten-reboot">
<summary>Come posso riavviare un dispositivo (reboot)?</summary>

Tutti i dispositivi possono essere riavviati con un'interruzione di corrente.

Contatori trifase: premere contemporaneamente T1 e T2 per 10 secondi.

Pico: nel portale, in alto a destra, selezionare la ruota dentata, azioni avanzate («erweiterte Aktionen»), riavvio («Neustart»). Funziona solo se la Pico è online.

Moduli Kamstrup: rimuovere il modulo dal contatore, attendere 10 secondi e reinserirlo.

M-Bus Gateway e contatori monofase: questi dispositivi possono essere riavviati solo con un'interruzione di corrente.

</details>

<details id="kann-ich-mein-gerät-mit-mehreren-wifi-netzwerken-nutzen">
<summary>Posso utilizzare il mio dispositivo con più reti WiFi?</summary>

Sì, il dispositivo smart-me (eccetto la [stazione di ricarica Pico](/produkte/pico-ladestation)) memorizza fino a 3 reti WiFi diverse. È sufficiente installarlo una volta per ogni rete; in seguito il dispositivo seleziona sempre automaticamente la rete con il miglior collegamento radio.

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

Sì, in caso di interruzione di corrente il dispositivo salva tutte le impostazioni e tutti i valori. Non appena l'alimentazione viene ripristinata, il dispositivo si connette automaticamente alla WiFi e ritorna allo stato precedente all'interruzione. 

</details>

<details id="wie-kann-ich-eine-neues-wifi-hinterlegen-ohne-die-bestehenden-daten-zu-verlieren">
<summary>Come posso registrare una nuova WiFi senza perdere i dati esistenti?</summary>

Per aggiungere un'ulteriore rete, il dispositivo deve essere installato correttamente con l'app smart-me. Se in precedenza non viene eliminato dal cloud, i dati energetici e le impostazioni di configurazione vengono mantenuti.

</details>

<details id="können-die-gespeicherten-wifi-informationen-gelöscht-werden">
<summary>È possibile eliminare le informazioni WiFi salvate?</summary>

Le informazioni WiFi vengono salvate solo sul dispositivo. L'eliminazione dei dati può avvenire come segue:

- Premere il pulsante del dispositivo smart-me per 10 s. Per la Pico, la carta RFID deve essere avvicinata al più tardi 15 minuti dopo il riavvio (senza corrente).

- Con uno smartphone, stabilire una connessione con la WiFi smart-me (il nome della rete WiFi è smart-me\_XXXXXX, dove X sta per il numero di serie del dispositivo smart-me)

- Con un browser, stabilire una connessione con l'IP 192.168.1.1.

- Selezionare la WLAN indesiderata, premere remove e riavviare il dispositivo.

</details>

<details id="wie-finde-ich-die-mac-adresse-meines-smart-me-geräts-raus">
<summary>Come trovo l'indirizzo MAC del mio dispositivo smart-me?</summary>

Non esiste un modo diretto per scoprire l'indirizzo MAC\. Se si dispone di una licenza Professional, nelle impostazioni avanzate del dispositivo smart-me è possibile attivare il DNS e selezionare l'opzione IP interno («Interne IP»). Con un ping sul nome DNS è possibile determinare l'IP, che può poi essere confrontato sul router con la tabella IP / MAC.

</details>

<details id="kann-das-mesh-netzwerk-deaktiviert-werden">
<summary>È possibile disattivare la rete mesh?</summary>

I contatori trifase Telstar e Telstar CT creano una rete mesh. Questa non può essere disattivata.

</details>

<details id="kann-ich-ein-gerät-von-einem-smart-me-konto-zu-einem-anderen-schieben">
<summary>Posso spostare un dispositivo da un account smart-me a un altro?</summary>

- I dati storici non possono essere spostati. 

- Il dispositivo può tuttavia essere installato in un altro account con una nuova installazione.

</details>

<details id="mit-welchem-zählerstand-wird-ein-smart-me-zähler-ausgeliefert">
<summary>Con quale lettura del contatore viene consegnato un contatore smart-me?</summary>

0

</details>

<details id="was-passiert-wenn-ich-ein-zähler-deaktiviere">
<summary>Cosa succede se disattivo un contatore?</summary>

Tutti i dati già salvati nel cloud vengono mantenuti. Dopo la disattivazione non vengono più salvati ulteriori dati. Per i contatori disattivati non sono previsti costi di licenza.

</details>

<details id="kann-auf-den-smart-me-geräten-ein-proxy-konfiguriert-werden">
<summary>È possibile configurare un proxy sui dispositivi smart-me?</summary>

No

</details>
