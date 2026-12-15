/**
 * Contenu du CV interactif (page `/cv/`) : parcours, certifications,
 * compétences et langues. Modifier ce fichier suffit à mettre la page à jour.
 */

export type EntryKind = "experience" | "formation";

export interface TimelineEntry {
  kind: EntryKind;
  /** Entreprise ou établissement. */
  org: string;
  /** Poste ou diplôme. */
  role: string;
  /** Type de contrat (CDI, alternance, stage). */
  contract?: string;
  /** Période affichée. */
  period: string;
  /** Date de début `AAAA-MM`, utilisée pour le tri (du plus récent au plus ancien). */
  start: string;
  /** Poste ou formation en cours. */
  current?: boolean;
  summary: string;
  highlights?: string[];
  tags?: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  /** Date d'obtention, par exemple « Novembre 2026 ». */
  date?: string;
  /** Lien de vérification du certificat. */
  url?: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export const summary =
  "Ingénieur diplômé de l'École Centrale Méditerranée, en alternance pendant trois ans dans le domaine de la data : conception de pipelines, notebooks de recette, rapports Power BI, sur des projets menés en méthodologie agile.";

export const timeline: TimelineEntry[] = [
  {
    kind: "experience",
    org: "RATP · DataFactory",
    role: "Data Engineer",
    contract: "CDI",
    period: "Septembre 2025 – aujourd'hui",
    start: "2025-09",
    current: true,
    summary:
      "J'ai rejoint l'équipe socle, chargée de maintenir en condition opérationnelle et de faire évoluer la plateforme big data de la RATP.",
    highlights: [
      "Évolution des frameworks utilisés par l'ensemble des projets data : ingestion des données, gestion des droits, etc.",
      "Mise en place de tests unitaires, d'intégration et end-to-end sur les frameworks.",
      "Gestion du RUN (incidents, tâches, problèmes) et du BUILD en mode agile (évolutions, nouvelles fonctionnalités).",
    ],
    tags: ["Plateforme big data", "Frameworks d'ingestion", "Tests end-to-end", "RUN & BUILD", "Agile"],
  },
  {
    kind: "experience",
    org: "RATP · DataFactory",
    role: "Data Engineer",
    contract: "Alternance",
    period: "Mai 2024 – Septembre 2025",
    start: "2024-05",
    summary:
      "J'ai travaillé sur plusieurs projets, dont PADA (PAtrimoine DAta) pour la billettique, de son cadrage à sa mise en service. Le projet récupère en temps réel les données de validation des voyageurs sur l'ensemble du réseau RATP : 10 millions de validations par jour.",
    highlights: [
      "Modélisation des relations entre les tables.",
      "Développement de pipelines de données en temps réel, avec Spark Streaming en Scala.",
      "Réalisation de notebooks de recette sur Databricks pour vérifier l'intégrité des données.",
    ],
    tags: ["Scala", "Spark Streaming", "Databricks", "Temps réel", "Modélisation"],
  },
  {
    kind: "experience",
    org: "Renault Group · Roumanie",
    role: "Data Engineer",
    contract: "Stage",
    period: "Mars – Mai 2024",
    start: "2024-03",
    summary:
      "Stage dans le service Data de Renault Group en Roumanie. J'ai mis en place les traitements d'ingestion des données de contrôle qualité provenant des différentes usines de production.",
    highlights: [
      "Conception et développement de pipelines d'ingestion en batch avec Apache Beam en Java.",
      "Implémentation des tests unitaires qui valident les transformations effectuées lors de l'ingestion.",
    ],
    tags: ["Java", "Apache Beam", "Batch", "Tests unitaires"],
  },
  {
    kind: "formation",
    org: "École Centrale Méditerranée",
    role: "Diplôme d'ingénieur",
    contract: "Alternance",
    period: "2022 – 2025",
    start: "2022-09",
    summary: "Diplôme d'ingénieur en alternance, spécialité informatique et mathématiques.",
    tags: ["Informatique", "Mathématiques"],
  },
  {
    kind: "formation",
    org: "Lycée Blaise Pascal · Orsay",
    role: "Classes préparatoires",
    period: "2020 – 2022",
    start: "2020-09",
    summary: "Classes préparatoires aux grandes écoles, option PC (physique-chimie).",
  },
];

export const certifications: Certification[] = [
  {
    name: "Databricks Certified Data Engineer Associate",
    issuer: "Databricks",
    // À compléter : date d'obtention et lien de vérification du certificat.
    // date: "…",
    // url: "https://credentials.databricks.com/…",
  },
];

export const skills: SkillGroup[] = [
  { label: "Langages et traitement", items: ["Scala", "Spark", "Python", "SQL"] },
  { label: "Cloud et plateformes", items: ["AWS", "Databricks"] },
  { label: "Outils", items: ["Git", "Power BI"] },
];

export const languages = [
  { name: "Français", level: "Natif" },
  { name: "Anglais", level: "B2 · TOEIC 895/990" },
];

/** Parcours trié du plus récent au plus ancien. */
export const sortedTimeline = [...timeline].sort((a, b) => b.start.localeCompare(a.start));

export const kindLabels: Record<EntryKind, string> = {
  experience: "Expérience",
  formation: "Formation",
};
