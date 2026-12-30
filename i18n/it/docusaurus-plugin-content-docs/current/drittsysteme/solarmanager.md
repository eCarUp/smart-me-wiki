---
title: 'Solar Manager'
slug: '/drittsysteme/solarmanager'
description: 'I dispositivi smart-me possono essere integrati in Solar Manager direttamente tramite il cloud.'
sidebar_label: 'SolarManager'
---
I dispositivi smart-me possono essere integrati in Solar Manager direttamente tramite il cloud. È possibile importare anche i [contatori virtuali](/konfiguration/virtuelle-zaehler).

## Comandare i Pico tramite il gruppo di gestione del carico

Da agosto 2026 SolarManager non comanda più i Pico tramite il numero di serie, ma tramite l'ID del gruppo di gestione del carico Level 1.

In questo breve video Le mostro passo per passo come funziona, affinché possa effettuare correttamente le impostazioni sul lato smart-me.

Ottimo a sapersi: con l'aggiornamento è quindi possibile la ricarica monofase con 6 A (ca. 1,4 kW), ideale per eccedenze fotovoltaiche ridotte. Le indicazioni per la configurazione sono disponibili nella documentazione di Solarmanager.

Se SolarManager comanda i Suoi Pico, disattivi la [gestione del carico multilivello](/konfiguration/multilevel-lastmanagement) in smart-me. Altrimenti due sistemi regolano contemporaneamente.

<Embed src="https://drive.google.com/file/d/1Oc3uuTCMusCJMHL7hjlJzFbkoFONHpm4/preview" aspect="1.350" title="Drive, solarmanager_update_2026.mp4" />

solarmanager\_update\_2026.mp4

In Solar Manager esistono diverse opzioni per utilizzare il contatore smart-me e le stazioni di ricarica Pico:

- Come Smart Meter o contatore di bilancio direttamente a valle del contatore dell'azienda elettrica

- Come misurazione del consumo di apparecchi quali stazioni di ricarica, pompe di calore ecc.

- Come misurazione della produzione fotovoltaica

- Come interruttore, per utilizzare il contatto a relè del contatore.

- Come fornitore di dati per la gestione del carico della mobilità elettrica

Destinatari: case unifamiliari e plurifamiliari

<Video src="D3Mh-cAyHvw" title="Video YouTube, demo dell'integrazione dei contatori smart-me in Solar Manager" />

## Integrazione in generale

Per l'integrazione sono necessari i dati di accesso al cloud (nome utente e password) e il numero di serie del contatore. Il numero di serie è visibile direttamente nel portale smart-me e sui dispositivi stessi. Per il numero di serie utilizzare solo le cifre prima del trattino!

![Solar Manager – Figura 1](/img/drittsysteme-solarmanager/01.png)

### Esempio:

Numero di serie nel portale web: 07907952

Numero di serie sul contatore: 07907952-123 (omettere -123)

## Contatore smart-me come Smart Meter

In Solar Manager è possibile aggiungere uno Smart Meter, che può essere montato in due modi:

- Direttamente a valle del contatore dell'azienda elettrica (contatore di bilancio), dove produzione (-) e consumo (+) vengono misurati direttamente

- Sola misurazione del consumo, la produzione viene rilevata separatamente

Per la configurazione si aggiunge uno Smart Meter e si seleziona smart-me Cloud. Lo Smart Meter viene collegato con i dati di accesso e il numero di serie a 8 cifre.

- Luogo di installazione: secondo la descrizione precedente

- Invertire la misurazione: se il contatore fosse montato invertito, qui si potrebbe cambiare il segno.

![Solar Manager – Figura 2](/img/drittsysteme-solarmanager/02.png)

## Utilizzare il relè smart-me

Il [contatore trifase Telstar](/produkte/telstar-80a) dispone di due uscite di contatto a potenziale zero per il comando di apparecchi esterni, una delle quali con relè da 8A integrato. In Solar Manager è possibile commutarlo. Per ogni relè viene registrato e parametrizzato un «interruttore». Gli interruttori devono essere definiti in precedenza come uscite digitali nel portale smart-me (vedi [Ingressi e uscite](/schnittstellen/ein-und-ausgaenge))

Per la configurazione si aggiunge un nuovo «interruttore» alla voce Dispositivi e si seleziona «Relè sul contatore trifase smart-me». Il contatore viene collegato con i dati di accesso e il numero di serie a 8 cifre.

### Parametri

Potenza di inserimento (W):

Quale potenza deve essere disponibile come eccedenza affinché avvenga la commutazione.

Ritardo di inserimento (min):

Per quanto tempo deve essere presente la potenza definita prima che avvenga la commutazione.

Ritardo di disinserimento (min):

Quanto tempo si deve attendere prima del disinserimento dopo che la potenza è scesa sotto il valore definito (ad es. per compensare il passaggio di una nuvola)

Durata minima di funzionamento (min):

Per quanto tempo deve funzionare come minimo l'apparecchio. Utile per pompe di calore con compressori ecc.

![Solar Manager – Figura 3](/img/drittsysteme-solarmanager/03.png)

![Solar Manager – Figura 4](/img/drittsysteme-solarmanager/04.png)

## Contatto:

<Kacheln min="20rem">
<Kachel titel="Solar Manager AG">

Schlyffistäg 36, CH-5630 Muri

[https://www.solarmanager.ch/](https://www.solarmanager.ch/) · [info@solarmanager.ch](mailto:info@solarmanager.ch) · +41 56 512 92 08

</Kachel>
</Kacheln>

## FAQ

<details id="stromfreigabe-pico-ladestation-funktioniert-nicht-ab-4200w">
<summary>L'abilitazione della corrente della stazione di ricarica Pico non funziona a partire da 4200W</summary>

La stazione di ricarica Pico viene fornita di serie con una corrente minima di 8A, per supportare tutti i tipi di veicolo possibili subito dopo l'installazione.

Nell'interazione con Solarmanager, quest'ultimo presuppone però di serie una corrente minima di 6A per comandare la Pico.

Selezioni il caso che corrisponde al Suo veicolo, per supportare senza errori la configurazione desiderata:

Caso A: ha un veicolo in grado di gestire una corrente di avvio di 6A

- Imposti la corrente minima sull'hardware Pico a 6A.

![Solar Manager – Figura 5](/img/drittsysteme-solarmanager/05.png)

Caso B: ha un veicolo che notoriamente non è in grado di gestire una corrente di avvio di 6A (ad es. Renault Zoe)

- Imposti in Solarmanager, nella selezione del veicolo, l'opzione "Renault Zoe 9A"

</details>
