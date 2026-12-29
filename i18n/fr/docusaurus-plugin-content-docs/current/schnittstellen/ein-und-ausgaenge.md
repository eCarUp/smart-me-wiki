---
title: 'Entrées et sorties du compteur'
slug: '/schnittstellen/ein-und-ausgaenge'
description: 'Configurer les entrées et sorties'
sidebar_label: 'Entrées et sorties'
---
<Menueweg>Suivi → Dashboard → Appareil → Paramètres (roue dentée)</Menueweg>

## Configurer les entrées et sorties

<div className="row">
<div className="col col--6">

Les compteurs smart-me disposent d'une ou de plusieurs sorties, qui peuvent être utilisées comme sortie d'impulsions ou comme contact libre de potentiel.  En usine, la sortie S0\_0 est définie comme sortie d'impulsions et la sortie S1 comme sortie relais numérique portant le nom « Relais ».

</div>
<div className="col col--6 bild--mitte">

![Entrées et sorties du compteur – illustration 1](/img/schnittstellen-ein-und-ausgaenge/01.png)

</div>
</div>

### Que signifie « libre de potentiel » ?

Libre de potentiel signifie que le contact est électriquement séparé du reste du compteur et ne fournit lui-même **aucune tension**. La tension doit toujours venir de l'extérieur, pour les sorties comme pour l'entrée.

- **Sorties (S0\_0 et S1) :** elles fonctionnent comme un interrupteur. Elles ouvrent ou ferment un circuit électrique que vous alimentez vous-même en tension.

- **Entrée (E1) :** elle détecte si une tension est présente. Il ne suffit donc pas de raccorder un simple interrupteur entre « + » et « - », il faut en plus une source de tension.

Ce qui compte, c'est la différence de tension entre « + » et « - », et non la tension sur une seule borne. Exemple pour une entrée qui nécessite une tension continue de 12 V :

| Borne « + » | Borne « - » | Différence | Le signal est détecté |
| --- | --- | --- | --- |
| 12 V | 0 V | 12 V | Oui |
| 112 V | 100 V | 12 V | Oui |
| 12 V | non raccordée | aucune | Non |

Les deux bornes doivent donc toujours être câblées. La ligne avec 112 V sert uniquement d'explication. En pratique, « - » est relié à GND en tension continue et au conducteur neutre en 230 VAC.

### Câblage externe des entrées et sorties

Commander E1 avec un signal tarifaire ou un délestage

![Entrées et sorties du compteur – illustration 2](/img/schnittstellen-ein-und-ausgaenge/02_EN.png)

Enclenchement et déclenchement avec le Telstar (S1 et S0 se câblent de manière identique)

![Entrées et sorties du compteur – illustration 3](/img/schnittstellen-ein-und-ausgaenge/03_EN.png)

### Sortie d'impulsions

Il est possible de configurer la sortie comme sortie d'impulsions. On peut choisir entre l'énergie réactive et l'énergie active.

Remarque : il n'est pas possible de distinguer le soutirage de la fourniture. C'est toujours la valeur absolue qui est émise.

### Configuration comme contact libre de potentiel

Si la sortie est définie comme contact libre de potentiel, n'importe quel appareil peut être commandé via le cloud smart-me. La commande peut s'effectuer manuellement (marche/arrêt) ou de manière automatisée via les [actions déclenchées par un événement](/konfiguration/wenndann-aktionen/ereignisaktionen) ou les [actions si/alors](/konfiguration/wenndann-aktionen).

1.  Connectez-vous sur le [site web smart-me](https://web.smart-me.com/login/) ou dans l'application smart-me

2.  Sélectionnez un compteur et cliquez sur « Modifier » (Editieren).

3.  Sous « Sorties » (Ausgänge), sélectionnez la sortie souhaitée et configurez-la comme « Sortie numérique » (Digitaler Ausgang)

    - Vous pouvez donner à la sortie le nom de votre choix.

    - Vous pouvez définir une action à exécuter lorsque le compteur perd la connexion au cloud smart-me.


REMARQUE :
La sortie S1 peut aussi être masquée de l'affichage en la commutant sur sortie d'impulsions, si elle n'est pas utilisée comme sortie numérique.
Dans la vue locataire, les sorties ne peuvent être ni activées ni désactivées, même si elles y sont visibles.

![Entrées et sorties du compteur – illustration 4](/img/schnittstellen-ein-und-ausgaenge/04_EN.png)

### Vue en ligne lors de la mise en service d'un Telstar 80A ou CT

![Entrées et sorties du compteur – illustration 5](/img/schnittstellen-ein-und-ausgaenge/05_EN.png)

### Vue en ligne après l'activation de S0\_0 comme sortie numérique

![Entrées et sorties du compteur – illustration 6](/img/schnittstellen-ein-und-ausgaenge/06_EN.png)

### Câblage des sorties

Respectez les valeurs maximales de tension, de courant et de puissance des sorties concernées. Pour simplifier, chacune des sorties libres de potentiel peut être considérée comme un interrupteur non raccordé. Pour qu'une fonction soit assurée, un circuit doit pouvoir s'établir du potentiel le plus élevé vers le potentiel le plus bas.

Les sorties ne fournissent elles-mêmes aucun niveau de tension, une source de tension doit donc être raccordée en amont.

Pour les circuits en courant alternatif 230V :

- 230 VAC sur le contact « + » de S1

- Câbler le contact « - » de S1 sur l'entrée de commutation externe « + ».

- Pour terminer, raccorder le « - » du circuit externe au conducteur neutre. (Il n'est pas nécessaire de raccorder une charge ohmique)


Pour les circuits en courant continu :

- de + VDC sur le contact « + » de S1

- Câbler le contact « - » de S1 sur l'entrée de commutation externe « + ».

- Pour terminer, raccorder le « - » du circuit externe à GND.


![Entrées et sorties du compteur – illustration 7](/img/schnittstellen-ein-und-ausgaenge/07.png)

\*Selon le type d'appareil

![Entrées et sorties du compteur – illustration 8](/img/schnittstellen-ein-und-ausgaenge/08.png)

## Configurer l'entrée

Les compteurs smart-me disposent d'une entrée numérique qui peut être utilisée comme entrée tarifaire ou comme entrée numérique normale. En usine, cette entrée est définie comme entrée tarifaire. Si l'entrée est configurée comme entrée numérique, elle peut être utilisée comme événement pour commander d'autres appareils ou déclencher des alarmes.  Si l'entrée est définie comme entrée tarifaire, le comptage passe du tarif 1 au tarif 2 lorsqu'une tension est appliquée.

Exception : le [Nimbus 100A](/produkte/nimbus-100a) n'a pas d'entrée numérique.

### Configuration comme entrée numérique

Pour configurer une entrée comme entrée numérique, procédez comme suit :

1.  Connectez-vous sur le [site web smart-me](https://web.smart-me.com/login/) ou dans l'application smart-me.

2.  Sélectionnez un compteur et cliquez sur « Modifier » (Editieren).

3.  Sous « Entrées et sorties » (Eingänge und Ausgänge), configurez l'entrée comme « Entrée numérique » (Digitaler Eingang)

    - Vous pouvez donner à l'entrée le nom de votre choix.

    - Vous pouvez définir un texte à afficher lorsque l'entrée est sur « Marche » (Ein) ou sur « Arrêt » (Aus).

4.  Vous voyez maintenant l'entrée numérique et son état dans l'application smart-me et sur le portail web smart-me.


### Utiliser l'entrée numérique pour des commandes

Vous pouvez utiliser l'entrée numérique pour commuter d'autres appareils ou envoyer des alarmes. Pour cela, l'événement Si « État de commutation » (Schaltzustand) peut être défini sous les [actions si/alors](/konfiguration/wenndann-aktionen/ereignisaktionen).

### Câbler le raccordement

Pour commuter le contact libre de potentiel, une tension externe et un potentiel (p. ex. conducteur neutre) doivent être appliqués. Les valeurs de tension correspondantes figurent dans les données techniques de chaque produit. 

Logique :
1 (High) = tension selon la fiche technique
0 (Low) = 0 volt

Remarque : en tension continue, il faut respecter la polarité (E1+/E1-), alors qu'elle ne joue aucun rôle en tension alternative.
