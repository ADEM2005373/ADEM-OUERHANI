Variantes et consignes d'utilisation pour génération du portfolio

Variante A — Next.js + TypeScript (SSR/SSG recommandé)
- Idéale si vous voulez SEO renforcé et optimisation d'images via `next/image`.
- Structure: `app/` ou `pages/`, `components/`, `public/`, `styles/`.
- Build: `npm run build` (Next deploy on Vercel recommended).
- Notes: utiliser `getStaticProps` pour les projets, générer sitemap et pages individuelles statiques.

Variante B — Vite + React + TypeScript (SPA statique)
- Idéale pour un site 100% statique sans serveur.
- Structure: `src/`, `public/`.
- Build: `npm run build` (sortie dans `dist`).
- Notes: utiliser modals ou routing client-side (React Router) pour pages projets.

Consignes d'utilisation (pour générateur ou développeur)
- Remplacer les données de `src/data/siteData.ts` pour personnaliser textes, liens et projets.
- Ajouter le CV PDF dans `public/CV-Adem-Ouerhani.pdf`.
- Remplacer les images et favicons dans `public/`.
- Configurer le formulaire de contact: Formspree, Netlify Forms ou webhook externe.
- Vérifier `manifest.json` et ajouter icons appropriés.
- Pour déployer: Vercel (Next.js) ou Netlify/Vercel (Vite). Mettre en place variables d'environnement si nécessaire.

Note: le projet fourni dans ce dépôt suit la Variante B (Vite + React + TS).