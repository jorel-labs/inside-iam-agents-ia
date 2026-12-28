# Lab 2 : Limiter ce qu’il peut faire

<img src="../images/lab-2.webp" width="180" alt="">

L’agent doit lire les factures. Pour l’instant, personne ne lui a rien interdit.

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-agents-ia/lab-2/)

Durée : 35 min. Avant : Lab 1

## 1. Fermer le guichet

1. Ouvre `agents/regles.json`. Ce sont les règles du guichet, le service qui garde les factures.
2. Mets `exigerAudience` et `exigerDroit` à `true`. Enregistre.
3. Lance :
   ```
   ./labo agents demander lire F-101
   ```

**Tu dois obtenir :** « ce jeton n’est pas fait pour le guichet ».

<details><summary>Bon à savoir, ou si ça bloque</summary>

**Audience** : pour quel service le jeton est fait. **Droit**, ou « scope » : ce qu’on peut y faire.

</details>

## 2. Créer le droit de lire

1. **Client scopes**, **Create client scope**. Name : `factures.lire`. **Include in token scope** : **On**. **Save**.
2. Onglet **Mappers**, **Configure a new mapper**, **Audience**.
3. Name : `vers-guichet`. **Included Client Audience** : `guichet`. **Save**.

**Tu dois obtenir :** Le droit existe, et tout jeton qui le porte est adressé au guichet.

<details><summary>Bon à savoir, ou si ça bloque</summary>

**Include in token scope** est éteint au départ. Sans lui, le guichet ne voit pas le droit : c’est l’oubli le plus fréquent.

</details>

## 3. Le donner à l’agent

1. **Clients**, `agent-factures`, onglet **Client scopes**, **Add client scope** : coche `factures.lire`, puis **Add**, **Default**.

**Tu dois obtenir :** `factures.lire` est dans la liste, en **Default**.

## 4. Essayer

1. Lance :
   ```
   ./labo agents demander lire F-101
   ```
2. Lance :
   ```
   ./labo agents demander payer F-101
   ```

**Tu dois obtenir :** Il lit. Il ne paie pas : « il manque le droit factures.payer ».

## Vérifie ton travail

```bash
./labo agents 2
```

## Explique-le avec tes mots

<details><summary>Pourquoi vérifier l’audience ?</summary>

Sans elle, un jeton reçu par une petite appli peut être rejoué ailleurs. L’audience fait qu’un jeton volé ne sert qu’à un seul endroit.

</details>

<details><summary>Où met-on la limite, dans l’agent ou dans le guichet ?</summary>

Dans le guichet. Un agent peut se tromper ou se laisser convaincre. Le service qui garde les données décide toujours lui-même.

</details>

[Tous les labs](README.md) · [Lab suivant](03-agir-au-nom-de-quelqu-un.md)
