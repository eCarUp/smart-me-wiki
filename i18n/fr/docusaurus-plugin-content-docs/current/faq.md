---
title: 'Questions fréquentes'
slug: '/faq'
description: 'Les questions les plus fréquentes sur le compte smart-me, l''abonnement et les compteurs.'
sidebar_label: 'Questions fréquentes'
---
Les questions qui nous parviennent le plus souvent. Si vous n'y trouvez pas la vôtre, notre [contact](/kontakt-schweiz) vous aidera volontiers.

<details id="wo-kann-ich-mein-login-passwort--e-mail-adresse-ändern">
<summary>Où puis-je modifier mon mot de passe de connexion / mon adresse e-mail ?</summary>

Pour modifier votre mot de passe de connexion, rendez-vous sur [smart-me.com](https://web.smart-me.com/login/) et connectez-vous avec votre compte utilisateur existant. Cliquez sur votre nom d'utilisateur (en haut à droite) et sélectionnez Paramètres (Einstellungen). Cliquez sur Modifier le mot de passe (Passwort ändern).

Si vous ne connaissez plus votre mot de passe, vous pouvez le réinitialiser à l'aide de la fonction Mot de passe oublié (Passwort vergessen). Pour cela, une adresse e-mail valide doit toutefois avoir été utilisée lors de la création du compte.

</details>

<details id="portal-bleibt-auf-dem-ladebildschirm-stehen">
<summary>Le portail reste bloqué sur l'écran de chargement. Que puis-je faire ?</summary>

Dans Microsoft Edge, la cause la plus fréquente est la fonction **Sécurité renforcée (Erweiterte Sicherheit)**. Elle restreint WebAssembly, dont notre portail a besoin pour se charger. Désactivez-la uniquement pour notre portail ; la protection reste active pour tous les autres sites web :

1.  Ouvrez [portalweb.smart-me.com](https://portalweb.smart-me.com/Login) dans Edge.

2.  Cliquez sur le symbole de cadenas à gauche dans la barre d'adresse.

3.  Désactivez **Sécurité renforcée pour ce site web (Erweiterte Sicherheit für diese Website)**.

4.  Rechargez la page.

Selon la version d'Edge, les entrées peuvent porter un nom légèrement différent. Si le réglage est verrouillé, c'est votre entreprise qui gère le navigateur. Demandez à votre service informatique d'ajouter `portalweb.smart-me.com` comme exception (stratégie `EnhanceSecurityModeBypassListDomains`).

Si cela ne suffit pas ou si vous utilisez un autre navigateur, videz le cache du navigateur et testez le portail dans une fenêtre privée ou dans un autre navigateur.

</details>

<details id="wie-kann-ich-mein-abonnement-kündigen">
<summary>Comment puis-je résilier mon abonnement ?</summary>

Pour résilier votre abonnement aux licences cloud, rendez-vous sur smart-me.com et connectez-vous.
Cliquez ensuite sur le nom d'utilisateur en haut à droite et sélectionnez Paramètres (Einstellungen).
Allez ensuite sur Paiement (Bezahlung), Résilier l'abonnement (Abo kündigen) et confirmez avec Oui (Ja).

</details>

<details id="wieso-erscheint-mein-gelöschter-zähler-wieder-in-der-cloud">
<summary>Pourquoi mon compteur supprimé réapparaît-il dans le cloud ?</summary>

Lorsqu'un compteur est supprimé dans le cloud, toutes ses données y sont supprimées. Si ce compteur envoie à nouveau des données au cloud après la suppression, celui-ci recrée le compteur (avec un nouvel ID de compteur). Les données de mesure passées du compteur sont toutefois irrémédiablement supprimées. De même, les actions si/alors ou les paramètres dans le Billing ne se rapportent pas au « nouveau » compteur et devraient donc être reconfigurés. 

Les points suivants permettent d'éviter que le compteur envoie à nouveau des données au cloud et soit ainsi recréé : 

- Installer le compteur dans un autre compte, vers lequel il pourra alors envoyer les données. 

- Ne plus alimenter le compteur. Dès que le compteur est de nouveau alimenté et dispose d'une connexion Internet, il renvoie toutefois les données au cloud. 

- Supprimer le WLAN du compteur (voir « [Les informations WiFi enregistrées peuvent-elles être supprimées ?](/konfiguration/inbetriebnahme/smart-me-geraete#können-die-gespeicherten-wifi-informationen-gelöscht-werden) »).  Sans Internet, le compteur ne peut plus envoyer de données. 

Vous pouvez aussi désactiver le compteur dans le cloud. Un compteur désactivé ne nécessite aucune licence et vous pouvez à tout moment le réactiver et accéder à ses données. 

</details>

<details id="wie-deaktiviere-ich-meinen-zähler">
<summary>Comment désactiver mon compteur ?</summary>

Si le compte utilise le modèle de licence Basic.

1.  Connectez-vous au portail smart-me 

2.   Sélectionnez le compteur

3.  Sélectionnez la roue dentée en haut à droite

4.  Paramètres avancés (Erweiterte Einstellungen) 

5.  Réglez Compteur actif (Zähler aktiv) sur Non (Nein)

6.  Enregistrer (Speichern)

7.  Revenez à l'aperçu principal ou actualisez le navigateur

Si le compte utilise le modèle de licence Limited ou Professional.

1.  Connectez-vous au portail smart-me 

2.  Cliquez sur Configurer (konfigurieren)

3.  Cliquez sur Configuration des compteurs/dossiers (Zähler/Ordner-Konfiguration)

4.  Sélectionnez le compteur à désactiver

5.  Cliquez sur Modifier le nœud (Knoten editieren) (en haut, sur la tuile verte)

6.  Décochez la case Compteur actif (Zähler aktiv)

7.  Appuyez sur Enregistrer (Speichern).

Vous pouvez aussi glisser tous les compteurs dans un dossier (p. ex. « compteurs désactivés ») et, par un clic droit sur le dossier correspondant, Actions groupées (Massenaktionen), Désactiver tous les compteurs (Alle Zähler deaktivieren), désactiver tous les compteurs en même temps. 

Remarque sur les compteurs désactivés : un compteur désactivé ne coûte plus de licence, mais vous ne pouvez plus non plus accéder aux données passées du compteur tant qu'il est désactivé. De plus, pendant la période où le compteur est désactivé, aucune nouvelle donnée de mesure du compteur n'est enregistrée dans le cloud.  

</details>

<details id="funktionen-im-portal-nicht-mehr-sichtbar">
<summary>Pourquoi certaines fonctions du portail ne sont-elles soudainement plus visibles ?</summary>

Si, par exemple, la configuration des compteurs et des dossiers, les actions si/alors ou les analyses ont disparu, votre compte comporte le plus souvent plus de compteurs que de licences. Dès qu'un seul compteur n'a pas de licence, l'ensemble du compte repasse au niveau d'abonnement inférieur. Voir [Licences cloud](/planung/cloud-lizenzen).

Voici comment y remédier :

- Vérifiez si un compteur nouveau ou inconnu est apparu dans le compte. Avec les passerelles M-Bus, cela peut se produire en raison de perturbations sur le bus, voir [Dysfonctionnements de la passerelle M-Bus](/stoerungsbehebung/m-bus-gateway-stoerungen).

- Désactivez les compteurs dont vous n'avez plus besoin. Les compteurs désactivés ne nécessitent pas de licence.

- Sinon, achetez les licences manquantes.

Dès que le nombre de licences est de nouveau correct, les fonctions réapparaissent automatiquement.

</details>
