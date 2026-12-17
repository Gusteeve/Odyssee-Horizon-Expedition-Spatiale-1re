/* ============================================================================
   ODYSSÉE HORIZON — EXPÉDITION SPATIALE 1re (Enseignement Scientifique)
   Chapitre 08 — Fichier modulaire autonome (Lelivrescolaire.fr 1re 2023)
   Contient : Fiche cours, 3 Grandes Notions (Découverte + Approfondissement),
              Tâche Finale complexe & Défi du Labo.
   ============================================================================ */
window.CHAPTERS_DATA = window.CHAPTERS_DATA || {};

CHAPTERS_DATA[8] = {
      missionTitle: "Expédition Géodésique : D'Ératosthène au méridien de Delambre & Méchain",
      labTitle: "Défi du Labo : Calculer une circonférence planétaire et un trajet orthodromique",
      methodSheet: `
        <h4 style="color:#0D9488;margin:0 0 6px;">1. Rotondité de la Terre &amp; Ératosthène</h4>
        <p><strong>Aristote</strong> avance des preuves observationnelles : ombre circulaire de la Terre sur la Lune (éclipses), changement de constellations du Nord au Sud, disparition des navires sous l'horizon.</p>
        <p><strong>Ératosthène</strong> (~200 av. J.-C.) mesure l'angle <span class="math-inline">α ≈ 7,2°</span> à Alexandrie au solstice d'été (0° à Syène) et utilise la proportionnalité : <span class="math-inline">L_méridien = d × (360° / α) ≈ 40 000 km</span> (rayon <span class="math-inline">R_T ≈ 6 371 km</span>).</p>
        <h4 style="color:#0D9488;margin:12px 0 6px;">2. Delambre &amp; Méchain · Coordonnées géographiques</h4>
        <p>En 1792–1799, <strong>Delambre et Méchain</strong> mesurent l'arc Dunkerque–Barcelone par <strong>triangulation</strong> (loi des sinus) pour définir le <strong>mètre</strong> (1/10 000 000 du quart du méridien).</p>
        <p>Tout point est repéré par sa <strong>latitude φ</strong> (−90° à +90°, Nord/Sud par rapport à l'équateur) et sa <strong>longitude λ</strong> (−180° à +180°, Est/Ouest par rapport à Greenwich). Le plus court chemin entre deux points sur la sphère est un arc de grand cercle : l'<strong>orthodromie</strong>.</p>`,
      m1: [
        () => ({
          skillId: 'C8_ARISTOTE', skillLabel: 'Preuves historiques de la rotondité',
          prompt: "Quel argument <strong>Aristote</strong> utilise-t-il dès l'Antiquité pour prouver la sphéricité de la Terre ?",
          type: 'mcq', choices: [
            "L'ombre portée par la Terre sur la Lune lors d'une éclipse lunaire est toujours circulaire",
            "Les photographies satellites prises depuis l'espace",
            "La datation au Carbone 14 des roches",
            "La loi de Wien appliquée au Soleil"
          ], answer: 0, explanation: "Une sphère est le seul solide dont l'ombre portée est toujours circulaire quelle que soit son orientation."
        }),
        () => ({
          skillId: 'C8_METRE', skillLabel: 'Définition historique du mètre',
          prompt: "Quelle méthode géométrique Delambre et Méchain ont-ils utilisée pour mesurer le méridien Paris–Barcelone et définir le mètre ?",
          type: 'mcq', choices: ["La triangulation (mesures d'angles et loi des sinus)", "La datation radioactive", "L'échantillonnage sonore", "L'effet de serre"],
          answer: 0, explanation: "La triangulation permet de calculer de grandes distances en ne mesurant qu'une base au sol et des angles."
        }),
        () => ({
          skillId: 'C8_COORD', skillLabel: 'Latitude et longitude',
          prompt: "Quelle coordonnée géographique indique la position <strong>Nord / Sud</strong> par rapport à l'équateur ?",
          type: 'mcq', choices: ["La latitude φ (entre −90° et +90°)", "La longitude λ (entre −180° et +180°)", "L'altitude", "L'albédo"],
          answer: 0, explanation: "Les parallèles donnent la latitude φ (Nord/Sud) ; les méridiens donnent la longitude λ (Est/Ouest)."
        }),
        () => ({
          skillId: 'C8_ORTHO', skillLabel: 'Orthodromie (plus court chemin)',
          prompt: "Sur une sphère comme la Terre, comment appelle-t-on le plus court chemin entre deux villes ?",
          type: 'mcq', choices: ["L'orthodromie (arc de grand cercle)", "Un parallèle", "Une ligne droite sur carte Mercator", "Un épicycle"],
          answer: 0, explanation: "Le plus court chemin sur une sphère suit un grand cercle (dont le centre est le centre de la Terre), appelé orthodromie."
        })
      ],
      m2: [
        () => {
          const d = SciFmt.pick([800, 785, 820]);
          const alpha = 7.2;
          const L = Math.round(d * 360 / alpha);
          return {
            skillId: 'C8_ERAT_CALC', skillLabel: 'Appliquer la proportionnalité d\'Ératosthène',
            prompt: `Entre deux villes sur un même méridien distantes de <span class="math-inline">d = ${d} km</span>, l'écart angulaire vaut <span class="math-inline">α = 7,2°</span>. Quelle circonférence terrestre <span class="math-inline">L</span> obtient-on (en km) ?`,
            type: 'number', unit: 'km', answer: L, displayAnswer: `${L} km`,
            hints: ["360° / 7,2° = 50.", `Multipliez ${d} par 50.`],
            diagnose(raw) {
              if (SciFmt.matchNum(raw, L / (2 * Math.PI), 0.05)) return "Vous avez calculé le RAYON au lieu de la CIRCONFÉRENCE !";
              return null;
            },
            explanation: `L = ${d} × (360 / 7,2) = ${d} × 50 = <strong>${L} km</strong>.`
          };
        },
        () => {
          const dLat = SciFmt.pick([9, 18, 36]);
          const dist = Math.round(40000 * dLat / 360);
          return {
            skillId: 'C8_ARC_MERIDIEN', skillLabel: 'Distance sur un même méridien',
            prompt: `Deux villes ont la même longitude mais leurs latitudes diffèrent de <span class="math-inline">${dLat}°</span>. Sachant qu'un méridien complet (360°) mesure <span class="math-inline">40 000 km</span>, quelle distance les sépare (en km, arrondi à l'entier) ?`,
            type: 'number', unit: 'km', answer: dist, displayAnswer: `${dist} km`,
            hints: [`Utilisez la proportionnalité : d = 40 000 × (${dLat} / 360).`],
            explanation: `d = 40 000 × ${dLat} / 360 ≈ <strong>${dist} km</strong>.`
          };
        }
      ],
      m3: [
        () => ({
          skillId: 'C8_SVG_ERAT', skillLabel: 'Analyser le schéma géométrique d\'Ératosthène',
          prompt: "Sur le schéma d'Ératosthène ci-dessous, pourquoi l'angle au centre de la Terre entre Syène et Alexandrie est-il <strong>égal</strong> à l'angle α mesuré à l'ombre de l'obélisque ?",
          svgHtml: SciSVG.eratosthenes(7.2),
          type: 'mcq', choices: [
            "Parce que les rayons solaires arrivent parallèles sur Terre : ce sont des angles alternes-internes (ou correspondants)",
            "Parce que la Terre est plate",
            "Parce que Syène est au pôle Nord",
            "Parce que la Lune dévie les rayons"
          ], answer: 0, explanation: "Le Soleil étant très éloigné, ses rayons sont parallèles : les angles formés avec la verticale d'Alexandrie sont égaux."
        })
      ],
      m4() {
        return [
          {
            dossier: "<strong>Expédition Géodésique (1/4) :</strong> Des astronomes mesurent une exoplanète sphérique par la méthode d'Ératosthène. Deux stations sur un même méridien sont distantes de <span class='math-inline'>d = 1 200 km</span>.",
            skillId: 'C8_M4_1', skillLabel: 'Fraction de cercle',
            prompt: "L'écart angulaire mesuré entre les deux stations est <span class='math-inline'>α = 12°</span>. Combien de fois cet arc rentre-t-il dans un tour complet (360°) ?",
            type: 'number', unit: 'fois', answer: 30, displayAnswer: '30',
            hints: ["Divisez 360 par 12."], explanation: "360 / 12 = <strong>30</strong>."
          },
          {
            dossier: "<strong>Expédition Géodésique (2/4) :</strong> Avec 30 arcs de 1 200 km pour un tour complet :",
            skillId: 'C8_M4_2', skillLabel: 'Circonférence de l\'exoplanète',
            prompt: "Quelle est la circonférence de cette exoplanète (en km) ?",
            type: 'number', unit: 'km', answer: 36000, displayAnswer: '36 000 km',
            hints: ["Multipliez 1 200 par 30."], explanation: "1 200 × 30 = <strong>36 000 km</strong>."
          },
          {
            dossier: "<strong>Expédition Géodésique (3/4) :</strong> Rappel : circonférence <span class='math-inline'>L = 2πR</span>.",
            skillId: 'C8_M4_3', skillLabel: 'Rayon de l\'exoplanète',
            prompt: "Calculez le rayon R de cette exoplanète (en km, arrondi à la dizaine).",
            type: 'number', unit: 'km', answer: 5730, displayAnswer: '5 730 km',
            hints: ["R = 36 000 / (2 × π) ≈ 36 000 / 6,283."], explanation: "R = 36 000 / (2π) ≈ <strong>5 730 km</strong>."
          },
          {
            dossier: "<strong>Expédition Géodésique (4/4) :</strong> Deux bases sont situées à la même latitude 45° N mais à 180° de longitude d'écart.",
            skillId: 'C8_M4_4', skillLabel: 'Trajet le plus court',
            prompt: "Quel trajet est le plus court entre ces deux bases ?",
            type: 'mcq', choices: ["Passer par le pôle Nord (arc de grand cercle / orthodromie)", "Suivre le parallèle 45° N vers l'Est", "Passer par l'équateur"],
            answer: 0, hints: ["Le méridien passant par le pôle est un grand cercle (90° d'écart), alors que le 45e parallèle n'est pas un grand cercle."],
            explanation: "Passer par le pôle Nord suit un grand cercle (90° d'arc) : c'est l'orthodromie !"
          }
        ];
      },
      m5() {
        return [
          {
            dossier: "<strong>Défi du Labo (1/2) :</strong> Un vol Paris (48° N, 2° E) – Tokyo (35° N, 140° E) passe très au Nord (près de la Sibérie / Arctique) sur un planisphère.",
            skillId: 'C8_LAB_1', skillLabel: 'Comprendre une trajectoire aérienne',
            prompt: "Pourquoi cet avion ne vole-t-il pas en ligne droite horizontale sur le planisphère ?",
            type: 'mcq', choices: ["Il suit l'orthodromie (grand cercle sur la sphère), qui paraît courbe sur une carte plate", "À cause des vents solaires", "Pour éviter le méridien de Greenwich"],
            answer: 0, explanation: "Une projection plane déforme les grands cercles : l'orthodromie courbe vers le pôle est bien le chemin le plus court."
          },
          {
            dossier: "<strong>Défi du Labo (2/2) :</strong> Le quart du méridien terrestre mesure ~10 000 km.",
            skillId: 'C8_LAB_2', skillLabel: 'Longueur d\'un degré de latitude',
            prompt: "À combien de km correspond environ <strong>1° de latitude</strong> le long d'un méridien (arrondi à l'entier) ?",
            type: 'number', unit: 'km', answer: 111, displayAnswer: '111 km',
            explanation: "10 000 km / 90° ≈ <strong>111 km</strong> par degré de latitude."
          }
        ];
      }
    };

// === V8 : PARCOURS STRUCTURÉ PAR GRANDES NOTIONS (CLASSE & MAISON) ===
window.CHAPTERS_DATA[8].notions = [
  {
    "id": "n1",
    "num": 1,
    "title": "Preuves de la rotondité & méthode d'Ératosthène",
    "subtitle": "Aristote, Syène–Alexandrie (7,2°) & circonférence terrestre",
    "problematique": "Comment Ératosthène a-t-il réussi à mesurer le rayon de la Terre dès l'Antiquité avec un simple bâton ?",
    "docBadge": "DOC. COURS · CH.8 — ACTIVITÉ 1",
    "docContent": "<strong>De l'observation à la mesure géométrique (IIIe s. av. J.-C.) :</strong><br>\n      • <strong>Preuves d'Aristote</strong> : l'ombre circulaire de la Terre sur la Lune lors d'une éclipse lunaire ; la disparition progressive de la coque des navires à l'horizon ; le changement des constellations selon la latitude.<br>\n      • <strong>Méthode d'Ératosthène</strong> : au solstice d'été à midi, le Soleil éclaire le fond d'un puits à <strong>Syène</strong> (angle 0°) tandis qu'un obélisque à <strong>Alexandrie</strong> (800 km au Nord sur le même méridien) projette une ombre formant un angle <strong>α = 7,2°</strong> (soit 1/50 de 360°).<br>\n      • Par proportionnalité : <strong>C / 360° = d / α</strong> ⇒ C ≈ 50 × 800 = <strong>40 000 km</strong> (R ≈ 6 370 km).",
    "retenir": "La sphéricité de la Terre est connue depuis l'Antiquité (Aristote). Ératosthène a mesuré sa circonférence (~40 000 km) grâce à la proportionnalité entre l'angle α des rayons solaires et la distance d sur un même méridien : C / 360° = d / α.",
    "decouverte": [
      {
        "skillId": "C8_DEC_N1_1",
        "skillLabel": "Découverte : Preuve d'Aristote",
        "prompt": "Quelle observation astronomique simple a permis à Aristote de prouver que la Terre est sphérique ?",
        "type": "mcq",
        "choices": [
          "L'ombre de la Terre sur la Lune lors d'une éclipse lunaire est toujours circulaire",
          "Le Soleil se lève à l'Ouest",
          "La Lune est carrée",
          "Les nuages se déplacent en ligne droite"
        ],
        "answer": 0,
        "explanation": "Seule une sphère projette une ombre toujours circulaire quelle que soit son orientation."
      },
      {
        "skillId": "C8_DEC_N1_2",
        "skillLabel": "Découverte : Proportionnalité d'Ératosthène",
        "prompt": "Entre Syène et Alexandrie (distantes de 800 km), Ératosthène mesure α = 7,2°, soit 1/50 d'un tour complet (360°). Quelle circonférence (en km) obtient-il ?",
        "type": "number",
        "unit": "km",
        "answer": 40000,
        "displayAnswer": "40 000 km",
        "explanation": "C = 50 × 800 = <strong>40 000 km</strong>."
      },
      {
        "skillId": "C8_DEC_N1_3",
        "skillLabel": "Découverte : Hypothèse sur les rayons solaires",
        "prompt": "Quelle hypothèse géométrique sur les rayons du Soleil est indispensable dans la démonstration d'Ératosthène ?",
        "type": "mcq",
        "choices": [
          "Les rayons solaires arrivent parallèles entre eux sur Terre (car le Soleil est très loin)",
          "Les rayons solaires tournent autour de la Terre",
          "Les rayons solaires s'arrêtent à l'équateur",
          "Le Soleil est plus petit que la Terre"
        ],
        "answer": 0,
        "explanation": "Le parallélisme des rayons solaires permet d'utiliser les angles alternes-internes pour égaler l'angle de l'ombre à l'angle au centre de la Terre."
      }
    ],
    "app_skills": [
      "C8_ARISTOTE",
      "C8_ERAT_CALC",
      "C8_SVG_ERAT"
    ]
  },
  {
    "id": "n2",
    "num": 2,
    "title": "Triangulation & naissance historique du mètre",
    "subtitle": "Delambre & Méchain, loi des sinus & quart de méridien",
    "problematique": "Comment les astronomes de la Révolution française ont-ils mesuré le méridien avec une précision inédite pour définir le mètre ?",
    "docBadge": "DOC. COURS · CH.8 — ACTIVITÉ 2",
    "docContent": "<strong>Expédition Delambre &amp; Méchain (1792–1799) :</strong><br>\n      • Pour créer une unité de longueur universelle, l'Académie des sciences définit en 1791 le <strong>mètre</strong> comme la <strong>dix-millionième partie (1 / 10 000 000) du quart du méridien terrestre</strong> (du pôle Nord à l'équateur = 10 000 km).<br>\n      • Plutôt que de dérouler une règle de Dunkerque à Barcelone, Delambre et Méchain utilisent la <strong>triangulation</strong> : on mesure une seule petite base au sol puis uniquement des <strong>angles</strong> entre clochers et sommets (loi des sinus).",
    "retenir": "La méthode de triangulation (Delambre et Méchain, 1792–1799) permet de calculer de grandes distances en ne mesurant que des angles et une base de référence. Le mètre a ainsi été défini comme 1/10 000 000 du quart de méridien terrestre.",
    "decouverte": [
      {
        "skillId": "C8_DEC_N2_1",
        "skillLabel": "Découverte : Définition historique du mètre",
        "prompt": "Comment le mètre a-t-il été historiquement défini en 1791 à partir des dimensions de la Terre ?",
        "type": "mcq",
        "choices": [
          "Comme la dix-millionième partie du quart d'un méridien terrestre",
          "Comme la longueur du pied du roi",
          "Comme la distance Paris–Lyon divisée par 1 000",
          "Comme le diamètre de la Lune"
        ],
        "answer": 0,
        "explanation": "Un quart de méridien (pôle → équateur) mesure ainsi par définition 10 000 km = 10 000 000 m."
      },
      {
        "skillId": "C8_DEC_N2_2",
        "skillLabel": "Découverte : Principe de la triangulation",
        "prompt": "Quel est le principal avantage pratique de la triangulation sur le terrain ?",
        "type": "mcq",
        "choices": [
          "Mesurer des angles est beaucoup plus rapide et précis que mesurer de longues distances au sol",
          "Elle ne nécessite aucun instrument optique",
          "Elle fonctionne uniquement sur une Terre plate",
          "Elle évite d'utiliser la trigonométrie"
        ],
        "answer": 0,
        "explanation": "À partir d'une seule base mesurée avec soin, une chaîne de triangles permet de franchir montagnes et rivières en mesurant seulement des angles."
      },
      {
        "skillId": "C8_DEC_N2_3",
        "skillLabel": "Découverte : Longueur d'un méridien complet",
        "prompt": "Sachant qu'un quart de méridien vaut 10 000 km, combien mesure le tour complet d'un méridien (en km) ?",
        "type": "number",
        "unit": "km",
        "answer": 40000,
        "displayAnswer": "40 000 km",
        "explanation": "4 × 10 000 km = <strong>40 000 km</strong>."
      }
    ],
    "app_skills": [
      "C8_METRE",
      "C8_ARC_MERIDIEN"
    ]
  },
  {
    "id": "n3",
    "num": 3,
    "title": "Repérage sur la sphère & orthodromie",
    "subtitle": "Latitude, longitude & plus court chemin sur un grand cercle",
    "problematique": "Pourquoi un avion allant de Paris à Tokyo survole-t-il le grand Nord au lieu de suivre une ligne droite sur un planisphère ?",
    "docBadge": "DOC. COURS · CH.8 — ACTIVITÉ 3",
    "docContent": "<strong>Coordonnées géographiques &amp; routes aériennes :</strong><br>\n      • Tout point de la Terre est repéré par deux angles : la <strong>latitude</strong> (Nord/Sud par rapport à l'équateur, 0° à 90°) et la <strong>longitude</strong> (Est/Ouest par rapport au méridien de Greenwich, 0° à 180°).<br>\n      • Sur une sphère, le <strong>plus court chemin</strong> entre deux points n'est pas le parallèle mais l'arc de <strong>grand cercle</strong> (cercle de même centre que la Terre) passant par ces deux points : c'est l'<strong>orthodromie</strong>.",
    "retenir": "Un lieu est repéré par sa latitude (parallèles, N/S) et sa longitude (méridiens, E/O). Le plus court chemin sur la sphère terrestre est l'orthodromie, portée par un grand cercle (qui paraît courbée sur une carte plane).",
    "decouverte": [
      {
        "skillId": "C8_DEC_N3_1",
        "skillLabel": "Découverte : Latitude vs Longitude",
        "prompt": "Quelle coordonnée géographique indique la position d'une ville au Nord ou au Sud de l'équateur ?",
        "type": "mcq",
        "choices": [
          "La latitude",
          "La longitude",
          "L'altitude",
          "La déclinaison magnétique"
        ],
        "answer": 0,
        "explanation": "La latitude se mesure en degrés Nord ou Sud par rapport à l'équateur (0°)."
      },
      {
        "skillId": "C8_DEC_N3_2",
        "skillLabel": "Découverte : Définition de l'orthodromie",
        "prompt": "Sur une sphère, quelle courbe représente le plus court chemin entre deux villes ?",
        "type": "mcq",
        "choices": [
          "L'arc de grand cercle (orthodromie)",
          "Le parallèle de même latitude",
          "Un zigzag méridien-parallèle",
          "La ligne droite tracée sur un planisphère de Mercator"
        ],
        "answer": 0,
        "explanation": "L'orthodromie (arc de grand cercle centré au centre de la Terre) est toujours la trajectoire la plus courte."
      },
      {
        "skillId": "C8_DEC_N3_3",
        "skillLabel": "Découverte : Distance sur un méridien",
        "prompt": "Sachant que 1° sur un méridien correspond à environ 111 km, quelle distance sépare deux villes sur le même méridien distantes de <strong>10° de latitude</strong> ?",
        "type": "number",
        "unit": "km",
        "answer": 1110,
        "displayAnswer": "1 110 km",
        "explanation": "10 × 111 = <strong>1 110 km</strong>."
      }
    ],
    "app_skills": [
      "C8_COORD",
      "C8_ORTHO"
    ]
  }
];
window.CHAPTERS_DATA[8].tacheFinale = window.CHAPTERS_DATA[8].m4;

// === V9 : CLASSE INVERSÉE (CAPSULE VIDÉO + BANQUE QCM UNIQUE) ===
window.CHAPTERS_DATA[8].classeInversee = {
  "title": "La forme de la Terre (Vidéo Bilan)",
  "channel": "Éditions Lelivrescolaire.fr",
  "duration": "2 min 52",
  "youtubeId": "oESrsnOKFwA",
  "url": "https://www.youtube.com/watch?v=oESrsnOKFwA",
  "objectif": "Comprendre les preuves de la sphéricité terrestre, la méthode d'Ératosthène, la triangulation de Delambre & Méchain et le repérage sphérique.",
  "pool": [
    {
      "skillId": "C8_VID_1",
      "skillLabel": "Vidéo Ch.8 · Preuves de sphéricité",
      "prompt": "Quelle observation de l'Antiquité montre que la Terre est sphérique ?",
      "type": "mcq",
      "choices": [
        "L'ombre circulaire de la Terre sur la Lune lors d'une éclipse de Lune",
        "Le nombre de jours dans une semaine",
        "La couleur bleue du ciel",
        "Le fait que les rivières coulent vers la mer"
      ],
      "answer": 0,
      "explanation": "Aristote a noté que l'ombre portée par la Terre sur la Lune est toujours un arc de cercle."
    },
    {
      "skillId": "C8_VID_2",
      "skillLabel": "Vidéo Ch.8 · Méthode d'Ératosthène",
      "prompt": "Quelles deux grandeurs Ératosthène a-t-il utilisées pour calculer la circonférence de la Terre ?",
      "type": "mcq",
      "choices": [
        "La masse de la Terre et sa vitesse",
        "La distance Syène–Alexandrie et l'angle d'ombre α = 7,2° au solstice d'été",
        "La hauteur des pyramides et le rayon de la Lune",
        "Le temps d'un tour du monde en avion"
      ],
      "answer": 1,
      "explanation": "Par proportionnalité C / 360° = d / 7,2°, il obtint ~40 000 km dès le IIIe siècle av. J.-C."
    },
    {
      "skillId": "C8_VID_3",
      "skillLabel": "Vidéo Ch.8 · Triangulation",
      "prompt": "Quelle méthode géométrique Delambre et Méchain ont-ils utilisée au XVIIIe siècle entre Dunkerque et Barcelone ?",
      "type": "mcq",
      "choices": [
        "Le chronométrage d'un train",
        "Le GPS par satellite",
        "La triangulation (mesure d'angles successifs et loi des sinus)",
        "Un fil à plomb géant"
      ],
      "answer": 2,
      "explanation": "La triangulation permet de calculer de longues distances en mesurant principalement des angles entre points élevés."
    },
    {
      "skillId": "C8_VID_4",
      "skillLabel": "Vidéo Ch.8 · Définition du mètre",
      "prompt": "Comment le mètre a-t-il été défini en 1791 grâce à la mesure du méridien terrestre ?",
      "type": "mcq",
      "choices": [
        "1 / 100 de la hauteur de la Tour Eiffel",
        "La distance parcourue par le son en 1 seconde",
        "1 / 1 000 du rayon de la Lune",
        "1 / 10 000 000 du quart de méridien (pôle Nord → équateur)"
      ],
      "answer": 3,
      "explanation": "Un quart de méridien vaut ainsi 10 000 km, soit 40 000 km pour un méridien complet."
    },
    {
      "skillId": "C8_VID_5",
      "skillLabel": "Vidéo Ch.8 · Rayon terrestre",
      "prompt": "Quel est l'ordre de grandeur du rayon moyen de la Terre ?",
      "type": "mcq",
      "choices": [
        "Environ 6 370 km",
        "Environ 150 000 000 km",
        "Environ 40 000 km",
        "Environ 640 km"
      ],
      "answer": 0,
      "explanation": "R = C / (2π) ≈ 40 000 / 6,28 ≈ 6 370 km."
    },
    {
      "skillId": "C8_VID_6",
      "skillLabel": "Vidéo Ch.8 · Latitude & Longitude",
      "prompt": "Quelles deux coordonnées angulaires repèrent précisément n'importe quel point à la surface de la Terre ?",
      "type": "mcq",
      "choices": [
        "La vitesse et l'altitude",
        "La latitude (Nord/Sud) et la longitude (Est/Ouest)",
        "Le rayon et la masse",
        "La température et la pression"
      ],
      "answer": 1,
      "explanation": "Latitude par rapport à l'équateur (parallèles) et longitude par rapport au méridien de Greenwich (méridiens)."
    },
    {
      "skillId": "C8_VID_7",
      "skillLabel": "Vidéo Ch.8 · Orthodromie",
      "prompt": "Comment s'appelle le plus court chemin entre deux points à la surface d'une sphère ?",
      "type": "mcq",
      "choices": [
        "La spirale",
        "Le parallèle",
        "L'orthodromie (arc de grand cercle)",
        "La tangente"
      ],
      "answer": 2,
      "explanation": "L'orthodromie suit un grand cercle de même centre que la Terre."
    },
    {
      "skillId": "C8_VID_8",
      "skillLabel": "Vidéo Ch.8 · Méridien vs Parallèle",
      "prompt": "Tous les méridiens terrestres ont-ils la même longueur ?",
      "type": "mcq",
      "choices": [
        "Non, seul l'équateur est un méridien",
        "Oui, et les parallèles aussi",
        "Non, ils rétrécissent vers l'Est",
        "Oui, ce sont tous des demi-grands cercles (~20 000 km), contrairement aux parallèles qui rétrécissent vers les pôles"
      ],
      "answer": 3,
      "explanation": "Tous les méridiens relient les deux pôles et ont la même longueur, alors que les parallèles diminuent de l'équateur aux pôles."
    }
  ]
};
// === V11 : COMPLÉMENTS APPROFONDISSEMENT CIBLÉS (CH.8 — 0 HORS-SUJET) ===
window.CHAPTERS_DATA[8].m2.push(
  () => {
    const d = SciFmt.pick([800, 900, 1000]);
    const angle = SciFmt.pick([7.2, 8, 9]);
    const circ = Math.round((d * 360) / angle);
    return {
      skillId: 'C8_ERAT_PARAM', skillLabel: 'Calcul d\'Ératosthène (paramétré)',
      prompt: `Deux villes situées sur le même méridien sont distantes de <strong>${d} km</strong>. Au solstice, l'écart angulaire mesuré entre les rayons solaires vaut <strong>${String(angle).replace('.', ',')}°</strong>. Quelle circonférence terrestre (en <strong>km</strong>) en déduit-on ?`,
      type: 'number', unit: 'km', answer: circ, displayAnswer: `${circ} km`,
      hints: ["Proportionnalité : Circonférence / 360° = d / angle.", `Calculez (${d} × 360) / ${String(angle).replace('.', ',')}.`],
      explanation: `Circonférence = (${d} × 360) / ${String(angle).replace('.', ',')} = <strong>${circ} km</strong>.`
    };
  },
  () => {
    const base = SciFmt.pick([10, 12, 15, 20]);
    const res = base; // triangle équilatéral ou 30°/30° -> utilisons sin(30°)=0.5 et sin(90°)=1 : c = 2*base
    const hyp = base * 2;
    return {
      skillId: 'C8_SINUS_PARAM', skillLabel: 'Loi des sinus en triangulation (paramétré)',
      prompt: `Dans un triangle géodésique ABC, le côté opposé à l'angle Â = 30° (sin 30° = 0,5) mesure <strong>${base} km</strong>. Quelle est la longueur (en <strong>km</strong>) du côté opposé à l'angle Ĉ = 90° (sin 90° = 1) ?`,
      type: 'number', unit: 'km', answer: hyp, displayAnswer: `${hyp} km`,
      hints: ["Loi des sinus : a / sin(Â) = c / sin(Ĉ).", `Calculez c = ${base} × (1 / 0,5).`],
      explanation: `D'après la loi des sinus : c = a × sin(90°) / sin(30°) = ${base} / 0,5 = <strong>${hyp} km</strong>.`
    };
  },
  () => ({
    skillId: 'C8_DELAMBRE_JUSTIFY', skillLabel: 'Justification · Pourquoi la triangulation ?',
    prompt: "Expliquez en 1 à 2 phrases pourquoi Delambre et Méchain ont utilisé la triangulation (angles + 1 base) plutôt que de mesurer directement Dunkerque–Barcelone à la règle.",
    type: 'justify',
    minGroups: 2,
    keywordGroups: [
      { label: 'angles plus précis / faciles', terms: ['angle', 'visee', 'precis', 'facile', 'theodolite'] },
      { label: 'relief / obstacles / longueur', terms: ['obstacle', 'relief', 'montagne', 'riviere', 'long', 'difficile', 'impossib'] },
      { label: 'une seule base + loi des sinus', terms: ['base', 'sinus', 'triangle', 'calcul'] }
    ],
    modelAnswer: "Mesurer 1 000 km au sol est impraticable à cause du relief et des obstacles : la triangulation ne nécessite qu'une courte base au sol et des mesures d'angles précises entre clochers/sommets.",
    hints: ["Comparez la difficulté de mesurer une distance au sol sur des montagnes/rivières avec la mesure d'angles au viseur."],
    explanation: "La <strong>triangulation</strong> évite les <strong>obstacles du relief</strong> : il suffit de mesurer avec précision une courte <strong>base</strong> puis des <strong>angles</strong> pour calculer toute la chaîne par la loi des sinus."
  }),
  () => {
    const dLat = SciFmt.pick([10, 15, 20, 30]);
    const dist = Math.round((dLat / 360) * 40000);
    return {
      skillId: 'C8_LAT_KM_PARAM', skillLabel: 'Distance sur un méridien (paramétré)',
      prompt: `Sachant que la circonférence terrestre vaut environ 40 000 km, quelle distance (en <strong>km</strong>, arrondie à l'unité) sépare deux villes sur le même méridien dont l'écart de latitude est de <strong>${dLat}°</strong> ?`,
      type: 'number', unit: 'km', answer: dist, displayAnswer: `${dist} km`,
      hints: ["L = (Δφ / 360) × 40 000 km.", `Calculez (${dLat} / 360) × 40 000.`],
      explanation: `L = (${dLat} / 360) × 40 000 ≈ <strong>${dist} km</strong> (soit ~111 km par degré de latitude).`
    };
  },
  () => ({
    skillId: 'C8_ORTHO_VS_LOXO', skillLabel: 'Orthodromie sur une carte plane',
    prompt: "Pourquoi la trajectoire la plus courte d'un avion Paris–New York apparaît-elle courbée vers le nord (Groenland) sur un planisphère de Mercator ?",
    type: 'mcq',
    choices: [
      "Parce que le plus court chemin sur une sphère est un arc de grand cercle (orthodromie), qui se projette en courbe sur une carte plane",
      "Parce que les pilotes évitent l'océan Atlantique par sécurité",
      "Parce que la Terre est plate au niveau de l'équateur",
      "Parce que le vent souffle toujours vers le pôle Nord"
    ],
    answer: 0,
    hints: ["Une projection plane (Mercator) déforme les distances aux hautes latitudes."],
    explanation: "Sur une sphère, le plus court chemin est l'arc de grand cercle (orthodromie), qui apparaît incurvé vers les pôles sur une projection plane."
  })
);
window.CHAPTERS_DATA[8].notions[0].app_skills.push('C8_ERAT_PARAM');
window.CHAPTERS_DATA[8].notions[1].app_skills.push('C8_SINUS_PARAM', 'C8_DELAMBRE_JUSTIFY');
window.CHAPTERS_DATA[8].notions[2].app_skills.push('C8_LAT_KM_PARAM', 'C8_ORTHO_VS_LOXO');
