---
title: 'Modulo Kamstrup'
slug: '/produkte/kamstrup-modul'
description: 'Modulo smart-me per l''interfaccia cliente del contatore Kamstrup Omnipower.'
sidebar_label: 'Modulo Kamstrup'
displayed_sidebar: wikiSidebar
---
Modulo smart-me per l'interfaccia cliente del contatore Kamstrup Omnipower.

Il modulo Kamstrup smart-me porta i contatori elettrici nel cloud. I Suoi clienti ottengono analisi accurate, visualizzazioni e un monitoraggio preciso del proprio consumo energetico. Non è necessario alcun hardware aggiuntivo. Il modulo Kamstrup smart-me utilizza la rete WiFi esistente e si collega direttamente al cloud smart-me.

Informazione sulla cessazione del prodotto in Svizzera inviata l'08.08.2023 (rete di partner).

La vendita in Svizzera è cessata il 31.12.2023; l'assistenza e il supporto cloud restano garantiti.

La vendita al di fuori della Svizzera è cessata l'1.1.2023; l'assistenza e il supporto cloud restano garantiti.

![Modulo Kamstrup – Figura 1](/img/produkte-kamstrup-modul/01.jpg)

## Sequenze LED del modulo Kamstrup con descrizione degli errori

La maggior parte delle cause di errore durante l'installazione di un modulo Kamstrup può essere individuata tramite la sequenza dei LED:

Capitoli

[00:06](https://www.youtube.com/watch?v=CwS65mPsTws&t=6s) I LED non si accendono

[00:18](https://www.youtube.com/watch?v=CwS65mPsTws&t=18s) La rete WLAN non viene creata

[00:59](https://www.youtube.com/watch?v=CwS65mPsTws&t=59s) LED che lampeggiano velocemente

[01:14](https://www.youtube.com/watch?v=CwS65mPsTws&t=74s) LED a luce scorrevole

<Embed src="https://player.vimeo.com/video/688374505" aspect="1.601" title="smart-me Wiki DE - Modulo Kamstrup" />

Se la luce scorrevole persiste dopo un riavvio e un reset, il modulo è difettoso. Le alternative sono riportate alla sezione [Prodotto successivo](#prodotto-successivo).

## Funzioni

- Diversi grafici e analisi

- Aggiornamento del firmware online

- Datalogger integrato per un mese

- Utilizzabile come sensore per il comando di apparecchi

- Connessione WLAN crittografata direttamente al cloud smart-me

- Visualizzazione in tempo reale della potenza, della lettura del contatore, della tensione e della corrente nell'app e sul web. Senza licenza Pro l'intervallo di lettura è limitato a 60 secondi.

- Gestione energetica completa: fatturazione automatica, comando, ottimizzazione e allarmi

- [Installazione](/konfiguration/inbetriebnahme) semplice con la smart-me Installer App

- Modbus-TCP a partire dalla versione firmware 8.0 (Info: senza una connessione Internet continua, il modulo non può offrire nemmeno una comunicazione Modbus stabile)

### Come posso impostare il fattore di correzione nel cloud?

Per impostare il fattore di correzione di un modulo o di un contatore, proceda come segue:

1.  Acceda al portale smart-me

2.  Apra **Setup → Contatori e cartelle** (Konfiguration → Zähler und Ordner)

3.  Selezioni il contatore corrispondente

4.  Faccia clic su Modifica nodo (Knoten editieren)

5.  Inserisca il valore di correzione in Correzione valore (Wert Korrektur). (Attenzione: solo in Correzione valore (Wert Korrektur), non in Correzione valore cartella superiore (Überordner Wert Korrektur))

7.  Prema Salva (Speichern).

### Decrittazione del modulo Kamstrup

[Istruzioni video](https://www.youtube.com/watch?v=bYoq9a142t8)

1.  In alto a destra, sul simbolo dell'ingranaggio (Impostazioni (Einstellungen))

2.  Modifica (Editieren)

3.  Inserire la chiave del contatore

Attenzione: il modulo Kamstrup necessita del PIN di crittografia del contatore per poter leggere i dati. Ne dispone esclusivamente il fornitore di energia.

### Come si calcola il fattore di correzione?

1.  Attenzione: questo testo non si riferisce al rapporto di trasformazione del Telstar CT, bensì al fattore di correzione che si imposta in **Setup → Contatori e cartelle** (Konfiguration → Zähler und Ordner). Il fattore di correzione è necessario principalmente quando si utilizzano contatori Kamstrup in combinazione con trasformatori.

2.  Esempio con trasformatore 600:5:
    Se si utilizza un trasformatore con un rapporto di 600:5, il valore deve essere adeguato di un fattore di 600 : 5 = 120. Il fattore di correzione deve essere indicato in percentuale nel cloud smart-me. Ne risulta quindi un fattore di correzione di 120 \* 100 % = 12'000 %

3.  Esempio con trasformatore 600:5 e preimpostazione del contatore Kamstrup a 100:5:
    I contatori Kamstrup hanno in parte un rapporto di trasformazione preimpostato di 100:5. Se a questo contatore viene collegato un trasformatore con un rapporto di 600:5, il fattore di correzione si calcola come segue:
    Fattore di correzione del contatore Kamstrup: 100 : 5 = 20
    Fattore di correzione per il trasformatore: 600 : 5 = 120
    Fattore di correzione complessivo: 120 / 20 = 6
    Fattore di correzione complessivo in percentuale: 6 \* 100 % = 600 %
    In questo caso si dovrebbe quindi impostare un fattore di correzione del 600 % nel portale smart-me.

### Con quale frequenza vengono trasmessi i dati

La frequenza può essere impostata manualmente per ogni apparecchio.

- L'intervallo può essere ridotto fino a 1 secondo.

L'impostazione si effettua come segue

- Accesso

- Selezionare il contatore

- Ingranaggio in alto a destra

- Impostazioni generali (Allgemeine Einstellungen)

- Impostare l'intervallo di upload (Upload-Intervall) (&lt;60 secondi possibile solo con smart-me Professional)

- Salvare le impostazioni

## Contatore offline

- Il numero di serie inizia con 92\*: Kamstrup

Le informazioni generali sono disponibili alla pagina [Contatore offline](/stoerungsbehebung/zaehler-offline).

Le indicazioni specifiche per il contatore sono riportate qui.

### Riavviare il contatore

- Queste indicazioni servono solo a titolo informativo, per sapere come si procede.

- Procedura: rimuovere il modulo dal contatore. Attendere che tutti i LED siano spenti. Reinserire il modulo nel contatore.

### Come riconosco lo stato di ricezione di un contatore

- Connesso alla rete WLAN: il LED arancione a sinistra e il LED verde a destra sono accesi in modo permanente.

- Impossibile connettersi alla rete WLAN: to be defined

- Il contatore genera una rete WLAN locale: il LED arancione a sinistra è acceso in modo permanente. Il LED rosso al centro e il LED verde a destra si accendono alternativamente a intervalli di 0.5 secondi.

### Verifica all'arrivo

All'arrivo si possono verificare i seguenti punti. Se sul contatore è già stato effettuato un intervento, è importante che non venga eseguita alcuna operazione sul contatore per almeno 5 minuti. È anche possibile richiedere al cliente sul posto un video del contatore (30 secondi), per valutare meglio la situazione.

- Verificare lo stato con il video: [https://www.youtube.com/watch?v=CwS65mPsTws](https://www.youtube.com/watch?v=CwS65mPsTws) oppure [https://vimeo.com/688374505](https://vimeo.com/688374505)

    - Capitolo: [00:06](https://www.youtube.com/watch?v=CwS65mPsTws&t=6s) I LED non si accendono

    - Capitolo: [00:18](https://www.youtube.com/watch?v=CwS65mPsTws&t=18s) La rete WLAN non viene creata

    - Capitolo: [00:59](https://www.youtube.com/watch?v=CwS65mPsTws&t=59s) LED che lampeggiano velocemente

    - Capitolo: [01:14](https://www.youtube.com/watch?v=CwS65mPsTws&t=74s) LED a luce scorrevole

## Modificare l'intervallo di upload

- Accedere al portale smart-me

- Selezionare il contatore

- Selezionare l'ingranaggio in alto a destra

- Impostazioni generali (Allgemeine Einstellungen)

![Modulo Kamstrup – Figura 2](/img/produkte-kamstrup-modul/02.png)

## Prodotto successivo

smart-me non offre un prodotto successivo per i contatori Kamstrup.

Se gestisce un RCP smart-me (solo Svizzera) e necessita di una nuova soluzione per la Sua misurazione (ad es. HAK), può contattarci.

Se in ambito privato si effettuano misurazioni per monitoraggio, domotica ecc., è possibile installare in qualsiasi momento il [Telstar 80A](/produkte/telstar-80a) o il [Telstar CT](/produkte/telstar-ct). Se cerca una soluzione con il Suo contatore Kamstrup esistente, Le consigliamo di dare un'occhiata a questa pagina. [https://whatwatt.ch/de](https://whatwatt.ch/de) oppure [https://gplug.ch/](https://gplug.ch/) (Riserva relativa a gPlug: per il modulo Kamstrup smart-me va tenuto presente che viene utilizzata una funzione non documentata dell'interfaccia cliente (CII). Il gPlugK utilizza invece la CII pubblicata ufficialmente. Può quindi accadere che il gPlugK non funzioni su un Omnipower, anche se il prodotto smart-me funziona con esso. Questo problema può essere in parte risolto con una modifica della configurazione remota da parte del gestore della rete di distribuzione.

## Chiave del contatore non valida (CKW)

Problema

- Il modulo Kamstrup è offline con il messaggio di errore Chiave del contatore non valida (Ungültiger Zähler Schlüssel)

Soluzione

La causa del problema è nota dal 14.5.2025 13:43: nel corso di una manutenzione del sistema di CKW, tutte le chiavi dei contatori Kamstrup sono state rinnovate per errore e quelle precedenti sono diventate non valide.

Come soluzione deve inviare a CKW un'e-mail all'indirizzo [messtechnik@ckw.ch](mailto:messtechnik@ckw.ch) con il numero del contatore (vedere l'immagine in basso a destra). CKW Le invierà quindi una nuova chiave.

![Modulo Kamstrup – Figura 3](/img/produkte-kamstrup-modul/03.png)

![Modulo Kamstrup – Figura 4](/img/produkte-kamstrup-modul/04.png)

## Download

Scheda tecnica

[Inglese](https://docs.google.com/presentation/d/1MZwOPzxvFGYc0ABwUGkdSa5Ay1NUlRRAXrMTlrBY5lw/export/pdf)

Documenti tecnici

[Quick Starter Guide](https://drive.google.com/uc?export=download&id=1Iq9COF5y0LsKc1fSISNs2xG5KVEqlIMw)

## FAQ

<details id="in-welchem-intervall-senden-die-zähler-daten">
<summary>A quale intervallo i contatori inviano i dati?</summary>

- Ogni 15 minuti, cioè alle xx:00:00, xx:15:00, xx:30:00 e xx:45:00. In questo modo vengono inviati i dati necessari per la curva di carico. In caso di interruzione della connessione, questi dati vengono salvati localmente e inviati in un secondo momento.

- In aggiunta è possibile effettuare una configurazione individuale:

    - Con licenze Basic o Limited: max. 1x al minuto.

    - Con licenza Pro: max. 1x al secondo

</details>
