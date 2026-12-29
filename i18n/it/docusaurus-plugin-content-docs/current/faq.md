---
title: 'Domande frequenti'
slug: '/faq'
description: 'Le domande più frequenti sull''account smart-me, sull''abbonamento e sui contatori.'
sidebar_label: 'Domande frequenti'
---
Le domande che riceviamo più spesso. Se non trovi la tua, il nostro [contatto](/kontakt-schweiz) ti aiuta.

<details id="wo-kann-ich-mein-login-passwort--e-mail-adresse-ändern">
<summary>Dove posso modificare la password di accesso / l'indirizzo e-mail?</summary>

Per modificare la password di accesso, vai su [smart-me.com](https://web.smart-me.com/login/) e accedi con il tuo account utente esistente. Clicca sul tuo nome utente (in alto a destra) e seleziona Impostazioni (Einstellungen). Clicca su Modifica password (Passwort ändern).

Se non ricordi più la password, puoi reimpostarla tramite la funzione Password dimenticata (Passwort vergessen). A tal fine è però necessario che al momento della creazione dell'account sia stato utilizzato un indirizzo e-mail valido.

</details>

<details id="portal-bleibt-auf-dem-ladebildschirm-stehen">
<summary>Il portale resta bloccato sulla schermata di caricamento. Cosa posso fare?</summary>

In Microsoft Edge la causa più frequente è la funzione **Sicurezza avanzata**. Questa limita WebAssembly, di cui il nostro portale ha bisogno per caricarsi. Disattivala solo per il nostro portale; per tutti gli altri siti web la protezione resta attiva:

1.  Apri [portalweb.smart-me.com](https://portalweb.smart-me.com/Login) in Edge.

2.  Clicca sul simbolo del lucchetto a sinistra nella barra degli indirizzi.

3.  Disattiva **Sicurezza avanzata per questo sito web**.

4.  Ricarica la pagina.

A seconda della versione di Edge, le voci hanno nomi leggermente diversi. Se l'impostazione è bloccata, il browser è gestito dalla tua azienda. Chiedi al tuo reparto IT di inserire `portalweb.smart-me.com` come eccezione (criterio `EnhanceSecurityModeBypassListDomains`).

Se ciò non aiuta o se utilizzi un altro browser, svuota la cache del browser e prova il portale in una finestra privata o in un altro browser.

</details>

<details id="wie-kann-ich-mein-abonnement-kündigen">
<summary>Come posso disdire il mio abbonamento?</summary>

Per disdire il tuo abbonamento alle licenze cloud, vai su smart-me.com e accedi.
Clicca poi in alto a destra sul nome utente e seleziona Impostazioni (Einstellungen).
Vai quindi su Pagamento (Bezahlung), Disdici abbonamento (Abo kündigen) e conferma con Sì (Ja).

</details>

<details id="wieso-erscheint-mein-gelöschter-zähler-wieder-in-der-cloud">
<summary>Perché il contatore che ho eliminato ricompare nel cloud?</summary>

Se un contatore viene eliminato nel cloud, vengono eliminati tutti i suoi dati nel cloud. Se dopo l'eliminazione questo contatore invia di nuovo dati al cloud, quest'ultimo crea nuovamente il contatore (con un nuovo ID contatore). I dati di misura passati del contatore sono però eliminati in modo irrecuperabile. Anche le azioni se/allora o le impostazioni nel Billing non si riferiscono al "nuovo" contatore e dovrebbero quindi essere riconfigurate. 

Con i seguenti accorgimenti si può evitare che il contatore invii di nuovo dati al cloud e venga quindi ricreato: 

- Installare il contatore in un altro account, al quale potrà poi inviare i dati. 

- Non alimentare più il contatore. Non appena il contatore viene però alimentato e dispone di nuovo di una connessione Internet, invia nuovamente i dati al cloud. 

- Eliminare la rete WLAN dal contatore (vedi "[È possibile eliminare le informazioni WiFi memorizzate?](/konfiguration/inbetriebnahme/smart-me-geraete#können-die-gespeicherten-wifi-informationen-gelöscht-werden)").  Senza Internet il contatore non può più inviare dati. 

In alternativa puoi anche disattivare il contatore nel cloud. Un contatore disattivato non richiede licenze e puoi riattivarlo in qualsiasi momento e accedere ai suoi dati. 

</details>

<details id="wie-deaktiviere-ich-meinen-zähler">
<summary>Come disattivo il mio contatore?</summary>

Se l'account ha il modello di licenza Basic.

1.  Accedi al portale smart-me 

2.   Seleziona il contatore

3.  Seleziona l'ingranaggio in alto a destra

4.  Impostazioni avanzate (Erweiterte Einstellungen) 

5.  Imposta Contatore attivo (Zähler aktiv) su No (Nein)

6.  Salva (Speichern)

7.  Torna alla panoramica principale o aggiorna il browser

Se l'account ha il modello di licenza Limited o Professional.

1.  Accedi al portale smart-me 

2.  Clicca su Configura (konfigurieren)

3.  Clicca su Configurazione contatori/cartelle (Zähler/Ordner-Konfiguration)

4.  Seleziona il contatore da disattivare

5.  Clicca su Modifica nodo (Knoten editieren) (in alto, sul riquadro verde)

6.  Togli il segno di spunta da Contatore attivo (Zähler aktiv)

7.  Premi su Salva (Speichern).

In alternativa puoi trascinare tutti i contatori in una cartella (ad es. "contatori disattivati") e disattivarli tutti contemporaneamente facendo clic con il tasto destro sulla cartella corrispondente, Azioni di massa (Massenaktionen), Disattiva tutti i contatori (Alle Zähler deaktivieren). 

Nota sui contatori disattivati: un contatore disattivato non costa più alcuna licenza, ma non puoi nemmeno più accedere ai dati passati del contatore finché è disattivato. Inoltre, per il periodo in cui il contatore è disattivato, nel cloud non vengono salvati nuovi dati di misura del contatore.  

</details>

<details id="funktionen-im-portal-nicht-mehr-sichtbar">
<summary>Perché improvvisamente non vedo più alcune funzioni nel portale?</summary>

Se mancano ad esempio la configurazione dei contatori e delle cartelle, le azioni se/allora o le analisi, nella maggior parte dei casi il tuo account ha più contatori che licenze. Non appena anche un solo contatore è privo di licenza, l'intero account torna al livello di abbonamento inferiore. Vedi [Licenze cloud](/planung/cloud-lizenzen).

Ecco come risolvere:

- Verifica se nell'account è comparso un contatore nuovo o sconosciuto. Con i gateway M-Bus ciò può accadere a causa di disturbi sul bus, vedi [Guasti del gateway M-Bus](/stoerungsbehebung/m-bus-gateway-stoerungen).

- Disattiva i contatori che non ti servono più. I contatori disattivati non richiedono alcuna licenza.

- Altrimenti acquista le licenze mancanti.

Quando il numero di licenze è di nuovo corretto, le funzioni ricompaiono automaticamente.

</details>
