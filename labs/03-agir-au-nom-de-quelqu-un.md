# Lab 3 : Agir au nom de quelqu’un

<img src="../images/lab-3.webp" width="180" alt="">

Awa demande à l’agent de lire une facture. Le guichet doit voir les deux noms : celui d’Awa et celui de l’agent.

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-agents-ia/lab-3/)

Durée : 40 min. Avant : Lab 2

## 1. Autoriser l’échange

1. **Clients**, `agent-factures`, onglet **Settings**, partie **Capability config** : coche **Standard Token Exchange**. **Save**.

**Tu dois obtenir :** L’agent peut échanger un jeton reçu contre un jeton à lui.

## 2. Permettre au portail de confier un jeton

1. Awa se connecte au portail, et le portail transmet son jeton à l’agent. Il faut que ce jeton lui soit destiné.
2. **Clients**, `portail`, onglet **Client scopes**, `portail-dedicated`, **Configure a new mapper**, **Audience**.
3. Name : `vers-agent`. **Included Client Audience** : `agent-factures`. **Save**.

**Tu dois obtenir :** Le jeton du portail peut aller chez l’agent, et nulle part ailleurs.

<details><summary>Bon à savoir, ou si ça bloque</summary>

N’ajoute pas `guichet` ici. Sinon le jeton d’Awa ouvrirait le guichet directement, sans passer par l’agent.

</details>

## 3. Demander pour Awa

1. Lance :
   ```
   ./labo agents demander lire F-101 pour awa
   ```

**Tu dois obtenir :** « personne awa, agent agent-factures ». Le jeton porte les deux noms.

## 4. Demander pour Ines

1. Lance :
   ```
   ./labo agents demander lire F-101 pour ines
   ```
2. Lance :
   ```
   ./labo agents journal
   ```

**Tu dois obtenir :** Refusé : Ines n’est pas à la compta.

<details><summary>Bon à savoir, ou si ça bloque</summary>

L’agent a le droit de lire, mais Ines ne l’a pas. Il faut les deux. Sinon, l’agent deviendrait un moyen de contourner les droits.

</details>

## Vérifie ton travail

```bash
./labo agents 3
```

## Explique-le avec tes mots

<details><summary>Pourquoi ne pas transmettre directement le jeton d’Awa au guichet ?</summary>

Le guichet ne saurait pas qu’un agent est au milieu. Et l’agent garderait un jeton valable partout où Awa peut aller.

</details>

<details><summary>Comment s’appelle ce mécanisme ?</summary>

L’échange de jeton, ou « token exchange », décrit par la norme RFC 8693. La relation s’appelle la délégation : l’agent agit pour Awa, sans se faire passer pour elle.

</details>

[Tous les labs](README.md) · [Lab suivant](04-demander-l-accord-d-un-humain.md)
