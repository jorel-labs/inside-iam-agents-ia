# Lab 1 : Donner une identité à l’agent

<img src="../images/lab-1.webp" width="180" alt="">

L’agent se présente sous son propre nom. Le mot de passe d’Awa disparaît du fichier.

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-agents-ia/lab-1/)

Durée : 25 min. Avant : Lab 0

## 1. Créer l’identité

1. Console, domaine **agents**, **Clients**, **Create client**. Client ID : `agent-factures`. **Next**.
2. **Client authentication** : **On**. Décoche **Standard flow** et **Direct access grants**. Coche **Service account roles**. **Next**, puis **Save**.

**Tu dois obtenir :** Le client est créé, avec un onglet **Credentials**.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Un agent n’ouvre pas de page de connexion. On ne lui laisse que ce dont il a besoin.

</details>

## 2. Lui remettre sa clé

1. Onglet **Credentials** : copie **Client Secret**.
2. Dans `agents/agent.env`, vide `PERSONNE` et `MOT_DE_PASSE`, puis complète :
   ```
   PERSONNE=
   MOT_DE_PASSE=
   AGENT_ID=agent-factures
   AGENT_SECRET=COLLE-LA-CLE
   ```

**Tu dois obtenir :** Le mot de passe d’Awa n’est plus nulle part.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Ce fichier n’est pas envoyé sur GitHub. En production, la clé viendrait d’un coffre, ou l’agent utiliserait un certificat.

</details>

## 3. Relancer

1. Lance :
   ```
   ./labo agents demander lire F-101
   ```
2. Lance :
   ```
   ./labo agents journal
   ```

**Tu dois obtenir :** Le journal nomme `agent-factures`, et plus Awa.

## Vérifie ton travail

```bash
./labo agents 1
```

## Explique-le avec tes mots

<details><summary>Et le mot de passe d’Awa, faut-il le changer ?</summary>

Oui. Il a été écrit dans un fichier, donc on le considère comme perdu.

</details>

[Tous les labs](README.md) · [Lab suivant](02-limiter-ce-qu-il-peut-faire.md)
