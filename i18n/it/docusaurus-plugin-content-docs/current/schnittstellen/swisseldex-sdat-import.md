---
title: 'Import VZEV-Swisseldex (SDAT)'
slug: '/schnittstellen/swisseldex-sdat-import'
description: 'Importare in smart-me i valori di misura del gestore della rete di distribuzione tramite Swisseldex (SDAT) per RCP, vRCP e CEL.'
sidebar_label: 'Import VZEV-Swisseldex (SDAT)'
---
<Menueweg>Integrazioni → Import Swisseldex</Menueweg>

Questa interfaccia vale per la Svizzera. Il gestore della rete di distribuzione fornisce a smart-me i valori di misura dei propri contatori tramite Swisseldex e smart-me li crea come dispositivi nel tuo account. In questo modo è possibile rappresentare RCP (raggruppamento ai fini del consumo proprio), RCP virtuale (vRCP) e CEL (comunità elettrica locale) senza installare contatori propri.

## Requisito

Per utilizzare l'import ti serve un abbonamento smart-me Professional per ogni punto di misura.

## Esportazione dei dati dal fornitore di energia

Il fornitore di energia invia i dati al server Swisseldex, dopodiché smart-me li elabora. Per la configurazione presso il fornitore di energia valgono le seguenti indicazioni relative al destinatario smart-me:

| Indicazione | Valore |
| --- | --- |
| Indirizzo e-mail di contatto | [support@smart-me.com](mailto:support@smart-me.com) |
| Numero di telefono di contatto | +41 41 511 09 70 |
| Lingua | Tedesco |
| Formato dei dati | Ebix — per l'import smart-me supporta attualmente solo questo formato |

smart-me è registrata su Swisseldex con due ruoli. Quale dei due debba scegliere il fornitore di energia dipende dal fatto che il partner Datahub registrato, che ci invia i dati, disponga o meno di una licenza:

| Ruolo | Nome | EIC | Quando |
| --- | --- | --- | --- |
| Fornitore | ST\_SMART\_ME | 12X-00000020BN-B | Il partner Datahub dispone di una licenza |
| Consumatore finale | CO\_SMART\_ME | 12X-00000020BN-B | Il partner Datahub non dispone di una licenza |

Con il ruolo di consumatore finale, il partner di mercato registrato con il ruolo di gestore della rete di distribuzione deve inoltre compilare un modulo di Swisseldex: [Modulo partner di comunicazione (smart-me, 10.04.2025)](https://drive.google.com/uc?export=download&id=1shPYq-W8ziGMPIbz4d43oensDkoSjLRb)

## Configurare l'import nell'account di destinazione

Richiedi innanzitutto al fornitore di energia l'abilitazione dei punti di misura rilevanti. Il fornitore li mette a disposizione di smart-me AG su Swisseldex e trasmette ogni punto di misura con il suo ID univoco. L'ID è composto da «CH» e da altri 31 caratteri, ad esempio `CH637482974368378932BKL7389576492`.

<div className="row">
<div className="col col--7">

1. Accedi al tuo account RCP, vRCP o CEL su [www.smart-me.com](https://www.smart-me.com).
2. Apri l'area di import tramite [https://ftp.portal.smart-me.com/](https://ftp.portal.smart-me.com/).
3. Accetta le autorizzazioni di accesso.
4. Passa all'area **Punti di misura (Messpunkte)**.
5. Seleziona **Aggiungi (Hinzufügen)** e registra ogni punto di misura come descritto di seguito.

</div>
<div className="col col--5 text--center">

![Area Punti di misura nel portale di import con il pulsante Aggiungi](/img/schnittstellen-swisseldex-sdat-import/01.png)

</div>
</div>

Non appena vengono importati i primi dati di un punto di misura, questo compare in [Setup → Contatori e cartelle](/konfiguration/ordnerkonfiguration) e può essere aggiunto alla struttura delle cartelle.

## Registrare un punto di misura

<div className="row">
<div className="col col--7">

| Campo | Significato |
| --- | --- |
| **Nome (Name)** | Campo obbligatorio. Il dispositivo compare in smart-me con questo nome. |
| **ID punto di misura 1 (Messpunkt-ID 1)** | Campo obbligatorio. L'ID del punto di misura del fornitore di energia. |
| **ID punto di misura 2 (Messpunkt-ID 2)** | Facoltativo. Necessario solo se prelievo e produzione vengono forniti con ID del punto di misura separati. |
| **Tipo (Typ)** | **RCP/vRCP (ZEV/vZEV)** (standard) o **CEL (LEG)** — vedi sotto. |

</div>
<div className="col col--5 text--center">

![Finestra di dialogo per registrare un punto di misura con nome, due ID del punto di misura e la scelta tra RCP/vRCP e CEL](/img/schnittstellen-swisseldex-sdat-import/02.png)

</div>
</div>

### Due ID del punto di misura per un contatore

Alcuni fornitori di energia forniscono il prelievo e la produzione di un contatore con due ID del punto di misura separati. In questo caso inserisci entrambi nello stesso punto di misura. smart-me li riunisce in **un solo** dispositivo, che mostra insieme prelievo e produzione, proprio come un contatore installato in proprio.

### Tipo: RCP/vRCP o CEL

Il tipo stabilisce che cosa rappresentano i dati forniti:

| Tipo | Che cosa mostra smart-me |
| --- | --- |
| **RCP/vRCP (ZEV/vZEV)** | Prelievo totale e immissione totale del contatore. È l'impostazione predefinita. |
| **CEL (LEG)** | La produzione che confluisce nella CEL o il prelievo dalla CEL. |

Il supporto dei file CEL in formato Ebix è una funzione di base: i valori vengono visualizzati nella smart-me Cloud.

### Nome del dispositivo in smart-me

smart-me aggiunge il tipo al nome: dal nome «Wohnung 3» si ottiene il dispositivo **Wohnung 3 (ZEV/vZEV)** o **Wohnung 3 (LEG)**. I punti di misura già esistenti mantengono il nome attuale e ricevono solo l'aggiunta.

## Funzionamento dell'elaborazione e della sostituzione dei dati

### Caricamento dei dati e calcolo delle tariffe

I dati provenienti da Swisseldex vengono importati automaticamente non appena sono disponibili e assegnati al punto di misura (dispositivo) corrispondente.

Le tariffe virtuali di un RCP o vRCP vengono calcolate automaticamente non appena sono disponibili i dati di tutti i punti di misura rilevanti.

### Sostituzione dei valori

Per sostituire dati errati, il fornitore di energia carica nuovamente il file di import tramite Swisseldex. smart-me importa automaticamente i dati e sovrascrive i vecchi valori.

Successivamente ricalcola le tariffe virtuali a partire dalla data di sostituzione.

## Domande frequenti

<details id="messpunkt-already-exists">
<summary>Il punto di misura non si lascia collegare («already exists»)</summary>

È ancora collegato a un altro account. Elimina prima il collegamento in quell'account.

</details>

<details id="importierter-zaehler-offline">
<summary>Perché il contatore importato viene visualizzato come offline?</summary>

È normale. Il fornitore di energia invia i dati solo una volta al giorno e l'ultimo valore risale di solito al giorno precedente.

</details>
