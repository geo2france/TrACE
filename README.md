# TrACE 
Plateforme de visualisation des données Air-Climat-Énergie en région Hauts-de-France 
basée sur la solution [API Dashboard](https://github.com/geo2france/api-dashboard).


## Mise en route

### Installation et test 
```bash
git clone git@github.com:geo2france/TrACE.git
npm install
npm run dev
```

Rendez-vous ensuite sur [http://localhost:5173/](http://localhost:5173/)

### Compilation et déploiement 

```bash
npm run build
```

Le contenu généré dans le dossier `dist` peut être copier sur un serveur http sans configuration particulière.


## Sources de données

Les données présentées dans TrACE sont produites par Atmo Hauts-de-France et l’Observatoire énergie-climat des Hauts-de-France. 

Les jeux de données sources sont accessibles depuis le catalogue de l'Observatoire énergie‑climat des Hauts‑de‑France  [datahub](https://www.geo2france.fr/geonetwork/observatoire_energie_climat/datahub/)

