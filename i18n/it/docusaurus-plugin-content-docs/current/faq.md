---
title: 'Domande frequenti'
slug: '/faq'
description: 'Le domande più frequenti sull''account smart-me, sull''abbonamento e sui contatori.'
sidebar_label: 'Domande frequenti'
---
Le domande che riceviamo più spesso. Se non trovi la tua, il nostro [contatto](/kontakt-schweiz) ti aiuterà.

<details id="wo-kann-ich-mein-login-passwort--e-mail-adresse-ändern">
<summary>Dove posso modificare la password di accesso / l'indirizzo e-mail?</summary>

Per modificare la password di accesso, vai su [smart-me.com](https://web.smart-me.com/login/) e accedi con il tuo account utente esistente. Clicca sul tuo nome utente (in alto a destra) e seleziona Impostazioni (Einstellungen). Clicca su Modifica password (Passwort ändern).

Se non ricordi più la password, puoi reimpostarla tramite la funzione Password dimenticata (Passwort vergessen). A tale scopo, però, al momento della creazione dell'account deve essere stato utilizzato un indirizzo e-mail valido.

Modificare l'indirizzo e-mail: nel portale clicca in alto a destra sul razzo e poi su **Impostazioni dell'account (Kontoeinstellungen)**. I passaggi sono descritti nelle [istruzioni per le amministrazioni immobiliari](/nutzeranleitungen/verwalter#e-mail-adresse-ändern-konto). Se l'account è stato creato dal tuo installatore, chiedi prima a lui.

</details>

<details id="konto-nach-dem-login-leer">
<summary>Perché il mio account è vuoto dopo l'accesso?</summary>

Probabilmente hai effettuato l'accesso con un indirizzo e-mail diverso da quello usato in precedenza. Verifica se l'indirizzo dell'account è stato modificato o se l'account è stato trasferito e accedi con l'indirizzo corretto.

</details>

<details id="plus-zum-installieren-fehlt">
<summary>Non trovo il simbolo più per aggiungere dispositivi</summary>

Probabilmente stai utilizzando la normale app smart-me. I dispositivi si installano con la smart-me Installer App, vedi [Mettere in servizio i dispositivi](/konfiguration/inbetriebnahme/smart-me-geraete#installer-app).

</details>

<details id="wlan-oder-router-gewechselt">
<summary>Ho cambiato la rete WLAN o il router. Che cosa devo fare?</summary>

Installa di nuovo il dispositivo con la Installer App, nello stesso account di prima. Non eliminarlo prima, altrimenti i dati di misura andranno persi. Le istruzioni si trovano in [Come posso impostare una nuova rete WiFi senza perdere i dati esistenti?](/konfiguration/inbetriebnahme/smart-me-geraete#wie-kann-ich-eine-neues-wifi-hinterlegen-ohne-die-bestehenden-daten-zu-verlieren)

</details>

<details id="portal-bleibt-auf-dem-ladebildschirm-stehen">
<summary>Il portale resta bloccato sulla schermata di caricamento. Che cosa posso fare?</summary>

In Microsoft Edge la causa più frequente è la funzione **Sicurezza avanzata (Erweiterte Sicherheit)**. Essa limita WebAssembly, di cui il nostro portale ha bisogno per caricarsi. Disattivala solo per il nostro portale; per tutti gli altri siti web la protezione resta attiva:

1.  Apri [portalweb.smart-me.com](https://portalweb.smart-me.com/Login) in Edge.

2.  Clicca sul simbolo del lucchetto a sinistra nella barra degli indirizzi.

3.  Disattiva **Sicurezza avanzata per questo sito (Erweiterte Sicherheit für diese Website)**.

4.  Ricarica la pagina.

A seconda della versione di Edge, le voci possono avere nomi leggermente diversi. Se l'impostazione è bloccata, il browser è gestito dalla tua azienda. Chiedi al tuo reparto IT di inserire `portalweb.smart-me.com` come eccezione (criterio `EnhanceSecurityModeBypassListDomains`).

Se ciò non aiuta o se utilizzi un altro browser, svuota la cache del browser e prova il portale in una finestra privata o in un altro browser.

</details>

<details id="wie-kann-ich-mein-abonnement-kündigen">
<summary>Come posso disdire il mio abbonamento?</summary>

Per disdire il tuo abbonamento alle licenze cloud, vai su smart-me.com ed effettua l'accesso.
Clicca poi in alto a destra sul nome utente e seleziona Impostazioni (Einstellungen).
Vai quindi su Pagamento (Bezahlung), Disdici abbonamento (Abo kündigen) e conferma con Sì (Ja).

</details>

<details id="wieso-erscheint-mein-gelöschter-zähler-wieder-in-der-cloud">
<summary>Perché il contatore che ho eliminato ricompare nel cloud?</summary>

Se un contatore viene eliminato nel cloud, tutti i suoi dati nel cloud vengono eliminati. Se dopo l'eliminazione questo contatore invia di nuovo dati al cloud, quest'ultimo crea nuovamente il contatore (incluso un nuovo ID del contatore). I dati di misura precedenti del contatore sono però eliminati in modo irrecuperabile. Anche le azioni se/allora o le impostazioni nel Billing non si riferiscono al "nuovo" contatore e dovrebbero quindi essere riconfigurate. 

Con i seguenti accorgimenti si può evitare che il contatore invii di nuovo dati al cloud e venga quindi ricreato: 

- Installare il contatore in un altro account, al quale potrà poi inviare i dati. 

- Non alimentare più il contatore. Non appena il contatore viene però alimentato e dispone di nuovo di una connessione Internet, invia nuovamente i dati al cloud. 

- Eliminare la rete WLAN dal contatore (vedi "[È possibile eliminare le informazioni WiFi memorizzate?](/konfiguration/inbetriebnahme/smart-me-geraete#können-die-gespeicherten-wifi-informationen-gelöscht-werden)").  Senza Internet il contatore non può più inviare dati. 

In alternativa puoi anche disattivare il contatore nel cloud. Un contatore disattivato non richiede licenze e puoi riattivarlo in qualsiasi momento e accedere ai suoi dati. 

</details>

<details id="wie-deaktiviere-ich-meinen-zähler">
<summary>Come disattivo il mio contatore?</summary>

Se l'account utilizza il modello di licenza Basic.

1.  Accedi al portale smart-me 

2.   Seleziona il contatore

3.  Seleziona l'ingranaggio in alto a destra

4.  Impostazioni avanzate (Erweiterte Einstellungen) 

5.  Imposta Contatore attivo (Zähler aktiv) su No (Nein)

6.  Salva (Speichern)

7.  Torna alla panoramica principale o aggiorna il browser

Se l'account utilizza il modello di licenza Limited o Professional.

1.  Accedi al portale smart-me 

2.  Apri **Setup → Contatori e cartelle (Konfiguration → Zähler und Ordner)**

3.  Seleziona il contatore da disattivare

4.  Clicca su Modifica nodo (Knoten editieren)

5.  Rimuovi il segno di spunta da Contatore attivo (Zähler aktiv)

6.  Premi Salva (Speichern).

In alternativa puoi trascinare tutti i contatori in una cartella (ad es. "contatori disattivati") e, cliccando con il tasto destro sulla cartella corrispondente, scegliere Azioni di massa (Massenaktionen), Disattiva tutti i contatori (Alle Zähler deaktivieren), per disattivare tutti i contatori contemporaneamente. 

Nota sui contatori disattivati: un contatore disattivato non comporta più costi di licenza, ma finché è disattivato non puoi nemmeno più accedere ai suoi dati passati. Inoltre, per il periodo in cui il contatore è disattivato, nel cloud non vengono salvati nuovi dati di misura del contatore.  

</details>

<details id="funktionen-im-portal-nicht-mehr-sichtbar">
<summary>Perché improvvisamente non vedo più alcune funzioni nel portale?</summary>

Se mancano ad esempio la configurazione dei contatori e delle cartelle, le azioni se/allora o le analisi, nella maggior parte dei casi il tuo account ha più contatori che licenze. Non appena un solo contatore è privo di licenza, l'intero account torna al livello di abbonamento inferiore. Vedi [Licenze cloud](/planung/cloud-lizenzen).

Per verificarlo: clicca in alto a destra sul razzo e poi su **Licenze (Lizenzen)**. In **Copertura delle licenze (Lizenzabdeckung)** vedi se mancano licenze e quali.

Per risolvere il problema:

- Verifica se nell'account è comparso un contatore nuovo o sconosciuto. Con i gateway M-Bus ciò può accadere a causa di disturbi sul bus, vedi [Guasti del gateway M-Bus](/stoerungsbehebung/m-bus-gateway-stoerungen).

- Conta anche i contatori virtuali. Ogni contatore virtuale attivo richiede una propria licenza.

- Disattiva i contatori che non ti servono più. I contatori disattivati non richiedono alcuna licenza.

- Altrimenti acquista le licenze mancanti.

Quando il numero di licenze è di nuovo corretto, le funzioni ricompaiono automaticamente.

</details>
