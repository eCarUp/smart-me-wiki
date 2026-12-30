---
title: 'Definire le fasce tariffarie'
slug: '/konfiguration/wenndann-aktionen/tarifzeiten-definieren'
description: 'Struttura dell''azione Se per le tariffe virtuali'
sidebar_label: 'Definire le fasce tariffarie'
naechste_schritte: [konfiguration/billing/stromtarife-definieren/index]
---
<Menueweg>Automation → Azioni se-allora</Menueweg>

## Struttura dell'azione Se per le tariffe virtuali

<div className="row">
<div className="col col--6">

Con una condizione supplementare puoi definire da quando questa tariffa deve essere valida. Può trattarsi di un intervallo di tempo (ad es. per ore di punta / ore fuori punta) o di una qualsiasi altra condizione. La condizione deve essere stata definita in precedenza come [azione se/allora](/konfiguration/wenndann-aktionen). Gli esempi più comuni sono descritti qui sotto.

Indicazioni:

- Una volta definite tutte le tariffe, devi obbligatoriamente cliccare su Ricalcola (Neu rechnen). In questo modo tutte le tariffe virtuali vengono calcolate correttamente. Questa operazione può richiedere alcune ore.

</div>
<div className="col col--6">

<Video src="0LTDpKKA3-k" title="Video YouTube, conteggiare l'energia solare nelle ore di punta e fuori punta" />

</div>
</div>

### Interfaccia Se / Allora

![Definire le fasce tariffarie – Figura 2](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/02.png)

## Creare la doppia tariffa passo dopo passo

Consulta sulla scheda tariffaria i rispettivi orari delle ore di punta. Nel nostro esempio la situazione è la seguente:

<div className="row">
<div className="col col--6">

**Orario HT:**

Lun-Ven: dalle 7:00 alle 22:00

Sab: dalle 7:00 alle 13:00

</div>
<div className="col col--6">

**Orario NT:**

Lun-Ven: dalle 22:00 alle 7:00

Sab: dalle 13:00 alle 00:00

Dom: tutto il giorno

</div>
</div>

### Creare l'orario HT

<div className="row">
<div className="col col--6">

Clicca sul "+" per creare un nuovo timing.

Seleziona il collegamento Oppure (Oder)

Funzione OPPURE (ODER):

Se una delle condizioni SE (WENN) è soddisfatta, vale l'orario HT.

In Eventi SE (WENN Ereignisse) clicca sul "+" per creare l'orario HT Lun-Ven.

</div>
<div className="col col--6 bild--mitte">

![Definire le fasce tariffarie – Figura 3](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/03.png)

</div>
</div>

#### Orario HT Lun-Ven

![Data e ora](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/04.png)

<div className="row">
<div className="col col--6">

Seleziona Data e ora (Datum & Uhrzeit)

Definisci gli orari per Lun-Ven

dalle 7:00 alle 22:00

e salva l'impostazione.

</div>
<div className="col col--6 bild--mitte">

![Definire le fasce tariffarie – Figura 5](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/05.png)

</div>
</div>

#### Orario HT sabato

![Data e ora](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/04.png)

<div className="row">
<div className="col col--6">

Sotto gli Eventi SE (WENN Ereignisse) clicca di nuovo su "+" per definire il sabato.

Seleziona Data e ora (Datum & Uhrzeit)

Definisci gli orari per il sabato

dalle 7:00 alle 13:00

e salva l'impostazione.

L'orario HT è ora definito.

</div>
<div className="col col--6 bild--mitte">

![Definire le fasce tariffarie – Figura 6](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/06.png)

![Definire le fasce tariffarie – Figura 8](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/08.png)

![Definire le fasce tariffarie – Figura 9](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/09.png)

</div>
</div>

### Creare l'orario NT

<div className="row">
<div className="col col--6">

Clicca sul "+" per creare un nuovo timing.

Clicca su "+" per registrare un'ulteriore azione per l'orario NT

</div>
<div className="col col--6 bild--mitte">

![Definire le fasce tariffarie – Figura 10](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/10.png)

![Definire le fasce tariffarie – Figura 11](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/11.png)

</div>
</div>

#### Orario NT Lun-Ven

![Data e ora](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/04.png)

<div className="row">
<div className="col col--6">

Seleziona Data e ora (Datum & Uhrzeit)

Definisci l'orario NT per Lun-Ven

In questo caso corrisponde alla fascia dalle 22:00 alle 7:00

Salva l'impostazione.

</div>
<div className="col col--6 bild--mitte">

![Definire le fasce tariffarie – Figura 13](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/13.png)

</div>
</div>

#### Orario NT sabato

![Data e ora](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/04.png)

<div className="row">
<div className="col col--6">

Clicca su "+" per definire il sabato

Seleziona Data e ora (Datum & Uhrzeit)

Il sabato si definisce nel modo seguente:

dalle 13:00 alle 00:00 del giorno

Salva l'impostazione.

</div>
<div className="col col--6 bild--mitte">

![Definire le fasce tariffarie – Figura 14](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/14.png)

![Definire le fasce tariffarie – Figura 16](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/16.png)

</div>
</div>

#### Orario NT domenica

![Data e ora](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/04.png)

<div className="row">
<div className="col col--6">

Clicca su "+" per definire la domenica, che ancora manca

Seleziona Data e ora (Datum & Uhrzeit)

Per applicare le ore fuori punta all'intera giornata di domenica, per la domenica si inserisce dalle 00:00 alle 00:00.

Salva l'impostazione

</div>
<div className="col col--6 bild--mitte">

![Definire le fasce tariffarie – Figura 17](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/17.png)

![Definire le fasce tariffarie – Figura 19](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/19.png)

</div>
</div>

### Assegnare i timing alle tariffe

<div className="row">
<div className="col col--6">

Ora che hai definito le fasce tariffarie rilevanti, torna alla definizione delle tariffe per assegnare i timing alle tariffe.

</div>
<div className="col col--6 bild--mitte">

![Definire le fasce tariffarie – Figura 20](/img/konfiguration-wenndann-aktionen-tarifzeiten-definieren/20.png)

</div>
</div>

## Altri esempi

A seconda del modello tariffario del tuo fornitore di energia, l'azione Se ha un aspetto diverso. Apri la struttura che corrisponde al tuo caso.

<details id="hoch-und-niedertarif-netzstrom-einheitstarif-solar">
<summary>Ore di punta e fuori punta per l'energia di rete e tariffa unica per l'energia solare</summary>

- Energia solare, tariffa unica: definire una tariffa solare senza azione Se

- Energia di rete, ore di punta: definire una tariffa normale con azione Se

    - Esempio. Da lun a ven dalle 7h00 alle 22h00 oppure sab dalle 7h00 alle 13h00 

- Energia di rete, ore fuori punta: definire una tariffa normale senza azione Se


Logica: dapprima viene distribuita l'energia solare disponibile. Se è insufficiente o non è disponibile, viene utilizzata la tariffa normale che soddisfa una condizione. Infine, per l'energia restante viene utilizzata la tariffa senza condizione.

</details>

<details id="hoch-und-niedertarif-netz-und-solarstrom">
<summary>Ore di punta e fuori punta per l'energia di rete e l'energia solare</summary>

- Energia solare, ore di punta: definire una tariffa solare con azione Se

    - Esempio: da lun a ven dalle 7h00 alle 22h00 oppure sab dalle 7h00 alle 13h00 

- Energia solare, ore fuori punta: definire una tariffa solare con azione Se

    - Esempio: da lun a ven dalle 22h00 alle 7h00 oppure sab dalle 13h00 alle 7h00 oppure dom dalle 0h00 alle 0h00

- Energia di rete, ore di punta: definire una tariffa normale con azione Se

    - Utilizzare la stessa azione Se impiegata per l'energia solare nelle ore di punta 

- Energia di rete, ore fuori punta: definire una tariffa normale con azione Se

    - Utilizzare la stessa azione Se impiegata per l'energia solare nelle ore fuori punta 


Logica: dapprima viene utilizzata l'energia solare disponibile con la condizione valida. Se è insufficiente o non è disponibile, viene utilizzata la tariffa normale con la condizione valida. In questo caso d'uso è importante che tutte le 24h/giorno siano coperte da una condizione Se.

</details>

<details id="sommer-winter-netzstrom-einheitstarif-solar">
<summary>Estate e inverno con ore di punta e fuori punta per l'energia di rete e tariffa unica per l'energia solare</summary>

- Energia solare, tariffa unica: definire una tariffa solare senza azione Se

- Energia di rete, ore di punta estate: definire una tariffa normale con azione Se

    - Esempio: intervallo di tempo Ogni giorno (Jeden Tag): da lun a dom dalle 7h00 alle 22h00 e intervallo di tempo Ogni anno (Jedes Jahr) dal 1 / 04 / 00:00 al 1 / 10 / 00:00.

- Energia di rete, ore fuori punta estate: definire una tariffa normale con azione Se

    - Esempio: intervallo di tempo Ogni giorno (Jeden Tag): da lun a dom dalle 22h00 alle 07h00 e intervallo di tempo Ogni anno (Jedes Jahr) dal 1 / 04 / 00:00 al 1 / 10 / 00:00.

- Energia di rete, ore di punta inverno: definire una tariffa normale con azione Se

    - Esempio: intervallo di tempo Ogni giorno (Jeden Tag): da lun a dom dalle 7h00 alle 22h00 e intervallo di tempo Ogni anno (Jedes Jahr) dal 1 / 10 / 00:00 al 1 / 4 / 00:00.

- Energia di rete, ore fuori punta inverno: definire una tariffa normale con azione Se

    - Esempio: intervallo di tempo Ogni giorno (Jeden Tag): da lun a dom dalle 22h00 alle 07h00 e intervallo di tempo Ogni anno (Jedes Jahr) dal 1 / 10 / 00:00 al 1 / 4 / 00:00.


Logica: dapprima viene utilizzata l'energia solare disponibile. Se è insufficiente o non è disponibile, viene utilizzata la tariffa normale con la condizione valida. In questo caso d'uso è importante che tutte le 24h/giorno siano coperte da una condizione Se.

</details>

<details id="sommer-winter-mit-mittagsniedertarif-im-winter">
<summary>Estate e inverno con ore di punta e fuori punta per l'energia di rete e tariffa unica per l'energia solare e ore fuori punta a mezzogiorno solo in estate (ad es. EWS/EBS)</summary>

Esempio

- Energia di rete ed energia solare, ore fuori punta inverno 

    - Esempio: inverno NT dalle 22h00 alle 07h00 tra il 1.10 e il 1.4.

    - Azione se/allora con collegamento E (UND)

        - Intervallo di tempo Ogni giorno (Jeden Tag): da lun a dom dalle 22h00 alle 07h00 

        - Intervallo di tempo Ogni anno (Jedes Jahr) dal 1 / 10 / 00:00 al 1 / 04 / 00:00.

- Energia di rete ed energia solare, ore di punta inverno 

    - Esempio: inverno HT dalle 07h00 alle 22h00 tra il 1.10 e il 1.4.

    - Azione se/allora con collegamento E (UND)

        - Intervallo di tempo Ogni giorno (Jeden Tag): da lun a dom dalle 7h00 alle 22h00 

        - Intervallo di tempo Ogni anno (Jedes Jahr) dal 1 / 10 / 00:00 al 1 / 04 / 00:00.

- Energia di rete ed energia solare, ore fuori punta estate

    - Esempio: estate NT dalle 00h00 alle 06h00 e dalle 12h00 alle 15h00 tra il 1.4 e il 1.10

    - Azione se/allora con collegamento E (UND)

        - Intervallo di tempo Ogni giorno (Jeden Tag): da lun a dom dalle 12h00 alle 06h00 

        - Intervallo di tempo Ogni giorno (Jeden Tag): da lun a dom dalle 00h00 alle 15h00 

        - Intervallo di tempo Ogni anno (Jedes Jahr) dal 1 / 4 / 00:00 al 1 / 10 / 00:00.

- Energia di rete ed energia solare, ore di punta estate 

    - Esempio: estate HT dalle 06h00 alle 12h00 e dalle 15h00 alle 00h00 tra il 1.4 e il 1.10

    - Azione se/allora con collegamento E (UND)

        - Intervallo di tempo Ogni giorno (Jeden Tag): da lun a dom dalle 06h00 alle 00h00 

        - Intervallo di tempo Ogni giorno (Jeden Tag): da lun a dom dalle 15h00 alle 12h00 

        - Intervallo di tempo Ogni anno (Jedes Jahr) dal 1 / 4 / 00:00 al 1 / 10 / 00:00.


Logica: dapprima viene utilizzata l'energia solare disponibile. Se è insufficiente o non è disponibile, viene utilizzata la tariffa normale con la condizione valida. In questo caso d'uso è importante che tutte le 24h/giorno siano coperte da una condizione Se.

</details>

<details id="sommer-winter-tagsueber-wechselnd-energie-uri">
<summary>Estate e inverno con ore di punta e fuori punta per l'energia di rete e l'energia solare, di giorno ore fuori punta in estate e ore di punta in inverno (ad es. Energie Uri dal 1.10.2025)</summary>

Descrizione: qui occorre procedere in due fasi. 1x con se/allora e 1x con i periodi nelle tariffe virtuali

In primo luogo occorre definire le azioni Se.

- Energia di rete ed energia solare, estate NT

    - Esempio: estate NT da lun a ven dalle 06h00 alle 22h00 da lun a ven e sab e dom sempre

    - Nome: Uri estate NT

    - Azione se/allora con collegamento OPPURE (ODER)

        - Intervallo di tempo da lun a ven: dalle 6h00 alle 22h00 

        - Intervallo di tempo sab e dom: dalle 00h00 alle 00h00




- Energia di rete ed energia solare, estate HT

    - Esempio: estate HT da lun a ven dalle 22h00 alle 06h00

    - Nome: Uri estate HT

    - Azione se/allora

        - Intervallo di tempo da lun a ven: dalle 22h00 alle 06h00 




- Energia di rete ed energia solare, inverno NT

    - Esempio: inverno NT da lun a ven dalle 22h00 alle 06h00 da lun a ven e sab e dom sempre

    - Nome: Uri inverno NT

    - Azione se/allora con collegamento OPPURE (ODER)

        - Intervallo di tempo da lun a ven: dalle 22h00 alle 06h00 

        - Intervallo di tempo sab e dom: dalle 00h00 alle 00h00




- Energia di rete ed energia solare, inverno HT

    - Esempio: inverno HT da lun a ven dalle 06h00 alle 22h00

    - Nome: Uri inverno HT

    - Azione se/allora con collegamento OPPURE (ODER)

        - Intervallo di tempo da lun a ven: dalle 06h00 alle 22h00 


Poi occorre definire i prezzi per ogni periodo di tempo.

In questo caso i periodi, ossia la durata, devono essere registrati. Con questo modello tariffario è necessaria una combinazione di se/allora e periodo.

- Nome: Uri estate HT rete

    - Tipo: Tariffa di rete (Netztarif)

    - Durata (Dauer): dal 1.4.2026 al 30.9.2026

    - Condizione supplementare (Zusätzliche Bedingung): Uri estate HT

- Nome: Uri estate HT solare


- Tipo: Tariffa solare incl. vRCP (Solartarif inkl. vZEV) 

- Durata (Dauer): dal 1.4.2026 al 30.9.2026

- Condizione supplementare (Zusätzliche Bedingung): Uri estate HT


- Nome: Uri estate NT rete

    - Tipo: Tariffa di rete (Netztarif)

    - Durata (Dauer): dal 1.4.2026 al 30.9.2026

    - Condizione supplementare (Zusätzliche Bedingung): Uri estate NT

- Nome: Uri estate NT solare

    - Tipo: Tariffa solare incl. vRCP (bilancio/produzioni) (Solartarif inkl. vZEV (Bilanz/Produktionen))

    - Durata (Dauer): dal 1.4.2026 al 30.9.2026

    - Condizione supplementare (Zusätzliche Bedingung): Uri estate NT

- Nome: Uri inverno HT rete

    - Tipo: Tariffa di rete (Netztarif)

    - Durata (Dauer): dal 1.10.2025 al 31.3.2026

    - Condizione supplementare (Zusätzliche Bedingung): Uri inverno HT 

- Nome: Uri inverno HT solare

    - Tipo: Tariffa solare incl. vRCP (bilancio/produzioni) (Solartarif inkl. vZEV (Bilanz/Produktionen))

    - Durata (Dauer): dal 1.10.2025 al 31.3.2026

    - Condizione supplementare (Zusätzliche Bedingung): Uri inverno HT

- Nome: Uri inverno NT rete

    - Tipo: Tariffa di rete (Netztarif)

    - Durata (Dauer): dal 1.10.2025 al 31.3.2026

    - Condizione supplementare (Zusätzliche Bedingung): Uri inverno NT

- Nome: Uri inverno NT solare

    - Tipo: Tariffa solare incl. vRCP (bilancio/produzioni) (Solartarif inkl. vZEV (Bilanz/Produktionen))

    - Durata (Dauer): dal 1.10.2025 al 31.3.2026

    - Condizione supplementare (Zusätzliche Bedingung): Uri inverno NT 


<Embed src="https://drive.google.com/file/d/1qFuisQkiLisSbWTh8Avhrf7gIXOfxjjn/preview" aspect="1.350" title="Drive, Wiki Tarife Enerige Uri Tarife 2026.mp4" />

Wiki Tarife Enerige Uri Tarife 2026.mp4

</details>
