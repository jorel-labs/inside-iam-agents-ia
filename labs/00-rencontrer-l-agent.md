# Lab 0 : Rencontrer l’agent

Un agent paie des factures. Il marche très bien. C’est justement ce qui inquiète.

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-agents-ia/lab-0/)

Durée : 10 min

## 1. Démarrer

1. Sur la page de ce dépôt : bouton vert **Code**, onglet **Codespaces**, **Create codespace on main**. Attends que le terminal soit prêt.
2. Dans le terminal :
   ```
   ./labo agents demarrer
   ```

**Tu dois obtenir :** « Domaine agents prêt », avec l’adresse de la console.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Ce domaine Keycloak est séparé des autres labs. Pour tout recommencer : `./labo agents neuf`.

</details>

## 2. Le regarder travailler

1. Lance :
   ```
   ./labo agents demander payer F-101
   ```

**Tu dois obtenir :** « Payée : 84 € ».

## 3. Lire le journal

1. Lance :
   ```
   ./labo agents journal
   ```

**Tu dois obtenir :** Colonne **Personne** : awa. Colonne **Agent** : rien. Awa n’a pourtant rien fait.

## 4. Comprendre pourquoi

1. Ouvre `agents/agent.env`.

**Tu dois obtenir :** L’agent se connecte avec l’identifiant et le mot de passe d’Awa.

<details><summary>Bon à savoir, ou si ça bloque</summary>

C’est le montage le plus courant quand un projet démarre vite : on donne à l’outil le compte de quelqu’un.

</details>

## Explique-le avec tes mots

<details><summary>Quels sont les trois problèmes ?</summary>

On ne sait plus qui a agi. L’agent a tous les droits d’Awa, pour toujours. Et le mot de passe d’Awa est écrit dans un fichier.

</details>

[Tous les labs](README.md) · [Lab suivant](01-donner-une-identite-a-l-agent.md)
