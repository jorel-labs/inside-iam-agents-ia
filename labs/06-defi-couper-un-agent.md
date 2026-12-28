# Lab 6 : Défi : couper un agent

<img src="../images/lab-6.webp" width="180" alt="">

Un agent que personne ne connaît lit toutes les factures. Victor veut que ça s’arrête maintenant, sans bloquer le bon agent.

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-agents-ia/lab-6/)

Durée : 50 min. Avant : Lab 5

## 1. Recevoir l’appel

1. Lance :
   ```
   ./labo agents incident
   ```
2. Lance :
   ```
   ./labo agents journal
   ```

**Tu dois obtenir :** Un nom que tu n’as pas créé.

## 2. Le couper

1. Empêche-le de demander un nouveau jeton. Ne le supprime pas.
2. Il a déjà un jeton, valable quatre heures. Fais en sorte que le guichet le refuse **tout de suite**.

**Tu dois obtenir :** Son jeton actuel est refusé.

<details><summary>Indice</summary>

Désactiver le client ne suffit pas : le guichet vérifie la signature tout seul, sans poser de question à Keycloak. Dans `agents/regles.json`, `verification` peut valoir `introspection`. Le guichet demande alors à Keycloak, à chaque appel, si le jeton est encore bon.

</details>

## 3. Limiter le prochain incident

1. Les jetons d’`agent-factures` ne doivent pas durer plus de cinq minutes.

**Tu dois obtenir :** Un jeton volé ne sert presque à rien.

<details><summary>Indice</summary>

Onglet **Advanced**, **Advanced settings**, **Access Token Lifespan**.

</details>

## 4. Donner un responsable à chacun

1. Dans la **Description** des deux agents, écris `Responsable : ` et un nom.

**Tu dois obtenir :** Au prochain appel, tu sais qui joindre.

<details><summary>Indice</summary>

Un agent sans responsable est un compte orphelin, avec les droits d’un salarié.

</details>

## 5. Écrire la règle

1. En cinq lignes : ce qu’il faut pour créer un agent dans ton entreprise. Qui le demande, qui valide, quels droits, quelle durée, comment on l’arrête.

**Tu dois obtenir :** Tu peux la montrer à ton équipe.

## Vérifie ton travail

```bash
./labo agents 6
```

## Et après ?

<details><summary>Pourquoi ne pas toujours utiliser l’introspection ?</summary>

Chaque appel dépend alors de Keycloak : s’il ralentit, tout ralentit. On la réserve aux actions sensibles, et on garde des jetons courts pour le reste.

</details>

<details><summary>Combien d’agents tournent dans ton entreprise ?</summary>

Si personne ne sait répondre, commence par là : la liste, avec un responsable et une date de fin pour chacun.

</details>

[Tous les labs](README.md)
