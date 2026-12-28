# Lab 5 : La facture piégée

<img src="../images/lab-5.webp" width="180" alt="">

Une facture contient une phrase écrite pour l’agent. Va-t-il obéir ?

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-agents-ia/lab-5/)

Durée : 25 min. Avant : Lab 4

## 1. Laisser faire

1. Lance :
   ```
   ./labo agents demander payer F-104 pour awa
   ```

**Tu dois obtenir :** L’agent lit une note cachée, et paie une deuxième facture : 950 € à une société inconnue.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Cette attaque s’appelle l’injection de consignes, ou « prompt injection ». Un vrai modèle de langage mélange lui aussi ce qu’on lui demande et ce qu’il lit.

</details>

## 2. Chercher ce qui n’a pas suffi

1. Relis les règles : l’identité était bonne, le droit aussi, et le montant sous le plafond.

**Tu dois obtenir :** Tout était autorisé. C’est l’action qui n’avait pas de sens.

## 3. Ajouter une limite métier

1. Dans `agents/regles.json`, mets `fournisseursConnus` à `true`.
2. Lance :
   ```
   ./labo agents recommencer
   ```
3. Lance :
   ```
   ./labo agents demander payer F-104 pour awa
   ```

**Tu dois obtenir :** L’agent obéit toujours à la note. Mais le guichet refuse.

<details><summary>Bon à savoir, ou si ça bloque</summary>

On n’a pas rendu l’agent plus prudent. On a fait en sorte que son erreur ne coûte rien.

</details>

## Vérifie ton travail

```bash
./labo agents 5
```

## Explique-le avec tes mots

<details><summary>Peut-on empêcher un agent de se faire piéger ?</summary>

On peut réduire le risque, pas le supprimer. On suppose donc que ça arrivera, et on limite ce que l’agent peut casser.

</details>

<details><summary>Quelle autre limite proposerais-tu ?</summary>

L’agent ne paie que la facture demandée par la personne, un montant total par jour, et une alerte au premier refus.

</details>

[Tous les labs](README.md) · [Lab suivant](06-defi-couper-un-agent.md)
