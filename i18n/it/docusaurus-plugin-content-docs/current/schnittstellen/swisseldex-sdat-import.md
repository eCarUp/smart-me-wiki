---
title: 'Importazione vRCP-Swisseldex (SDAT)'
slug: '/schnittstellen/swisseldex-sdat-import'
description: 'Importare in smart-me i valori di misura del gestore della rete di distribuzione tramite Swisseldex (SDAT) per RCP, vRCP e CEL.'
sidebar_label: 'Importazione vRCP-Swisseldex (SDAT)'
---
<Menueweg>Interfacce → Importazione da Swisseldex</Menueweg>

Questa interfaccia vale per la Svizzera. Il gestore della rete di distribuzione fornisce a smart-me i valori di misura dei propri contatori tramite Swisseldex, e smart-me li crea come dispositivi nel Suo account. In questo modo è possibile gestire RCP (raggruppamento ai fini del consumo proprio), RCP virtuale (vRCP) e CEL (comunità elettrica locale) senza installare contatori propri.

## Requisito

Per utilizzare l'importazione è necessario un abbonamento smart-me Professional per ogni punto di misura.

## Esportazione dei dati del fornitore di energia

Il fornitore di energia invia i dati al server Swisseldex, dopodiché smart-me li elabora. Per la configurazione presso il fornitore di energia valgono i seguenti dati relativi al destinatario smart-me:

| Dato | Valore |
| --- | --- |
| Indirizzo e-mail di contatto | [support@smart-me.com](mailto:support@smart-me.com) |
| Numero di telefono di contatto | +41 41 511 09 70 |
| Lingua | Tedesco |
| Formato dei dati | Ebix — per l'importazione smart-me supporta attualmente solo questo formato |

smart-me è registrata su Swisseldex con due ruoli. Quale dei due scegliere il fornitore di energia dipende dal fatto che il partner Datahub registrato che ci invia i dati disponga o meno di una licenza:

| Ruolo | Nome | EIC | Quando |
| --- | --- | --- | --- |
| Fornitore | ST\_SMART\_ME | 12X-00000020BN-B | Il partner Datahub ha una licenza |
| Consumatore finale | CO\_SMART\_ME | 12X-00000020BN-B | Il partner Datahub non ha una licenza |

Con il ruolo Consumatore finale, il partner di mercato registrato con il ruolo di gestore della rete di distribuzione deve inoltre compilare un modulo di Swisseldex: [Modulo partner di comunicazione (smart-me, 10.04.2025)](https://drive.google.com/uc?export=download&id=1shPYq-W8ziGMPIbz4d43oensDkoSjLRb)

## Configurare l'importazione nell'account di destinazione

Richieda innanzitutto al fornitore di energia l'abilitazione dei punti di misura rilevanti. Il fornitore li mette a disposizione di smart-me AG su Swisseldex e trasmette ogni punto di misura con il suo ID univoco. L'ID è composto da «CH» e da altri 31 caratteri, ad esempio `CH637482974368378932BKL7389576492`.

<div className="row">
<div className="col col--7">

1. Acceda su [www.smart-me.com](https://www.smart-me.com) al Suo account RCP, vRCP o CEL.
2. Apra l'area di importazione tramite [https://ftp.portal.smart-me.com/](https://ftp.portal.smart-me.com/).
3. Accetti le autorizzazioni di accesso.
4. Passi all'area **Punti di misura** (Messpunkte).
5. Selezioni **Aggiungi** (Hinzufügen) e registri ogni punto di misura come descritto di seguito.

</div>
<div className="col col--5 text--center">

![Area Punti di misura nel portale di importazione con il pulsante Aggiungi](/img/schnittstellen-swisseldex-sdat-import/01.png)

</div>
</div>

Non appena i primi dati di un punto di misura sono stati importati, questo compare nella [configurazione dei contatori](/konfiguration/ordnerkonfiguration) e può essere aggiunto alla struttura delle cartelle.

## Registrare un punto di misura

<div className="row">
<div className="col col--7">

| Campo | Significato |
| --- | --- |
| **Nome** (Name) | Campo obbligatorio. Con questo nome il dispositivo compare in smart-me. |
| **ID punto di misura 1** (Messpunkt-ID 1) | Campo obbligatorio. L'ID del punto di misura del fornitore di energia. |
| **ID punto di misura 2** (Messpunkt-ID 2) | Facoltativo. Necessario solo se prelievo e produzione vengono forniti con ID punto di misura separati. |
| **Tipo** (Typ) | **RCP/vRCP** (ZEV/vZEV) (predefinito) o **CEL** (LEG) — vedi sotto. |

</div>
<div className="col col--5 text--center">

![Finestra di dialogo per registrare un punto di misura con nome, due ID punto di misura e la scelta tra RCP/vRCP e CEL](/img/schnittstellen-swisseldex-sdat-import/02.png)

</div>
</div>

### Due ID punto di misura per un contatore

Alcuni fornitori di energia forniscono prelievo e produzione di un contatore con due ID punto di misura separati. In questo caso inserisca entrambi nello stesso punto di misura. smart-me li riunisce in **un unico** dispositivo che mostra insieme prelievo e produzione — come per un contatore installato in proprio.

### Tipo: RCP/vRCP o CEL

Il tipo stabilisce che cosa rappresentano i dati forniti:

| Tipo | Che cosa mostra smart-me |
| --- | --- |
| **RCP/vRCP** (ZEV/vZEV) | Prelievo totale e immissione totale del contatore. È l'impostazione predefinita. |
| **CEL** (LEG) | La produzione che confluisce nella CEL (comunità elettrica locale) oppure il prelievo dalla CEL. |

Il supporto per i file CEL in formato Ebix è una funzione di base: i valori vengono visualizzati nel cloud smart-me.

### Nome del dispositivo in smart-me

smart-me aggiunge il tipo al nome: dal nome «Appartamento 3» nasce il dispositivo **Appartamento 3 (ZEV/vZEV)** oppure **Appartamento 3 (LEG)**. I punti di misura già esistenti mantengono il nome attuale e ricevono soltanto l'aggiunta.

## Funzionamento dell'elaborazione e della sostituzione dei dati

### Caricamento dei dati e calcolo delle tariffe

I dati provenienti da Swisseldex vengono importati automaticamente non appena sono disponibili e assegnati al punto di misura (dispositivo) corrispondente.

Le tariffe virtuali di un RCP (raggruppamento ai fini del consumo proprio) o di un RCP virtuale (vRCP) vengono calcolate automaticamente non appena sono disponibili i dati di tutti i punti di misura rilevanti.

### Sostituzione dei valori

Per sostituire dati errati, il fornitore di energia carica nuovamente il file di importazione tramite Swisseldex. smart-me importa i dati automaticamente e sovrascrive i valori precedenti.

Ricalcoli poi le tariffe virtuali a partire dalla data della sostituzione.
