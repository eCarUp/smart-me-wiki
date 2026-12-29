---
title: 'Creare utenti'
slug: '/konfiguration/benutzerkonfiguration'
description: 'Per utilizzare questa funzione hai bisogno di un abbonamento smart-me Professional.'
sidebar_label: 'Creare utenti'
naechste_schritte: [konfiguration/visualisierung]
vorheriger_schritt: [konfiguration/billing/rechnung-erstellen, konfiguration/billing-deutschland/rechnung-erstellen]
---
<Menueweg>Setup → Utenti</Menueweg>

### Requisito

Per utilizzare questa funzione hai bisogno di un abbonamento smart-me Professional.

In smart-me puoi creare nuovi utenti e assegnare loro le relative autorizzazioni su contatori o cartelle. Questi utenti hanno solo diritti di lettura.

In questo modo puoi dare agli inquilini accesso ai loro dati finché abitano nell'immobile.


<div className="row">
<div className="col col--8">

Per creare nuovi utenti, procedi come segue:

Tieni presente che devi prima [creare le cartelle](/konfiguration/ordnerkonfiguration).

1.  Accedi alla [pagina web](https://web.smart-me.com/login/) di smart-me.

2.  Apri nel menu il gruppo **Setup** (Konfiguration).

3.  Seleziona **Utenti** (Benutzer).

4.  Crea un nuovo utente con un clic su Aggiungi utente (Benutzer hinzufügen).

5.  Trascina l'utente con il mouse sulla cartella che deve essere visibile per questo utente.

</div>
<div className="col col--4 bild--mitte">

![Creare utenti – Figura 2](/img/konfiguration-benutzerkonfiguration/02.png)

</div>
</div>

### Livelli di autorizzazione

<div className="row">
<div className="col col--4">

Gli utenti sono sempre solo accessi in lettura. Non hanno accesso all'API e pertanto non sono adatti come account di destinazione per l'[importazione a 15 minuti della stazione di ricarica](/schnittstellen/ladestation-15-minuten-import). Per questo hai bisogno di un account smart-me completo.

I partner Gold creano account completi in **Setup → Partner → Gestione utenti** (Konfiguration → Partner → Benutzerverwaltung).

È possibile condividere solo il nodo esplicito oppure il nodo inclusi tutti i sottonodi.

Se sul nodo viene utilizzata una visualizzazione che accede ai dati dei contatori, l'utente deve essere autorizzato a vedere i contatori.

</div>
<div className="col col--8 bild--mitte">

![Creare utenti – Figura 3](/img/konfiguration-benutzerkonfiguration/03_EN.png)

</div>
</div>

Crea ora le visualizzazioni per gli inquilini o per il proprietario dell'immobile.

### Vista per gli inquilini

Per le tariffe virtuali è disponibile una vista speciale per gli inquilini. Questa mostra il consumo energetico attuale (elettricità) e la provenienza (solare o rete). Inoltre, nella barra viene visualizzata la fonte di prelievo dell'elettricità nel passato.

Questa deve essere configurata in aggiunta per ogni nodo di appartamento.

La visualizzazione si chiama: "Tariffe virtuali semplici appartamento" (Einfache virtuelle Tarife Wohnung)

![Creare utenti – Figura 4](/img/konfiguration-benutzerkonfiguration/04.png)
