---
title: 'Anomalie del gateway M-Bus'
slug: '/stoerungsbehebung/m-bus-gateway-stoerungen'
description: 'In questa pagina vengono trattati gli errori più frequenti relativi al gateway M-Bus'
sidebar_label: 'Anomalie del gateway M-Bus'
---
In questa pagina vengono trattati gli errori più frequenti relativi al gateway M-Bus

<details id="nicht-alle-zaehler-gefunden">
<summary>Il gateway non trova tutti i contatori</summary>

Molti contatori M-Bus sono alimentati dal gateway. Il gateway M-Bus supporta 50 carichi standard, il Sirius 250.

In questo caso il gateway può anche mostrare il seguente messaggio: «Troppi errori di lettura. Possibile numero eccessivo di dispositivi o carichi M-BUS» (Zu viele Auslesefehler. Möglicherweise zu viele Geräte oder M-BUS Lasten). 

- Avviare la ricerca ancora 1-2 volte. È possibile che il contatore non risponda sempre alla prima ricerca.

- Verificare che la somma dei carichi non superi il valore del proprio gateway.

- Controllare il cablaggio e i collegamenti. Cavi troppo lunghi o troppo sottili causano perdite.

- Allo stesso bus può essere collegato un solo master. Scollegare un eventuale secondo dispositivo di lettura.

- Non tutti i contatori M-Bus sono compatibili con il nostro gateway. L'elenco dei contatori compatibili è disponibile nella [pagina prodotto del gateway M-Bus](/produkte/m-bus-gateway)

</details>

<details id="nur-ordner-statt-zaehler">
<summary>Nel portale appaiono solo cartelle anziché contatori M-Bus</summary>

Il gateway trova i contatori, ma nel portale appaiono solo cartelle senza valori dei contatori. Altri contatori collegati allo stesso gateway funzionano normalmente.

Motivo: i contatori sono stati interrogati troppo spesso. Alcuni contatori, ad esempio i contatori dell'acqua di ista, consentono solo un numero limitato di letture, dopodiché non forniscono più alcun valore.

Soluzione:

1. Aumentare l'intervallo di lettura sul gateway M-Bus a 6 o 12 ore, affinché in seguito i contatori non vengano di nuovo interrogati troppo spesso.

2. Scollegare i contatori interessati dall'alimentazione e non interrogarli per 24 ore.

3. Ricollegare i contatori e avviare una nuova ricerca.

</details>

<details id="zu-viele-zaehler-inbetriebnahme">
<summary>Il gateway trova più contatori di quelli installati (durante la messa in servizio)</summary>

Motivo: numerazione dei contatori combinati

Il gateway M-Bus riconosce ogni volta un solo contatore in base all'indirizzo secondario, che di norma è riportato anche nel verbale di collaudo.

I contatori combinati vengono poi visualizzati separatamente nel portale. Per questa applicazione smart-me utilizza una propria logica di numerazione.

Tutti i contatori non rilevanti per il conteggio possono essere [disattivati](/konfiguration/inbetriebnahme/zaehler-loeschen) per risparmiare sui costi di licenza. L'eliminazione non è utile, poiché il contatore riappare ogni volta.

Se un contatore contiene più di 1 contatore, questi vengono numerati come segue:

- Contatore principale = indirizzo secondario dell'elenco del gateway M-Bus (ad es. 71440145)

- Altri contatori = indirizzo secondario del contatore principale, la prima cifra viene eliminata (ad es. 7) e alla fine viene aggiunta una cifra progressiva (ad es. 14401451,14401452).

- Sottocontatori = contengono le ultime quattro cifre del contatore principale (ad es. 0145) e un numero progressivo di quattro cifre alla fine (ad es. 01450001)

![Anomalie del gateway M-Bus – Figura 1](/img/stoerungsbehebung-m-bus-gateway-stoerungen/01.png)

![Anomalie del gateway M-Bus – Figura 2](/img/stoerungsbehebung-m-bus-gateway-stoerungen/02.png)

</details>

<details id="zu-viele-zaehler-betrieb">
<summary>Il gateway trova più contatori di quelli installati (durante il funzionamento)</summary>

Una connessione instabile può causare una trasmissione errata del numero di serie. 

- -   Soluzione 1: questi contatori possono essere disattivati, evitando così che occupino una licenza.

    - Soluzione 2: impedire il riconoscimento di nuovi dispositivi


Come si impedisce il riconoscimento di nuovi dispositivi

- Selezionare il gateway M-Bus.


- Selezionare l'ingranaggio del gateway M-Bus (in alto a destra). Nota: non selezionare l'ingranaggio superiore, utilizzato per la configurazione dei contatori, bensì quello inferiore.

- Modifica (Bearbeiten)

- Spuntare la casella "Don't allow to add additional meters".

- Salva (Speichern)


Che effetto ha questa opzione?

- Attivando l'opzione "Don't allow to add additional meters" si impedisce il salvataggio di dispositivi non ancora presenti nel cloud. 


A cosa occorre prestare attenzione?

- Se vengono aggiunti nuovi dispositivi, questa opzione deve essere nuovamente disattivata prima della ricerca.


Quando è consigliata questa opzione?

- Quando nel portale compaiono ripetutamente dispositivi M-Bus che in realtà non esistono.

- Per motivi preventivi :-)


In quali casi può succedere?

- In caso di errori nella trasmissione dei dati. Ciò accade più spesso quando il cavo M-Bus è troppo lungo e la qualità della trasmissione dei dati di conseguenza diminuisce, oppure quando il cavo è schermato in modo insufficiente o esposto a disturbi esterni.


Spiegazione tecnica

- Il protocollo M-Bus standardizzato dispone di solo 1 byte per la somma di controllo. La somma di controllo serve a riconoscere determinati errori nella trasmissione dei dati. Purtroppo 1 byte è poco e può capitare ripetutamente che un pacchetto di dati errato venga considerato corretto e valido. In alcune installazioni in cui vengono impiegati gateway M-Bus, ciò fa sì che pacchetti corrotti vengano ripetutamente classificati come corretti e validi e quindi riconosciuti e aggiunti nel nostro cloud come nuovo dispositivo M-Bus. L'account passa allora da Professional a Basic, poiché la copertura delle licenze non è più garantita.


![Anomalie del gateway M-Bus – Figura 3](/img/stoerungsbehebung-m-bus-gateway-stoerungen/03.png)

</details>

<details id="zaehler-offline">
<summary>Il contatore M-Bus è offline</summary>

- I contatori smettono di funzionare in modo irregolare, non sono sempre gli stessi contatori.

    - I contatori impiegano circa 10 secondi per rispondere. Se l'intervallo di lettura impostato è troppo breve, non hanno la possibilità di farlo. 

        - Soluzione: sul gateway M-Bus è possibile aumentare l'intervallo di lettura. Si consigliano 10 secondi per dispositivo.




- I contatori perdono la connessione sempre alla stessa ora del giorno (ora e minuto). 

    - In questo caso è possibile che i contatori siano alimentati a batteria e che, per preservarla, consentano solo un determinato numero di letture al giorno. 

        - Soluzione: in questo caso l'intervallo di lettura può essere aumentato a 6 o 12 ore.




- I contatori smettono di funzionare in modo irregolare, sono per lo più gli stessi contatori.

    - Disturbi esterni sulle linee, soprattutto se lunghe, possono causare trasmissioni errate.

        - Soluzione: mantenere corto il cablaggio dei contatori.




- Sono interessati solo i contatori di un determinato tipo.

    - Alcuni tipi di contatore richiedono un'impostazione M-Bus diversa per la lettura. 

        - Soluzione: cercare il proprio contatore nell'[elenco di compatibilità](/produkte/m-bus-gateway#contatori-elettrici-di-calore-dellacqua-e-del-gas-compatibili) e applicare l'impostazione indicata nella colonna «Osservazioni speciali» a ogni contatore interessato.

</details>

<details id="werte-stimmen-nicht">
<summary>I valori del contatore non corrispondono a quelli del contatore fisico</summary>

- Verificare le impostazioni in **Setup → Contatori e cartelle** (Konfiguration → Zähler und Ordner).

- Controllare il cablaggio tra il contatore e il gateway.

- Non tutti i contatori M-Bus sono compatibili con il nostro gateway. L'elenco dei contatori compatibili è disponibile nella [pagina prodotto del gateway M-Bus](/produkte/m-bus-gateway)

</details>

<details id="gateway-austauschen">
<summary>Sostituire il gateway M-Bus</summary>

- Installare il nuovo gateway M-Bus e trasferire il cablaggio sul nuovo gateway.

- Mettere in servizio l'M-Bus.

- Impostare l'intervallo di lettura nel portale.

- Cercare i dispositivi.

- Verificare che tutti i contatori M-Bus abbiano fornito valori aggiornati.


Nota: nella configurazione smart-me e nel Billing non è necessario modificare nulla per i contatori M-Bus esistenti.

</details>
