---
title: 'Erreurs Auto Export'
slug: '/stoerungsbehebung/auto-export-fehler'
description: 'Cette section décrit les messages d''erreur connus en lien avec l''Auto Export ainsi que des pistes de solution possibles.'
sidebar_label: 'Erreurs Auto Export'
---
Cette section décrit les messages d'erreur connus en lien avec l'Auto Export ainsi que des pistes de solution possibles.

## Généralités

La configuration de l'Auto Export est décrite ici : [Auto Export](/schnittstellen/auto-export) 

Si l'Auto Export a réussi, le statut de chaque point de mesure peut être vérifié sous Réglages (Konfiguration) --> Auto Export (Auto-Export) --> Attribution (Zuordnung) (sur le côté droit).

Pour actualiser l'affichage du statut d'exportation, il faut cliquer sur le menu Auto Export sur le côté gauche.

Notre système vérifie toutes les 10 minutes si une tâche est en retard.

![Erreurs Auto Export – Illustration 1](/img/stoerungsbehebung-auto-export-fehler/01.png)

## Statut

Le statut renseigne sur l'état de l'exportation

- OK : dernière exportation réussie


![Erreurs Auto Export – Illustration 2](/img/stoerungsbehebung-auto-export-fehler/02.png)

<details id="waiting">
<summary>waiting...</summary>

Problème 1 : la date se situe dans le futur

- La date se situe dans le futur


Solution :

- Attendre que la date définie soit entièrement écoulée.


Problème 2 : attente

- Le système n'a pas encore effectué d'exportation réussie depuis la création / la dernière modification de l'attribution.


Solution :

- Attendre 15 minutes. Ensuite, soit OK, soit un message d'erreur s'affiche.

</details>

<details id="meter-missing-data">
<summary>Meter 'xxx' is missing data</summary>

Problème :

- Il n'existe aucune donnée pour ce jour.


Solution :

- Dans le menu Intégrations / Export automatique (Schnittstellen / Automatische Export)

- Noter la date de la dernière exportation.

- Dans le menu Dashboard

- Sélectionner la station

- Rapport (Report)

- Régler la date de début (Datum von) sur la « Dernière exportation » (Letzen Export) de l'Auto Export

- Régler la date de fin (Datum bis) sur la « Dernière exportation » (Letzen Export) de l'Auto Export

- Noter la date la plus ancienne sous Électricité Période (Elektrizität Zeitspanne).

- Dans le menu Intégrations / Export automatique (Schnittstellen / Automatische Export)

- Sélectionner la station 

- Modifier (Editieren)

- Régler Dernière exportation (Letzer Export) sur la « date la plus ancienne sous Électricité Période » +1. 

- Il est important de régler la date + 1, car nous ne pouvons exporter que des jours entiers.

- Attendre jusqu'à 45 minutes que l'exportation actualise le statut.

</details>

<details id="waiting-for-meter-values">
<summary>Waiting for meter values of ".... Last values at "...." (UTC))</summary>

Problème 1 : compteur hors ligne

- Le point de mesure est hors ligne et ne fournit plus de données. 


Solution

- Le point de mesure doit être remis en ligne.

- Ensuite, l'Auto Export redémarre automatiquement.


Problème 2 : les données d'un jour entier manquent

- Le point de mesure ne dispose pas de toutes les données pour la période comprise entre la dernière exportation et la prochaine exportation. P. ex. si le point de mesure a été installé le 2.3.2024 à 12h37, aucune exportation ne peut être effectuée pour le 2.3.2024, car ce jour est incomplet.


Solution

- (facultatif) Relevé manuel dans le système en aval, p. ex. EDM, afin que le jour soit entièrement saisi. (Le relevé peut p. ex. être effectué au moyen d'un rapport dans la vue d'ensemble principale de smart-me).

- Modifier le point de mesure et régler Dernière exportation (Letzter Export) sur la date suivante.


Problème 3 : le compteur a été hors ligne pendant une période prolongée et est de nouveau en ligne

- Le compteur transmet ultérieurement les valeurs enregistrées. Tant que toutes les valeurs ne sont pas dans le cloud, l'Auto Export attend et le message reste affiché, bien que le compteur soit déjà indiqué comme étant en ligne.


Solution

- Attendre que toutes les valeurs aient été transmises. Cela peut prendre jusqu'à un jour.

- Lors de l'exportation de tarifs virtuels, attendre en plus que le calcul des tarifs virtuels soit terminé. Le calcul ne peut se poursuivre que lorsque les valeurs de tous les compteurs concernés sont disponibles.

- Ensuite, l'Auto Export se poursuit automatiquement. Le compteur ne doit pas être remplacé.

</details>

<details id="ftps-upload-150">
<summary>FTPs Upload Error: The remote server returned an error: 150 Opening data channel for file upload to server of ....</summary>

Problème :

- L'ID du point de mesure comporte un ou plusieurs espaces à gauche


Solution :

- Supprimer les espaces et enregistrer.


![Erreurs Auto Export – Illustration 3](/img/stoerungsbehebung-auto-export-fehler/03.png)

</details>

<details id="sftp-key-file">
<summary>SFTP upload: issue with key file: Invalide private key file.</summary>

Problème 1 : le Key File n'est pas saisi.

- Le Key File n'est pas correct


Solution 1

- S'assurer que le Key File est correctement configuré conformément à [Auto Export](/schnittstellen/auto-export) --> Type d'upload (Upload Art).

- Vérifier si le Key File généré commence comme suit :


\-----BEGIN RSA PRIVATE KEY-----
DEK-Info: DES-EDE3-CBC
Proc-Type: 4,ENCRYPTED,...

![Erreurs Auto Export – Illustration 4](/img/stoerungsbehebung-auto-export-fehler/04.png)

</details>

<details id="ftp-protocol-violation">
<summary>FTP Upload Error: The underlying connection was closed: The server committed a protocol violation for Server: ....</summary>

Problème :

- Le serveur FTP refuse la connexion. Une cause possible est un mot de passe erroné dans un type d'upload (Upload Art) : certains serveurs FTP bloquent l'adresse IP de smart-me pendant quelques minutes après plusieurs connexions erronées. Dans ce cas, même les exportations avec le bon mot de passe échouent.

- Un indice en ce sens est que le statut est OK pour certains points de mesure et que cette erreur s'affiche pour d'autres, bien que tous utilisent le même serveur FTP.


Solution :

- Vérifier dans le log du serveur FTP s'il y a des connexions échouées (erreur 530) et si une adresse IP a été bloquée. C'est l'exploitant du serveur FTP qui a accès au log.

- Vérifier le mot de passe dans tous les types d'upload (Upload Arten) qui utilisent ce serveur FTP. Si plusieurs comptes envoient des données au même serveur FTP, chaque compte doit être vérifié.

- Pour les partenaires Gold : gérer le type d'upload (Upload Art) uniquement dans le compte partenaire, afin que le mot de passe ne figure qu'à un seul endroit. Voici comment procéder : [Fonctions pour les partenaires Gold](/schnittstellen/auto-export#fonctions-pour-les-partenaires-gold)

</details>

<details id="ftp-upload-550">
<summary>FTP upload Error: The remote server returned an error 550</summary>

Problème : smart-me n'a pas l'autorisation d'écrire dans le chemin (Path) indiqué.

Solution : accorder les autorisations.

Problème 2 : cas particulier lors de l'utilisation de MOVEit (état au 8.7.2024 : #32171)

- Utilisez le « key file » créé avec les deux commandes openssl. [Auto Export](/schnittstellen/auto-export) -->  Type d'upload (Upload Art)

- Établir une première connexion, qui échoue (renvoi d'une erreur de certificat non valide).

- Dans mon logiciel « MOVEit », je reçois un message (en vert sur l'image). Je dois ensuite réactiver l'utilisateur (en bleu) et accepter le certificat (en rouge).

- Supprimez le « / » du chemin afin que les fichiers puissent être déposés dans le dossier « Export ». (Faux : « /Export », correct : « Export »)


![Erreurs Auto Export – Illustration 5](/img/stoerungsbehebung-auto-export-fehler/05.png)

Image tirée de MOVEit

![Erreurs Auto Export – Illustration 6](/img/stoerungsbehebung-auto-export-fehler/06.png)

Image de l'attribution Auto Export

</details>

<details id="alte-exportdateien-erneut">
<summary>D'anciens fichiers d'exportation réapparaissent dans le système cible</summary>

Problème :

- Des fichiers d'exportation d'une période passée arrivent une nouvelle fois dans le système cible, bien qu'aucune exportation n'ait été lancée.


Voici comment déterminer d'où viennent les fichiers (exemple IS-E) :

- Ouvrez l'un des fichiers XML avec un éditeur de texte et recherchez `transactionDate`. Il s'agit de la date à laquelle smart-me a créé le fichier.

- Ne vous fiez pas à la date de création affichée par le serveur FTP. Celle-ci peut changer lorsqu'un fichier est copié.


Cas 1 : `transactionDate` est ancienne

- Le fichier n'a pas été renvoyé par smart-me, mais recopié dans le dossier d'importation sur votre serveur FTP.

- Solution : vérifiez sur le serveur FTP qui ou quel processus a copié les fichiers.


Cas 2 : `transactionDate` est actuelle

- smart-me a recréé le fichier, par exemple parce que la date de la dernière exportation a été réinitialisée.

- Solution : vérifiez dans l'attribution (Zuordnung) la date de la dernière exportation. Pour en savoir plus : [Relancer l'exportation](/schnittstellen/auto-export#modification-en-masse-relancer-lexport)

</details>
