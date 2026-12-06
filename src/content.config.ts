import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * Collection des projets : un fichier Markdown par projet dans
 * `src/content/projects/`. Le nom du fichier (sans extension) donne l'URL
 * `/projets/<slug>/`. Seuls les fichiers `*.md` sont chargés : le modèle
 * `_modele.md.example` est ignoré.
 */
const projects = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().min(1),
        summary: z.string().min(1),
        date: z.coerce.date(),
        status: z.enum(["en ligne", "en cours", "archivé"]),
        tags: z.array(z.string()).default([]),
        stack: z.array(z.string()).default([]),
        repo: z.url({ protocol: /^https?$/ }).optional(),
        demo: z.url({ protocol: /^https?$/ }).optional(),
        embed: z.boolean().default(false),
        cover: image().optional(),
        order: z.number().default(100),
        featured: z.boolean().default(false),
      })
      .refine((project) => !project.embed || project.demo, {
        message: "`embed: true` demande une URL `demo`.",
        path: ["embed"],
      }),
});

export const collections = { projects };
