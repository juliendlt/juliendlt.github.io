/**
 * Profil affiché sur le site : nom, titre, présentation et liens.
 * Toutes les informations personnelles sont centralisées ici.
 * Le détail du parcours (expériences, formation, certifications) est dans `cv.ts`.
 */

export interface ProfileLink {
  label: string;
  href: string;
}

export const profile = {
  name: "Julien Delmotte",
  initials: "JD",
  title: "Data Engineer",

  // Présentation affichée en tête de l'accueil (2 à 3 phrases).
  intro: [
    "Je conçois des pipelines de données fiables, de l'ingestion brute à la donnée prête à l'analyse.",
    "J'aime les architectures simples, testées et documentées, construites avec Spark, Delta Lake et des outils open source.",
  ],

  // Description courte pour les moteurs de recherche et les aperçus de liens.
  description:
    "Portfolio de Julien Delmotte, Data Engineer : projets de pipelines de données, lakehouse et visualisation, avec code et démos.",

  // Liens externes, affichés dans l'en-tête, l'accueil, le CV et le pied de page.
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/julien-delmotte-5423a2254/" },
    { label: "GitHub", href: "https://github.com/juliendlt" },
  ] satisfies ProfileLink[],

  // CV au format PDF, servi depuis `public/`.
  cvPdf: "/CV_Julien_Delmotte.pdf",

  // Dépôt du code source de ce site, cité en pied de page.
  sourceRepo: "https://github.com/juliendlt/juliendlt.github.io",
};
