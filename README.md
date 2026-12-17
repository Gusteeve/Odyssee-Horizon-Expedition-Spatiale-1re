# 🚀 Odyssée Horizon — Expédition Spatiale 1re (V10)

Outil pédagogique complet pour la **Première — Enseignement Scientifique** (*Lelivrescolaire.fr — Édition 2023*), utilisable **en classe, en classe inversée et à la maison**.

## 📁 Architecture modulaire (V10)
```text
├── index.html                    # Interface globale, carte spatiale, vaisseau, 13 simulateurs & Tableau de bord Prof
├── core/
│   ├── helpers.js                # Utilitaires scientifiques (SciFmt, AudioFX, SciSVG)
│   ├── visuals.js                # Encarts visuels (photographies documentaires + graphiques scientifiques)
│   ├── sheets-sync.js            # Synchronisation automatique vers votre Google Sheet
│   └── quiz-engine.js            # Moteur centralisé des questionnaires, QCM uniques, indices & diagnostics
├── js/
│   └── chapters/
│       └── ch01.js ... ch13.js   # 13 fichiers chapitres indépendants (Classe Inversée + 3 Notions + Tâche Finale)
├── assets/
│   ├── star_chart_map.jpg        # Carte stellaire unique
│   └── ch01_*.jpg, ch02_*.jpg... # Photographies scientifiques réalistes
├── google_apps_script.gs
└── .nojekyll
```

## ☁️ Déploiement sur GitHub Pages
Téléversez **`index.html`**, le dossier **`core/`**, le dossier **`js/`** et le dossier **`assets/`** à la racine de votre dépôt GitHub (`main`).
