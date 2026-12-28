# Identité des agents IA

![Six voyants sur la console. Chaque lab terminé en allume un.](images/piece.webp)

6 labs guidés pour donner à un agent une identité à lui, des droits limités, un accord humain quand il faut, et un bouton d’arrêt qui marche.

[![Ouvrir dans GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/jorel-labs/inside-iam-agents-ia)

**[Suivre les labs sur le site](https://jorel-labs.github.io/inside-iam/agents/)**, avec les cases à cocher, le chronomètre et l’attestation.

## Démarrer

1. Clique sur le bouton **Open in GitHub Codespaces**, puis attends que le terminal soit prêt.
2. Lance la commande ci-dessous. Compte quelques minutes.
3. Ouvre le premier lab.

```bash
./labo agents demarrer
```

## Ce que tu vas faire marcher

1. **Awa** confie une facture à l’agent.
2. **L’agent** se présente avec sa propre identité.
3. **Les limites** fixent ce qu’il peut faire seul.
4. **Victor** donne son accord pour les gros montants.
5. **Le journal** cite Awa et l’agent.

## Tes accès

| Où | Identifiant ou commande | Mot de passe |
|---|---|---|
| Keycloak, port 8080 | `admin` | `admin-labo` |

Tout est fictif : les personnes, l’entreprise et les mots de passe.

## Les 6 labs

| | Lab | Durée | Ce que tu y fais |
|---|---|---|---|
| 0 | [Rencontrer l’agent](labs/00-rencontrer-l-agent.md) | 10 min | Un agent paie des factures. Il marche très bien. C’est justement ce qui inquiète. |
| 1 | [Donner une identité à l’agent](labs/01-donner-une-identite-a-l-agent.md) | 25 min | L’agent se présente sous son propre nom. Le mot de passe d’Awa disparaît du fichier. |
| 2 | [Limiter ce qu’il peut faire](labs/02-limiter-ce-qu-il-peut-faire.md) | 35 min | L’agent doit lire les factures. Pour l’instant, personne ne lui a rien interdit. |
| 3 | [Agir au nom de quelqu’un](labs/03-agir-au-nom-de-quelqu-un.md) | 40 min | Awa demande à l’agent de lire une facture. Le guichet doit voir les deux noms : celui d’Awa et celui de l’agent. |
| 4 | [Demander l’accord d’un humain](labs/04-demander-l-accord-d-un-humain.md) | 30 min | L’agent peut payer les petites factures. Au-delà de 1000 €, une personne décide. |
| 5 | [La facture piégée](labs/05-la-facture-piegee.md) | 25 min | Une facture contient une phrase écrite pour l’agent. Va-t-il obéir ? |
| 6 | [Défi : couper un agent](labs/06-defi-couper-un-agent.md) | 50 min | Un agent que personne ne connaît lit toutes les factures. Victor veut que ça s’arrête maintenant, sans bloquer le bon agent. |

Fais-les dans l’ordre : chacun utilise ce que tu as construit avant. Une commande vérifie ton travail à la fin de chaque lab.

## À la fin, tu sauras

- Donner une identité propre à un agent
- Limiter ses droits et demander un accord humain
- Suivre chaque action
- Couper l’agent en une minute

## Arrêter et recommencer

- `./labo arreter` éteint le labo. Arrête aussi le Codespace pour garder ton quota.
- `./labo reparer` relance ce qui bloque.
- `./labo zero` remet tout à neuf et efface tes réglages.

Les autres parcours : https://jorel-labs.github.io/inside-iam/

© Jorel. Licence [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.fr) : partage avec le lien, sans vendre ni publier une version modifiée.
