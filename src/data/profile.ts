/**
 * Profil affiché sur le site : nom, titre, présentation et liens.
 * Toutes les informations personnelles sont centralisées ici.
 */

export interface ProfileLink {
  label: string;
  href: string;
}

export const profile = {
  name: "Julien Delmotte",
  title: "Data Engineer",

  // À personnaliser : présentation affichée en tête de l'accueil (2 à 3 phrases).
  intro: [
    "Je conçois des pipelines de données fiables, de l'ingestion brute à la donnée prête à l'analyse.",
    "J'aime les architectures simples, testées et documentées, construites avec Spark, Delta Lake et des outils open source.",
    "Ce site présente mes projets, avec leur code source et des démos en ligne.",
  ],

  // À personnaliser : description courte pour les moteurs de recherche et les aperçus de liens.
  description:
    "Portfolio de Julien Delmotte, Data Engineer : projets de pipelines de données, lakehouse et visualisation, avec code et démos.",

  links: [
    { label: "GitHub", href: "https://github.com/juliendlt" },
    // À personnaliser : décommenter et compléter avec les vraies adresses.
    // { label: "LinkedIn", href: "https://www.linkedin.com/in/<identifiant>/" },
    // { label: "E-mail", href: "mailto:<adresse>" },
  ] satisfies ProfileLink[],

  // Dépôt du code source de ce site, cité en pied de page.
  sourceRepo: "https://github.com/juliendlt/juliendlt.github.io",
};
