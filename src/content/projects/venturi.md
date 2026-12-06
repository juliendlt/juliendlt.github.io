---
title: "VENTURI – éolien terrestre en France"
summary: "Pipeline lakehouse qui croise le registre des éoliennes OREOL, la production RTE eco2mix et le vent Open-Meteo, publié sur une carte interactive avec supervision."
date: 2026-11-01
status: "en ligne"
tags:
  - Data Engineering
  - Lakehouse
  - Spark
  - Delta Lake
  - Open data
  - CI/CD
stack:
  - Python
  - PySpark
  - Delta Lake
  - Stockage objet S3 (Backblaze B2)
  - GitHub Actions
  - Leaflet
  - pydantic
  - uv
  - pytest
repo: "https://github.com/juliendlt/venturi"
demo: "https://juliendlt.github.io/venturi/"
embed: true
order: 1
featured: true
---

## Le besoin

Analyser les pertes de production éolienne et leurs causes. Pour cela, le projet
compare le parc déclaré (où sont les éoliennes, quelle puissance installée) à la
production effectivement mesurée et au vent observé sur chaque territoire.

## L'architecture

- Architecture médaillon **landing → bronze → silver → gold**, écrite en PySpark,
  avec des tables Delta Lake.
- Tables Delta stockées sur un stockage objet compatible S3.
- Ports et adaptateurs : les accès aux systèmes externes (HTTP, stockage,
  supervision) sont des interfaces, dont l'implémentation est choisie par des
  fichiers de configuration YAML.
- Jobs orchestrés toutes les heures par GitHub Actions.
- Carte statique publiée sur GitHub Pages.

## Les données

- **OREOL** : registre des parcs éoliens et de leurs aérogénérateurs.
- **RTE eco2mix régional** temps réel, via la plateforme ODRÉ.
- **Open-Meteo** : vitesse du vent à 100 m.
- **france-geojson** : contours des régions et des départements.

Les données sont publiées sous Licence Ouverte Etalab 2.0 et CC BY 4.0.

## Ce que montre la démo

- Une navigation par niveaux : France → région → département → parc → éolienne.
- Le taux de charge régional publié par RTE.
- Le vent à hauteur de nacelle.
- Un onglet Supervision : exécutions des jobs, journaux et fraîcheur de chaque source.
