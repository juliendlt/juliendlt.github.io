# Portfolio – Julien Delmotte, Data Engineer

Site statique publié sur <https://juliendlt.github.io>, construit avec
[Astro](https://astro.build) et du CSS natif. Polices auto-hébergées
(Fontsource), aucun appel externe, aucun traceur.

## Lancer en local

Prérequis : Node.js 22.23 ou plus récent (Node 24 conseillé).

```bash
npm install        # installer les dépendances
npm run dev        # serveur de développement : http://localhost:4321
npm run build      # construire le site dans dist/
npm run preview    # servir dist/ pour vérifier le rendu final
```

## Arborescence

```
src/
  content.config.ts         schéma de la collection « projects » (zod)
  content/projects/         un fichier Markdown par projet
    _modele.md.example      modèle commenté, non chargé par le site
  data/profile.ts           nom, titre, présentation, liens, chemin du CV PDF
  data/cv.ts                contenu du CV : parcours, certifications, compétences
  layouts/BaseLayout.astro  gabarit commun : <head>, meta Open Graph, en-tête, pied
  components/               carte de projet, badge de statut, icônes
  lib/projects.ts           tri des projets, format des dates
  pages/
    index.astro             accueil : présentation et grille des projets
    cv.astro                CV interactif : /cv/
    projets/[slug].astro    page d'un projet : /projets/<slug>/
    404.astro               page introuvable
  styles/global.css         styles, thème clair et sombre
public/                     fichiers servis tels quels (favicon, CV PDF)
.github/workflows/deploy.yml  build et publication GitHub Pages
```

## Personnaliser le profil

Tout se trouve dans `src/data/profile.ts` : présentation (2 à 3 phrases),
description pour les moteurs de recherche, liens (LinkedIn, GitHub).

## Mettre à jour le CV

- **CV interactif** (`/cv/`) : modifier `src/data/cv.ts` (parcours,
  certifications, compétences, langues). Une certification peut
  recevoir une date (`date`) et un lien de vérification (`url`).
- **CV PDF** : remplacer `public/CV_Julien_Delmotte.pdf`. Le chemin est défini
  par `cvPdf` dans `src/data/profile.ts`.

## Ajouter un projet

1. Copier le modèle : `src/content/projects/_modele.md.example` vers
   `src/content/projects/<slug>.md`. Le nom du fichier donne l'URL
   `/projets/<slug>/` (minuscules, chiffres, tirets).
2. Remplir l'en-tête YAML :

   | Champ      | Obligatoire | Contenu                                                    |
   |------------|-------------|------------------------------------------------------------|
   | `title`    | oui         | titre du projet                                            |
   | `summary`  | oui         | une phrase                                                 |
   | `date`     | oui         | date de début, `AAAA-MM-JJ`                                |
   | `status`   | oui         | `"en ligne"`, `"en cours"` ou `"archivé"`                  |
   | `tags`     | non         | thèmes, affichés sur la page du projet                     |
   | `stack`    | non         | technologies                                               |
   | `repo`     | non         | URL du code source                                         |
   | `demo`     | non         | URL de la démo                                             |
   | `embed`    | non         | `true` : démo intégrée dans la page (exige `demo`)         |
   | `cover`    | non         | image, chemin relatif au fichier (ex. `./images/x.png`)    |
   | `order`    | non         | ordre d'affichage croissant (défaut : 100)                 |
   | `featured` | non         | `true` : mis en avant, affiché en premier                   |

3. Écrire le corps en Markdown (sections `##`).
4. Vérifier avec `npm run build` : un champ manquant ou invalide arrête le build
   avec un message qui nomme le fichier et le champ.

Rien d'autre à modifier : l'accueil et la page du projet
sont générés à partir de la collection. Pour retirer un projet, supprimer son
fichier (ou passer son statut à `"archivé"` pour le garder visible).

## Déployer

Le workflow `.github/workflows/deploy.yml` construit le site et le publie à
chaque push sur `main` (ou à la main depuis l'onglet Actions).

Mise en place, une seule fois :

1. Créer le dépôt GitHub `juliendlt.github.io` et y pousser la branche `main`.
2. Dans **Settings → Pages**, choisir la source **GitHub Actions**.
3. Le premier push sur `main` (ou un lancement manuel du workflow) publie le
   site sur <https://juliendlt.github.io>.

Les projets ayant leur propre dépôt publié sur Pages (ex. `venturi`) sont servis
sous `https://juliendlt.github.io/<dépôt>/` : ne pas créer de page portant le
même chemin dans ce site.
