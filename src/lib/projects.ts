import { getCollection, type CollectionEntry } from "astro:content";

/** Projets triés : à la une d'abord, puis par `order`, puis du plus récent au plus ancien. */
export async function getSortedProjects(): Promise<CollectionEntry<"projects">[]> {
  const projects = await getCollection("projects");
  return projects.sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      a.data.order - b.data.order ||
      b.data.date.getTime() - a.data.date.getTime(),
  );
}

/** Date de début au format « novembre 2026 ». */
export function formatMonth(date: Date): string {
  return new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" }).format(date);
}
