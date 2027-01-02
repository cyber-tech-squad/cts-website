# Cyber Tech Squad — site officiel

Site du club de cybersécurité de l’Université Alioune Diop de Bambey (UADB). Il présente le club, son histoire, son équipe, ses activités, ses ressources, sa veille et sa boutique. Le formulaire d’adhésion enregistre les demandes dans Supabase.

## Choix techniques

| Outil                           | Rôle et raison du choix                                                                                                                                                                                                                               |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Next.js 15 / App Router**     | Organise les pages et routes API dans `src/app`. Les pages éditoriales sont rendues côté serveur, ce qui évite d’envoyer la logique de lecture des fichiers au navigateur et produit du HTML indexable.                                               |
| **React 19**                    | Compose l’interface en composants réutilisables. Les interactions isolées (menus, filtres, formulaire, onglets) sont des composants client; les pages restent côté serveur par défaut.                                                                |
| **TypeScript strict**           | Vérifie les contrats entre contenu, composants et services avant le build. `noUnusedLocals` et `noUnusedParameters` aident à repérer du code devenu inutile.                                                                                          |
| **Tailwind CSS 4**              | Fournit les classes utilitaires pour la mise en page responsive sans ajouter de bibliothèque de composants. Les couleurs et tokens du thème sont des variables CSS partagées.                                                                         |
| **CSS local**                   | Complète Tailwind pour les règles transversales et les ajustements précis par page. Ces feuilles sont importées par leur layout ou leur page et sont encore utilisées; voir [Styles et thèmes](#styles-et-thèmes).                                    |
| **Decap CMS**                   | Donne au bureau une interface d’édition Git basée sur des fichiers, sans service CMS séparé à héberger. Les changements éditoriaux sont versionnés dans GitHub. Son authentification OAuth doit être configurée avant d’ouvrir `/admin` aux éditeurs. |
| **Markdown et YAML**            | Markdown convient aux articles et descriptions longues; le parseur `yaml` lit les fichiers YAML structurés (membres, produits, partenaires et présentation), qui restent faciles à relire dans une Pull Request.                                      |
| **Zod**                         | Valide à l’exécution les contenus lus depuis le dépôt et les données du formulaire. TypeScript seul ne valide pas les fichiers ni les requêtes HTTP au moment de l’exécution.                                                                         |
| **Supabase PostgreSQL**         | Stocke les demandes d’adhésion, qui sont des données transactionnelles. Le contenu public reste dans Git: il n’a pas besoin d’une base de données pour chaque affichage. La clé `service_role` reste côté serveur.                                    |
| **Cloudflare Turnstile**        | Vérifie les demandes d’adhésion côté serveur et réduit le spam sans imposer un CAPTCHA classique. Le formulaire ne peut pas être envoyé tant que les clés publiques et secrètes ne sont pas configurées.                                              |
| **Resend**                      | Envoie un accusé de réception après l’enregistrement d’une demande. Il est facultatif: sans ses variables, l’adhésion est enregistrée mais aucun email de confirmation n’est envoyé.                                                                  |
| **Vercel**                      | Cible de déploiement prévue pour Next.js, avec builds et prévisualisations liés au dépôt Git. Le plan et les limites doivent être validés pour l’usage réel du club; le projet ne garantit donc pas un coût nul.                                      |
| **GitHub Actions**              | Vérifie formatage, types et build sur les Pull Requests et les mises à jour de `main`, avant déploiement.                                                                                                                                             |
| **Poppins via `next/font`**     | Fournit la police du site et laisse Next.js préparer les fichiers de police au build, sans requête de police externe au chargement.                                                                                                                   |
| **Lucide React et React Icons** | Lucide fournit les icônes d’interface; React Icons fournit notamment les marques des plateformes cyber affichées sur la page Ressources.                                                                                                              |
| **Prettier**                    | Harmonise le format du code, du contenu et de la configuration; `npm run check` le combine au contrôle TypeScript.                                                                                                                                    |

Le budget visé est de **0 €/mois**, mais les offres gratuites, quotas, conditions d’usage et besoins de trafic des fournisseurs peuvent changer. Les coûts de domaine, d’emails, de fonctions ou de dépassement de quotas ne sont pas garantis à zéro.

## Démarrage

Prérequis: Node.js 24.x et npm. `.nvmrc` et `package.json` déclarent la version Node attendue.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Le site démarre sur <http://localhost:3000>. Les pages éditoriales fonctionnent sans clés externes. Le formulaire d’adhésion requiert Supabase et Turnstile configurés.

## Structure

```text
content/
  about/       Histoire et fondateurs (YAML)
  blog/        Articles (Markdown + frontmatter)
  events/      Événements (Markdown + frontmatter)
  partners/    Partenaires (YAML)
  shop/        Produits (YAML)
  team/        Personnes et pôles de l’organigramme (YAML)
public/
  admin/       Application Decap CMS et config.yml
  images/      Photos du club, logos et images boutique
  partners/    Logos des partenaires
  team/        Photos du bureau
src/
  app/         Pages App Router, métadonnées, API et styles propres aux pages
  components/  Navigation, grilles, formulaires et composants de page
  lib/         Lecture/validation du contenu, types et règles métier
    server/    Intégrations serveur pour adhésions, Turnstile, Supabase et Resend
  styles/      Styles partagés des pages éditoriales
supabase/
  migrations/  Schéma SQL versionné de la table des adhésions
.github/
  workflows/   Vérifications continues
```

### Styles et thèmes

Les fichiers CSS présents ont des responsabilités distinctes et sont importés dans le code:

- `src/app/globals.css` définit les tokens, styles de base, navigation, boutons et thème clair/sombre.
- `src/components/home/home-theme.css` fournit les styles partagés avec la landing page et les pages éditoriales qui utilisent `HomeShell`.
- `src/styles/cts-pages.css` porte les cartes, grilles et styles des pages utilisant `PageShell`.
- `src/app/apropos/apropos.css` contient les ajustements mobiles de la page À propos.
- `src/app/ressources/ressources.css` contient les ajustements mobiles de Ressources.

Le thème est choisi depuis la préférence système, puis la sélection de l’utilisateur est conservée dans `localStorage`. Un petit script dans le layout applique le thème avant le rendu de la page pour limiter le flash au chargement. Ne supprimez pas une feuille CSS sans vérifier son import et ses classes dans les composants correspondants.

## Contenu et CMS

`src/lib/content.ts` lit les fichiers sous `content/`, parse Markdown/YAML et valide les objets avec Zod. Les pages transmettent ensuite ces objets aux composants d’affichage.

La configuration `/admin` est dans `public/admin/config.yml`. Elle gère la présentation/fondateurs, le blog, les événements, l’organigramme, la boutique et les partenaires. L’arbre de l’équipe est éditorial: un fichier décrit une personne ou un pôle, avec `parent` et `order` pour construire les relations et leur ordre. Ne modifiez pas `TeamGrid` pour ajouter ou déplacer un membre.

Les fichiers médias ajoutés dans Decap sont configurés pour être écrits sous `public/images/uploads` et versionnés avec le contenu. Le backend est réglé sur `cyber-tech-squad/cts-website`, branche `main`. Avant la première connexion, configurez un fournisseur OAuth GitHub ou Git Gateway compatible avec Decap; le YAML ne crée pas à lui seul cette authentification.

La narration principale de la page À propos et les fondateurs viennent du CMS. Certains textes de présentation réutilisables (objectifs, approche, identité) sont encore des constantes dans `src/app/apropos/apropos-data.ts`; les coordonnées sont centralisées dans `src/lib/club-info.ts`.

## Pages et API

- `/` — landing page, activités, événements, boutique et contacts du club
- `/apropos` — histoire, mission et identité du club
- `/equipe` — organigramme et partenaires
- `/activites` — formats et calendrier des activités
- `/events` et `/events/[slug]` — liste et détail des événements CMS
- `/shop` — produits et actions de commande
- `/ressources` — plateformes et outils de cybersécurité
- `/blog` et `/blog/[slug]` — articles de veille
- `/adhesion` — demande d’adhésion
- `/admin` — interface Decap CMS
- `POST /api/members` — validation et enregistrement d’une demande
- `/contact` — redirection permanente vers la section contact de l’accueil

## Variables d’environnement

| Variable                         | Usage                               | Obligatoire |
| -------------------------------- | ----------------------------------- | ----------- |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Affichage du widget Turnstile       | Adhésion    |
| `TURNSTILE_SECRET_KEY`           | Vérification Turnstile côté serveur | Adhésion    |
| `SUPABASE_URL`                   | Projet PostgreSQL Supabase          | Adhésion    |
| `SUPABASE_SERVICE_ROLE_KEY`      | Insertion serveur dans `members`    | Adhésion    |
| `RESEND_API_KEY`                 | Envoi de l’accusé de réception      | Non         |
| `RESEND_FROM_EMAIL`              | Expéditeur vérifié chez Resend      | Non         |

Mettez les valeurs locales dans `.env.local`, ignoré par Git. Ne publiez jamais `SUPABASE_SERVICE_ROLE_KEY`. `NEXT_PUBLIC_SITE_URL` n’est pas nécessaire au code actuel et n’est donc pas demandé dans `.env.example`.

## Sécurité des adhésions

`src/app/api/members/route.ts` rejette les requêtes qui déclarent une autre origine, limite la taille du corps et valide les champs avec Zod. `src/lib/server/membership-service.ts` vérifie Turnstile, puis insère dans Supabase. La migration `supabase/migrations/0001_members.sql` active RLS sans politique publique; l’accès d’écriture utilise uniquement la clé serveur.

Les en-têtes CSP, HSTS, X-Frame-Options, `nosniff`, Referrer-Policy et Permissions-Policy sont déclarés dans `next.config.ts`. La CSP autorise `unsafe-eval` uniquement en développement pour le rafraîchissement de Next.js. Toute nouvelle intégration externe doit être ajoutée explicitement aux directives nécessaires.

## Contrôles et déploiement

```bash
npm run format       # Formate les fichiers pris en charge
npm run format:check # Contrôle Prettier
npm run typecheck    # Contrôle TypeScript sans émettre de fichiers
npm run check        # Formatage + types
npm run build        # Build de production
```

La CI `.github/workflows/ci.yml` utilise `npm ci`, `npm run check` et `npm run build` sur les Pull Requests vers `main` et les pushes sur `main`. Le déploiement Vercel doit être connecté au dépôt et utiliser la branche configurée comme branche de production. Configurez séparément Preview et Production pour Turnstile, Supabase et Resend. Une règle GitHub peut rendre le contrôle CI obligatoire avant fusion.

Avant la production, il reste à configurer et tester l’OAuth Decap, les secrets des services, le projet Supabase et sa migration, les domaines Turnstile, l’expéditeur Resend et le plan Vercel choisi. Les intégrations ne sont pas opérationnelles tant que ces comptes, domaines et clés ne sont pas configurés.
