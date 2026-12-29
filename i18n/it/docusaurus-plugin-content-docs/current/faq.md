---
title: 'Domande frequenti'
slug: '/faq'
description: 'Le domande più frequenti sull''account smart-me, sull''abbonamento e sui contatori.'
sidebar_label: 'Domande frequenti'
---
Le domande che ci arrivano più spesso. Se non trovi la tua, il nostro [Contatto](/kontakt-schweiz) ti aiuterà.

<details id="wo-kann-ich-mein-login-passwort--e-mail-adresse-ändern">
<summary>Dove posso modificare la password di accesso / l'indirizzo e-mail?</summary>

Per modificare la password di accesso, vai su [smart-me.com](https://web.smart-me.com/login/) ed effettua l'accesso con il tuo account utente esistente. Clicca sul tuo nome utente (in alto a destra) e seleziona Impostazioni (Einstellungen). Clicca su Modifica password (Passwort ändern).

Se non ricordi più la password, puoi reimpostarla tramite la funzione Password dimenticata (Passwort vergessen). Per farlo, però, al momento della creazione dell'account deve essere stato utilizzato un indirizzo e-mail valido.

</details>

<details id="portal-bleibt-auf-dem-ladebildschirm-stehen">
<summary>Il portale resta bloccato sulla schermata di caricamento. Cosa posso fare?</summary>

In Microsoft Edge la causa più frequente è la funzione **Sicurezza avanzata**. Questa limita WebAssembly, di cui il nostro portale ha bisogno per caricarsi. Disattivala solo per il nostro portale, per tutti gli altri siti web la protezione resta attiva:

1.  Apri [portalweb.smart-me.com](https://portalweb.smart-me.com/Login) in Edge.

2.  Clicca sul simbolo del lucchetto a sinistra nella barra degli indirizzi.

3.  Disattiva **Sicurezza avanzata per questo sito**.

4.  Ricarica la pagina.

A seconda della versione di Edge, le voci possono avere nomi leggermente diversi. Se l'impostazione è bloccata, il browser è gestito dalla tua azienda. Chiedi al tuo reparto IT di inserire `portalweb.smart-me.com` come eccezione (criterio `EnhanceSecurityModeBypassListDomains`).

Se questo non aiuta o se usi un altro browser, cancella la cache del browser e prova il portale in una finestra privata o in un altro browser.

</details>

<details id="wie-kann-ich-mein-abonnement-kündigen">
<summary>Come posso disdire il mio abbonamento?</summary>

Per disdire il tuo abbonamento alle licenze cloud, vai su smart-me.com ed effettua l'accesso.
Clicca poi in alto a destra sul nome utente e seleziona Impostazioni (Einstellungen).
Vai quindi su Pagamento (Bezahlung), Disdici abbonamento (Abo kündigen) e conferma con Sì (Ja).

</details>

<details id="wieso-erscheint-mein-gelöschter-zähler-wieder-in-der-cloud">
<summary>Perché il mio contatore eliminato ricompare nel cloud?</summary>

Quando un contatore viene eliminato nel cloud, vengono eliminati anche tutti i suoi dati nel cloud. Se dopo l'eliminazione questo contatore invia di nuovo dati al cloud, il cloud lo ricrea (con un nuovo ID contatore). I dati di misura passati del contatore sono però eliminati in modo irrecuperabile. Anche le azioni se/allora o le impostazioni nel Billing non si riferiscono al "nuovo" contatore e dovrebbero quindi essere riconfigurate. 

Con i seguenti accorgimenti si può evitare che il contatore invii di nuovo dati al cloud e venga quindi ricreato: 

- Installare il contatore in un altro account, al quale potrà inviare i dati. 

- Non alimentare più il contatore. Non appena il contatore viene alimentato e dispone di nuovo di una connessione Internet, invia di nuovo i dati al cloud. 

- Cancellare il WLAN dal contatore (vedi "[È possibile cancellare le informazioni WiFi memorizzate?](/konfiguration/inbetriebnahme/smart-me-geraete#können-die-gespeicherten-wifi-informationen-gelöscht-werden)").  Senza Internet il contatore non può più inviare dati. 

In alternativa puoi anche disattivare il contatore nel cloud. Un contatore disattivato non richiede licenze e puoi riattivarlo in qualsiasi momento e accedere ai suoi dati. 

</details>

<details id="wie-deaktiviere-ich-meinen-zähler">
<summary>Come disattivo il mio contatore?</summary>

Se l'account è nel modello di licenza Basic.

1.  Accedi al portale smart-me 

2.   Seleziona il contatore

3.  Seleziona la rotella dentata in alto a destra

4.  Impostazioni avanzate (Erweiterte Einstellungen) 

5.  Imposta Contatore attivo (Zähler aktiv) su No (Nein)

6.  Salva (Speichern)

7.  Torna alla panoramica principale o aggiorna il browser

Se l'account è nel modello di licenza Limited o Professional.

1.  Accedi al portale smart-me 

2.  Clicca su configura (konfigurieren)

3.  Clicca su Configurazione contatori/cartelle (Zähler/Ordner-Konfiguration)

4.  Seleziona il contatore da disattivare

5.  Clicca su Modifica nodo (Knoten editieren) (in alto sul riquadro verde)

6.  Togli la spunta da Contatore attivo (Zähler aktiv)

7.  Premi Salva (Speichern).

In alternativa puoi trascinare i contatori e tutti in una cartella (ad es. "contatori disattivati") e, con un clic destro sulla cartella corrispondente, Azioni di massa (Massenaktionen), Disattiva tutti i contatori (Alle Zähler deaktivieren), disattivare tutti i contatori contemporaneamente. 

Nota sui contatori disattivati: un contatore disattivato non costa più alcuna licenza, ma finché è disattivato non puoi nemmeno più accedere ai dati passati del contatore. Inoltre, per il periodo in cui il contatore è disattivato, nel cloud non vengono memorizzati nuovi dati di misura del contatore.  

</details>

<details id="funktionen-im-portal-nicht-mehr-sichtbar">
<summary>Perché all'improvviso non vedo più determinate funzioni nel portale?</summary>

Se mancano ad esempio la configurazione dei contatori e delle cartelle, le azioni se/allora o le analisi, il tuo account ha di solito più contatori che licenze. Non appena un solo contatore è senza licenza, l'intero account ricade al livello di abbonamento inferiore. Vedi [Licenze cloud](/planung/cloud-lizenzen).

Ecco come risolvere il problema:

- Verifica se nell'account è comparso un contatore nuovo o sconosciuto. Con i gateway M-Bus questo può succedere a causa di disturbi sul bus, vedi [Guasti del gateway M-Bus](/stoerungsbehebung/m-bus-gateway-stoerungen).

- Disattiva i contatori che non ti servono più. I contatori disattivati non richiedono alcuna licenza.

- Altrimenti acquista le licenze mancanti.

Quando il numero di licenze è di nuovo corretto, le funzioni ricompaiono automaticamente.

</details>
