# Lab 4 : Demander l’accord d’un humain

<img src="../images/lab-4.webp" width="180" alt="">

L’agent peut payer les petites factures. Au-delà de 1000 €, une personne décide.

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-agents-ia/lab-4/)

Durée : 30 min. Avant : Lab 3

## 1. Créer le droit de payer

1. Refais l’étape 2 du lab 2 avec `factures.payer` : **Include in token scope** sur **On**, et le mapper vers `guichet`.
2. Ajoute-le à `agent-factures`, mais en **Optional**.

**Tu dois obtenir :** `factures.payer` est en **Optional**.

<details><summary>Bon à savoir, ou si ça bloque</summary>

En **Default**, tous ses jetons permettraient de payer. En **Optional**, il doit le demander, et seulement pour payer.

</details>

## 2. Écrire les règles

1. Dans `agents/regles.json` : `plafondSansAccord` à `1000`, et `accordParDemandeur` à `false`. Enregistre.

**Tu dois obtenir :** Le guichet connaît la limite.

## 3. Payer une petite facture

1. Lance :
   ```
   ./labo agents demander payer F-102 pour awa
   ```

**Tu dois obtenir :** « Payée : 640 € ».

## 4. Payer une grosse facture

1. Lance :
   ```
   ./labo agents demander payer F-103 pour awa
   ```
2. Awa essaie de donner elle-même l’accord :
   ```
   ./labo agents accorder F-103 awa
   ```
3. Puis Victor :
   ```
   ./labo agents accorder F-103 victor
   ```

**Tu dois obtenir :** La demande attend. Awa est refusée, car c’est elle qui demande. Avec Victor, la facture est payée.

## 5. Essayer sans personne

1. Lance :
   ```
   ./labo agents demander payer F-101
   ```

**Tu dois obtenir :** « un paiement se fait toujours au nom d’une personne ».

## Vérifie ton travail

```bash
./labo agents 4
```

## Explique-le avec tes mots

<details><summary>Faut-il demander un accord pour tout ?</summary>

Non. Avec cinquante demandes par jour, on clique sur « oui » sans lire. On garde l’accord humain pour ce qui coûte cher ou ne se défait pas.

</details>

<details><summary>Que doit voir Victor avant d’accepter ?</summary>

Qui demande, quel agent, quel montant, quel fournisseur, et pourquoi. « L’agent veut continuer » ne suffit pas pour décider.

</details>

[Tous les labs](README.md) · [Lab suivant](05-la-facture-piegee.md)
