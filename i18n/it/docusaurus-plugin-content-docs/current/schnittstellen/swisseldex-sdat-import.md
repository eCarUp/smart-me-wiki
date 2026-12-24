---
title: 'Import vRCP-Swisseldex (SDAT)'
slug: '/schnittstellen/swisseldex-sdat-import'
description: 'Importare in smart-me i valori di misura del gestore della rete di distribuzione tramite Swisseldex (SDAT) per RCP, vRCP e CEL.'
sidebar_label: 'Import vRCP-Swisseldex (SDAT)'
---
<Menueweg>Integrazioni → Import Swisseldex</Menueweg>

Questa interfaccia vale per la Svizzera. Il gestore della rete di distribuzione trasmette i valori di misura dei suoi contatori a smart-me tramite Swisseldex. smart-me li crea poi come dispositivi nel tuo account. Così puoi gestire RCP (raggruppamento ai fini del consumo proprio), RCP virtuale (vRCP) e CEL (comunità elettrica locale) senza installare contatori propri.

## Requisito

Per usare l'import ti serve un abbonamento smart-me Professional per ogni punto di misura.

## Esportazione dei dati del fornitore di energia

Il fornitore di energia invia i dati al server Swisseldex e smart-me li elabora in seguito. Per la configurazione presso il fornitore di energia valgono i seguenti dati del destinatario smart-me:

| Dato | Valore |
| --- | --- |
| Indirizzo e-mail di contatto | [support@smart-me.com](mailto:support@smart-me.com) |
| Numero di telefono di contatto | +41 41 511 09 70 |
| Lingua | Tedesco |
| Formato dei dati | Ebix: per l'import smart-me supporta attualmente solo questo formato |

smart-me è registrata su Swisseldex con due ruoli. Il ruolo che il fornitore di energia sceglie dipende dal fatto che il partner Datahub registrato che ci invia i dati abbia o meno una licenza:

| Ruolo | Nome | EIC | Quando |
| --- | --- | --- | --- |
| Fornitore | ST\_SMART\_ME | 12X-00000020BN-B | Il partner Datahub ha una licenza |
| Consumatore finale | CO\_SMART\_ME | 12X-00000020BN-B | Il partner Datahub non ha una licenza |

Con il ruolo di consumatore finale, il partner di mercato registrato con il ruolo di gestore della rete di distribuzione deve inoltre compilare un modulo di Swisseldex: [Modulo partner di comunicazione (smart-me, 10.04.2025)](https://drive.google.com/uc?export=download&id=1shPYq-W8ziGMPIbz4d43oensDkoSjLRb)

## Configurare l'import nell'account di destinazione

Per prima cosa chiedi al fornitore di energia di abilitare i punti di misura interessati. Il fornitore li mette a disposizione di smart-me AG su Swisseldex e trasmette ogni punto di misura con il suo ID univoco. L'ID è composto da «CH» e da altri 31 caratteri, per esempio `CH637482974368378932BKL7389576492`.

<div className="row">
<div className="col col--7">

1. Accedi al tuo account RCP, vRCP o CEL su [www.smart-me.com](https://www.smart-me.com).
2. Apri l'area di importazione tramite [https://ftp.portal.smart-me.com/](https://ftp.portal.smart-me.com/).
3. Accetta le autorizzazioni di accesso.
4. Passa all'area **Punti di misura** (Messpunkte).
5. Seleziona **Aggiungi** (Hinzufügen) e registra ogni punto di misura come descritto qui sotto.

</div>
<div className="col col--5 text--center">

![Area Punti di misura nel portale di importazione con il pulsante Aggiungi](/img/schnittstellen-swisseldex-sdat-import/01.png)

</div>
</div>

Non appena sono stati importati i primi dati di un punto di misura, questo compare sotto [Setup → Contatori e cartelle](/konfiguration/ordnerkonfiguration) e può essere aggiunto alla struttura delle cartelle.

## Registrare un punto di misura

<div className="row">
<div className="col col--7">

| Campo | Significato |
| --- | --- |
| **Nome** (Name) | Campo obbligatorio. È il nome con cui il dispositivo compare in smart-me. |
| **ID punto di misura 1** (Messpunkt-ID 1) | Campo obbligatorio. L'ID del punto di misura del fornitore di energia. |
| **ID punto di misura 2** (Messpunkt-ID 2) | Facoltativo. Serve solo se prelievo e produzione vengono forniti con ID di punti di misura separati. |
| **Tipo** (Typ) | **ZEV/vZEV** (predefinito) o **LEG**: vedi sotto. |

</div>
<div className="col col--5 text--center">

![Finestra di dialogo per registrare un punto di misura con nome, due ID di punti di misura e la scelta tra ZEV/vZEV e LEG](/img/schnittstellen-swisseldex-sdat-import/02.png)

</div>
</div>

### Due ID di punti di misura per un contatore

Alcuni fornitori di energia forniscono prelievo e produzione di un contatore con due ID di punti di misura separati. In questo caso inseriscili entrambi nello stesso punto di misura. smart-me li riunisce in **un solo** dispositivo che mostra insieme prelievo e produzione, come per un contatore installato da te.

### Tipo: ZEV/vZEV o LEG

Il tipo stabilisce che cosa rappresentano i dati forniti:

| Tipo | Che cosa mostra smart-me |
| --- | --- |
| **ZEV/vZEV** | Prelievo totale e immissione totale del contatore. È l'impostazione predefinita. |
| **LEG** | La produzione che confluisce nella CEL oppure il prelievo dalla CEL. |

Il supporto per i file CEL in formato Ebix è una funzione di base: i valori vengono visualizzati nel cloud smart-me.

### Nome del dispositivo in smart-me

smart-me aggiunge il tipo al nome: dal nome «Appartamento 3» nasce il dispositivo **Appartamento 3 (ZEV/vZEV)** o **Appartamento 3 (LEG)**. I punti di misura già esistenti mantengono il loro nome attuale e ricevono solo l'aggiunta.

## Funzionamento dell'elaborazione e della sostituzione dei dati

### Caricamento dei dati e calcolo delle tariffe

I dati di Swisseldex vengono importati automaticamente non appena sono disponibili e assegnati al punto di misura (dispositivo) corrispondente.

Le tariffe virtuali di un RCP o di un vRCP vengono calcolate automaticamente non appena sono disponibili i dati di tutti i punti di misura interessati.

### Sostituzione dei valori

Per sostituire dati errati, il fornitore di energia carica di nuovo il file di importazione tramite Swisseldex. smart-me importa i dati automaticamente e sovrascrive i valori precedenti.

Ricalcola poi le tariffe virtuali a partire dalla data della sostituzione.
