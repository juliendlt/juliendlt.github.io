// @ts-check
import { defineConfig } from "astro/config";

// Site servi à la racine du dépôt utilisateur juliendlt.github.io : pas de `base`.
export default defineConfig({
  site: "https://juliendlt.github.io",
  output: "static",
});
