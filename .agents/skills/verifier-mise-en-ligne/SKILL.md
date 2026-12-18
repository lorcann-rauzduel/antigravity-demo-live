---
name: verifier-mise-en-ligne
description: >-
  Vérifie que le site en ligne correspond au dernier commit de main.
  Ne pas utiliser pour mettre le site en ligne.
---

# Vérifier la mise en ligne

Site : https://lorcann-rauzduel.github.io/antigravity-demo-live/

1. Lire le dernier commit de main avec `git rev-parse origin/main`.
2. Lire le commit en ligne avec l'outil deployed_version de site-check.
3. Vérifier la page avec l'outil check_page et le texte « dépenses ».
4. Rendre : commit attendu, commit en ligne, identiques ou non.
