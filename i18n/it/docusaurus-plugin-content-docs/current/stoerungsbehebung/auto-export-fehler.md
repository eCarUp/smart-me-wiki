---
title: 'Errori Auto Export'
slug: '/stoerungsbehebung/auto-export-fehler'
description: 'In questa sezione vengono descritti i messaggi di errore noti relativi all''Auto Export e le possibili soluzioni.'
sidebar_label: 'Errori Auto Export'
---
In questa sezione vengono descritti i messaggi di errore noti relativi all'Auto Export e le possibili soluzioni.

## Informazioni generali

Qui viene descritta la configurazione dell'Auto Export: [Auto Export](/schnittstellen/auto-export) 

Se l'Auto Export è riuscito, in Setup --> Auto Export --> Assegnazione (Konfiguration --> Auto-Export --> Zuordnung) è possibile verificare lo stato di ogni punto di misura (sul lato destro).

Per aggiornare la visualizzazione dello stato dell'esportazione, occorre fare clic sul menu Auto Export sul lato sinistro.

Il nostro sistema verifica ogni 10 minuti se un job è in ritardo.

![Errori Auto Export – Figura 1](/img/stoerungsbehebung-auto-export-fehler/01.png)

## Stato

Lo stato fornisce informazioni sullo stato dell'esportazione

- OK: ultima esportazione riuscita


![Errori Auto Export – Figura 2](/img/stoerungsbehebung-auto-export-fehler/02.png)

<details id="waiting">
<summary>waiting...</summary>

Problema 1: la data è nel futuro

- La data è nel futuro


Soluzione:

- Attendere che la data impostata sia completamente trascorsa.


Problema 2: attesa

- Dalla creazione / ultima modifica dell'assegnazione, il sistema non ha ancora eseguito alcuna esportazione riuscita.


Soluzione:

- Attendere 15 minuti. Successivamente viene visualizzato OK oppure un messaggio di errore.

</details>

<details id="meter-missing-data">
<summary>Meter 'xxx' is missing data</summary>

Problema:

- Per questo giorno non ci sono dati.


Soluzione:

- Nel menu Integrazioni / Esportazione automatica (Schnittstellen / Automatische Export)

- Annotare la data dell'ultima esportazione (Letzter Export).

- Nel menu Dashboard

- Selezionare la stazione

- Report

- Impostare la data «da» (Datum von) su "Ultima esportazione" (Letzten Export) dell'Auto Export

- Impostare la data «a» (Datum bis) su "Ultima esportazione" (Letzten Export) dell'Auto Export

- Annotare la data più vecchia in Elettricità Intervallo di tempo (Elektrizität Zeitspanne).

- Nel menu Integrazioni / Esportazione automatica (Schnittstellen / Automatische Export)

- Selezionare la stazione 

- Modificare

- Impostare Ultima esportazione (Letzter Export) su "data più vecchia in Elettricità Intervallo di tempo" +1. 

- È importante impostare la data + 1, poiché possiamo esportare solo giorni interi.

- Attendere fino a 45 minuti, finché l'esportazione non aggiorna lo stato.

</details>

<details id="waiting-for-meter-values">
<summary>Waiting for meter values of ".... Last values at "...." (UTC))</summary>

Problema 1: contatore offline

- Il punto di misura è offline e non fornisce più dati. 


Soluzione

- Il punto di misura deve essere riportato online.

- Successivamente l'Auto Export viene riavviato automaticamente.


Problema 2: mancano i dati di un giorno intero

- Il punto di misura non dispone di tutti i dati per il periodo compreso tra l'ultima esportazione e la prossima esportazione. Ad es., se il punto di misura è stato installato il 2.3.2024 alle 12h37, non è possibile eseguire alcuna esportazione per il 2.3.2024, poiché questo giorno è incompleto.


Soluzione

- (facoltativo) Lettura manuale nel sistema a valle, ad es. EDM, affinché il giorno venga registrato completamente. (La lettura può essere effettuata ad es. con un report nella panoramica principale di smart-me).

- Modificare il punto di misura e impostare Ultima esportazione (Letzter Export) sulla data successiva.


Problema 3: il contatore è rimasto offline a lungo ed è di nuovo online

- Il contatore trasmette a posteriori i valori memorizzati. Finché non tutti i valori sono nel cloud, l'Auto Export attende e il messaggio rimane visualizzato, anche se il contatore risulta già online.


Soluzione

- Attendere che tutti i valori siano stati trasmessi. Può richiedere fino a un giorno.

- In caso di esportazione di tariffe virtuali, attendere inoltre che il calcolo delle tariffe virtuali sia terminato. Il calcolo può proseguire solo quando sono disponibili i valori di tutti i contatori coinvolti.

- Successivamente l'Auto Export prosegue automaticamente. Il contatore non deve essere sostituito.

</details>

<details id="ftps-upload-150">
<summary>FTPs Upload Error: The remote server returned an error: 150 Opening data channel for file upload to server of ....</summary>

Problema:

- L'ID del punto di misura presenta uno o più spazi a sinistra


Soluzione:

- Eliminare gli spazi e salvare.


![Errori Auto Export – Figura 3](/img/stoerungsbehebung-auto-export-fehler/03.png)

</details>

<details id="sftp-key-file">
<summary>SFTP upload: issue with key file: Invalide private key file.</summary>

Problema 1: il Key File non è registrato.

- Il Key File non è corretto


Soluzione 1

- Assicurarsi che il Key File sia configurato correttamente secondo [Auto Export](/schnittstellen/auto-export) --> Tipo di upload (Upload Art).

- Verificare che il Key File generato inizi come segue:


\-----BEGIN RSA PRIVATE KEY-----
DEK-Info: DES-EDE3-CBC
Proc-Type: 4,ENCRYPTED,...

![Errori Auto Export – Figura 4](/img/stoerungsbehebung-auto-export-fehler/04.png)

</details>

<details id="ftp-protocol-violation">
<summary>FTP Upload Error: The underlying connection was closed: The server committed a protocol violation for Server: ....</summary>

Problema:

- Il server FTP rifiuta la connessione. Una possibile causa è una password errata in un tipo di upload (Upload Art): alcuni server FTP bloccano per alcuni minuti l'indirizzo IP di smart-me dopo diversi accessi errati. In tal caso falliscono anche le esportazioni con la password corretta.

- Un indizio in tal senso è che lo stato di alcuni punti di misura sia OK mentre per altri compaia questo errore, sebbene tutti utilizzino lo stesso server FTP.


Soluzione:

- Verificare nel log del server FTP se ci sono accessi non riusciti (errore 530) e se un indirizzo IP è stato bloccato. L'accesso al log è riservato al gestore del server FTP.

- Verificare la password in tutti i tipi di upload (Upload Arten) che utilizzano questo server FTP. Se più account inviano dati allo stesso server FTP, occorre verificare ogni account.

- Per i Goldpartner: gestire il tipo di upload (Upload Art) solo nell'account partner, in modo che la password si trovi in un unico posto. Ecco come procedere: [Funzioni per Goldpartner](/schnittstellen/auto-export#funzioni-per-i-partner-gold)

</details>

<details id="ftp-upload-550">
<summary>FTP upload Error: The remote server returned an error 550</summary>

Problema: smart-me non dispone dell'autorizzazione di scrittura nel percorso indicato.

Soluzione: concedere le autorizzazioni.

Problema 2: caso particolare in caso di utilizzo di MOVEit (stato 8.7.2024: #32171)

- Utilizzare il "key file" creato con i due comandi openssl. [Auto Export](/schnittstellen/auto-export) -->  Tipo di upload (Upload Art)

- Stabilire una prima connessione, che non riesce (viene restituito un errore di certificato non valido).

- Nel mio software "MOVEit" ricevo un messaggio (in verde nell'immagine). Devo quindi riattivare l'utente (in blu) e accettare il certificato (in rosso).

- Rimuovere la "/" dal percorso, affinché i file possano essere salvati nella cartella "Export". (Errato: "/Export", corretto: "Export)


![Errori Auto Export – Figura 5](/img/stoerungsbehebung-auto-export-fehler/05.png)

Immagine da MOVEit

![Errori Auto Export – Figura 6](/img/stoerungsbehebung-auto-export-fehler/06.png)

Immagine dell'assegnazione dell'Auto Export

</details>

<details id="alte-exportdateien-erneut">
<summary>Vecchi file di esportazione ricompaiono nel sistema di destinazione</summary>

Problema:

- Nel sistema di destinazione arrivano nuovamente file di esportazione relativi a un periodo passato, sebbene non sia stata avviata alcuna esportazione.


Come scoprire da dove provengono i file (esempio IS-E):

- Aprire uno dei file XML con un editor di testo e cercare `transactionDate`. È la data in cui smart-me ha creato il file.

- Non fare affidamento sulla data di creazione visualizzata dal server FTP. Questa può cambiare quando un file viene copiato.


Caso 1: `transactionDate` è una data vecchia

- Il file non è stato inviato nuovamente da smart-me, ma è stato ricopiato nella cartella di importazione sul proprio server FTP.

- Soluzione: verificare sul server FTP chi o quale processo ha copiato i file.


Caso 2: `transactionDate` è una data attuale

- smart-me ha creato nuovamente il file, ad esempio perché la data dell'ultima esportazione è stata reimpostata su una data precedente.

- Soluzione: verificare nell'assegnazione la data dell'ultima esportazione. Maggiori informazioni: [Avviare nuovamente l'esportazione](/schnittstellen/auto-export#modifica-in-blocco-riavviare-lesportazione)

</details>
