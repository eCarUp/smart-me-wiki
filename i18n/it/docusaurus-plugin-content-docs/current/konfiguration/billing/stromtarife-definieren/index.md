---
title: 'Definire le tariffe elettriche'
slug: '/konfiguration/billing/stromtarife-definieren'
description: 'Nel video a destra Guy ti spiega le basi di come sono composti in generale i prezzi dell''elettricità.'
sidebar_label: 'Definire le tariffe elettriche'
naechste_schritte: [konfiguration/billing/sonstige-kosten]
optionale_schritte: [konfiguration/wenndann-aktionen/tarifzeiten-definieren]
vorheriger_schritt: konfiguration/billing/mieterspiegel-erfassen
---
<Menueweg>Fatturazione → Proprietà e tariffe</Menueweg>

## Stabilire il prezzo dell'elettricità

Nel video a destra Guy ti spiega le basi di come sono composti in generale i prezzi dell'elettricità. 



Ora puoi però utilizzare anche il nostro calcolatore online delle tariffe elettriche, che ti dà una mano e si basa sulla spiegazione.

[Calcolatore delle tariffe elettriche smart-me](/konfiguration/billing/stromtarife-definieren/stromtarif-rechner)

<Video src="ju7m6Bs8U_M" title="Video YouTube, smart-me Billing - Stabilire i prezzi RCP" />

smart-me Billing, stabilire i prezzi RCP, spiegato da Guy.

Attenzione: il video è stato registrato con una vecchia versione del file Excel, che contiene ancora un errore nelle formule. Il file Excel è stato corretto.

[Esempio Stabilire i prezzi nel RCP.xlsx](https://drive.google.com/uc?export=download&id=1cGOAL1UIo4ZmvW55drHcfdPw0v4vnJ9Z) 

## Configurare le tariffe elettriche

In smart-me Billing è possibile lavorare con le tariffe dell'elettricità oppure con le tariffe virtuali. La soluzione con le tariffe dell'elettricità è adatta esclusivamente alla realizzazione di sistemi alimentati unicamente dalla rete. In tutti gli altri casi vanno utilizzate le tariffe virtuali.

### 1.Procurati il listino delle tariffe del tuo fornitore di energia

Il listino delle tariffe del tuo fornitore di energia è disponibile online sul suo sito web già mesi prima dell'inizio del nuovo periodo tariffario.

Informati anche su quale tariffa acquisti esattamente dal fornitore di energia: 

- Verde, blu, grigia o altre versioni

- Tariffa unica o tariffa doppia oppure dinamica.


Leggere il listino delle tariffe:

Le informazioni rilevanti sono in parte un po' sparse. Il listino delle tariffe stesso è composto di solito da 4 sezioni:

- Prezzi dell'energia

- Prezzi per l'utilizzo della rete

- Corrispettivi di misurazione

- Tributi pubblici


I tributi pubblici in particolare non sono riportati in modo completo nel listino delle tariffe. I tributi comunali variano da Comune a Comune e sono indicati in un listino esterno. Nel 99% dei casi il link si trova nella nota a piè di pagina del listino delle tariffe.

Procurati questo valore per la tua tariffazione tramite il link stampato sul listino delle tariffe.

Di solito è anch'esso un valore in Rp. / kWh, ma può essere indicato anche in % dell'utilizzo della rete (componenti diverse).

![Definire le tariffe elettriche – Figura 2](/img/konfiguration-billing-stromtarife-definieren/02.png)

### 2\. Scegli il calcolo della tariffa solare da utilizzare per il tuo (v)RCP

Puoi scegliere tra due approcci di base:

- Metodo forfettario secondo l'80% del prodotto standard di rete
    Importante: il metodo forfettario copre automaticamente tutti gli altri costi. Non è consentito addebitare costi per la misurazione, il conteggio e la gestione della vendita di elettricità del RCP.

    Qui non è consentito addebitare costi per la misurazione del RCP, l'amministrazione e il conteggio del RCP.
    La tassa per il contatore del fornitore di energia relativa al contatore principale del RCP non può essere addebitata separatamente in aggiunta.

    - -   Variante 1: elettricità di rete addebitata 1:1, elettricità solare all'80% dei costi di base e all'80% del prezzo di acquisto dell'elettricità di rete
            Questa variante è adatta all'ottimizzazione del profitto all'interno del RCP, finché il tasso di occupazione degli spazi in affitto è elevato.
            Questo metodo non è adatto se nello stesso edificio sono presenti grandi consumatori industriali ed esiste un sistema multitariffa.
            Soluzione migliore per i sistemi multitariffa.

        - Variante 2: elettricità di rete 1:1, elettricità solare all'80% del prezzo di riferimento Elcom (da utilizzare in caso di tariffe dinamiche del fornitore di energia)
            Questa variante è adatta a tutti i RCP senza grandi consumatori industriali ed è la più semplice da attuare.
            Opzione migliore in caso di frequenti spazi sfitti.
            Se questa variante viene utilizzata in combinazione con industria e multitariffa (tariffa doppia), può accadere che il cliente industriale, a causa della tariffa solare più elevata, alla fine paghi di più che al di fuori del RCP!

- Costi effettivi (calcolo dei costi di produzione)
    Con questo metodo è possibile addebitare costi per la misurazione, il conteggio e la gestione, in aggiunta al valore calcolato dell'elettricità solare. I dettagli in merito si trovano nel manuale CISE. 

    - -   Questo metodo è adatto se l'80% dell'elettricità di rete non dovesse coprire i costi del tuo impianto solare. Ciò accade molto raramente.

        - Questo metodo deve essere comprovato anno per anno con il calcolo e aumenta l'onere amministrativo.


### 3\. Calcola le tue tariffe per il periodo tariffario

Per il calcolo, la cosa più semplice è utilizzare il nostro calcolatore delle tariffe. A seconda del metodo scelto, ti indica quali dati devi inserire in smart-me.

Con la tariffa dinamica: scegli il metodo 80% Elcom e cerca nel calcolatore la tariffa H4 della tua regione e del tuo fornitore di energia come riferimento.

[Calcolatore delle tariffe elettriche smart-me](/konfiguration/billing/stromtarife-definieren/stromtarif-rechner)

### 4\. Configura le tue tariffe

Torna ora alla configurazione della proprietà.

<Menueweg>Fatturazione → Proprietà e tariffe → Proprietà → Tariffe virtuali</Menueweg>


![Definire le tariffe elettriche – Figura 3](/img/konfiguration-billing-stromtarife-definieren/03.png)

Crea ora le tariffe di rete del tuo periodo tariffario

<div className="row">
<div className="col col--6">

### Esempio: tariffa unica

</div>
<div className="col col--6">

### Esempio: tariffa doppia

Gli orari della tariffa si definiscono nelle azioni «se»:

[Definire le fasce tariffarie](/konfiguration/wenndann-aktionen/tarifzeiten-definieren)

</div>
</div>


<div className="row">
<div className="col col--6">

![Definire le tariffe elettriche – Figura 4](/img/konfiguration-billing-stromtarife-definieren/04.png)

Esempio di tariffa unica con metodo forfettario 80%:

Crea ora una tariffa di rete con il prezzo indicato:

- Tariffa di rete 2026 : 0.19707 CHF / kWh

![Definire le tariffe elettriche – Figura 5](/img/konfiguration-billing-stromtarife-definieren/05.png)

</div>
<div className="col col--6">

![Definire le tariffe elettriche – Figura 6](/img/konfiguration-billing-stromtarife-definieren/06.png)

Esempio di tariffa doppia con metodo forfettario 80%:

Crea ora due tariffe di rete con i prezzi indicati:

- Tariffa di rete HT 2026: 0.22409 CHF / kWh

- Tariffa di rete NT 2026: 0.17007 CHF / kWh

Con le tariffe doppie, gli orari devono essere creati in via prioritaria tramite azioni [SE/ALLORA](/konfiguration/wenndann-aktionen); queste azioni possono poi essere collegate con la «Condizione aggiuntiva» (Zusätzliche Bedingung) per gestire la validità nel corso della settimana.

![Definire le tariffe elettriche – Figura 7](/img/konfiguration-billing-stromtarife-definieren/07.png)

![Definire le tariffe elettriche – Figura 8](/img/konfiguration-billing-stromtarife-definieren/08.png)

</div>
</div>

**Crea ora la relativa tariffa solare**

**Nota:**
Esistono diverse tariffe solari e tariffe batteria con funzionalità e requisiti differenti.

In generale la **tariffa solare vRCP (Solartarif vZEV)** è la scelta migliore e più universale.

Ciò che questa tariffa non consente è definire tariffe diverse per la batteria e l'energia solare. A tale scopo è necessario utilizzare la tariffa alternativa.

I dettagli si trovano più sotto nella sezione «Tutti i dettagli».

In questo esempio viene utilizzata la tariffa solare vRCP.

Misurazioni:

Tutte le tariffe solari richiedono punti di misura rilevanti che devono essere collegati.

Opzione più semplice: 

- Campo «Contatore solare» (Solarzähler): seleziona tutti i contatori di produzione (solare e batteria).

- Campo «Contatore di bilancio» (Bilanzzähler): seleziona i contatori di bilancio (1 edificio: contatore di allacciamento dell'edificio, areale: contatore dell'areale o più contatori di allacciamento degli edifici)


Opzione alternativa: 

- Campo «Contatore solare» (Solarzähler): seleziona tutti i contatori di produzione (solare e batteria).

- Campo «Contatore di bilancio» (Bilanzzähler): seleziona tutti i contatori di consumo e i contatori di produzione.


<div className="row">
<div className="col col--6">

**Tariffa solare unica**

![Definire le tariffe elettriche – Figura 9](/img/konfiguration-billing-stromtarife-definieren/09.png)

</div>
<div className="col col--6">

**Tariffa solare doppia**

![Definire le tariffe elettriche – Figura 10](/img/konfiguration-billing-stromtarife-definieren/10.png)

![Definire le tariffe elettriche – Figura 11](/img/konfiguration-billing-stromtarife-definieren/11.png)

</div>
</div>

### Avviare il ricalcolo delle tariffe elettriche

Se si utilizzano le tariffe virtuali, al termine della configurazione (e in caso di successive modifiche della configurazione) è necessario fare clic su Ricalcola (Neu berechnen) (preferibilmente dal 1.1.2018). In questo modo tutti i valori precedenti vengono ricalcolati.

Prima di poter creare una fattura, è necessario attendere che l'ultimo valore calcolato sia impostato su «Oggi» (Heute) e che non compaia alcun messaggio di errore.

I messaggi di errore riconducibili a un problema di configurazione vengono di norma visualizzati entro un minuto. Vale quindi la pena fare clic su «Ricalcola» (Neu berechnen) e attendere brevemente per vedere se compare o meno un messaggio di errore.

Suggerimento: in caso di modifiche dei prezzi o degli inquilini (indirizzi, data di entrata o di uscita) non è necessario un ricalcolo; in tutti gli altri casi il ricalcolo è sempre necessario.

![Definire le tariffe elettriche – Figura 12](/img/konfiguration-billing-stromtarife-definieren/12.png)

### Inserimento della tariffa di potenza

![Definire le tariffe elettriche – Figura 13](/img/konfiguration-billing-stromtarife-definieren/13.png)

Con le tariffe per i picchi di potenza è possibile coprire modelli tariffari ampliati o innovativi dei fornitori di energia. 

Nel listino delle tariffe questa tariffa è riconoscibile dalla sua unità. Di solito è indicata ad es. come 1.50.- / kW / mese

Nel nostro esempio registriamo il prezzo calcolato.

I costi della potenza di picco possono essere registrati con uno dei due metodi seguenti:

- Misurazione del consumo: automaticamente tramite la propria misurazione di bilancio

- Registrazione dei costi: registrazione successiva dei costi per ogni mese dopo il ricevimento della fattura


Periodo di validità:
Il periodo di validità di una tariffa per i picchi di potenza è limitato a 1 anno; la tariffa può essere creata più volte per più anni.

Le tariffe di picco si basano sui costi mensili sostenuti (fattura del fornitore di energia) oppure dipendono dalla tariffa registrata e dalla misurazione attiva del punto di misura principale.

![Definire le tariffe elettriche – Figura 14](/img/konfiguration-billing-stromtarife-definieren/14.png)

### Inserimento della tassa base 80% (se è stato scelto il metodo 80% con tassa base)

In questo esempio utilizziamo il metodo 80% con tassa base. Di conseguenza questi costi devono ancora essere registrati alla voce «Altro» (Sonstiges)

![Definire le tariffe elettriche – Figura 15](/img/konfiguration-billing-stromtarife-definieren/15.png)

I costi della tassa base riguardano tutte le unità di conteggio, pertanto la tassa può essere registrata globalmente nelle tariffe per l'anno 2026.

![Definire le tariffe elettriche – Figura 16](/img/konfiguration-billing-stromtarife-definieren/16.png)

## Tutti i dettagli sulle tariffe e sulle funzioni

Da qui in poi la pagina è un'opera di consultazione: le sezioni sono espandibili, così apri solo ciò di cui hai bisogno al momento.

### Configurazione delle tariffe virtuali (tariffe di rete, solari e batteria)

Le tariffe virtuali consentono di definire autonomamente un modello tariffario dinamico per l'addebito dell'energia. Ciò può essere utilizzato ad es. in un raggruppamento ai fini del consumo proprio (RCP o elettricità per gli inquilini) per distinguere se un inquilino preleva elettricità da un impianto solare o dalla rete. 

Tieni presente che tutte le normali tariffe per l'elettricità devono essere eliminate.

In Tariffe virtuali (Virtuelle Tarife) vedi tutte le tariffe virtuali già registrate. Fai clic su Aggiungi (Hinzufügen) e registra ora tutte le tariffe virtuali.

Nome (Name): il nome della tariffa viene mostrato anche all'utente (inquilino).

Tipo di tariffa (Tarif Type) 

- Tariffa solare vRCP (Solartarif vZEV) (nuova):
    Consente di creare una tariffa solare globale in un RCP o in un vRCP.
    L'energia solare viene distribuita uniformemente a tutti i consumatori e si basa sulla somma dei bilanci degli edifici (RCP) e sulla somma delle produzioni (contatori solari e/o contatori della batteria). Con questa tariffa non è necessario misurare il 100% dei carichi se è fisicamente presente un contatore di allacciamento dell'edificio. Con questa tariffa non sono più necessari contatori totalizzatori virtuali.

- Tariffa solare (Solartarif) (legacy):
    Consente di addebitare l'energia di un impianto solare all'interno di un RCP.
    Consente di realizzare RCP con o senza contatore di bilancio (gestore della rete di distribuzione). La tariffa richiede un contatore totalizzatore virtuale di tutti i carichi rilevanti (misurazione al 100%).

- Tariffa batteria (Batterietarif) (legacy):
    Consente di distribuire l'energia di una batteria con accoppiamento AC all'interno di un RCP. Questa tariffa è compatibile solo con la tariffa solare (legacy). La tariffa richiede un contatore totalizzatore virtuale di tutti i carichi rilevanti (misurazione al 100%).

- Tariffa di rete (Netztarif) (tariffa normale o tariffa dinamica):
    Consente di addebitare l'elettricità di rete. Se necessario, può essere inoltre suddivisa in ore di punta e ore fuori punta oppure in modo dinamico.

- Condizione aggiuntiva (Zusätzliche Bedingung)
    Con una condizione aggiuntiva puoi stabilire quando è valida questa tariffa. Può trattarsi di un intervallo di tempo (ad es. per ore di punta/ore fuori punta) o di qualsiasi altra condizione. La condizione deve essere stata definita in precedenza come [azione se/allora](/konfiguration/wenndann-aktionen).


Informazioni generali sulle tariffe

Per ogni tariffa è possibile registrare il prezzo / unità di consumo e una validità.

Prezzo / kWh (Preis / kWh): il prezzo per questa tariffa

Valido da (Gültig von): la data a partire dalla quale questa tariffa deve essere valida. Vedi nota.

Valido fino a (Gültig bis): la data fino alla quale questa tariffa deve essere valida. Vedi nota.

Note: 

- Consigliamo di impostare la validità dal 1.1.2000 al 31.12.2099. Condizione per questa procedura è che le fatture vengano inviate con la stessa periodicità del fornitore di energia locale. In questo caso il prezzo può essere stabilito prima della creazione della fattura. Se in smart-me Billing viene modificato solo il prezzo, non è necessario azionare il pulsante «Ricalcola» (neu rechnen). Per tutte le altre modifiche il ricalcolo è invece necessario.

- Una volta definite tutte le tariffe, devi fare clic su «Ricalcola» (Neu berechnen). In questo modo tutte le tariffe virtuali vengono calcolate e attivate. Questa operazione può richiedere alcune ore.

- Se sono salvate una o più condizioni, l'insieme delle tariffe deve coprire le 24 ore del giorno. Se è registrata una tariffa normale senza condizioni, questa assorbe automaticamente tutte le quantità di energia non attribuibili e copre quindi le 24 ore. In alternativa occorre assicurarsi che gli orari delle condizioni siano configurati correttamente (vedi esempio sopra).


![Definire le tariffe elettriche – Figura 17](/img/konfiguration-billing-stromtarife-definieren/17.png)

<Video src="7iLDy1YZDyY" title="Video YouTube, Tariffe virtuali" />

<details id="netztarif">
<summary>Tariffa di rete</summary>

La tariffa di rete può essere registrata come una delle seguenti tariffe:

- Tariffa unica (statica o dinamica)

- Tariffa doppia

- Multitariffa




Tariffa unica (statica e dinamica)

La tariffa unica può essere creata in modo statico (tariffa fissa) o dinamico.

Tariffa fissa

La tariffa fissa applica il prezzo definito / kWh di elettricità di rete.



Tariffa dinamica

La tariffa dinamica si serve invece di un'API esterna e richiede al provider disponibile, per ogni ora, il prezzo attualmente valido.

Il prezzo viene quindi applicato per ogni ora.

Tieni presente che i prezzi dinamici non trasmettono tutti i costi rilevanti e che è necessario inserire dati aggiuntivi.

- Tasse supplementari come le tasse di concessione del Comune
    (Inserire come prezzo fisso aggiuntivo)

- Tasse di allacciamento mensili (sezione Altro (Sonstiges))


Il calcolo delle fatture con tariffa dinamica richiede sensibilmente più tempo rispetto agli altri metodi (trasferimento dei dati e applicazione)



Tariffa doppia e multitariffe

Per ogni tariffa diversa viene creata una tariffa (tariffa di rete). Le tariffe vengono poi associate a degli orari mediante le condizioni.

Gli orari vengono definiti tramite le azioni [SE/ALLORA](/konfiguration/wenndann-aktionen).



![Definire le tariffe elettriche – Figura 18](/img/konfiguration-billing-stromtarife-definieren/18.png)

</details>

<details id="solartarif-vzev-konfigurieren">
<summary>Configurare la tariffa solare vRCP</summary>

La tariffa solare vRCP consente di realizzare soluzioni RCP e vRCP. 

La configurazione della tariffa solare vRCP calcola l'eccedenza effettiva di un RCP virtuale e il prelievo effettivo dalla rete sulla base di più contatori di produzione solare e contatori di allacciamento degli edifici. 

Il calcolo tiene conto delle eccedenze individuali di un edificio e, al contempo, della domanda di tale eccedenza da parte di altri edifici.

Se c'è un fabbisogno, l'eccedenza viene messa a disposizione dell'edificio vicino. Se non c'è, l'eccedenza viene identificata come immissione in rete.



La soluzione supporta le seguenti realizzazioni:

- Realizzazione di un
    \- RCP con contatore di bilancio e solare (bilancio + produzione)
    \- RCP con bilancio e consumo totale (consumo + bilancio)
    \- RCP con solare e consumo totale (produzione + consumo)

- vRCP: più RCP smart-me con contatori di allacciamento degli edifici

- vRCP: combinazione di RCP smart-me con edifici con soli consumatori

- vRCP: combinazione di RCP smart-me con case unifamiliari con impianti solari 

- vRCP: più RCP smart-me in combinazione con ex modelli pratici del gestore della rete di distribuzione


Nota:
Con questo sistema tariffario la batteria non può essere tariffata separatamente.

![Definire le tariffe elettriche – Figura 19](/img/konfiguration-billing-stromtarife-definieren/19.png)

Tariffare un RCP

- Contatore di allacciamento dell'edificio 

- Misurazione della produzione (FV + batteria)


![Definire le tariffe elettriche – Figura 20](/img/konfiguration-billing-stromtarife-definieren/20.png)

Tariffare un RCP senza contatore di bilancio

- Misurazione della produzione (come produzione e bilancio)

- Tutti i consumatori (100%) 


![Definire le tariffe elettriche – Figura 21](/img/konfiguration-billing-stromtarife-definieren/21.png)

Legenda 

Il punto colorato indica in che modo il rispettivo contatore deve essere registrato nella tariffa

![Definire le tariffe elettriche – Figura 22](/img/konfiguration-billing-stromtarife-definieren/22.png)

Tariffare un vRCP ampliato con diverse combinazioni di schemi di misura

![Definire le tariffe elettriche – Figura 23](/img/konfiguration-billing-stromtarife-definieren/23.png)

Tariffare case unifamiliari a schiera come vRCP

![Definire le tariffe elettriche – Figura 24](/img/konfiguration-billing-stromtarife-definieren/24.png)

</details>

<details id="solar-und-batterietarif-konfigurieren">
<summary>Configurare la tariffa solare e la tariffa batteria</summary>

Le tariffe solari e le tariffe batteria della serie legacy consentono di realizzare un RCP con o senza contatore di bilancio.

L'utilizzo di questo gruppo di tariffazione consente quanto segue:

- RCP con o senza contatore di bilancio

- Tariffazione differenziata per batteria ed elettricità solare


Requisiti per l'utilizzo:

- Applicazione di uno schema di misura al 100%: tutti i consumatori misurati devono corrispondere al 100% del carico.

- Richiede un contatore totalizzatore virtuale di tutti i carichi.


Contatore solare o della batteria
Per la tariffa solare e la tariffa batteria devi indicare il contatore che misura la batteria o l'impianto solare. 

Consumo totale
Per la tariffa solare e la tariffa batteria devi indicare un contatore che misuri tutti i consumatori ai quali deve essere distribuita questa energia. Di solito si tratta di un contatore virtuale che somma tutti i consumatori (attenzione: i contatori virtuali richiedono in tal caso una licenza aggiuntiva).

Contatore di bilancio
Per la tariffa solare e la tariffa batteria è possibile indicare facoltativamente un contatore di bilancio. Se il contatore di bilancio è indicato, nel calcolo della tariffa solare viene considerata l'energia immessa in rete. Ciò significa che ogni 15 minuti viene distribuita solo l'energia solare che è stata effettivamente consumata nell'edificio (energia disponibile = produzione FV - immissione in rete).

Attenzione:
Se si rinuncia al contatore di bilancio fisico, scostamenti nell'ordine del 10-15% nell'attribuzione delle tariffe non sono insoliti.

Contatori totalizzatori virtuali

- Il contatore totalizzatore virtuale (consumo totale) è necessario per costituire il riferimento per l'attribuzione delle tariffe. È formato da tutti i contatori dei carichi ed è a pagamento (1x licenza Professional)

    La somma dei contatori deve corrispondere esattamente al 100% del carico. Se hai contatori collegati in serie, è rilevante solo il contatore più vicino alla sottodistribuzione / all'allacciamento dell'edificio.
    Vanno esclusi i contatori solari, i contatori della batteria e i contatori di allacciamento dell'edificio.

- Se nel sistema sono presenti più impianti solari che non possono essere misurati insieme, è necessaria un'ulteriore licenza per la produzione totale.

    Ulteriori informazioni: [Contatori virtuali](/konfiguration/virtuelle-zaehler)


![Definire le tariffe elettriche – Figura 25](/img/konfiguration-billing-stromtarife-definieren/17.png)

Tariffare un RCP con tariffe legacy (1 edificio)

![Definire le tariffe elettriche – Figura 26](/img/konfiguration-billing-stromtarife-definieren/26.png)

![Definire le tariffe elettriche – Figura 27](/img/konfiguration-billing-stromtarife-definieren/27.png)

Tariffare un RCP con tariffe legacy (più edifici)

![Definire le tariffe elettriche – Figura 28](/img/konfiguration-billing-stromtarife-definieren/28.png)

![Definire le tariffe elettriche – Figura 29](/img/konfiguration-billing-stromtarife-definieren/29.png)

</details>

### Tariffe per i picchi di potenza

Con le tariffe per i picchi di potenza è possibile coprire modelli tariffari ampliati o innovativi dei fornitori di energia. 

- Tariffa doppia per il consumo di base + potenza di picco
    (Tariffe virtuali in combinazione con la tariffa di picco)

- Tariffa unica per il consumo di base + potenza di picco
    (Tariffe virtuali in combinazione con la tariffa di picco)

- Solo tariffa di picco senza tariffe di base


Periodo di validità:
Il periodo di validità di una tariffa per i picchi di potenza è limitato a 1 anno; la tariffa può essere creata più volte per più anni.

Le tariffe di picco si basano sui costi mensili sostenuti (fattura del fornitore di energia) oppure dipendono dalla tariffa registrata e dalla misurazione attiva del punto di misura principale.

![Definire le tariffe elettriche – Figura 30](/img/konfiguration-billing-stromtarife-definieren/30.png)

Esempio di una tariffa elettrica registrata su base costi (inserimento dei costi)

Funzionamento generale:

I costi della tariffa di picco registrati, o i costi calcolati automaticamente in base alla misurazione e alla tariffa registrata, vengono ripartiti tra i consumatori al momento della creazione della fattura, nell'intervallo di calcolo selezionato. 

Come base serve il rispettivo picco di potenza causato (solo prelievo dalla rete) da ogni singolo consumatore nel periodo di conteggio e nell'intervallo di calcolo di volta in volta selezionato.

I picchi dei consumatori non devono verificarsi contemporaneamente. Esempio: l'appartamento A ha un picco di 6 kW, l'appartamento B uno di 4 kW. A sostiene il 60% dei costi, B il 40%.

![Definire le tariffe elettriche – Figura 31](/img/konfiguration-billing-stromtarife-definieren/31.png)

<details id="spitzentarife-ohne-aktive-hauptmessung">
<summary>Tariffe di picco senza misurazione principale attiva (inserimento manuale dei costi)</summary>

Adatto a tutti i sistemi che non dispongono di una misurazione di riferimento. 

![Definire le tariffe elettriche – Figura 32](/img/konfiguration-billing-stromtarife-definieren/32.png)

![Definire le tariffe elettriche – Figura 33](/img/konfiguration-billing-stromtarife-definieren/33.png)

</details>

<details id="spitzentarife-mit-aktiver-hauptmessung">
<summary>Tariffe di picco con misurazione principale attiva (calcolo automatico dei costi)</summary>

Adatto a tutti i sistemi che dispongono di una misurazione di bilancio diretta.

![Definire le tariffe elettriche – Figura 34](/img/konfiguration-billing-stromtarife-definieren/34.png)

</details>

## FAQ

A seconda del modello tariffario del tuo fornitore di energia, la configurazione è diversa. Espandi la struttura che corrisponde al tuo caso.

<details id="einheitstarif-ohne-solar">
<summary>Tariffa unica senza solare</summary>

- In questo caso consigliamo di non utilizzare tariffe virtuali. Le tariffe dell'elettricità (tutte) sono in questo caso più efficienti. È possibile passare in qualsiasi momento dalle tariffe dell'elettricità alle tariffe virtuali.


Logica: le letture dei contatori vengono interrogate e utilizzate per il Billing. Non è necessario alcun calcolo.

</details>

<details id="einheitstarif-mit-solar">
<summary>Tariffa unica con solare</summary>

- Elettricità solare tariffa unica: definire la tariffa solare senza azione «se»

- Elettricità di rete tariffa unica: definire la tariffa normale senza azione «se»


Logica: per prima cosa viene distribuita l'elettricità solare disponibile. Se è insufficiente o non disponibile, viene utilizzata la tariffa normale.

</details>

<details id="hoch-und-niedertarif-netzstrom-einheitstarif-solar">
<summary>Ore di punta e ore fuori punta per l'elettricità di rete e tariffa unica per l'elettricità solare</summary>

- Elettricità solare tariffa unica: definire la tariffa solare senza azione «se»

- Elettricità di rete ore di punta: definire la tariffa normale con azione «se»

    - Esempio: da lun a ven dalle 7h00 alle 22h00 o sab dalle 7h00 alle 13h00 

- Elettricità di rete ore fuori punta: definire la tariffa normale senza azione «se»


Logica: per prima cosa viene distribuita l'elettricità solare disponibile. Se è insufficiente o non disponibile, viene utilizzata la tariffa normale che soddisfa una condizione. Infine, per l'elettricità restante viene utilizzata la tariffa senza condizione.

</details>

<details id="hoch-und-niedertarif-netz-und-solarstrom">
<summary>Ore di punta e ore fuori punta per l'elettricità di rete e solare</summary>

- Elettricità solare ore di punta: definire la tariffa solare con azione «se»

    - Esempio: da lun a ven dalle 7h00 alle 22h00 o sab dalle 7h00 alle 13h00 

- Elettricità solare ore fuori punta: definire la tariffa solare con azione «se»

    - Esempio: da lun a ven dalle 22h00 alle 7h00 o sab dalle 13h00 alle 7h00 o dom dalle 0h00 alle 0h00

- Elettricità di rete ore di punta: definire la tariffa normale con azione «se»

    - Utilizzare la stessa azione «se» dell'elettricità solare ore di punta 

- Elettricità di rete ore fuori punta: definire la tariffa normale con azione «se»

    - Utilizzare la stessa azione «se» dell'elettricità solare ore fuori punta 


Logica: per prima cosa viene utilizzata l'elettricità solare disponibile con la condizione valida. Se è insufficiente o non disponibile, viene utilizzata la tariffa normale con la condizione valida. In questo caso d'uso è importante che le 24h/giorno siano coperte da una condizione «se».

</details>

<details id="sommer-winter-netzstrom-einheitstarif-solar">
<summary>Estate e inverno con ore di punta e ore fuori punta per l'elettricità di rete e tariffa unica per l'elettricità solare</summary>

- Elettricità solare tariffa unica: definire la tariffa solare senza azione «se»

- Elettricità di rete ore di punta estate: definire la tariffa normale con azione «se»

    - Esempio: intervallo di tempo Ogni giorno (Jeden Tag): da lun a dom dalle 7h00 alle 22h00 e intervallo di tempo Ogni anno (Jedes Jahr) da 1 / 04 / 00:00 a 1 / 10 / 00:00.

- Elettricità di rete ore fuori punta estate: definire la tariffa normale con azione «se»

    - Esempio: intervallo di tempo Ogni giorno (Jeden Tag): da lun a dom dalle 22h00 alle 07h00 e intervallo di tempo Ogni anno (Jedes Jahr) da 1 / 04 / 00:00 a 1 / 10 / 00:00.

- Elettricità di rete ore di punta inverno: definire la tariffa normale con azione «se»

    - Esempio: intervallo di tempo Ogni giorno (Jeden Tag): da lun a dom dalle 7h00 alle 22h00 e intervallo di tempo Ogni anno (Jedes Jahr) da 1 / 10 / 00:00 a 1 / 4 / 00:00.

- Elettricità di rete ore fuori punta inverno: definire la tariffa normale con azione «se»

    - Esempio: intervallo di tempo Ogni giorno (Jeden Tag): da lun a dom dalle 22h00 alle 07h00 e intervallo di tempo Ogni anno (Jedes Jahr) da 1 / 10 / 00:00 a 1 / 4 / 00:00.


Logica: per prima cosa viene utilizzata l'elettricità solare disponibile. Se è insufficiente o non disponibile, viene utilizzata la tariffa normale con la condizione valida. In questo caso d'uso è importante che le 24h/giorno siano coperte da una condizione «se».

</details>

<details id="sommer-winter-mit-mittagsniedertarif-im-winter">
<summary>Estate e inverno con ore di punta e ore fuori punta per l'elettricità di rete e tariffa unica per l'elettricità solare e ore fuori punta a mezzogiorno solo in estate (ad es. EWS/EBS)</summary>

Esempio

- Elettricità di rete e solare ore fuori punta inverno 

    - Esempio: inverno NT dalle 22h00 alle 07h00 tra 1.10 e 1.4.

    - Azione se/allora con operatore E (UND)

        - Intervallo di tempo Ogni giorno (Jeden Tag): da lun a dom dalle 22h00 alle 07h00 

        - Intervallo di tempo Ogni anno (Jedes Jahr) da 1 / 10 / 00:00 a 1 / 04 / 00:00.

- Elettricità di rete e solare ore di punta inverno 

    - Esempio: inverno HT dalle 07h00 alle 22h00 tra 1.10 e 1.4.

    - Azione se/allora con operatore E (UND)

        - Intervallo di tempo Ogni giorno (Jeden Tag): da lun a dom dalle 7h00 alle 22h00 

        - Intervallo di tempo Ogni anno (Jedes Jahr) da 1 / 10 / 00:00 a 1 / 04 / 00:00.

- Elettricità di rete e solare ore fuori punta estate

    - Esempio: estate NT dalle 00h00 alle 06h00 e dalle 12h00 alle 15h00 tra 1.4 e 1.10

    - Azione se/allora con operatore E (UND)

        - Intervallo di tempo Ogni giorno (Jeden Tag): da lun a dom dalle 12h00 alle 06h00 

        - Intervallo di tempo Ogni giorno (Jeden Tag): da lun a dom dalle 00h00 alle 15h00 

        - Intervallo di tempo Ogni anno (Jedes Jahr) da 1 / 4 / 00:00 a 1 / 10 / 00:00.

- Elettricità di rete e solare ore di punta estate 

    - Esempio: estate HT dalle 06h00 alle 12h00 e dalle 15h00 alle 00h00 tra 1.4 e 1.10

    - Azione se/allora con operatore E (UND)

        - Intervallo di tempo Ogni giorno (Jeden Tag): da lun a dom dalle 06h00 alle 00h00 

        - Intervallo di tempo Ogni giorno (Jeden Tag): da lun a dom dalle 15h00 alle 12h00 

        - Intervallo di tempo Ogni anno (Jedes Jahr) da 1 / 4 / 00:00 a 1 / 10 / 00:00.


Logica: per prima cosa viene utilizzata l'elettricità solare disponibile. Se è insufficiente o non disponibile, viene utilizzata la tariffa normale con la condizione valida. In questo caso d'uso è importante che le 24h/giorno siano coperte da una condizione «se».

</details>

<details id="sommer-winter-tagsueber-wechselnd-energie-uri">
<summary>Estate e inverno con ore di punta e ore fuori punta per l'elettricità di rete e l'elettricità solare, durante il giorno ore fuori punta in estate e ore di punta in inverno (ad es. Energie Uri dal 1.10.2025)</summary>

Descrizione: qui occorre procedere in due passaggi. 1x se/allora e 1x con i periodi nelle tariffe virtuali

Per prima cosa devono essere definite le azioni «se».

- Elettricità di rete e solare estate NT

    - Esempio: estate NT da lun a ven dalle 06h00 alle 22h00 da lun a ven e sab e dom sempre

    - Nome: Uri estate NT

    - Azione se/allora con operatore O (ODER)

        - Intervallo di tempo da lun a ven: dalle 6h00 alle 22h00 

        - Intervallo di tempo sab e dom: dalle 00h00 alle 00h00




- Elettricità di rete e solare estate HT

    - Esempio: estate HT da lun a ven dalle 22h00 alle 06h00

    - Nome: Uri estate HT

    - Azione se/allora

        - Intervallo di tempo da lun a ven: dalle 22h00 alle 06h00 




- Elettricità di rete e solare inverno NT

    - Esempio: inverno NT da lun a ven dalle 22h00 alle 06h00 da lun a ven e sab e dom sempre

    - Nome: Uri inverno NT

    - Azione se/allora con operatore O (ODER)

        - Intervallo di tempo da lun a ven: dalle 22h00 alle 06h00 

        - Intervallo di tempo sab e dom: dalle 00h00 alle 00h00




- Elettricità di rete e solare inverno HT

    - Esempio: inverno HT da lun a ven dalle 06h00 alle 22h00

    - Nome: Uri inverno HT

    - Azione se/allora con operatore O (ODER)

        - Intervallo di tempo da lun a ven: dalle 06h00 alle 22h00 


Successivamente devono essere definiti i prezzi per ogni periodo.

In questo caso devono essere registrati i periodi ovvero la durata. Con questo modello tariffario è necessaria una combinazione di se/allora e periodo.

- Nome: Uri estate HT rete

    - Tipo: tariffa di rete (Netztarif)

    - Durata: dal 1.4.2026 al 30.9.2026

    - Condizione aggiuntiva (Zusätzliche Bedingung): Uri estate HT

- Nome: Uri estate HT solare


- Tipo: tariffa solare incl. vRCP (Solartarif inkl. vZEV) 

- Durata: dal 1.4.2026 al 30.9.2026

- Condizione aggiuntiva (Zusätzliche Bedingung): Uri estate HT


- Nome: Uri estate NT rete

    - Tipo: tariffa di rete (Netztarif)

    - Durata: dal 1.4.2026 al 30.9.2026

    - Condizione aggiuntiva (Zusätzliche Bedingung): Uri estate NT

- Nome: Uri estate NT solare

    - Tipo: tariffa solare incl. vRCP (bilancio/produzioni) (Solartarif inkl. vZEV (Bilanz/Produktionen))

    - Durata: dal 1.4.2026 al 30.9.2026

    - Condizione aggiuntiva (Zusätzliche Bedingung): Uri estate NT

- Nome: Uri inverno HT rete

    - Tipo: tariffa di rete (Netztarif)

    - Durata: dal 1.10.2025 al 31.3.2026

    - Condizione aggiuntiva (Zusätzliche Bedingung): Uri inverno HT 

- Nome: Uri inverno HT solare

    - Tipo: tariffa solare incl. vRCP (bilancio/produzioni) (Solartarif inkl. vZEV (Bilanz/Produktionen))

    - Durata: dal 1.10.2025 al 31.3.2026

    - Condizione aggiuntiva (Zusätzliche Bedingung): Uri inverno HT

- Nome: Uri inverno NT rete

    - Tipo: tariffa di rete (Netztarif)

    - Durata: dal 1.10.2025 al 31.3.2026

    - Condizione aggiuntiva (Zusätzliche Bedingung): Uri inverno NT

- Nome: Uri inverno NT solare

    - Tipo: tariffa solare incl. vRCP (bilancio/produzioni) (Solartarif inkl. vZEV (Bilanz/Produktionen))

    - Durata: dal 1.10.2025 al 31.3.2026

    - Condizione aggiuntiva (Zusätzliche Bedingung): Uri inverno NT 


<Embed src="https://drive.google.com/file/d/1qFuisQkiLisSbWTh8Avhrf7gIXOfxjjn/preview" aspect="1.350" title="Drive, Wiki Tarife Enerige Uri Tarife 2026.mp4" />

Wiki Tarife Enerige Uri Tarife 2026.mp4

</details>

## Sistemi con sole tariffe di rete (soluzione con segnale esterno)

Tariffe dell'elettricità (supportate solo se non viene utilizzata la funzione CISE)

Per accedere alle impostazioni delle tariffe dell'elettricità, fai clic a sinistra sulla proprietà e scorri fino al riquadro verde Tariffe elettricità (Tarife Elektrizität). Qui vengono visualizzate le due tariffe T1 e T2. Seleziona una delle tariffe e fai clic su Modifica (Editieren) per modificarne le proprietà (ad es. nome, prezzo ecc.)

Per poter lavorare con le tariffe dell'elettricità, il segnale tariffario dell'azienda elettrica deve essere collegato all'ingresso tariffario dei relativi contatori.

![Definire le tariffe elettriche – Figura 35](/img/konfiguration-billing-stromtarife-definieren/35.png)
