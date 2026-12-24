---
title: 'Esempi di controllo del boiler con azioni se/allora'
slug: '/konfiguration/wenndann-aktionen/beispiel-boilersteuerung'
description: 'In questa pagina vengono descritte in dettaglio alcune configurazioni di esempio.'
sidebar_label: 'Esempio di controllo del boiler'
---
<Menueweg>Automation → Azioni se-allora</Menueweg>

In questa pagina vengono descritte in dettaglio alcune configurazioni di esempio.

## Requisiti

Per utilizzare le azioni se/allora devi disporre di una licenza smart-me Limited o Professional.

## Nozioni di base

I dati tecnici si trovano presso i rispettivi [prodotti](/produkte). (ad es. potere di interruzione massimo).

La configurazione delle uscite è descritta nella pagina [Ingressi e uscite](/schnittstellen/ein-und-ausgaenge) (ad es. attivazione dell'uscita 1).

Le nozioni di base sono descritte in [Azioni se/allora](/konfiguration/wenndann-aktionen) (ad es. dove trovare le azioni se/allora).

Tieni presente che le [azioni se/allora](/konfiguration/wenndann-aktionen) funzionano correttamente solo se è garantita la connessione al cloud smart-me. Le [azioni basate su eventi](/konfiguration/wenndann-aktionen/ereignisaktionen)  sono più limitate, ma vengono salvate ed eseguite localmente.

Durante la configurazione delle azioni se/allora fai sempre attenzione se l'unità visualizzata è Watt o Kilowatt.

I contatori smart-me sono dotati di relè bistabili: se è configurata l'accensione, deve essere configurato sempre anche lo spegnimento.

## Introduzione

Determina il consumo e prevedi una riserva per le fluttuazioni del consumo

Per configurare un buon controllo è importante conoscere la potenza assorbita dalle utenze. È inoltre necessario prevedere una riserva per ogni caso. Se ad esempio il boiler del sottotetto richiede 3 kW, il boiler viene acceso quando sul contatore di bilancio vengono misurati meno di -3,5 kW e viene spento di nuovo solo quando vengono misurati più di 0 kW. La differenza di 0,5 kW serve quindi da margine quando qualcuno accende ad esempio un computer (60 Watt), affinché in questo caso non venga subito a mancare energia.

Accensione o spegnimento ritardati

Inoltre, prima dell'accensione o dello spegnimento occorre calcolare un intervallo di tempo. Ad esempio, il boiler viene spento solo quando il valore di 0 kW viene superato per più di 5 minuti. In questo modo si garantisce che un'utenza di breve durata come un forno o un bollitore non comporti immediatamente l'accensione e lo spegnimento continui dell'utenza. Ciò è tanto più importante quanto più grande è l'edificio.

Determinare quante utenze possono essere accese contemporaneamente 

Dovresti sempre verificare come sono stati dimensionati i fusibili. Questo va tenuto in considerazione quando tutte le utenze funzionano contemporaneamente, ad es. di notte. Se il fusibile è troppo piccolo, devi configurare le azioni se/allora in modo che le utenze non vengano accese contemporaneamente.

Determinare i tempi di accensione e spegnimento delle utenze per un'accensione graduale

Nell'accensione graduale delle utenze, ad es. di più boiler, occorre assicurarsi che il ritardo tra la prima e la seconda utenza sia sufficientemente lungo, affinché la prima utenza assorba la piena potenza. Se ad esempio le utenze impiegano solo 20 secondi per assorbire la piena potenza, le utenze possono essere accese con un ritardo di un minuto. Sempre che sia disponibile abbastanza corrente.

Se ci sono orari fissi di accensione e spegnimento, occorre fare attenzione che siano sfalsati di almeno 1 minuto. Ad esempio accensione tra le 5:00 e le 8:00 e spegnimento tra le 8:01 e le 4:59

Spegnimento delle utenze

Nello spegnimento delle utenze, ad es. di più boiler, è possibile spegnere tutto in una volta. Quindi ad es. con un ritardo di 5 minuti (spegnimento ritardato). È però anche possibile spegnere i boiler gradualmente.

Esempio di spegnimento graduale con ritardo: 

- Il primo boiler si spegne con un ritardo di 5 minuti, affinché ad es. qualcuno possa accendere il bollitore senza che ciò spenga il boiler. 

- Il secondo boiler viene spento dopo 7 minuti di prelievo dalla rete aumentato (cioè 5 minuti dopo il primo + 2 minuti di attesa)

- Il terzo boiler viene quindi spento dopo 9 minuti di prelievo dalla rete aumentato


Ottimizzato per la rete vs. ottimizzato per l'autoconsumo

Nella configurazione delle soglie di accensione e spegnimento occorre decidere se si tratta di un impianto ottimizzato per la rete, ossia le utenze si accendono e si spengono possibilmente sempre quando si preleva corrente dalla rete. Oppure se l'impianto deve essere ottimizzato per l'autoconsumo. Ciò significa che deve essere utilizzata quanta più corrente possibile proveniente dal tetto.

- Esempio per un'utenza di 2,5 kW con una riserva per le fluttuazioni del consumo di 0,5 kW.

    - Ottimizzato per la rete: accendere il boiler a -3 kW e spegnerlo a 0 kW. 

    - Ottimizzato per l'autoconsumo: accendere il boiler a -1,5 kW e spegnerlo a +1,5 kW.

    - Via di mezzo: accendere il boiler a -2.5 kW e spegnerlo a + 0.5 kW.


Nella configurazione occorre considerare che la variante con autoconsumo ottimizzato è più redditizia in inverno, mentre in estate con il bel tempo le utenze vengono accese molto presto e nel pomeriggio, con il sole, sono già piene.

Abbiamo fatto buone esperienze quando le utenze si accendono nel momento in cui possono essere alimentate al 100 % con corrente solare e si tiene conto della riserva per piccole fluttuazioni della quota di rete. Quindi l'esempio sopra "Via di mezzo".

Pulsante booster

La configurazione di un pulsante booster per un'utenza è sì possibile, ma rende la configurazione più onerosa e complicata. Inoltre occorre considerare che solo il titolare dell'account smart-me ha la possibilità di attivare un pulsante booster. 

Per questa funzione dobbiamo utilizzare un'uscita digitale che non sia collegata fisicamente a un'utenza. Utilizziamo quindi il pulsante solo come stato per le azioni se/allora.

Riscaldamento supplementare con ore di punta e ore fuori punta vs. riscaldamento supplementare con tariffa unica. 

Per i boiler che vengono riscaldati con le azioni se/allora si può tenere conto della struttura tariffaria locale. 

Se la corrente costa meno di notte, è consuetudine effettuare il riscaldamento supplementare durante la notte. Ciò comporta però che il boiler raggiunga di regola la temperatura massima all'alba. 

Se si applica una tariffa unica, è meglio scaglionare il riscaldamento supplementare a partire dalle 12. In questo modo in estate il boiler può essere caricato in modo ottimale al mattino ed eventualmente riscaldato nel pomeriggio. Così la resa solare per il boiler è migliore. Negli esempi seguenti il riscaldamento supplementare avviene di notte. Se deve avvenire di giorno, modifica semplicemente gli orari di accensione degli esempi. Fai attenzione che anche lo spegnimento deve essere tenuto in considerazione.

Controllo del boiler a 3 livelli

L'esempio sottostante per il controllo di 3 boiler può essere utilizzato anche per il controllo di 1 boiler con 3 fasi. La configurazione è esattamente la stessa.

![Esempi di controllo del boiler con azioni se/allora – Figura 1](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/01.png)

Immagine: RCP (raggruppamento ai fini del consumo proprio) con 3 boiler incl. riscaldamento supplementare notturno (rettangoli verdi)

## Esempio ottimizzato per il solare con riscaldamento supplementare e 1 boiler (spiegazione dettagliata con immagini e spiegazione tabellare)

Durante la configurazione delle azioni se/allora fai sempre attenzione se l'unità visualizzata è Watt o Kilowatt.

I relè sono collegati ai boiler e sono stati denominati "Boiler".

Durata fino all'assorbimento della piena potenza: 20 secondi

Il boiler si accende autonomamente quando viene raggiunta una temperatura minima: No

Potenza boiler EG: 6 kW

![Esempi di controllo del boiler con azioni se/allora – Figura 2](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/02.png)

Configurazione: Boiler 1 acceso (EG)

Azione se/allora: Boiler EG Ein

Questa azione se/allora svolge la funzione di:

- accendere il boiler quando il contatore di bilancio fornisce corrente sufficiente per più di un minuto.

Oppure

- è un orario stabilito e il boiler viene in ogni caso riscaldato per tre ore.

![Esempi di controllo del boiler con azioni se/allora – Figura 3](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/03.png)

Se valore misurato maggiore/minore (Wenn Messwert grösser/kleiner):

- Contatore (Zähler): Bilanz 

- Soglia (Schwellwert): sotto (unter) 

- Potenza (Leistung): -6000 Watt

- Tempo minimo (Mindestzeit): 1 minuto


![Esempi di controllo del boiler con azioni se/allora – Figura 4](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/04.png)

<div className="row">
<div className="col col--5">

Se data e ora (Wenn Datum & Uhrzeit):

- Tipo (Typ): Intervallo di tempo / Ogni giorno (Zeitspanne / Jeden Tag)

- Da (Von): 22:00

- Giorni della settimana (Wochentage): Seleziona tutti (Alle Wählen)

- A (Bis): 01:00

</div>
<div className="col col--7 bild--mitte">

![Esempi di controllo del boiler con azioni se/allora – Figura 5](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/05.png)

</div>
</div>

Se evento (Wenn Ereignis)

- Tipo (Typ): Collegamento O (Oder Verknüpfung)


![Esempi di controllo del boiler con azioni se/allora – Figura 6](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/06.png)

Allora accendi / spegni (Dann Ein / ausschalten)

- Contatore (Zähler): EG

- Boiler: Acceso (Ein)


![Esempi di controllo del boiler con azioni se/allora – Figura 7](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/07.png)

### Configurazione: boiler spento, vista tabellare (breve)



Azione se/allora: Boiler EG Aus

Questa azione se/allora svolge la funzione di:

- Spegnere il boiler quando il contatore di bilancio non fornisce corrente sufficiente per più di tre minuti.

- E

- Quando il boiler non si trova all'interno del periodo stabilito in cui viene in ogni caso riscaldato per tre ore.


La configurazione è illustrata qui sotto nella vista tabellare. È importante notare che si tratta di un'azione E, che la soglia è ora sopra e non più sotto e che gli orari sono l'opposto dell'accensione (riscaldamento supplementare), sfalsati di 1 minuto.

Configurazione: Boiler 1 spento (EG)

Azione se/allora: Boiler EG Aus

Se valore misurato maggiore/minore (Wenn Messwert grösser/kleiner):

- Contatore (Zähler): Bilanz 

- Soglia (Schwellwert): sopra (über)

- Potenza (Leistung): 500 Watt

- Tempo minimo (Mindestzeit): 4 minuti


Se data e ora (Wenn Datum & Uhrzeit):

- Tipo (Typ): Intervallo di tempo / Ogni giorno (Zeitspanne / Jeden Tag)

- Da (Von): 01:01

- Giorni della settimana (Wochentage): Seleziona tutti (Alle Wählen)

- A (Bis): 21:59


Se evento (Wenn Ereignis)

- Tipo (Typ): Collegamento E (Und Verknüpfung)


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): EG

- Boiler: Spento (Aus)


![Esempi di controllo del boiler con azioni se/allora – Figura 8](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/08.png)

## Esempio ottimizzato per il solare con riscaldamento supplementare e 3 boiler (spiegazione tabellare)

Durante la configurazione delle azioni se/allora fai sempre attenzione se l'unità visualizzata è Watt o Kilowatt

I relè sono collegati ai boiler e sono stati denominati "Boiler".

Durata fino all'assorbimento della piena potenza: 20 secondi

Il boiler si accende autonomamente quando viene raggiunta una temperatura minima: No

Potenza: 

- Boiler EG: 6 kW

- Boiler DG: 3 kW

- Boiler UG: 2 kW


Per garantire che i boiler non vengano accesi contemporaneamente, inseriremo un ritardo prima dell'accensione di ciascun boiler. Il boiler con il tempo di ritardo più breve ha il vantaggio maggiore nell'utilizzo dell'energia solare, poiché viene acceso per primo. In questo esempio accenderemo per primo il boiler con il consumo più elevato, affinché abbia la possibilità di essere acceso per primo dopo un lungo periodo di consumo elevato, ad es. a mezzogiorno.

### Configurazione: boiler acceso, vista tabellare (breve)

Qui entriamo ora ancora nel merito della configurazione. Un esempio più semplice è spiegato in dettaglio più sopra.

Grazie alla rappresentazione in forma tabellare, sugli schermi desktop si riconoscono più rapidamente le differenze e quindi anche la logica che vi sta dietro.

Configurazione: Boiler 1 acceso (EG)

Azione se/allora: Boiler EG Ein

Se valore misurato maggiore/minore (Wenn Messwert grösser/kleiner):

- Contatore (Zähler): Bilanz 

- Soglia (Schwellwert): sotto (unter) 

- Potenza (Leistung): \-6000 Watt

- Tempo minimo (Mindestzeit): 1 minuto


Se data e ora (Wenn Datum & Uhrzeit):

- Tipo (Typ): Intervallo di tempo / Ogni giorno (Zeitspanne / Jeden Tag)

- Da (Von): 22:00

- Giorni della settimana (Wochentage): Seleziona tutti (Alle wählen)

- A (Bis): 01:00


Se evento (Wenn Ereignis)

- Tipo (Typ): Collegamento O (Oder Verknüpfung)


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): EG

- Boiler: Acceso (Ein)


Configurazione: Boiler 2 acceso (DG)

Azione se/allora: Boiler DG Ein

Se valore misurato maggiore/minore (Wenn Messwert grösser/kleiner):

- Contatore (Zähler): Bilanz 

- Soglia (Schwellwert): sotto (unter)

- Potenza (Leistung): \-3000 Watt

- Tempo minimo (Mindestzeit): 2 minuti


Se data e ora (Wenn Datum & Uhrzeit):

- Tipo (Typ): Intervallo di tempo / Ogni giorno (Zeitspanne / Jeden Tag)

- Da (Von): 01:00

- Giorni della settimana (Wochentage): Seleziona tutti (Alle wählen)

- A (Bis): 05:00


Se evento (Wenn Ereignis)

- Tipo (Typ): Collegamento O (Oder Verknüpfung)


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): DG

- Boiler: Acceso (Ein)


Configurazione: Boiler 3 acceso (UG)

Azione se/allora: Boiler UG Ein

Se valore misurato maggiore/minore (Wenn Messwert grösser/kleiner):

- Contatore (Zähler): Bilanz 

- Soglia (Schwellwert): sotto (unter) 

- Potenza (Leistung): \-2000 Watt

- Tempo minimo (Mindestzeit): 3 minuti


Se data e ora (Wenn Datum & Uhrzeit):

- Tipo (Typ): Intervallo di tempo / Ogni giorno (Zeitspanne / Jeden Tag)

- Da (Von): 02:00

- Giorni della settimana (Wochentage): Seleziona tutti (Alle wählen)

- A (Bis): 06:00


Se evento (Wenn Ereignis)

- Tipo (Typ): Collegamento O (Oder Verknüpfung)


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): UG

- Boiler: Acceso (Ein)


### Configurazione: boiler spento, vista tabellare (breve)

Configurazione: Boiler 1 spento (EG)

Azione se/allora: Boiler EG Aus

Se valore misurato maggiore/minore (Wenn Messwert grösser/kleiner):

- Contatore (Zähler): Bilanz 

- Soglia (Schwellwert): sopra (über)

- Potenza (Leistung): 500 Watt

- Tempo minimo (Mindestzeit): 4 minuti


Se data e ora (Wenn Datum & Uhrzeit):

- Tipo (Typ): Intervallo di tempo / Ogni giorno (Zeitspanne / Jeden Tag)

- Da (Von): 01:01

- Giorni della settimana (Wochentage): Seleziona tutti (Alle Wählen)

- A (Bis): 21:59


Se evento (Wenn Ereignis)

- Tipo (Typ): Collegamento E (Und Verknüpfung)


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): EG

- Boiler: Spento (Aus)


Configurazione: Boiler 2 spento (DG)

Azione se/allora: Boiler DG Aus

Se valore misurato maggiore/minore (Wenn Messwert grösser/kleiner):

- Contatore (Zähler): Bilanz 

- Soglia (Schwellwert): sopra (über)

- Potenza (Leistung): 500 Watt

- Tempo minimo (Mindestzeit): 5 minuti


Se data e ora (Wenn Datum & Uhrzeit):

- Tipo (Typ): Intervallo di tempo / Ogni giorno (Zeitspanne / Jeden Tag)

- Da (Von): 05:01

- Giorni della settimana (Wochentage): Seleziona tutti (Alle Wählen)

- A (Bis): 00:59


Se evento (Wenn Ereignis)

- Tipo (Typ): Collegamento E (Und Verknüpfung)


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): DG

- Boiler: Spento (Aus)


Configurazione: Boiler 3 spento (UG)

Azione se/allora: Boiler UG Aus

Se valore misurato maggiore/minore (Wenn Messwert grösser/kleiner):

- Contatore (Zähler): Bilanz 

- Soglia (Schwellwert): sopra (über)

- Potenza (Leistung): 500 Watt

- Tempo minimo (Mindestzeit): 6 minuti


Se data e ora (Wenn Datum & Uhrzeit):

- Tipo (Typ): Intervallo di tempo / Ogni giorno (Zeitspanne / Jeden Tag)

- Da (Von): 06:01

- Giorni della settimana (Wochentage): Seleziona tutti (Alle Wählen)

- A (Bis): 01:59


Se evento (Wenn Ereignis)

- Tipo (Typ): Collegamento E (Und Verknüpfung)


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): UG

- Boiler: Spento (Aus)


## Esempio ottimizzato per il solare senza riscaldamento supplementare con 1 boiler

Come il "Esempio ottimizzato per il solare senza riscaldamento supplementare con 3 boiler (spiegazione tabellare)" qui sotto. Devi solo eseguire la configurazione per un boiler.

## Esempio ottimizzato per il solare senza riscaldamento supplementare con 3 boiler (spiegazione tabellare)

Durante la configurazione delle azioni se/allora fai sempre attenzione se l'unità visualizzata è Watt o Kilowatt.

I relè sono collegati ai boiler e sono stati denominati "Boiler".

Durata fino all'assorbimento della piena potenza: 20 secondi

Il boiler si accende autonomamente quando viene raggiunta una temperatura minima: Sì

Potenza: 

- Boiler EG: 6 kW

- Boiler DG: 3 kW

- Boiler UG: 2 kW


Per garantire che i boiler non vengano accesi contemporaneamente, inseriremo un ritardo prima dell'accensione di ciascun boiler. Il boiler con il tempo di ritardo più breve ha il vantaggio maggiore nell'utilizzo dell'energia solare, poiché viene acceso per primo. In questo esempio accenderemo per primo il boiler con il consumo più elevato, affinché abbia la possibilità di essere acceso per primo dopo un lungo periodo di consumo elevato, ad es. a mezzogiorno.

### Configurazione: boiler acceso, vista tabellare (breve)

Qui entriamo ora ancora nel merito della configurazione. Un esempio più semplice è spiegato in dettaglio più sopra.

Grazie alla rappresentazione in forma tabellare, sugli schermi desktop si riconoscono più rapidamente le differenze e quindi anche la logica che vi sta dietro.

![Esempi di controllo del boiler con azioni se/allora – Figura 9](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/09.png)

Configurazione: Boiler 1 acceso (EG)

Azione se/allora: Boiler EG Ein

Se valore misurato maggiore/minore (Wenn Messwert grösser/kleiner):

- Contatore (Zähler): Bilanz 

- Soglia (Schwellwert): sotto (unter) 

- Potenza (Leistung): \-6000 Watt

- Tempo minimo (Mindestzeit): 1 minuto


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): EG

- Boiler: Acceso (Ein)


Configurazione: Boiler 2 acceso (DG)

Azione se/allora: Boiler DG Ein

Se valore misurato maggiore/minore (Wenn Messwert grösser/kleiner):

- Contatore (Zähler): Bilanz 

- Soglia (Schwellwert): sotto (unter)

- Potenza (Leistung): \-3000 Watt

- Tempo minimo (Mindestzeit): 2 minuti


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): DG

- Boiler: Acceso (Ein)


Configurazione: Boiler 3 acceso (UG)

Azione se/allora: Boiler UG Ein

Se valore misurato maggiore/minore (Wenn Messwert grösser/kleiner):

- Contatore (Zähler): Bilanz 

- Soglia (Schwellwert): sotto (unter) 

- Potenza (Leistung): \-2000 Watt

- Tempo minimo (Mindestzeit): 3 minuti


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): UG

- Boiler: Acceso (Ein)


### Configurazione: boiler spento, vista tabellare (breve)

![Esempi di controllo del boiler con azioni se/allora – Figura 10](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/10.png)

Configurazione: Boiler 1 spento (EG)

Azione se/allora: Boiler EG Aus

Se valore misurato maggiore/minore (Wenn Messwert grösser/kleiner):

- Contatore (Zähler): Bilanz 

- Soglia (Schwellwert): sopra (über)

- Potenza (Leistung): 500 Watt

- Tempo minimo (Mindestzeit): 4 minuti


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): EG

- Boiler: Spento (Aus)


Configurazione: Boiler 2 spento (DG)

Azione se/allora: Boiler DG Aus

Se valore misurato maggiore/minore (Wenn Messwert grösser/kleiner):

- Contatore (Zähler): Bilanz 

- Soglia (Schwellwert): sopra (über)

- Potenza (Leistung): 500 Watt

- Tempo minimo (Mindestzeit): 5 minuti


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): DG

- Boiler: Spento (Aus)


Configurazione: Boiler 3 spento (UG)

Azione se/allora: Boiler UG Aus

Se valore misurato maggiore/minore (Wenn Messwert grösser/kleiner):

- Contatore (Zähler): Bilanz 

- Soglia (Schwellwert): sopra (über)

- Potenza (Leistung): 500 Watt

- Tempo minimo (Mindestzeit): 6 minuti


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): UG

- Boiler: Spento (Aus)


## Esempio ottimizzato per il solare senza riscaldamento supplementare con 1 boiler e booster / legionella

Durante la configurazione delle azioni se/allora fai sempre attenzione se l'unità visualizzata è Watt o Kilowatt.

I relè sono collegati ai boiler e sono stati denominati "Boiler".

Il Mosfet viene configurato secondo [Ingressi e uscite](/schnittstellen/ein-und-ausgaenge) e porta il nome "Booster und Legionelle".

Durata fino all'assorbimento della piena potenza: 20 secondi

Il boiler si accende autonomamente quando viene raggiunta una temperatura minima: Sì

Potenza: 

- Boiler: 7 kW


### Configurazione: legionella acceso

Questo deve essere configurato solo se si vuole attivare la protezione antilegionella, ad es. 1x alla settimana il venerdì a partire dalle 3:15. Qui viene indicata una durata, che è di 30 minuti (default), affinché possiamo garantire che lo stato venga impostato su "Acceso" anche se va perso un pacchetto di dati.

Azione se/allora: Legionelle Ein

Se data e ora (Wenn Datum & Uhrzeit):

- Tipo (Typ): Intervallo di tempo / Ogni giorno (Zeitspanne / Jeden Tag)

- Da (Von): 03:15

- Giorni della settimana (Wochentage): Seleziona tutti (Alle Wählen)

- A (Bis): 03:45


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): EG

- Uscita (Ausgang) Booster und Legionelle: Acceso (Ein)

- Tempo minimo (Mindestzeit): No (Nein)


![Esempi di controllo del boiler con azioni se/allora – Figura 11](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/11.png)

### Configurazione: booster e legionella spento

Corrisponde al tempo dopo il quale il booster (attivato manualmente dall'utente nella GUI smart-me) o la commutazione antilegionella (configurata come sopra) deve essere spento automaticamente, perché il boiler a quel punto è riscaldato. Ad es. 90 minuti. 

Azione se/allora: Booster Legionelle Aus

Se stati di commutazione (Wenn Schaltzustände):

- Contatore (Zähler): EG

- Uscita (Ausgang) Booster und Legionelle: Acceso (Ein)

- Tempo minimo (Mindestzeit): Sì (Ja), 90 minuti


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): EG

- Uscita (Ausgang) Booster und Legionelle: Spento (Aus)


![Esempi di controllo del boiler con azioni se/allora – Figura 12](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/12.png)

### Configurazione: boiler acceso, vista tabellare (breve)

Configurazione: Boiler acceso

Azione se/allora: Boiler Ein

Se valore misurato maggiore/minore (Wenn Messwert grösser/kleiner):

- Contatore (Zähler): Bilanz 

- Soglia (Schwellwert): sotto (unter) 

- Potenza (Leistung): \-7000 Watt

- Tempo minimo (Mindestzeit): 1 minuto


Se stati di commutazione (Wenn Schaltzustände):

- Contatore (Zähler): EG

- Uscita (Ausgang) Booster und Legionelle: Acceso (Ein)

- Tempo minimo (Mindestzeit): No (Nein)


Se evento (Wenn Ereignis)

- Tipo (Typ): Collegamento O (ODER Verknüpfung)


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): EG

- Boiler: Acceso (Ein)


![Esempi di controllo del boiler con azioni se/allora – Figura 13](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/13.png)

### Configurazione: boiler spento, vista tabellare (breve)

Configurazione: Boiler 1 spento (EG)

Azione se/allora: Boiler EG Aus

Se valore misurato maggiore/minore (Wenn Messwert grösser/kleiner):

- Contatore (Zähler): Bilanz 

- Soglia (Schwellwert): sopra (über)

- Potenza (Leistung): 500 Watt

- Tempo minimo (Mindestzeit): 1 minuto


Se stati di commutazione (Wenn Schaltzustände):

- Contatore (Zähler): EG

- Uscita (Ausgang) Booster und Legionelle: Spento (Aus)

- Tempo minimo (Mindestzeit): No (Nein)


Se evento (Wenn Ereignis)

- Tipo (Typ): Collegamento E (UND Verknüpfung)


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): EG

- Boiler: Spento (Aus)


![Esempi di controllo del boiler con azioni se/allora – Figura 14](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/14.png)

## Esempio ottimizzato per il solare con riscaldamento supplementare e pulsante booster con 1 boiler

Come il "Esempio ottimizzato per il solare con riscaldamento supplementare e pulsante booster con 3 boiler (spiegazione tabellare)" qui sotto. Devi solo eseguire la configurazione per un boiler.

## Esempio ottimizzato per il solare con riscaldamento supplementare e pulsante booster con 3 boiler (spiegazione tabellare)

<div className="row">
<div className="col col--6">

Durante la configurazione delle azioni se/allora fai sempre attenzione se l'unità visualizzata è Watt o Kilowatt.

I relè sono collegati ai boiler e sono stati denominati "Boiler".

Il Mosfet viene configurato secondo [Ingressi e uscite](/schnittstellen/ein-und-ausgaenge) e porta il nome "Boiler Booster".

</div>
<div className="col col--6 bild--mitte">

![Esempi di controllo del boiler con azioni se/allora – Figura 15](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/15.png)

</div>
</div>

Durata fino all'assorbimento della piena potenza: 20 secondi

Il boiler si accende autonomamente quando viene raggiunta una temperatura minima: Sì

Potenza: 

- Boiler EG: 6 kW

- Boiler DG: 3 kW

- Boiler UG: 2 kW


Per garantire che i boiler non vengano accesi contemporaneamente, inseriremo un ritardo prima dell'accensione di ciascun boiler. Il boiler con il tempo di ritardo più breve ha il vantaggio maggiore nell'utilizzo dell'energia solare, poiché viene acceso per primo. In questo esempio accenderemo per primo il boiler con il consumo più elevato, affinché abbia la possibilità di essere acceso per primo dopo un lungo periodo di consumo elevato, ad es. a mezzogiorno.

### Configurazione: boiler acceso, vista tabellare (breve)

Qui entriamo ora ancora nel merito della configurazione. Un esempio più semplice è spiegato in dettaglio più sopra.

Grazie alla rappresentazione in forma tabellare, sugli schermi desktop si riconoscono più rapidamente le differenze e quindi anche la logica che vi sta dietro.

![Esempi di controllo del boiler con azioni se/allora – Figura 16](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/16.png)

Configurazione: Boiler 1 acceso (EG)

Azione se/allora: Boiler EG Ein

Se valore misurato maggiore/minore (Wenn Messwert grösser/kleiner):

- Contatore (Zähler): Bilanz 

- Soglia (Schwellwert): sotto (unter) 

- Potenza (Leistung): \-6000 Watt

- Tempo minimo (Mindestzeit): 1 minuto


Se data e ora (Wenn Datum & Uhrzeit):

- Tipo (Typ): Intervallo di tempo / Ogni giorno (Zeitspanne / Jeden Tag)

- Da (Von): 22:00

- Giorni della settimana (Wochentage): Seleziona tutti (Alle Wählen)

- A (Bis): 01:00


Se stati di commutazione (Wenn Schaltzustände):

- Contatore (Zähler): EG

- Uscita (Ausgang) Boiler Booster: Acceso (Ein)

- Tempo minimo (Mindestzeit): No (Nein)


Se evento (Wenn Ereignis)

- Tipo (Typ): Collegamento O (Oder Verknüpfung)


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): EG

- Boiler Booster: Non selezionare nulla (Nichts wählen)

- Boiler: Acceso (Ein)


Configurazione: Boiler 2 acceso (DG)

Azione se/allora: Boiler DG Ein

Se valore misurato maggiore/minore (Wenn Messwert grösser/kleiner):

- Contatore (Zähler): Bilanz 

- Soglia (Schwellwert): sotto (unter)

- Potenza (Leistung): \-3000 Watt

- Tempo minimo (Mindestzeit): 2 minuti


Se data e ora (Wenn Datum & Uhrzeit):

- Tipo (Typ): Intervallo di tempo / Ogni giorno (Zeitspanne / Jeden Tag)

- Da (Von): 01:00

- Giorni della settimana (Wochentage): Seleziona tutti (Alle Wählen)

- A (Bis): 05:00


Se stati di commutazione (Wenn Schaltzustände):

- Contatore (Zähler): DG

- Uscita (Ausgang) Boiler Booster: Acceso (Ein)

- Tempo minimo (Mindestzeit): No (Nein)


Se evento (Wenn Ereignis)

- Tipo (Typ): Collegamento O (Oder Verknüpfung)


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): DG

- Boiler Booster: Non selezionare nulla (Nichts wählen)

- Boiler: Acceso (Ein)


Configurazione: Boiler 3 acceso (UG)

Azione se/allora: Boiler UG Ein

Se valore misurato maggiore/minore (Wenn Messwert grösser/kleiner):

- Contatore (Zähler): Bilanz 

- Soglia (Schwellwert): sotto (unter) 

- Potenza (Leistung): \-2000 Watt

- Tempo minimo (Mindestzeit): 3 minuti


Se data e ora (Wenn Datum & Uhrzeit):

- Tipo (Typ): Intervallo di tempo / Ogni giorno (Zeitspanne / Jeden Tag)

- Da (Von): 02:00

- Giorni della settimana (Wochentage): Seleziona tutti (Alle Wählen)

- A (Bis): 06:00


Se stati di commutazione (Wenn Schaltzustände):

- Contatore (Zähler): UG

- Uscita (Ausgang) Boiler Booster: Acceso (Ein)

- Tempo minimo (Mindestzeit): No (Nein)


Se evento (Wenn Ereignis)

- Tipo (Typ): Collegamento O (Oder Verknüpfung)


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): UG

- Boiler Booster: Non selezionare nulla (Nichts wählen)

- Boiler: Acceso (Ein)


### Configurazione: boiler spento, vista tabellare (breve)

![Esempi di controllo del boiler con azioni se/allora – Figura 17](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/17.png)

Configurazione: Boiler 1 spento (EG)

Azione se/allora: Boiler EG Aus

Se valore misurato maggiore/minore (Wenn Messwert grösser/kleiner):

- Contatore (Zähler): Bilanz 

- Soglia (Schwellwert): sopra (über)

- Potenza (Leistung): 500 Watt

- Tempo minimo (Mindestzeit): 4 minuti


Se data e ora (Wenn Datum & Uhrzeit):

- Tipo (Typ): Intervallo di tempo / Ogni giorno (Zeitspanne / Jeden Tag)

- Da (Von): 01:01

- Giorni della settimana (Wochentage): Seleziona tutti (Alle Wählen)

- A (Bis): 21:59


Se stati di commutazione (Wenn Schaltzustände):

- Contatore (Zähler): EG

- Uscita (Ausgang) Boiler Booster: Spento (Aus)

- Tempo minimo (Mindestzeit): No (Nein)


Se evento (Wenn Ereignis)

- Tipo (Typ): Collegamento E (Und Verknüpfung)


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): EG

- Boiler: Spento (Aus)


Configurazione: Boiler 2 spento (DG)

Azione se/allora: Boiler DG Aus

Se valore misurato maggiore/minore (Wenn Messwert grösser/kleiner):

- Contatore (Zähler): Bilanz 

- Soglia (Schwellwert): sopra (über)

- Potenza (Leistung): 500 Watt

- Tempo minimo (Mindestzeit): 5 minuti


Se data e ora (Wenn Datum & Uhrzeit):

- Tipo (Typ): Intervallo di tempo / Ogni giorno (Zeitspanne / Jeden Tag)

- Da (Von): 05:01

- Giorni della settimana (Wochentage): Seleziona tutti (Alle Wählen)

- A (Bis): 00:59


Se stati di commutazione (Wenn Schaltzustände):

- Contatore (Zähler): EG

- Uscita (Ausgang) Boiler Booster: Spento (Aus)

- Tempo minimo (Mindestzeit): No (Nein)


Se evento (Wenn Ereignis)

- Tipo (Typ): Collegamento E (Und Verknüpfung)


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): DG

- Boiler: Spento (Aus)


Configurazione: Boiler 3 spento (UG)

Azione se/allora: Boiler UG Aus

Se valore misurato maggiore/minore (Wenn Messwert grösser/kleiner):

- Contatore (Zähler): Bilanz 

- Soglia (Schwellwert): sopra (über)

- Potenza (Leistung): 500 Watt

- Tempo minimo (Mindestzeit): 6 minuti


Se data e ora (Wenn Datum & Uhrzeit):

- Tipo (Typ): Intervallo di tempo / Ogni giorno (Zeitspanne / Jeden Tag)

- Da (Von): 06:01

- Giorni della settimana (Wochentage): Seleziona tutti (Alle Wählen)

- A (Bis): 01:59


Se stati di commutazione (Wenn Schaltzustände):

- Contatore (Zähler): EG

- Uscita (Ausgang) Boiler Booster: Spento (Aus)

- Tempo minimo (Mindestzeit): No (Nein)


Se evento (Wenn Ereignis)

- Tipo (Typ): Collegamento E (Und Verknüpfung)


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): UG

- Boiler: Spento (Aus)


### Configurazione: reset del booster del boiler, vista tabellare (breve)

Questa sezione è facoltativa. Se non viene configurata, significa che il pulsante booster non viene mai resettato ed è sempre valido.

In questo esempio il pulsante "Boiler Booster" viene reimpostato su "spento" dopo 300 minuti, cioè 5 ore.

![Esempi di controllo del boiler con azioni se/allora – Figura 18](/img/konfiguration-wenndann-aktionen-beispiel-boilersteuerung/18.png)

Configurazione: Boiler 1 Booster Reset (EG)

Azione se/allora: Boiler EG Booster Reset

Se stati di commutazione (Wenn Schaltzustände):

- Contatore (Zähler): EG

- Uscita (Ausgang) Boiler Booster: Acceso (Ein)

- Tempo minimo (Mindestzeit): 300 minuti


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): EG

- Boiler: Spento (Aus)


Configurazione: Boiler 2 Booster Reset (DG)

Azione se/allora: Boiler DG Booster Reset

Se stati di commutazione (Wenn Schaltzustände):

- Contatore (Zähler): DG

- Uscita (Ausgang) Boiler Booster: Acceso (Ein)

- Tempo minimo (Mindestzeit): 300 minuti


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): DG

- Boiler: Spento (Aus)


Configurazione: Boiler 3 Booster Reset (UG)

Azione se/allora: Boiler UG Booster Reset

Se stati di commutazione (Wenn Schaltzustände):

- Contatore (Zähler): UG

- Uscita (Ausgang) Boiler Booster: Acceso (Ein)

- Tempo minimo (Mindestzeit): 300 minuti


Allora accendi / spegni (Dann ein- / ausschalten)

- Contatore (Zähler): UG

- Boiler: Spento (Aus)
