---
title: 'Connessione Internet'
slug: '/planung/internetverbindung'
description: 'Il sistema smart-me e il relativo hardware necessitano di una connessione Internet diretta al cloud.'
sidebar_label: 'Connessione Internet'
symbol: 'wlan'
---
Il sistema smart-me e il relativo hardware necessitano di una connessione Internet diretta al cloud. In loco devi quindi mettere a disposizione una rete WLAN a 2.4GHz con connessione Internet. La banda a 5GHz non è supportata a causa della portata ridotta.


L'accesso a Internet può essere realizzato nel modo seguente:

- Offerta di un provider via cavo di Swisscom, Sunrise o di un altro fornitore Internet locale e router WLAN a 2.4GHz, solitamente fornito dal provider.

- Creare una connessione Internet tramite scheda SIM di rete mobile e router WLAN a 2.4GHz. 


I dispositivi di un immobile non devono trovarsi tutti nella stessa WLAN: [Tutti i dispositivi di un immobile devono trovarsi nella stessa WLAN?](/konfiguration/inbetriebnahme/smart-me-geraete#muessen-alle-geraete-im-selben-wlan-sein)

Livelli di ridondanza

- Mettere a disposizione più access point con lo stesso SSID e la stessa password. Tutti i prodotti smart-me selezionano automaticamente un access point con connessione Internet.

- Memorizzare più reti WiFi sul dispositivo smart-me: [Posso utilizzare il mio dispositivo con più reti WiFi?](/konfiguration/inbetriebnahme/smart-me-geraete#kann-ich-mein-gerät-mit-mehreren-wifi-netzwerken-nutzen)


<div className="bild--voll">

![Connessione Internet – Figura 1](/img/planung-internetverbindung/01_IT.png)

</div>

## Fornitori di dati di rete mobile (LTE)

Gli abbonamenti dati: [Digital Republic - Internet mobile per i tuoi dispositivi](https://digitalrepublic.ch/)

[![Connessione Internet – Figura 2](/img/planung-internetverbindung/02.png)](https://digitalrepublic.ch/)

## Requisiti hardware

Punti principali\*:

- Standard: 802.11 b / g / n 

- Frequenza WiFi: 2.4 GHz


\* ulteriori dettagli sono disponibili nei dati tecnici dei rispettivi [prodotti](/produkte).

Specifiche in base alle esigenze:

- Numero di client supportati in parallelo.


Client:
I client supportati definiscono quanti dispositivi possono comunicare in parallelo con l'access point o il router. Il numero deve essere adeguato alla tua installazione. Esistono access point economici che supportano oltre 200 client.
Il numero è indicato nella scheda tecnica dei dispositivi, solitamente alla voce "Max. Clients" o "Concurred Clients".

## Possibili componenti hardware

### Router

Il router è la sorgente collegata a Internet/al provider e converte la connessione in
LAN (RJ-45) o Wifi 2.4 Ghz / 5 GHz.

### Access point

Gli access point convertono in una WLAN 2.4 GHz / 5GHz un segnale del router trasmesso tramite LAN (RJ-45).

### Repeater

I repeater amplificano un segnale WLAN esistente per estenderne la copertura.


### Router LTE di rete mobile con WLAN a 2.4GHz

Teltonika RUT241 (max. 50 client)

Uno slot esterno per schede SIM e i LED di intensità del segnale consentono una messa in servizio semplice. Il modulo 4G del router offre velocità LTE Cat 4 fino a 300 Mbps. In alternativa, il dispositivo può essere utilizzato anche come router DSL o client WLAN e dispone di una funzione di fallback per la commutazione automatica su LTE o WLAN in caso di interruzione della connessione DSL.  

Teltonika RUT241 (max. 50 client)

Possibile fonte di acquisto: [Teltonika RUT241 - digitec](https://www.digitec.ch/de/search?q=Rut+241)



Teltonika RUT951 (max. 100 client)

Possibile fonte di acquisto: [Teltonika RUT951 - digitec](https://www.digitec.ch/de/search?q=RUT951&take=6)

### Access point W-LAN 2.4GHz

Ubiquiti U6-Lite

L'UniFi 6 Lite è un access point Wi-Fi 6 2x2 che, con moduli radio a 5 GHz (MU-MIMO e OFDMA) e a 2,4 GHz (MIMO), offre una velocità radio aggregata fino a 1,5 Gbit/s.

Possibile fonte di acquisto: [Ubiquiti | UniFi | U6-Lite - Digitec](https://www.digitec.ch/de/s1/product/ubiquiti-u6-lite-1200-mbits-300-mbits-access-point-14489581?supplier=406802)

### Access point WLAN 2.4Ghz per guida DIN

**Access point WLAN 3xUAE/USB ACR WLAN – Rutenbeck**

Access point WLAN 3xUAE/USB ACR WLAN 22610408
- Velocità di trasmissione max. 150Mbit/s
- Banda di frequenza 2,4 GHz
- Managed
- Protocollo radio IEEE 802.11 b/g/n
- Crittografia WPA2
- Ethernet
- Numero di porte LAN 10/100 Mbps: 2
- Sicurezza VPN
- Connettore per antenna esterna
- Funzione bridge, funzione repeater
- Power over Ethernet
- Larghezza 72mm, altezza 90mm, profondità 65mm
- Grado di protezione (IP) IP21
- Adatto al montaggio su guida DIN
- Access point WLAN per montaggio su guida DIN (REG) 

### Requisiti WLAN

[Messa in servizio](/konfiguration/inbetriebnahme)
