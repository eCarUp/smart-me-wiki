---
title: 'Internet Connection'
slug: '/planung/internetverbindung'
description: 'The smart-me system and its hardware require a direct internet connection to the cloud.'
sidebar_label: 'Internet Connection'
symbol: 'wlan'
---
The smart-me system and its hardware require a direct internet connection to the cloud. You therefore need to provide a local 2.4GHz WLAN with an internet connection. 5GHz is not supported because of its short range.


Internet access can be provided as follows:

- Wired provider service from Swisscom, Sunrise or another local internet provider and a 2.4GHz WLAN router, usually supplied by the provider.

- Set up internet access via a mobile SIM card and a 2.4GHz WLAN router. 


The devices in a property do not all have to be on the same WLAN: [Do all devices in a property have to be on the same WLAN?](/konfiguration/inbetriebnahme/smart-me-geraete#muessen-alle-geraete-im-selben-wlan-sein)

Fallback levels

- Provide several access points with the same SSID and password. All smart-me products automatically select an access point with an internet connection.

- Store several WiFi networks on the smart-me device: [Can I use my device with several WiFi networks?](/konfiguration/inbetriebnahme/smart-me-geraete#kann-ich-mein-gerät-mit-mehreren-wifi-netzwerken-nutzen)


<div className="bild--voll">

![Internet connection – Figure 1](/img/planung-internetverbindung/01_EN.png)

</div>

## Mobile data providers (LTE)

The data plans: [Digital Republic - Mobile internet for your devices](https://digitalrepublic.ch/)

[![Internet connection – Figure 2](/img/planung-internetverbindung/02.png)](https://digitalrepublic.ch/)

## Hardware requirements

Main points\*:

- Standard: 802.11 b / g / n 

- WiFi frequency: 2.4 GHz


\* Further details can be found in the technical data of the respective [products](/produkte).

Specifications as required:

- Number of clients supported in parallel.


Clients:
The supported clients define how many devices can communicate with the access point or router in parallel. The number must suit your installation. There are cost-effective access points that support 200+ clients.
The number can be found in the data sheet of the devices, usually under "Max. Clients" or "Concurred Clients".

## Possible hardware components

### Router

The router is the source that is connected to the internet/provider and converts this connection into
LAN (RJ-45) or Wifi 2.4 Ghz / 5 GHz.

### Access points

Access points convert a signal passed on from the router via LAN (RJ-45) into a 2.4 GHz / 5GHz WLAN.

### Repeaters

Repeaters amplify an existing WLAN signal to extend the coverage area.


### Mobile LTE router with 2.4GHz WLAN

Teltonika RUT241 (max. 50 clients)

An external SIM card slot and signal strength LEDs make commissioning easy. The router's 4G module offers LTE Cat 4 speeds of up to 300 Mbps. Alternatively, the device can also be used as a DSL router or WLAN client and has a fallback function for automatically switching to LTE or WLAN if the DSL connection fails.  

Teltonika RUT241 (max. 50 clients)

Possible supplier: [Teltonika RUT241 - digitec](https://www.digitec.ch/de/search?q=Rut+241)



Teltonika RUT951 (max. 100 clients)

Possible supplier: [Teltonika RUT951 - digitec](https://www.digitec.ch/de/search?q=RUT951&take=6)

### WLAN access point 2.4GHz

Ubiquiti U6-Lite

The UniFi 6 Lite is a 2x2 Wi-Fi 6 access point that offers an aggregate radio rate of up to 1.5 Gbit/s with 5 GHz (MU-MIMO and OFDMA) and 2.4 GHz radios (MIMO).

Possible supplier: [Ubiquiti | UniFi | U6-Lite - Digitec](https://www.digitec.ch/de/s1/product/ubiquiti-u6-lite-1200-mbits-300-mbits-access-point-14489581?supplier=406802)

### DIN rail WLAN access point 2.4Ghz

**WLAN access point 3xUAE/USB ACR WLAN – Rutenbeck**

WLAN access point 3xUAE/USB ACR WLAN 22610408
- Max. transmission rate 150Mbit/s
- Frequency band 2.4 GHz
- Managed
- Radio protocol IEEE 802.11 b/g/n
- Encryption WPA2
- Ethernet
- Number of 10/100 Mbps LAN ports 2
- VPN security
- Connection for external antenna
- Bridge function, repeater function
- Power over Ethernet
- Width 72mm, height 90mm, depth 65mm
- Protection rating (IP) IP21
- Suitable for DIN rail mounting
- WLAN access point for DIN rail installation 

### WLAN requirements

[Commissioning](/konfiguration/inbetriebnahme)
