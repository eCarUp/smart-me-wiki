---
title: 'Eliminare / disattivare un contatore'
slug: '/konfiguration/inbetriebnahme/zaehler-loeschen'
description: 'Qui viene descritto come eliminare o disattivare un contatore.'
sidebar_label: 'Eliminare / disattivare un contatore'
displayed_sidebar: wikiSidebar
---
<Menueweg>Monitor → Dashboard → Dispositivo → Impostazioni (ruota dentata)</Menueweg>

Qui viene descritto come eliminare o disattivare un contatore.

## Informazioni generali

I dati di un contatore eliminato vengono cancellati in modo irrevocabile e non possono essere ripristinati.

In linea di principio, smart-me sconsiglia di eliminare i contatori. In generale raccomandiamo di disattivarli. I contatori disattivati non generano costi di licenza ed è possibile accedere in qualsiasi momento ai dati storici.

Per i contatori M-Bus l'eliminazione non è efficace, poiché alla lettura successiva i contatori, se ancora online, ricompaiono nel portale; in questo caso la disattivazione è l'unica possibilità.

Se un dispositivo è stato installato nell'account sbagliato, non è necessario eliminarlo. Basta reinstallarlo nell'account corretto: [Posso spostare un dispositivo da un account smart-me a un altro?](/konfiguration/inbetriebnahme/smart-me-geraete#kann-ich-ein-gerät-von-einem-smart-me-konto-zu-einem-anderen-schieben)

## Sostituire un contatore

Non eliminare il vecchio contatore quando lo si sostituisce con uno nuovo. I suoi dati sono necessari per il conteggio in corso e non possono essere trasferiti sul nuovo dispositivo.

1.  Rinominare il vecchio contatore, ad es. «Appartamento 1 (fino al 15.12.2026)».

2.  Installare il nuovo contatore e trascinarlo nella stessa cartella.

3.  Assegnare il nuovo contatore ovunque fosse utilizzato quello vecchio: unità di conteggio, tariffe virtuali (contatore solare e contatore di bilancio), contatori virtuali e visualizzazione.

4.  Ricalcolare le tariffe virtuali a partire dalla data di sostituzione.

5.  Disattivare il vecchio contatore solo quando il conteggio del periodo in corso è stato effettuato.

## Disattivare un contatore

- Accedere al portale

- Selezionare il contatore

- Selezionare la ruota dentata in alto a destra

- Impostazioni avanzate (Erweiterte Einstellungen)

- Impostare Contatore attivo (Zähler aktiv) su no (nein)

- Salva (Speichern)

- Selezionare la freccia in alto a sinistra per tornare alla panoramica principale

- Il contatore è ora grigio


![Eliminare / disattivare un contatore – Figura 1](/img/konfiguration-inbetriebnahme-zaehler-loeschen/01.png)

## Disattivare Pico

- Accedere al portale

- Aprire **Setup → Contatori e cartelle** (Konfiguration → Zähler und Ordner)

- Selezionare Pico nella struttura ad albero

- Modifica nodo (Knoten editieren)

- Deselezionare Contatore attivo (Zähler aktiv)

- Sì (Ja)

- Salva (Speichern)

- Pico è ora grigia


![Eliminare / disattivare un contatore – Figura 2](/img/konfiguration-inbetriebnahme-zaehler-loeschen/02.png)

## Eliminare un contatore

- L'eliminazione è irrevocabile

- Accedere al portale

- Selezionare il contatore

- Selezionare la ruota dentata in alto a destra

- Verificare che il numero di serie sia corretto. Il campo non può essere vuoto.

- Elimina dispositivo (Gerät Löschen)

- Verificare che il numero di serie sia corretto. Il campo non può essere vuoto.

- Sì (Ja)

- Selezionare la freccia in alto a sinistra per tornare alla panoramica principale.

- Il contatore è ora eliminato.

![Eliminare / disattivare un contatore – Figura 3](/img/konfiguration-inbetriebnahme-zaehler-loeschen/03.png)
