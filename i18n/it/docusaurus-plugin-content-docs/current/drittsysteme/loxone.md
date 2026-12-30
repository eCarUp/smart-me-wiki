---
title: 'Loxone'
slug: '/drittsysteme/loxone'
description: 'Utilizzare i contatori smart-me in Loxone'
sidebar_label: 'Loxone'
---
## Utilizzare i contatori smart-me in Loxone

## Integrazione tramite Modbus

Il template offre la possibilità di leggere i dati del contatore direttamente dal contatore.

- Requisito: [Modbus TCP](/schnittstellen/modbus-tcp) deve essere attivato sul contatore. L'IP o il nome DNS del contatore deve essere inserito nel template.

- [Loxone Library](https://library.loxone.com/vendor/smart-me-1505)


![Loxone – Figura 1](/img/drittsysteme-loxone/01.jpg)

## Integrazione tramite API - Basic Auth (obsoleta)

Il template offre la possibilità di leggere i dati dei contatori dal nostro cloud e di comandare le uscite digitali.

Nota: Basic Auth verrà disattivata per soddisfare i crescenti requisiti di sicurezza.

**Soluzione alternativa:** il template con Basic Auth (fino alla v.1.0.2) può ancora essere utilizzato se al posto della password inserisci una API Key. I passaggi necessari sono riportati alla fine di questa sezione.

- [Loxone Library](https://library.loxone.com/vendor/smart-me-1505)

- [Documentazione API](/schnittstellen/api)


Nel template, il nome utente e la password dell'account devono trovarsi prima dell'URL della chiamata API. A seconda dei casi, il nome utente deve essere impostato da smart-me.

Ecco come convertire un'installazione esistente a una API Key senza cambiare il template:

1. Crea una API Key come descritto in [Creare una API Key nel portale smart-me](#1-im-smart-me-portal-einen-api-key-erstellen).
2. Nell'URL sostituisci la password con la API Key. Il nome utente rimane invariato: `https://Benutzername:API-Key@smart-me.com`. Se il nome utente è un indirizzo e-mail, scrivi la @ in esso contenuta come `%40`.

Maggiori informazioni: [Utilizzare la API Key con Basic Auth](/schnittstellen/api#api-key-mit-basic-auth-verwenden)

## Integrazione tramite API - API Key (consigliata)

Il template offre la possibilità di leggere i dati dei contatori dal nostro cloud e di comandare le uscite digitali.

Nota: Loxone non offre un modo più semplice per trasmettere la API Key nell'header HTTP. La procedura descritta di seguito è stata elaborata insieme a Loxone. Le API Key sono state introdotte per soddisfare i crescenti requisiti di sicurezza.

dalla versione 1.0.3

- [Loxone Library](https://library.loxone.com/vendor/smart-me-1505)

- [Documentazione API](/schnittstellen/api)


### 1. Creare una API Key nel portale smart-me.


Login nel portale smart-me --> Menu Integrazioni (Schnittstellen) --> API  --> In alto, nel banner arancione, fare clic sul "Link" -->  "Crea nuovo" ("Neu erstellen").

- Assegnare un nome alla API Key, ad es. Loxone, 
- Impostare la data di scadenza
- Impostare le autorizzazioni. Per Loxone è sufficiente "device.readswitch" (se il browser traduce automaticamente in tedesco, utilizzare "Gerät.LesenSchalten") 
- Creare
- Copiare la API Key.  Attenzione: in seguito la Key non può più essere recuperata.
- La API Key servirà più avanti.


In generale: ulteriori informazioni sulle autorizzazioni: [API](/schnittstellen/api) 

![Loxone – Figura 2](/img/drittsysteme-loxone/02.png)

![Loxone – Figura 3](/img/drittsysteme-loxone/03.png)

### 2\. Recuperare il DeviceID del contatore smart-me

Se l'account è Professional, il DeviceID può essere recuperato molto facilmente 

1.  Menu **Sistema → Stato (System → Status)**
2.  Cercare i dispositivi
3.  L'ID del dispositivo verrà utilizzato più avanti. Ad es. 61c71d00-3d40-4963-745b2-7c6b0c512gf3

Se l'account non dispone di una licenza, il DeviceID deve essere recuperato tramite l'API.
1.  Premere il tasto Windows e digitare "cmd".
2\. Aprire il prompt dei comandi
3\. Copiare il seguente comando nel prompt. 

**Attenzione:** adattare la ApiKey.  

curl -X "GET" "https://api.smart-me.com/Devices" -H "accept: \*/\*" -H "Authorization: ApiKey n9CUnYCGmTOQZCCX1iHRqrF5Erzx9pUu" 

4\. Nella risposta cercare il nome del contatore e copiare l'Id.

![Loxone – Figura 4](/img/drittsysteme-loxone/04.png)

### 3\. Configurare l'uscita virtuale in Loxone

- Scaricare il template dalla Loxone Library (VO\_XXXX). (Vedi link più sopra)
- Nell'albero di Loxone / Periferia fare clic su Uscite virtuali (Virtuelle Ausgänge)
- In alto nel menu di Loxone, sotto "Dispositivi predefiniti" ("Vordefinierte Geräte"), caricare la smart-me Request.
- Compare una nuova uscita virtuale; fare clic sul comando "Meter".
- Nel campo "Comando per ON" ("Befehl bei EIN") &lt;meter.id\> deve essere sostituito con l'ID del dispositivo.
- Nel campo "Header HTTP per ON" ("HTTP header bei EIN") &lt;apikey> deve essere sostituito con la API Key. Nota: la API Key può essere la stessa per ogni contatore dello stesso account.

![Loxone – Figura 5](/img/drittsysteme-loxone/05.png)

![Loxone – Figura 6](/img/drittsysteme-loxone/06.png)

- Nel campo "Salva risposta HTTP" ("HTTP-Antwort speichern") il testo smartmeapi.html deve essere adattato.
- Il nome deve essere univoco per ogni uscita (cioè per ogni contatore). 
    - ad es. bilanz.html per il contatore di bilancio user/common/bilanz.html 

![Loxone – Figura 7](/img/drittsysteme-loxone/07.png)

### 4\. Configurare l'ingresso virtuale in Loxone

- Seleziona le proprietà del Loxone Mini Server. Lì trovi il nome host o l'indirizzo IP del Miniserver. Questo dato è necessario per il resto della configurazione.

![Loxone – Figura 8](/img/drittsysteme-loxone/08.png)

- Scaricare il template dalla Loxone Library (VI\_XXXX).
- Sotto "Dispositivi HTTP predefiniti" ("Vordefinierte HTTP-Geräte") caricare lo smart-me meter.
- Compare un nuovo ingresso virtuale
- Fare clic sull'ingresso "smart-me meter".
- Nel campo "URL" devono essere adattati i seguenti campi.
    - Credenziali di accesso del Loxone Miniserver
    - Nome host o IP del Loxone Mini Server
    - Nome del file HTML impostato. Per lo stesso comando è necessario lo stesso nome indicato sopra. Ad es. bilanz.html. 

- Esempio di un comando:

    [https://admin:sicheres\_admin\_passwort@127.0.0.1/bilanz.html](https://admin:sicheres_admin_passwort@127.0.0.1/bilanz.html)

- [https://admin:sicheres\_admin\_passwort@MSC29Z/bilanz.html](https://admin:sicheres_admin_passwort@127.0.0.1/bilanz.html) 

![Loxone – Figura 9](/img/drittsysteme-loxone/09.png)

### 5\. Collegare il generatore di impulsi all'uscita virtuale

Se non si utilizza l'Example Meter, il "Comando uscita virtuale" ("Virtuelle Ausgang Befehl") deve essere attivato mediante un generatore di impulsi.

![Loxone – Figura 10](/img/drittsysteme-loxone/10.png)

![Loxone – Figura 11](/img/drittsysteme-loxone/11.png)

![Loxone – Figura 12](/img/drittsysteme-loxone/12.png)

## Utilizzare i contatori Loxone in smart-me

Il modulo offre la possibilità di inviare i dati dei contatori al nostro cloud.

- [Loxone Library (da Loxone a smart-me)](https://library.loxone.com/detail/smart-me-cloud-1764/overview)

Importante: questo modulo non è sviluppato da smart-me. Non offriamo alcun supporto al riguardo. Le conoscenze necessarie per utilizzare questo modulo devono essere acquisite autonomamente; dal nostro punto di vista è destinato a utenti Loxone esperti.

Queste istruzioni offrono solo una breve panoramica su come creare un punto di misura, operazione che non avviene tramite il modulo Loxone.

1.  Creare una API Key nel portale smart-me con i claim: device.readwrite e user.readwrite (è necessaria una sola Key per account, non una per ogni contatore)

2.  Eseguire la seguente chiamata (modificare prima i campi (ApiKey & Name))
    Con Power-Shell:
    curl -i -X 'POST' 'https://api.smart-me.com/Devices' -H 'accept: text/plain' -H 'Authorization: ApiKey &lt;apikey>' -H 'Content-Type: application/json-patch+json' -d '&#123;"activePower": 0, "counterReading": 0, "counterReadingExport": 0, "valueDate": "2025-07-08T08:15:55.026Z", "name": "Loxone Beispiel", "deviceEnergyType": 1&#125;'

    Con Windows CMD (DOS):
    curl -i -X POST "https://api.smart-me.com/Devices" -H "accept: text/plain" -H "Authorization: ApiKey &lt;apikey> " -H "Content-Type: application/json" -d "&#123;\\"activePower\\": 0, \\"counterReading\\": 0, \\"counterReadingExport\\": 0, \\"valueDate\\": \\"2025-12-05T00:00:00.000Z\\", \\"name\\": \\"Loxone Beispiel\\", \\"deviceEnergyType\\": 1&#125;"

3.  Prendere l'UUID del contatore dalla risposta.
    Alternativa 1: recuperare l'UUID nel portale sotto **Sistema → Stato (System → Status)**
    Alternativa 2: utilizzare [https://api.smart-me.com/Devices](https://api.smart-me.com/Devices) GET per ottenere tutti gli ID.

4.  Questi dati devono essere inseriti nella Loxone Library.

In sintesi, in questo modo è stato creato tramite l'API un contatore che può poi essere utilizzato in Loxone.
