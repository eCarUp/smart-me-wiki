---
title: 'Problemi del gateway M-Bus'
slug: '/stoerungsbehebung/m-bus-gateway-stoerungen'
description: 'In questa pagina vengono trattati gli errori più frequenti relativi al gateway M-Bus'
sidebar_label: 'Problemi del gateway M-Bus'
---
In questa pagina vengono trattati gli errori più frequenti relativi al gateway M-Bus

<details id="nicht-alle-zaehler-gefunden">
<summary>Il gateway non trova tutti i contatori</summary>

Molti contatori M-Bus sono alimentati dal gateway. Il nostro gateway supporta 50 carichi standard. 

- Avvia ancora 1-2 volte una ricerca. È possibile che il contatore non risponda sempre alla prima ricerca.

- Verifica che la somma dei carichi non superi 50.

- Linee troppo lunghe o contatori troppo sottili causano perdite sulle linee.

- Non tutti i contatori M-Bus sono compatibili con il nostro gateway. L'elenco dei contatori compatibili è disponibile sulla [pagina prodotto del gateway M-Bus](/produkte/m-bus-gateway)

</details>

<details id="nur-ordner-statt-zaehler">
<summary>Nel portale appaiono solo cartelle anziché contatori M-Bus</summary>

Il gateway trova i contatori, ma nel portale appaiono solo cartelle senza valori dei contatori. Altri contatori collegati allo stesso gateway funzionano normalmente.

Motivo: i contatori sono stati interrogati troppo spesso. Alcuni contatori, ad esempio i contatori dell'acqua di ista, consentono solo un numero limitato di letture e in seguito non forniscono più alcun valore.

Soluzione:

1. Aumenta l'intervallo di lettura sul gateway M-Bus a 6 o 12 ore, affinché in seguito i contatori non vengano di nuovo interrogati troppo spesso.

2. Scollega i contatori interessati dall'alimentazione e non interrogarli per 24 ore.

3. Ricollega i contatori e avvia una nuova ricerca.

</details>

<details id="zu-viele-zaehler-inbetriebnahme">
<summary>Il gateway trova più contatori di quelli installati (durante la messa in servizio)</summary>

Motivo: numerazione dei contatori combinati

Il gateway M-Bus riconosce ogni volta un solo contatore in base all'indirizzo secondario, che di norma è riportato anche sul protocollo di collaudo.

I contatori combinati vengono poi visualizzati separatamente nel portale. Per questa applicazione smart-me utilizza una propria logica di numerazione.

Tutti i contatori non rilevanti per il conteggio possono essere [disattivati](/konfiguration/inbetriebnahme/zaehler-loeschen) per risparmiare sui costi di licenza. L'eliminazione non è utile, poiché il contatore riappare ogni volta.

Se un contatore contiene più di 1 contatore, questi vengono numerati come segue:

- Contatore principale = indirizzo secondario dall'elenco del gateway M-Bus (ad es. 71440145)

- Altri contatori = indirizzo secondario del contatore principale, la prima cifra viene eliminata (ad es. 7) e alla fine viene aggiunta una cifra progressiva (ad es. 14401451,14401452).

- Sottocontatori = contengono le ultime quattro cifre del contatore principale (ad es. 0145) e un numero progressivo di quattro cifre alla fine (ad es. 01450001)

![Problemi del gateway M-Bus – Figura 1](/img/stoerungsbehebung-m-bus-gateway-stoerungen/01.png)

![Problemi del gateway M-Bus – Figura 2](/img/stoerungsbehebung-m-bus-gateway-stoerungen/02.png)

</details>

<details id="zu-viele-zaehler-betrieb">
<summary>Il gateway trova più contatori di quelli installati (durante il funzionamento)</summary>

Una connessione instabile può causare una trasmissione errata del numero di serie. 

- -   Soluzione 1: questi contatori possono essere disattivati, evitando così che occupino una licenza.

    - Soluzione 2: impedire il riconoscimento di nuovi dispositivi


Come si impedisce il riconoscimento di nuovi dispositivi

- Selezionare il gateway M-Bus.


- Seleziona l'ingranaggio del gateway M-Bus (in alto a destra). Nota: non selezionare l'ingranaggio superiore, utilizzato per la configurazione dei contatori, ma quello inferiore.

- Modifica (Bearbeiten)

- Selezionare la casella "Don't allow to add additional meters".

- Salva (Speichern)


Che effetto ha questa opzione?

- Attivando l'opzione "Don't allow to add additional meters" si impedisce che vengano salvati dispositivi non ancora presenti nel cloud. 


A cosa occorre prestare attenzione?

- Se si aggiungono nuovi dispositivi, questa opzione deve essere nuovamente disattivata prima della ricerca.


Quando è consigliata questa opzione?

- Quando nel portale compaiono ripetutamente dispositivi M-Bus che in realtà non esistono.

- A scopo preventivo :-)


In quali casi può succedere?

- In caso di errori nella trasmissione dei dati. Ciò accade più spesso quando il cavo M-Bus è troppo lungo e la qualità della trasmissione dei dati di conseguenza diminuisce, oppure quando il cavo è schermato in modo insufficiente o è esposto a interferenze esterne.


Spiegazione tecnica

- Il protocollo M-Bus standardizzato dispone di 1 solo byte per la somma di controllo. La somma di controllo serve a riconoscere determinati errori nella trasmissione dei dati. Purtroppo 1 byte è poco e può capitare ripetutamente che un pacchetto di dati errato venga considerato corretto e valido. In alcune installazioni in cui vengono impiegati gateway M-Bus, ciò fa sì che pacchetti corrotti vengano ripetutamente classificati come corretti e validi e quindi riconosciuti come nuovo dispositivo M-Bus nel nostro cloud e aggiunti. L'account passa quindi da Professional a Basic, poiché la copertura delle licenze non è più garantita.


![Problemi del gateway M-Bus – Figura 3](/img/stoerungsbehebung-m-bus-gateway-stoerungen/03.png)

</details>

<details id="zaehler-offline">
<summary>Il contatore M-Bus è offline</summary>

- I contatori si disconnettono in modo irregolare, non sono sempre gli stessi contatori.

    - I contatori impiegano circa 10 secondi per rispondere. Se l'intervallo di lettura impostato è troppo breve, non hanno la possibilità di farlo. 

        - Soluzione: sul gateway M-Bus è possibile aumentare l'intervallo di lettura. Si consigliano 10 secondi per dispositivo.




- I contatori perdono la connessione sempre alla stessa ora del giorno (ora e minuto). 

    - In questo caso è possibile che i contatori siano alimentati a batteria e che, per preservarla, consentano solo un determinato numero di letture al giorno. 

        - Soluzione: in questo caso l'intervallo di lettura può essere aumentato a 6 o 12 ore.




- I contatori si disconnettono in modo irregolare, sono prevalentemente gli stessi contatori.

    - Le interferenze esterne sulle linee, soprattutto se queste sono lunghe, possono causare trasmissioni errate.

        - Soluzione: mantenere corto il cablaggio dei contatori.




- Sono interessati solo i contatori di un determinato tipo.

    - Alcuni tipi di contatore richiedono un'impostazione M-Bus diversa per la lettura. 

        - Soluzione: cerca il tuo contatore nell'[elenco di compatibilità](/produkte/m-bus-gateway#contatori-elettrici-di-calore-dellacqua-e-del-gas-compatibili) e applica l'impostazione indicata nella colonna «Osservazioni particolari» a ogni contatore interessato.

</details>

<details id="werte-stimmen-nicht">
<summary>I valori del contatore non corrispondono a quelli del contatore fisico</summary>

- Verifica le impostazioni in **Setup → Contatori e cartelle (Konfiguration → Zähler und Ordner)**.

- Controlla il cablaggio tra contatore e gateway.

- Non tutti i contatori M-Bus sono compatibili con il nostro gateway. L'elenco dei contatori compatibili è disponibile sulla [pagina prodotto del gateway M-Bus](/produkte/m-bus-gateway)

</details>

<details id="gateway-austauschen">
<summary>Sostituire il gateway M-Bus</summary>

- Installare il nuovo gateway M-Bus e collegare il cablaggio al nuovo gateway.

- Mettere in servizio l'M-Bus.

- Impostare l'intervallo di lettura nel portale.

- Cercare i dispositivi.

- Verificare che tutti i contatori M-Bus abbiano fornito valori aggiornati.


Nota: nella configurazione smart-me e nel Billing non occorre modificare nulla per i contatori M-Bus esistenti.

</details>
