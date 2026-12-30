---
title: 'Risoluzione dei problemi del Billing'
slug: '/stoerungsbehebung/billing-fehlermeldungen'
description: 'In questa sezione vengono trattati in modo metodico i messaggi di errore del Billing.'
sidebar_label: 'Messaggi di errore del Billing'
---
In questa sezione vengono trattati in modo metodico i messaggi di errore del Billing.

## Informazioni generali

La configurazione dello smart-me Billing è descritta qui: [Billing](/konfiguration/billing) 

Nello smart-me Billing i messaggi di errore vengono visualizzati in due punti:

- Durante il calcolo delle tariffe virtuali (se configurate)

- Durante la creazione delle fatture


Calcolo delle tariffe virtuali

Dove si trovano i messaggi di errore relativi al calcolo delle tariffe virtuali.
Login nel portale:
Fatturazione (Abrechnung) --> Proprietà e tariffe (Liegenschaften und Tarife) --> Proprietà (Liegenschaft) --> Tariffe virtuali (Virtuelle Tarife) --> Riquadro blu

![Risoluzione dei problemi del Billing – Figura 1](/img/stoerungsbehebung-billing-fehlermeldungen/01.png)

Fatture create

Dove si trovano i messaggi di errore e gli avvisi relativi alla creazione delle fatture.
Login nel portale:
Fatturazione (Abrechnung) --> Proprietà e tariffe (Liegenschaften und Tarife) --> Proprietà (Liegenschaft) --> Fatture (Rechnungen) --> Fatture (Rechnungen) --> Campo arancione con avvisi
(Appare solo se è presente un errore)

![Risoluzione dei problemi del Billing – Figura 2](/img/stoerungsbehebung-billing-fehlermeldungen/02.png)

## Elenco dei messaggi di errore

## Errori nel calcolo delle tariffe virtuali

![Risoluzione dei problemi del Billing – Figura 3](/img/stoerungsbehebung-billing-fehlermeldungen/03.png)

<details id="berechnung-startet-bald">
<summary>Il calcolo inizierà a breve ... (Berechnung startet bald ...)</summary>

Questo messaggio viene visualizzato quando non sono state calcolate tariffe virtuali. Le cause possono essere le seguenti:

Il Billing è appena stato configurato

- -   Causa: se il Billing è appena stato creato, la prima volta occorre premere manualmente su ricalcola (neu rechnen)

    - Soluzione: premere su ricalcola (neu rechnen)


Sotto il messaggio viene visualizzato un altro messaggio di errore

- -   Causa: in caso di problemi le tariffe non possono essere calcolate.

    - Soluzione: trattare il messaggio di errore sottostante.


È appena stato premuto ricalcola (neu rechnen)

- -   Causa: occorre un po' di tempo (1-2min) prima che il calcolo inizi.

    - Soluzione: attendere 1-2min


Per l'anno in corso non sono registrate tariffe

- -   Causa: il Billing necessita di tariffe valide per l'intero periodo di conteggio

    - Soluzione: definire le tariffe dal 2000 al 2099 o almeno dalla messa in servizio fino alla fine dell'anno in corso


Non tutto il periodo è coperto da una tariffa. Ad es. per il 2019, anno di messa in servizio del contatore, non è presente alcuna tariffa.

- -   Causa: il Billing necessita di tariffe valide per l'intero periodo di conteggio

    - Soluzione: definire le tariffe dal 2000 al 2099 o almeno dalla messa in servizio fino alla fine dell'anno in corso


Nella tariffa solare o della batteria non è stato aggiunto il contatore solare o quello del consumo totale.

- -   Causa: per calcolare la ripartizione tra rete e solare, le tariffe solari necessitano di determinati contatori.

    - Soluzione: verificare che in tutte le tariffe solari e della batteria siano registrati i contatori necessari.


La struttura delle cartelle della proprietà è a un livello (solo unità di conteggio), ma dovrebbe essere a due livelli (proprietà e unità di conteggio).

- -   Causa: la struttura del Billing è a due livelli e richiede almeno un'unità di conteggio.

    - Soluzione: verificare la struttura delle cartelle

</details>

<details id="evt001">
<summary>EVT001: There must be at least one normal virtual tariff active, but for ValuePeriod &#123; ... &#125; there is none</summary>

Questo messaggio viene visualizzato quando non è valida almeno una tariffa di rete per l'intero periodo di conteggio. Tra parentesi graffe è indicato un momento in cui non è valida alcuna tariffa di rete (indicazioni in UTC). 

- Soluzione 1: definire le tariffe per il primo valore trasmesso. Ad es. dal 5.8.2022 o prima, 1.1.2000, poi premere su "ricalcola" (neu rechnen).

- Soluzione 2: definire le tariffe per l'anno in corso (ad es. fino al 31.12.2027), poi premere su "ricalcola" (neu rechnen).

- Soluzione 3: in caso di tariffa per ore di punta/ore fuori punta: verificare che queste coprano 24h. [Definire le fasce tariffarie](/konfiguration/wenndann-aktionen/tarifzeiten-definieren)

- Soluzione 4: premere "ricalcola" (neu rechnen) e inserire solo la data a partire dalla quale è configurata una tariffa valida.

</details>

<details id="evt002">
<summary>EVT002: Not more than one unconditional normal virtual tariff must be active at a time, but for ValuePeriod ... there are the following ones: - ...</summary>

Questo messaggio viene visualizzato quando più di una tariffa di rete è valida contemporaneamente. Il Billing non può quindi decidere su quale tariffa calcolare il consumo.

- Soluzione 1: le tariffe hanno date di inizio e di fine validità che si sovrappongono.

- Soluzione 2: in caso di tariffa per ore di punta/ore fuori punta: per entrambe le tariffe non è definita alcuna condizione. Almeno una delle due tariffe deve avere una condizione (ad es. ore di punta).

- Soluzione 3: le azioni se/allora sono state configurate in modo errato. Ciò si verifica soprattutto quando sono configurate tariffe per ore di punta e ore fuori punta sia per l'elettricità di rete sia per quella solare.

</details>

<details id="evt003">
<summary>EVT003: For ValuePeriod ... the following virtual tariffs are active but erroneous: - Solar tariff ... is invalid because of: Solar Meter: Meter with id ....' does not exist</summary>

Questo messaggio viene visualizzato quando si verifica un problema con un contatore registrato in una tariffa solare.

- Soluzione 1: non è stato registrato alcun contatore -> registrare il contatore

- Soluzione 2: è stato registrato un vecchio contatore, che nel frattempo è stato eliminato -> registrare il nuovo contatore

</details>

<details id="evt004">
<summary>EVT004: The following residential commercial units are defective: - '....': the following assignments are defective: - Meter with id '....' does not exist</summary>

In una delle unità di conteggio è presente un contatore eliminato.

- Selezionare l'unità di conteggio indicata nel messaggio di errore, eliminare il contatore cancellato "not found" ed eventualmente registrare un nuovo contatore

</details>

<details id="evt005">
<summary>EVT005: There is no residential commercial unit.</summary>

Questo messaggio di errore appare quando non è stata trovata alcuna unità di conteggio.

- Causa: manca la struttura delle cartelle a due livelli. A sinistra, sotto la proprietà, è presente solo una cartella per la proprietà e nessuna unità di conteggio subordinata 

- Soluzione 1:  verificare la struttura delle cartelle. [Configurazione dei contatori e delle cartelle](/konfiguration/ordnerkonfiguration)

- Soluzione 2: creare nuovamente la proprietà. A tale scopo, nel Billing, alla voce Configurazione (Konfiguration), cliccare di nuovo su Aggiungi proprietà (Liegenschaft hinzufügen) e selezionare lo stesso nodo. In questo modo non si perdono dati.


Nelle chiavi esterne (in fondo alla pagina) non è elencata alcuna unità di conteggio.

- -   Causa: le unità di conteggio sono state aggiunte alla proprietà in un secondo momento tramite drag-and-drop.

    - Soluzione: le unità di conteggio devono essere create di nuovo. È importante selezionare ogni volta la cartella della proprietà e poi scegliere "Aggiungi nodo" (Knoten hinzufügen). In "Cartella superiore" (Übergeordneter Ordner) deve essere visualizzato il nome della cartella della proprietà.

</details>

<details id="evt006">
<summary>EVT006: Failed to load meters of folder '...': - Erroneous virtual meter '....: - Meter with id '....' does not exist</summary>

<div className="row">
<div className="col col--5">

Il contatore virtuale è composto da contatori che sono stati eliminati.

</div>
<div className="col col--7 bild--mitte">

![Risoluzione dei problemi del Billing – Figura 4](/img/stoerungsbehebung-billing-fehlermeldungen/04.png)

</div>
</div>

</details>

<details id="evt007">
<summary>EVT007: È possibile che non tutti i contatori nella configurazione dispongano della certificazione per curve di carico o per serie di letture del contatore prescritta dalla legge per le tariffe virtuali. (Möglicherweise verfügen nicht alle Zähler in der Konfiguration über die für virtuelle Tarife gesetzlich vorgeschriebene Lastgang- oder Zählerstandgang-Zertifizierung.)</summary>

Questo avviso è puramente informativo e viene visualizzato quando si utilizzano dispositivi di terzi o contatori non certificati da smart-me. Non ha alcuna influenza sul calcolo.

Con questo avviso vogliamo assicurarci che chi emette la fattura sia consapevole che la [conformità degli strumenti di misura](/planung/zertifizierungen-schweiz) è di sua esclusiva responsabilità. Ciò riguarda tutti i dispositivi di terzi e il contatore monofase smart-me.

Nota: questo messaggio non può essere disattivato.

</details>

<details id="evt020">
<summary>EVT020: Waiting for meter values of .... Last values at.... (UTC))</summary>

Questo messaggio appare quando non sono disponibili tutti i dati della curva di carico necessari per proseguire il calcolo delle tariffe.

- Tutti i contatori devono essere online. [Contatore offline](/stoerungsbehebung/zaehler-offline)

- I contatori smontati devono essere [disattivati](/konfiguration/inbetriebnahme/zaehler-loeschen). Non eliminarli, altrimenti i dati andranno persi.

- Nei RCP virtuali (vRCP) i dati vengono inviati solo una volta al giorno. Questo messaggio viene quindi sempre visualizzato fino all'invio successivo. Se la data è quella odierna, può essere ignorato.

- I contatori devono inviare i dati della curva di carico. In caso di guasto vengono eventualmente inviati solo dati in tempo reale, che non sono adatti al conteggio. (Sono necessari dati della curva di carico a 15min.)

</details>

<details id="ebc010">
<summary>EBC010: I costi della componente di prezzo della batteria non corrispondono ai costi delle tariffe virtuali (Die Kosten der Batteriepreiskomponente stimmen nicht mit den virtuellen Tarifkosten überein)</summary>

Questo messaggio appare solo se è attivata l'elettricità per gli inquilini. Si verifica quando la struttura tariffaria è stata modificata, ma le componenti di prezzo nelle Altre voci (Sonstige Positionen) non sono ancora state aggiornate.

</details>

<details id="ebc011">
<summary>EBC011: I costi delle componenti di prezzo di rete o solari non corrispondono ai costi delle tariffe virtuali (Die Kosten der Netz- oder Solar-Preiskomponenten stimmen nicht mit den virtuellen Tarifkosten überein)</summary>

Questo messaggio appare solo se è attivata l'elettricità per gli inquilini. Si verifica quando la struttura tariffaria è stata modificata, ma le componenti di prezzo nelle Altre voci (Sonstige Positionen) non sono ancora state aggiornate.

</details>

<details id="ebc012">
<summary>EBC012: I costi delle componenti di prezzo solari non corrispondono ai costi delle tariffe virtuali. (Die Kosten der Solar-Preiskomponenten stimmen nicht mit den virtuellen Tarifkosten überein.)</summary>

Questo messaggio appare solo se è attivata l'elettricità per gli inquilini. Si verifica quando la struttura tariffaria è stata modificata, ma le componenti di prezzo nelle Altre voci (Sonstige Positionen) non sono ancora state aggiornate.

</details>

## Errori nelle fatture create

![Risoluzione dei problemi del Billing – Figura 5](/img/stoerungsbehebung-billing-fehlermeldungen/05.png)

<details id="ebc001">
<summary>EBC001: I consumi delle tariffe virtuali non corrispondono al consumo. (Verbräuche der virtuellen Tarife stimmen nicht mit dem Verbrauch überein.)</summary>

Questo messaggio viene visualizzato quando la somma delle tariffe virtuali non corrisponde al consumo dei contatori. Il problema si verifica quando l'assegnazione delle tariffe virtuali non avviene correttamente. 

Possibili cause:

Le tariffe non sono state calcolate per l'intero periodo di conteggio

- Causa: il calcolo delle tariffe virtuali si è interrotto a causa di un messaggio di errore.

- Soluzione: verificare le tariffe virtuali nella configurazione della proprietà nel Billing. Se nel riquadro blu viene visualizzato un messaggio di errore, occorre risolverlo. Se non viene visualizzato alcun messaggio, ma la data "Ultimo valore calcolato" (Letzter berechneter Wert) rientra nel periodo di conteggio, il calcolo è ancora in corso e occorre attendere.
    Importante: il calcolo può durare diverse ore, a seconda del numero di tariffe e contatori.


Il periodo di conteggio include il giorno di installazione

- Causa: il nostro Billing lavora su giorni completi.

- Soluzione: il giorno di installazione non deve rientrare nel periodo di conteggio. Per verificarlo si può creare un report dei contatori e controllare che vi siano indicati valori di misura per l'intero periodo.


Il periodo di conteggio include il giorno odierno o un giorno futuro.

- Causa: il nostro Billing lavora su giorni completi e calcola costantemente le tariffe virtuali.

- Soluzione: per il giorno odierno non sono disponibili tutti i valori (il giorno è ancora in corso) e per il futuro non sono disponibili dati. Di conseguenza non è possibile calcolare tariffe virtuali.


La fattura viene creata vuota

- Causa: la struttura delle cartelle non è corretta oppure non sono state calcolate tariffe virtuali per l'intero periodo di conteggio.

- Soluzione: verificare le tariffe virtuali nella configurazione della proprietà nel Billing. Se nel riquadro blu viene visualizzato un messaggio di errore, occorre risolverlo. Se il ricalcolo è stato eseguito a partire da una data successiva (ad es. il conteggio viene creato per il 2025; il ricalcolo è stato eseguito dal 2026), non sono state calcolate tariffe per il periodo. Occorre eseguire nuovamente il ricalcolo includendo il periodo di conteggio.


Un contatore è rimasto offline per più di 2 mesi

- Causa: in presenza di una lacuna non è possibile calcolare tariffe virtuali.

- Soluzione: verificare se tutti i dati sono disponibili; in tal caso occorre eseguire il ricalcolo. Se i dati non sono disponibili, per questo periodo non è possibile creare alcuna fattura.


La configurazione è cambiata (struttura delle cartelle, assegnazione dei contatori, struttura/fasce tariffarie)

- Causa: non è stato eseguito il ricalcolo

- Soluzione: occorre eseguire il ricalcolo. Se le tariffe modificate non vengono comunque applicate, aprire ogni tariffa con "Modifica" (Bearbeiten), salvarla ed eseguire di nuovo il ricalcolo.

Un contatore era offline e ha trasmesso i suoi valori a posteriori

- Causa: le tariffe virtuali sono state calcolate prima della trasmissione a posteriori. La fattura è vuota o troppo bassa.

- Soluzione: eseguire il ricalcolo a partire dall'inizio della lacuna. Attendere che il calcolo sia concluso e creare poi la fattura.


Un contatore viene fatturato per più o meno del 100%.

- Causa: un contatore (ad es. il contatore delle parti comuni) è stato ripartito in percentuale, ma la somma non dà 100%

- Soluzione: il contatore deve essere fatturato al 100%. Nota: se un contatore viene ripartito su tre unità, una delle unità deve avere 33.34%. (3x 33.33% dà solo 99.99%)


I dati vRCP sono stati aggiornati

- Cause: nel vRCP il fornitore di energia invia mensilmente dati corretti.

- Soluzione: occorre eseguire il ricalcolo.

</details>

<details id="ebc002-ebc003">
<summary>EBC002/EBC003: Nessun valore trovato per la data di inizio o la data di fine. (Keine Werte zum Startdatum oder Enddatum gefunden.)</summary>

Questo messaggio riguarda i contatori multienergia.

Possibili cause:

- Un contatore rilevante per il conteggio è offline.

- Il periodo di conteggio (Da) (Von) corrisponde al giorno di installazione e/o il periodo di conteggio (A) (Bis) è impostato su oggi.

- Il periodo di conteggio (Da) (Von) è precedente al giorno di installazione e/o il periodo di conteggio (A) (Bis) è nel futuro.

- Un contatore è rimasto offline per più di 2 mesi e il periodo di conteggio inizia o termina nel periodo in cui i dati non sono più disponibili. (Lacuna)

- L'anno selezionato è errato.

</details>

<details id="ebc004">
<summary>EBC004: Le fatture vengono generate vuote o non vengono generate affatto. (Rechnungen werden leer oder gar nicht generiert.)</summary>

**Possibili cause:**

- Per l'unità di conteggio in questione non è stato registrato alcun indirizzo di fatturazione valido (prestare attenzione al periodo) →  in caso contrario il nostro sistema presume che nell'appartamento non abiti alcun inquilino e quindi non genera alcuna fattura. 

- All'unità di conteggio non è stato assegnato alcun contatore da conteggiare. 

- La struttura delle cartelle è errata (vedere [2\. Creare la struttura delle cartelle e assegnare i contatori](/konfiguration/ordnerkonfiguration))

- Con le tariffe virtuali: le tariffe non sono valide nel periodo di fatturazione desiderato (se necessario, adeguare il periodo delle tariffe).

- Non è registrato alcun indirizzo di fatturazione per il periodo. 

</details>

<details id="ebc005">
<summary>EBC005: The added or subtracted value results in an un-representable DateTime. Parameter name: value Index was outside the bounds of the array.</summary>

Il login Bexio non è più valido. Occorre effettuare nuovamente il login.

</details>

<details id="qr-bill-waehrung">
<summary>QR bill data is invalid: currency should be "CHF" or "EUR" (currency\_not\_chf\_or\_eur)</summary>

La valuta non è impostata su CHF o EUR. 

Login → Fatturazione (Abrechnung) → Impostazioni (Einstellungen) → Modificare la valuta (Währung) e impostarla su "CHF" --> Salva (Speichern).

</details>

<details id="qr-bill-betrag">
<summary>QR bill data is invalid: amount should be between 0.01 and 999 999 999.99 (amount\_outside\_valid\_range)</summary>

L'importo da fatturare è negativo. Ciò può accadere con una delle Altre voci (Sonstige Positionen), ad es. in caso di rimborsi.

Non è possibile aggirare questo problema. La fattura viene comunque creata (senza codice QR).

</details>

## Messaggi di errore specifici delle tariffe per il consumo di punta

<details id="epk001">
<summary>EPK001: Il contatore per l'elettricità di rete non è stato configurato (Zähler für Netzstrom wurde nicht konfiguriert)</summary>

**Possibili cause:**

- Nello smart-me Billing il contatore di bilancio non è stato registrato nella tariffa di punta.




Risolvere il problema: 

- Fatturazione (Abrechnung) --> Proprietà e tariffe (Liegenschaften und Tarife) --> Tariffe per il consumo di punta (Spitzenverbrauch Tarife) --> Modifica (Editieren) --> Aggiungi contatore di bilancio (Bilanzzähler hinzufügen) --> Salva (Speichern).

</details>

<details id="epk002">
<summary>EPK002: Mancano le voci dei costi del carico di punta per il periodo di conteggio (Spitzenlastkosteneinträge fehlen für den Abrechnungszeitraum)</summary>

Nello smart-me Billing non sono stati registrati i costi della tariffa di punta.

Soluzione: Fatturazione (Abrechnung) --> Proprietà e tariffe (Liegenschaften und Tarife) --> Tariffe per il consumo di punta (Spitzenverbrauch Tarife) --> Aggiungi costi (Kosten hinzufügen) --> Aggiungi prezzo / kW (Preis / kW hinzufügen) --> Salva (Speichern).

</details>

<details id="epk003">
<summary>EPK003: Non è stato possibile determinare il consumo di rete nel periodo di conteggio. (Der Netzverbrauch im Abrechnungszeitraum konnte nicht ermittelt werden.)</summary>

Il contatore di bilancio non ha fornito dati.

- Causa: senza contatore di bilancio non è possibile calcolare le punte se il tipo è impostato su "Misurazione del consumo" (Verbrauchsmessung)

- Soluzione: verificare se i valori sono disponibili.


Il contatore di bilancio non ha fornito dati per un mese intero.

- Causa: per poter fatturare le punte sono necessari i valori dell'intero mese.

- Soluzione: configurare la tariffa di punta solo a partire dal mese successivo. Per il mese con la lacuna è possibile creare un consumo di punta con "Costi assegnati" (Zugewiesene Kosten). 

</details>

<details id="epk004">
<summary>EPK004: Almeno un'unità di conteggio deve avere un consumo nel periodo di conteggio. (Mindestens eine Abrechnungseinheit muss einen Verbrauch im Abrechnungszeitraum haben.)</summary>

Viene fatturata solo la tariffa solare

- Causa: il consumo di punta viene applicato solo alla tariffa di rete. 

- Soluzione: verificare che la tariffa solare sia stata configurata correttamente.


Non è stato misurato alcun consumo

- Causa: i contatori non hanno misurato alcun consumo per il periodo

- Soluzione 1: verificare quando i contatori sono stati messi in servizio e se sono disponibili dati per l'intero periodo.

</details>

## Messaggi di errore specifici del CISE

<details id="werte-fehlen-auf-der-rechnung">
<summary>Sulla fattura i valori non vengono visualizzati affatto o vengono visualizzati con 0kWh, sebbene vi sia stato un consumo.</summary>

Per ciascun tipo di energia deve essere registrata una tariffa (segnaposto). Calore, acqua calda sanitaria, ecc.

Login → Fatturazione (Abrechnung) → Proprietà e tariffe (Liegenschaften und Tarife) → Modificare la proprietà (Liegenschaft editieren) → Registrare le tariffe per calore / acqua calda sanitaria / ecc. con 0 CHF. --> Salva (Speichern).

</details>

<details id="word-und-excel-leer">
<summary>I file Word & Excel vengono creati vuoti (0 Byte)</summary>

Questi file sono utilizzabili solo al di fuori del CISE (conteggio individuale delle spese dell'energia e dell'acqua). Se il CISE è attivato, i relativi pulsanti restano visibili, ma generano solo file vuoti.

</details>

<details id="ersatzwerte">
<summary>Nessun valore per il contatore. Vengono utilizzati valori sostitutivi. (Keine Werte für Zähler. Es werden Ersatzwerte verwendet.)</summary>

Questo errore può verificarsi e non è sempre da considerarsi critico. Occorre tuttavia prestare attenzione a quanto il valore sostitutivo si discosta dal valore richiesto.

Il messaggio di errore appare al più tardi dopo uno scostamento di 48h.

Nota: verificare eventualmente l'intervallo di lettura del gateway M-Bus, in modo che la lettura avvenga più spesso di ogni 2 giorni, per escludere che l'errore si verifichi sistematicamente.

</details>

<details id="evw001">
<summary>EVW001: Rapporto di locazione o periodo di sfitto mancante! (Fehlendes Mietverhältnis oder Leerstand!)</summary>

Inserire a posteriori il rapporto di locazione o il periodo di sfitto mancante.

Senza questa integrazione, i costi vengono addebitati integralmente ai contratti registrati e anche l'energia totale di riferimento viene calcolata solo a partire da questi contratti. (Meno energia di quella effettivamente consumata)

</details>

<details id="evw002">
<summary>EVW002: Doppia occupazione dell'unità di conteggio! (Doppelbelegung der Abrechnungseinheit!)</summary>

Verificare che nei periodi di sfitto e nei rapporti di locazione non vi siano doppie occupazioni.

Senza la correzione, i costi vengono addebitati integralmente ai contratti registrati e l'energia totale di riferimento viene calcolata a partire da troppi contratti. (Più energia di quella effettivamente consumata)

</details>

## Impossibile gestire l'indirizzo

<details id="adresse-externe-schluessel">
<summary>ID Address Email Description Valid from Valid to Valid to (ISO) Valid from (ISO)Third party key</summary>

Possibili cause:

- Lo smart-me Billing è stato creato a 3 livelli.

- Una cartella è stata spostata in un secondo momento e contiene ancora vecchie configurazioni salvate.


Soluzione: vedere EVT005

</details>

## Temi spiegati in modo più dettagliato:

Perché la tariffa virtuale genera una differenza se il contatore non ha fornito dati al momento dell'inizio del conteggio (Da) (Von) o della fine del conteggio (A) (Bis)?

Possibili motivi:

- La messa in servizio non era conclusa

- Il contatore era offline e non ha trasmesso a posteriori i dati della curva di carico

- Il contatore era difettoso


Base di dati per l'individuazione dell'errore:

Durante la creazione di una fattura, lo smart-me Billing esegue un controllo. La somma delle tariffe virtuali (ad es. tariffa per ore di punta, per ore fuori punta e solare) viene confrontata con il consumo di elettricità. Se vi è una differenza, viene visualizzato un messaggio di errore. 

![Risoluzione dei problemi del Billing – Figura 6](/img/stoerungsbehebung-billing-fehlermeldungen/06.png)

Visualizzazione delle letture del contatore

Durante la creazione di una fattura, nello smart-me Billing la determinazione delle letture del contatore non viene visualizzata con un'indicazione temporale. Per verificare se il contatore ha fornito dati al momento desiderato, occorre creare un report.

Per il report è possibile selezionare la proprietà e generare un report dettagliato dei consumi in PDF. In questo modo i dati di tutte le unità di conteggio (appartamenti) vengono esportati in una sola volta. 

Selezionare la proprietà --> Selezionare Report (Report) in alto a destra --> Tipo di report (Reporttyp) --> Report dettagliato dei consumi (PDF) (Verbrauchsreport detailliert (PDF))

Ora è possibile verificare se il periodo del report si discosta dal periodo della grandezza di riferimento, ossia la somma di uno o più contatori. In tal caso, per il periodo selezionato non sono disponibili dati della curva di carico.

![Risoluzione dei problemi del Billing – Figura 7](/img/stoerungsbehebung-billing-fehlermeldungen/07.png)

Visualizzazione delle tariffe virtuali

Durante la creazione di una fattura, nello smart-me Billing la determinazione delle tariffe virtuali viene visualizzata nelle tariffe.

![Risoluzione dei problemi del Billing – Figura 8](/img/stoerungsbehebung-billing-fehlermeldungen/08.png)

Diversa gestione delle letture del contatore e delle tariffe virtuali:

Letture del contatore: per il consumo di elettricità, lo smart-me Billing utilizza le letture fisiche generate sul contatore. Se al momento dell'inizio o della fine del conteggio non è disponibile alcuna lettura, lo smart-me Billing utilizza la lettura del contatore più vicina alla data desiderata.

Tariffe virtuali: lo smart-me Billing calcola le tariffe virtuali sulla base dei dati della curva di carico (letture fisiche del contatore). Se non sono disponibili dati della curva di carico, ad es. per 1 settimana, questi vengono interpolati. Ciò significa che il nostro sistema prende le letture del contatore e presume che il consumo sia costante ogni 15 minuti (dati della curva di carico). Su questa base vengono poi calcolati i consumi virtuali.

Esempio di calcolo semplificato con dati corretti:

L'appartamento 1 ha inviato una lettura del contatore (dati della curva di carico) il 01.10.2023 00:00 e il 31.10.2023 00:00

- Lettura del contatore il 1.10.2023 00:00: 5200 kWh

- Lettura del contatore il 31.10.2023 00:00: 5250 kWh

- Viene determinata la lettura del contatore. 5250-5200 = 50 kWh


Viene calcolato il consumo virtuale. La ripartizione tra tariffa per ore di punta, per ore fuori punta e solare è di 50 kWh 

Esempio di calcolo semplificato con dati mancanti:

L'appartamento 1 ha inviato una lettura del contatore (dati della curva di carico) il 01.10.2023 00:00 e l'invio è proseguito fino al 25.10.2023 00:00 compreso. Dal 25.10.2023 00:00 al 15.11.2023 00:00 non sono disponibili dati della curva di carico.

- Lettura del contatore il 1.10.2023 00:00: 851 kWh

- Lettura del contatore il 25.10.2023 00:00: 902 kWh

- Lettura del contatore il 15.11.2023 00:00: 950 kWh


La lettura del contatore per il 31.10.2023 00:00 non è disponibile. La lettura più vicina a tale data è quella del 25.10.2023 00:00, che viene quindi utilizzata per la visualizzazione e il calcolo nello smart-me Billing.

Viene determinata la lettura del contatore. 902-851 = 51 kWh (il consumo di 51 kWh viene riportato nella fattura alla voce "La sua quota" (Ihr Anteil))

Viene calcolato il consumo virtuale. Tra il 1.10.2023 00:00 e il 25.10.2023 00:00 viene ripartito un consumo di 51 kWh tra tariffa per ore di punta, per ore fuori punta e solare. Poiché a partire da questo momento mancano dati, i dati della curva di carico mancanti vengono interpolati. L'interruzione è di 21 giorni. In questo periodo sono stati consumati 950-902 = 48 kWh. Con l'interpolazione si ottengono 2,29 kWh al giorno. Nello smart-me Billing, oltre ai 51 kWh, vengono quindi fatturati altri 6 giorni a 2.29 kWh, il che dà 51 + 13.71 = 64.71 kWh.

Vi è ora una differenza tra la lettura del contatore di 51 kWh e la tariffa virtuale di 64.71 kWh nello smart-me Billing. Ciò genera il messaggio di errore.
