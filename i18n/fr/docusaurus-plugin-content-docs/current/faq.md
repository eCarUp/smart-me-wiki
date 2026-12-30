---
title: 'Questions fréquentes'
slug: '/faq'
description: 'Les questions les plus fréquentes sur le compte smart-me, l''abonnement et les compteurs.'
sidebar_label: 'Questions fréquentes'
---
Voici les questions qui nous parviennent le plus souvent. Si vous ne trouvez pas la vôtre, notre [contact](/kontakt-schweiz) vous aidera volontiers.

<details id="wo-kann-ich-mein-login-passwort--e-mail-adresse-ändern">
<summary>Où puis-je modifier mon mot de passe de connexion / mon adresse e-mail ?</summary>

Pour modifier votre mot de passe de connexion, rendez-vous sur [smart-me.com](https://web.smart-me.com/login/) et connectez-vous avec votre compte utilisateur existant. Cliquez sur votre nom d'utilisateur (en haut à droite) et sélectionnez Paramètres (Einstellungen). Cliquez sur Modifier le mot de passe (Passwort ändern).

Si vous ne connaissez plus votre mot de passe, vous pouvez le réinitialiser à l'aide de la fonction Mot de passe oublié (Passwort vergessen). Pour cela, une adresse e-mail valide doit toutefois avoir été utilisée lors de la création du compte.

Modifier l'adresse e-mail : dans le portail, cliquez en haut à droite sur la fusée, puis sur **Paramètres du compte (Kontoeinstellungen)**. Les étapes sont décrites dans les [instructions pour les gérances](/nutzeranleitungen/verwalter#e-mail-adresse-ändern-konto). Si votre installateur a créé le compte, adressez-vous d'abord à lui.

</details>

<details id="konto-nach-dem-login-leer">
<summary>Pourquoi mon compte est-il vide après la connexion ?</summary>

Vous êtes probablement connecté avec une autre adresse e-mail qu'auparavant. Vérifiez si l'adresse du compte a été modifiée ou si le compte a été transféré, puis connectez-vous avec la bonne adresse.

</details>

<details id="plus-zum-installieren-fehlt">
<summary>Je ne trouve pas le signe plus pour ajouter des appareils</summary>

Vous utilisez probablement l'application smart-me normale. Les appareils s'installent avec la smart-me Installer App, voir [Mettre des appareils en service](/konfiguration/inbetriebnahme/smart-me-geraete#installer-app).

</details>

<details id="wlan-oder-router-gewechselt">
<summary>J'ai changé de réseau WLAN ou de routeur. Que dois-je faire ?</summary>

Installez à nouveau l'appareil avec l'Installer App, dans le même compte que jusqu'à présent. Ne le supprimez pas au préalable, sinon les données de mesure seront perdues. Vous trouverez les instructions sous [Comment puis-je enregistrer un nouveau réseau WiFi sans perdre les données existantes ?](/konfiguration/inbetriebnahme/smart-me-geraete#wie-kann-ich-eine-neues-wifi-hinterlegen-ohne-die-bestehenden-daten-zu-verlieren)

</details>

<details id="portal-bleibt-auf-dem-ladebildschirm-stehen">
<summary>Le portail reste bloqué sur l'écran de chargement. Que puis-je faire ?</summary>

Dans Microsoft Edge, la cause la plus fréquente est la fonction **Sécurité renforcée (Erweiterte Sicherheit)**. Elle restreint WebAssembly, dont notre portail a besoin pour se charger. Désactivez-la uniquement pour notre portail, la protection reste active pour tous les autres sites web :

1.  Ouvrez [portalweb.smart-me.com](https://portalweb.smart-me.com/Login) dans Edge.

2.  Cliquez sur le symbole du cadenas à gauche dans la barre d'adresse.

3.  Désactivez **Sécurité renforcée pour ce site (Erweiterte Sicherheit für diese Website)**.

4.  Rechargez la page.

Selon la version d'Edge, les libellés peuvent légèrement varier. Si le paramètre est verrouillé, c'est votre entreprise qui gère le navigateur. Demandez à votre service informatique d'ajouter `portalweb.smart-me.com` comme exception (stratégie `EnhanceSecurityModeBypassListDomains`).

Si cela ne résout pas le problème ou si vous utilisez un autre navigateur, videz le cache du navigateur et testez le portail dans une fenêtre privée ou dans un autre navigateur.

</details>

<details id="wie-kann-ich-mein-abonnement-kündigen">
<summary>Comment puis-je résilier mon abonnement ?</summary>

Pour résilier votre abonnement de licences cloud, rendez-vous sur smart-me.com et connectez-vous.
Cliquez ensuite en haut à droite sur le nom d'utilisateur et sélectionnez Paramètres (Einstellungen).
Allez ensuite sur Paiement (Bezahlung), Résilier l'abonnement (Abo kündigen) et confirmez avec Oui (Ja).

</details>

<details id="wieso-erscheint-mein-gelöschter-zähler-wieder-in-der-cloud">
<summary>Pourquoi mon compteur supprimé réapparaît-il dans le cloud ?</summary>

Lorsqu'un compteur est supprimé dans le cloud, toutes ses données y sont supprimées. Si ce compteur envoie à nouveau des données au cloud après la suppression, celui-ci recrée le compteur (avec un nouvel ID de compteur). Les données de mesure passées du compteur sont toutefois irrémédiablement supprimées. De même, les actions si/alors ou les paramètres dans le Billing ne se rapportent pas au « nouveau » compteur et devraient donc être reconfigurés. 

Les mesures suivantes permettent d'éviter que le compteur envoie à nouveau des données au cloud et soit ainsi recréé : 

- Installer le compteur dans un autre compte, vers lequel il pourra alors envoyer les données. 

- Ne plus alimenter le compteur. Dès que le compteur est alimenté et dispose à nouveau d'une connexion Internet, il renvoie toutefois les données au cloud. 

- Supprimer le réseau WLAN du compteur (voir « [Les informations WiFi enregistrées peuvent-elles être supprimées ?](/konfiguration/inbetriebnahme/smart-me-geraete#können-die-gespeicherten-wifi-informationen-gelöscht-werden) »).  Sans Internet, le compteur ne peut plus envoyer de données. 

Vous pouvez également désactiver le compteur dans le cloud. Un compteur désactivé ne nécessite aucune licence et vous pouvez à tout moment le réactiver et accéder à ses données. 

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

7.  Revenez à la vue d'ensemble principale ou actualisez le navigateur

Si le compte utilise le modèle de licence Limited ou Professional.

1.  Connectez-vous au portail smart-me 

2.  Ouvrez **Réglages → Compteurs et dossiers (Konfiguration → Zähler und Ordner)**

3.  Sélectionnez le compteur à désactiver

4.  Cliquez sur Modifier le nœud (Knoten editieren)

5.  Décochez la case Compteur actif (Zähler aktiv)

6.  Appuyez sur Enregistrer (Speichern).

Vous pouvez également glisser tous les compteurs dans un dossier (p. ex. « compteurs désactivés »), puis les désactiver tous en même temps par un clic droit sur le dossier correspondant, Actions groupées (Massenaktionen), Désactiver tous les compteurs (Alle Zähler deaktivieren). 

Remarque sur les compteurs désactivés : un compteur désactivé ne coûte plus de licence, mais vous ne pouvez plus non plus accéder aux données passées du compteur tant qu'il est désactivé. En outre, pendant la période où le compteur est désactivé, aucune nouvelle donnée de mesure du compteur n'est enregistrée dans le cloud.  

</details>

<details id="funktionen-im-portal-nicht-mehr-sichtbar">
<summary>Pourquoi certaines fonctions du portail ne sont-elles soudainement plus visibles ?</summary>

Si, par exemple, la configuration des compteurs et des dossiers, les actions si/alors ou les analyses manquent, votre compte comporte le plus souvent plus de compteurs que de licences. Dès qu'un seul compteur n'a pas de licence, l'ensemble du compte repasse au niveau d'abonnement inférieur. Voir [Licences cloud](/planung/cloud-lizenzen).

Pour le vérifier : cliquez en haut à droite sur la fusée, puis sur **Licences (Lizenzen)**. Sous **Couverture des licences (Lizenzabdeckung)**, vous voyez si des licences manquent et lesquelles.

Pour y remédier :

- Vérifiez si un compteur nouveau ou inconnu est apparu dans le compte. Avec les passerelles M-Bus, cela peut se produire en raison de perturbations sur le bus, voir [Perturbations de la passerelle M-Bus](/stoerungsbehebung/m-bus-gateway-stoerungen).

- Comptez également les compteurs virtuels. Chaque compteur virtuel actif nécessite sa propre licence.

- Désactivez les compteurs dont vous n'avez plus besoin. Les compteurs désactivés ne nécessitent aucune licence.

- Sinon, achetez les licences manquantes.

Dès que le nombre de licences est à nouveau correct, les fonctions réapparaissent automatiquement.

</details>
