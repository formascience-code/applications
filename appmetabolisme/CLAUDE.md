# Consignes pour Claude Code

- La documentation du projet se trouve dans `doc/` (`doc/DOCUMENTATION.md`). Elle doit toujours refléter le code.
- Tout changement qui rend la documentation inexacte (structure, fonctionnalités, configuration, déploiement, données) doit être accompagné de la mise à jour de `doc/` **dans le même commit**.
- La branche principale est `main` (production Vercel).
- Le site est statique (`public/`), sans build. Après avoir modifié un fichier mis en cache par le service worker, incrémenter `VERSION` dans `public/sw.js`.
