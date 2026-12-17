/* ============================================================================
   ODYSSÉE HORIZON — EXPÉDITION SPATIALE 1re (Enseignement Scientifique)
   Chapitre 06 — Fichier modulaire autonome (Lelivrescolaire.fr 1re 2023)
   Contient : Fiche cours, 3 Grandes Notions (Découverte + Approfondissement),
              Tâche Finale complexe & Défi du Labo.
   ============================================================================ */
window.CHAPTERS_DATA = window.CHAPTERS_DATA || {};

CHAPTERS_DATA[6] = {
      missionTitle: "Bilan Énergétique : De la feuille de chlorophylle au métabolisme humain",
      labTitle: "Défi du Labo : Rendement photosynthétique et puissance thermique d'un sportif",
      methodSheet: `
        <h4 style="color:#D97706;margin:0 0 6px;">1. La photosynthèse</h4>
        <p>Les végétaux chlorophylliens convertissent l'<strong>énergie lumineuse</strong> en <strong>énergie chimique</strong> (matière organique / glucose) à partir de CO₂ et d'H₂O, en libérant du O₂. À l'échelle de la planète, le rendement photosynthétique est d'environ <strong>1 %</strong> (et ~0,1 % à l'échelle de la biosphère globale).</p>
        <p>La <strong>chlorophylle</strong> absorbe surtout dans le <strong>bleu (~450 nm)</strong> et le <strong>rouge (~660 nm)</strong>, et réfléchit le vert.</p>
        <h4 style="color:#D97706;margin:12px 0 6px;">2. Respiration, fermentation et bilan thermique humain</h4>
        <p>Les cellules utilisent la matière organique par <strong>respiration</strong> (avec O₂, rendement élevé) ou <strong>fermentation</strong> (sans O₂). Chez l'humain, la température corporelle (~37 °C) résulte d'un équilibre entre production de chaleur (métabolisme, ~100 W au repos) et pertes (rayonnement IR, conduction, convection, évaporation/transpiration).</p>`,
      m1: [
        () => ({
          skillId: 'C6_CONVERSION', skillLabel: 'Conversion énergétique photosynthétique',
          prompt: "Quelle conversion d'énergie réalise la photosynthèse ?",
          type: 'mcq', choices: ["Énergie lumineuse → Énergie chimique", "Énergie thermique → Énergie nucléaire", "Énergie chimique → Énergie lumineuse", "Énergie mécanique → Énergie électrique"],
          answer: 0, explanation: "Les molécules organiques synthétisées (glucose) stockent l'énergie solaire sous forme d'énergie chimique."
        }),
        () => ({
          skillId: 'C6_COULEUR_VERT', skillLabel: 'Couleur verte des feuilles',
          prompt: "Pourquoi les feuilles des végétaux apparaissent-elles <strong>vertes</strong> à nos yeux ?",
          type: 'mcq', choices: [
            "La chlorophylle absorbe le bleu et le rouge, mais absorbe très peu le vert qui est réfléchi/transmis",
            "La chlorophylle absorbe uniquement la lumière verte",
            "Les feuilles émettent leur propre lumière verte par fusion",
            "Le CO₂ est un gaz vert"
          ], answer: 0, explanation: "Une surface nous paraît de la couleur des radiations qu'elle n'absorbe pas et renvoie vers nos yeux."
        }),
        () => ({
          skillId: 'C6_RENDEMENT', skillLabel: 'Ordre de grandeur du rendement',
          prompt: "Quel est l'ordre de grandeur de la part de l'énergie solaire reçue par une feuille réellement convertie en matière organique ?",
          type: 'mcq', choices: ["Environ 1 %", "Environ 50 %", "Environ 95 %", "Environ 30 %"],
          answer: 0, explanation: "Moins de 1 % de l'énergie solaire incidente sur la planète est utilisé par la photosynthèse."
        }),
        () => ({
          skillId: 'C6_PUISS_HUMAIN', skillLabel: 'Puissance thermique humaine au repos',
          prompt: "Quelle est l'ordre de grandeur de la puissance thermique libérée par un être humain au repos ?",
          type: 'mcq', choices: ["Environ 100 W", "Environ 1 W", "Environ 10 000 W", "Environ 0,01 W"],
          answer: 0, explanation: "Un adulte au repos dissipe environ 100 W (soit ~8 640 kJ/jour ≈ 2 060 kcal/jour)."
        })
      ],
      m2: [
        () => {
          const kcal = SciFmt.pick([2000, 2400, 2500]);
          const kj = Math.round(kcal * 4.18);
          return {
            skillId: 'C6_KCAL_KJ', skillLabel: 'Convertir kcal en kJ',
            prompt: `L'apport énergétique journalier d'un lycéen est de <span class="math-inline">${kcal} kcal</span>. Convertissez cette énergie en <strong>kJ</strong> (sachant que <span class="math-inline">1 kcal = 4,18 kJ</span>).`,
            type: 'number', unit: 'kJ', answer: kj, displayAnswer: `${kj} kJ`,
            hints: ["Multipliez la valeur en kcal par 4,18."],
            diagnose(raw) {
              if (SciFmt.matchNum(raw, kcal / 4.18, 0.05)) return "Vous avez divisé au lieu de multiplier ! 1 kcal vaut 4,18 kJ, donc le nombre de kJ est plus grand.";
              return null;
            },
            explanation: `${kcal} × 4,18 = <strong>${kj} kJ</strong>.`
          };
        },
        () => ({
          skillId: 'C6_RESP_FERM', skillLabel: 'Respiration vs Fermentation',
          prompt: "Quelle différence majeure oppose la respiration cellulaire et la fermentation ?",
          type: 'mcq', choices: [
            "La respiration consomme du dioxygène (O₂) et libère beaucoup plus d'énergie que la fermentation (anaérobie)",
            "La fermentation consomme du O₂ et la respiration n'en utilise pas",
            "Seule la fermentation produit du CO₂",
            "La respiration n'existe que chez les animaux"
          ], answer: 0, hints: ["Pensez à la présence ou non de dioxygène (O₂)."],
          explanation: "La respiration est aérobie (oxydation complète du glucose) ; la fermentation est anaérobie (oxydation incomplète)."
        })
      ],
      m3: [
        () => ({
          skillId: 'C6_SVG_CHLORO', skillLabel: 'Lire un spectre d\'absorption chlorophyllien',
          prompt: "D'après le spectre d'absorption ci-dessous, sous quelle lumière monochromatique une plante réalise-t-elle la photosynthèse la <strong>plus faible</strong> ?",
          svgHtml: SciSVG.chlorophyllSpectrum(),
          type: 'mcq', choices: ["Lumière verte (~550 nm)", "Lumière bleue (~450 nm)", "Lumière rouge (~660 nm)"],
          answer: 0, explanation: "L'absorption est minimale dans le vert (~550 nm) : la photosynthèse y est presque nulle."
        }),
        () => ({
          skillId: 'C6_SVG_PICS', skillLabel: 'Longueurs d\'onde absorbées',
          prompt: "Vers quelles deux longueurs d'onde la chlorophylle présente-t-elle ses pics d'absorption sur le graphique ?",
          svgHtml: SciSVG.chlorophyllSpectrum(),
          type: 'mcq', choices: ["~450 nm (bleu) et ~660 nm (rouge)", "~550 nm (vert) et ~800 nm (IR)", "~200 nm (UV) et ~550 nm (vert)"],
          answer: 0, explanation: "Les pics caractéristiques de la chlorophylle sont dans le bleu (~450 nm) et le rouge (~660 nm)."
        })
      ],
      m4() {
        return [
          {
            dossier: "<strong>Bilan Énergétique (1/4) :</strong> Un champ de blé reçoit <span class='math-inline'>5,0 × 10⁶ kJ/m²</span> d'énergie solaire sur une saison. Son rendement photosynthétique est de <strong>1 %</strong>.",
            skillId: 'C6_M4_1', skillLabel: 'Énergie chimique stockée',
            prompt: "Quelle énergie chimique (en kJ/m²) est stockée par ce champ de blé ?",
            type: 'number', unit: 'kJ/m²', answer: 50000, displayAnswer: '50 000 kJ/m²',
            hints: ["1 % = 0,01 × 5 000 000."], explanation: "5 000 000 × 0,01 = <strong>50 000 kJ/m²</strong>."
          },
          {
            dossier: "<strong>Bilan Énergétique (2/4) :</strong> Un élève de Première consomme en moyenne <span class='math-inline'>9 000 kJ/jour</span>.",
            skillId: 'C6_M4_2', skillLabel: 'Puissance moyenne sur 24 h',
            prompt: "Sachant qu'une journée dure <span class='math-inline'>86 400 s</span>, quelle puissance moyenne (en W, arrondie à l'entier) libère son corps ?",
            type: 'number', unit: 'W', answer: 104, displayAnswer: '104 W',
            hints: ["Convertissez 9 000 kJ en joules (9 000 000 J).", "P = E / Δt = 9 000 000 / 86 400."],
            explanation: "P = 9 000 000 / 86 400 ≈ <strong>104 W</strong>."
          },
          {
            dossier: "<strong>Bilan Énergétique (3/4) :</strong> En plein été (35 °C), le corps doit évacuer davantage de chaleur pendant un footing.",
            skillId: 'C6_M4_3', skillLabel: 'Mécanisme de thermorégulation',
            prompt: "Quel mécanisme devient prépondérant pour évacuer l'excès de chaleur lors d'un effort intense par forte chaleur ?",
            type: 'mcq', choices: ["L'évaporation de la sueur (transpiration)", "La conduction thermique vers l'air", "La photosynthèse cutanée"],
            answer: 0, hints: ["Le changement d'état liquide → vapeur absorbe beaucoup d'énergie thermique."],
            explanation: "La vaporisation de la sueur prélève de l'énergie thermique à la peau et refroidit efficacement le corps."
          },
          {
            dossier: "<strong>Bilan Énergétique (4/4) :</strong> Dans une salle de classe de 30 élèves (100 W chacun), la puissance thermique totale vaut :",
            skillId: 'C6_M4_4', skillLabel: 'Puissance thermique d\'une classe',
            prompt: "Quelle puissance totale en <strong>kW</strong> dégagent 30 élèves au repos ?",
            type: 'number', unit: 'kW', answer: 3, displayAnswer: '3 kW',
            hints: ["30 × 100 W = 3 000 W = … kW."], explanation: "30 × 100 = 3 000 W = <strong>3 kW</strong> (l'équivalent de deux radiateurs !)."
          }
        ];
      },
      m5() {
        return [
          {
            dossier: "<strong>Défi du Labo (1/2) :</strong> Un sportif dépense 1 800 kJ en 1 heure (3 600 s) de course.",
            skillId: 'C6_LAB_1', skillLabel: 'Puissance à l\'effort',
            prompt: "Quelle est sa puissance énergétique moyenne pendant cette heure (en W) ?",
            type: 'number', unit: 'W', answer: 500, displayAnswer: '500 W',
            explanation: "1 800 000 J / 3 600 s = <strong>500 W</strong> (5 fois la puissance au repos !)."
          },
          {
            dossier: "<strong>Défi du Labo (2/2) :</strong> Le rendement mécanique du muscle humain est d'environ 25 %.",
            skillId: 'C6_LAB_2', skillLabel: 'Part dissipée en chaleur',
            prompt: "Sur ces 500 W, quelle puissance (en W) est dissipée sous forme de <strong>chaleur</strong> ?",
            type: 'number', unit: 'W', answer: 375, displayAnswer: '375 W',
            explanation: "75 % de l'énergie devient de la chaleur : 500 × 0,75 = <strong>375 W</strong>."
          }
        ];
      }
    };

// === V8 : PARCOURS STRUCTURÉ PAR GRANDES NOTIONS (CLASSE & MAISON) ===
window.CHAPTERS_DATA[6].notions = [
  {
    "id": "n1",
    "num": 1,
    "title": "Photosynthèse & absorption par la chlorophylle",
    "subtitle": "Spectre d'absorption, couleur verte & synthèse de biomasse",
    "problematique": "Comment les végétaux chlorophylliens captent-ils l'énergie lumineuse pour produire leur matière organique ?",
    "docBadge": "DOC. COURS · CH.6 — ACTIVITÉ 1",
    "docContent": "<strong>Spectre d'absorption de la chlorophylle :</strong><br>\n      • Les pigments chlorophylliens absorbent fortement les radiations <strong>bleues (~440 nm)</strong> et <strong>rouges (~660 nm)</strong>, mais n'absorbent pratiquement pas le <strong>vert (~550 nm)</strong>, qui est réfléchi/transmis → c'est pourquoi les feuilles nous apparaissent vertes !<br>\n      • <strong>Bilan de la photosynthèse</strong> : <strong>6 CO₂ + 6 H₂O + Énergie lumineuse → C₆H₁₂O₆ (glucose) + 6 O₂</strong>.<br>\n      • Elle convertit l'<strong>énergie lumineuse</strong> en <strong>énergie chimique</strong> stockée dans la biomasse.",
    "retenir": "La photosynthèse convertit l'énergie lumineuse en énergie chimique (matière organique) grâce à la chlorophylle, qui absorbe les radiations bleues et rouges et réfléchit le vert.",
    "decouverte": [
      {
        "skillId": "C6_DEC_N1_1",
        "skillLabel": "Découverte : Pourquoi les plantes sont vertes",
        "prompt": "Pourquoi les feuilles des végétaux chlorophylliens apparaissent-elles vertes à la lumière blanche ?",
        "type": "mcq",
        "choices": [
          "Parce que la chlorophylle absorbe le bleu et le rouge et renvoie le vert",
          "Parce que la chlorophylle absorbe uniquement la lumière verte",
          "Parce que le Soleil n'émet que du vert",
          "Parce que le dioxygène est vert"
        ],
        "answer": 0,
        "explanation": "Un objet a la couleur des radiations qu'il diffuse : la chlorophylle n'absorbe pas le vert et le renvoie vers nos yeux."
      },
      {
        "skillId": "C6_DEC_N1_2",
        "skillLabel": "Découverte : Conversion énergétique",
        "prompt": "Quelle conversion d'énergie est réalisée lors de la photosynthèse ?",
        "type": "mcq",
        "choices": [
          "Énergie lumineuse → Énergie chimique",
          "Énergie chimique → Énergie lumineuse",
          "Énergie nucléaire → Énergie mécanique",
          "Énergie thermique → Énergie électrique"
        ],
        "answer": 0,
        "explanation": "La photosynthèse stocke l'énergie lumineuse du Soleil sous forme d'énergie chimique dans les molécules organiques."
      },
      {
        "skillId": "C6_DEC_N1_3",
        "skillLabel": "Découverte : Réactifs de la photosynthèse",
        "prompt": "Quelles molécules minérales la plante utilise-t-elle pour synthétiser du glucose grâce à la lumière ?",
        "type": "mcq",
        "choices": [
          "Le dioxyde de carbone (CO₂) et l'eau (H₂O)",
          "Le dioxygène (O₂) et le glucose",
          "Le diazote (N₂) uniquement",
          "Le méthane (CH₄) et le sel"
        ],
        "answer": 0,
        "explanation": "La photosynthèse consomme du CO₂ et de l'eau (H₂O) et rejette du dioxygène (O₂)."
      }
    ],
    "app_skills": [
      "C6_CONVERSION",
      "C6_COULEUR_VERT",
      "C6_SVG_CHLORO",
      "C6_SVG_PICS"
    ]
  },
  {
    "id": "n2",
    "num": 2,
    "title": "Rendement photosynthétique & chaînes alimentaires",
    "subtitle": "Faible rendement global (~1 %) & entrée d'énergie dans la biosphère",
    "problematique": "Quelle fraction de l'énergie solaire reçue par une forêt ou un champ est effectivement stockée en biomasse ?",
    "docBadge": "DOC. COURS · CH.6 — ACTIVITÉ 2",
    "docContent": "<strong>Un rendement global très modeste mais vital :</strong><br>\n      • À l'échelle d'un écosystème ou de la planète, moins de <strong>1 %</strong> (souvent ~0,1 % à 1 %) de l'énergie solaire reçue est convertie en biomasse par la photosynthèse (le reste est réfléchi, transmis ou dissipé en chaleur/évapotranspiration).<br>\n      • Malgré ce faible rendement, la photosynthèse constitue la <strong>porte d'entrée quasi unique</strong> de l'énergie dans l'ensemble des chaînes alimentaires (producteurs primaires → consommateurs).",
    "retenir": "Moins de 1 % de la puissance solaire reçue par la Terre est convertie en biomasse par photosynthèse, mais cette fraction alimente la quasi-totalité des écosystèmes terrestres et marins.",
    "decouverte": [
      {
        "skillId": "C6_DEC_N2_1",
        "skillLabel": "Découverte : Ordre de grandeur du rendement",
        "prompt": "À l'échelle de la planète, quel est l'ordre de grandeur du rendement énergétique de la photosynthèse ?",
        "type": "mcq",
        "choices": [
          "Inférieur à 1 %",
          "Environ 25 %",
          "Environ 50 %",
          "Près de 90 %"
        ],
        "answer": 0,
        "explanation": "La photosynthèse a un rendement global inférieur à 1 %, mais l'énergie solaire incidente est si gigantesque que cela suffit à nourrir toute la biosphère."
      },
      {
        "skillId": "C6_DEC_N2_2",
        "skillLabel": "Découverte : Calculer l'énergie stockée",
        "prompt": "Un champ reçoit 1 000 MJ d'énergie solaire et convertit 1 % de cette énergie en biomasse. Quelle énergie chimique (en MJ) est stockée ?",
        "type": "number",
        "unit": "MJ",
        "answer": 10,
        "displayAnswer": "10 MJ",
        "explanation": "1 % de 1 000 MJ = 1 000 × 0,01 = <strong>10 MJ</strong>."
      },
      {
        "skillId": "C6_DEC_N2_3",
        "skillLabel": "Découverte : Rôle écologique",
        "prompt": "Pourquoi appelle-t-on les végétaux chlorophylliens les « producteurs primaires » des écosystèmes ?",
        "type": "mcq",
        "choices": [
          "Ils fabriquent de la matière organique à partir de matière minérale et de lumière, nourrissant toute la chaîne",
          "Ils mangent les animaux herbivores",
          "Ils produisent uniquement de la chaleur",
          "Ils n'ont pas besoin d'eau"
        ],
        "answer": 0,
        "explanation": "Les végétaux sont autotrophes : ils produisent la biomasse de base consommée ensuite par les hétérotrophes."
      }
    ],
    "app_skills": [
      "C6_RENDEMENT"
    ]
  },
  {
    "id": "n3",
    "num": 3,
    "title": "Respiration, fermentation & bilan énergétique humain",
    "subtitle": "Oxydation cellulaire, conversions kcal ↔ kJ & puissance humaine",
    "problematique": "Comment nos cellules libèrent-elles l'énergie chimique des aliments pour maintenir notre corps à 37 °C et nous permettre d'agir ?",
    "docBadge": "DOC. COURS · CH.6 — ACTIVITÉ 3",
    "docContent": "<strong>Utilisation de la biomasse par le vivant :</strong><br>\n      • <strong>Respiration cellulaire</strong> (en présence d'O₂) : oxydation complète du glucose → fort rendement énergétique (CO₂ + H₂O).<br>\n      • <strong>Fermentation</strong> (sans O₂) : dégradation incomplète du glucose → rendement beaucoup plus faible (ex : acide lactique ou éthanol).<br>\n      • <strong>Unités nutritionnelles</strong> : <strong>1 kcal = 4,18 kJ</strong>. Un adulte au repos a une puissance thermique d'environ <strong>100 W</strong> (~8 500 kJ/jour ≈ 2 000 kcal/jour).",
    "retenir": "La respiration cellulaire (avec O₂) libère beaucoup plus d'énergie que la fermentation (sans O₂). Chez l'humain, l'alimentation (1 kcal = 4,18 kJ) compense les dépenses énergétiques (puissance ~100 W au repos).",
    "decouverte": [
      {
        "skillId": "C6_DEC_N3_1",
        "skillLabel": "Découverte : Respiration vs Fermentation",
        "prompt": "Quelle différence majeure oppose la respiration cellulaire à la fermentation ?",
        "type": "mcq",
        "choices": [
          "La respiration nécessite du dioxygène (O₂) et libère beaucoup plus d'énergie",
          "La fermentation consomme davantage d'O₂",
          "La respiration ne consomme pas de glucose",
          "Elles ont exactement le même rendement énergétique"
        ],
        "answer": 0,
        "explanation": "La respiration oxyde complètement le glucose grâce au dioxygène, contrairement à la fermentation anaérobie."
      },
      {
        "skillId": "C6_DEC_N3_2",
        "skillLabel": "Découverte : Conversion kcal en kJ",
        "prompt": "Une barre énergétique apporte 100 kcal. Sachant que 1 kcal = 4,18 kJ, quelle énergie apporte-t-elle en <strong>kJ</strong> ?",
        "type": "number",
        "unit": "kJ",
        "answer": 418,
        "displayAnswer": "418 kJ",
        "explanation": "100 × 4,18 = <strong>418 kJ</strong>."
      },
      {
        "skillId": "C6_DEC_N3_3",
        "skillLabel": "Découverte : Puissance d'un être humain au repos",
        "prompt": "Quel est l'ordre de grandeur de la puissance dissipée par un être humain au repos (métabolisme basal) ?",
        "type": "mcq",
        "choices": [
          "Environ 100 W (comme une ancienne ampoule)",
          "Environ 1 W",
          "Environ 10 000 W",
          "0 W au repos"
        ],
        "answer": 0,
        "explanation": "Un adulte au repos dissipe environ 80 à 100 W en permanence pour maintenir ses fonctions vitales et ses 37 °C."
      }
    ],
    "app_skills": [
      "C6_PUISS_HUMAIN",
      "C6_KCAL_KJ",
      "C6_RESP_FERM"
    ]
  }
];
window.CHAPTERS_DATA[6].tacheFinale = window.CHAPTERS_DATA[6].m4;

// === V9 : CLASSE INVERSÉE (CAPSULE VIDÉO + BANQUE QCM UNIQUE) ===
window.CHAPTERS_DATA[6].classeInversee = {
  "title": "Énergie solaire et photosynthèse (Vidéo Bilan)",
  "channel": "Éditions Lelivrescolaire.fr",
  "duration": "3 min 03",
  "youtubeId": "Gaso7TbAPHM",
  "url": "https://www.youtube.com/watch?v=Gaso7TbAPHM",
  "objectif": "Comprendre la conversion biologique de l'énergie solaire par la photosynthèse, son faible rendement et son rôle dans la nutrition et le métabolisme.",
  "pool": [
    {
      "skillId": "C6_VID_1",
      "skillLabel": "Vidéo Ch.6 · Définition photosynthèse",
      "prompt": "Que fabrique un végétal chlorophyllien lors de la photosynthèse ?",
      "type": "mcq",
      "choices": [
        "Du CO₂ et de l'eau à partir de glucose",
        "Des roches silicatées",
        "De la matière organique (biomasse) et du dioxygène (O₂) à partir de CO₂, eau et lumière",
        "De l'électricité directe"
      ],
      "answer": 2,
      "explanation": "La photosynthèse produit de la matière organique (glucose) et rejette de l'O₂ grâce à l'énergie lumineuse."
    },
    {
      "skillId": "C6_VID_2",
      "skillLabel": "Vidéo Ch.6 · Conversion d'énergie",
      "prompt": "Quelle transformation énergétique s'opère dans les chloroplastes des feuilles ?",
      "type": "mcq",
      "choices": [
        "Énergie mécanique → Énergie nucléaire",
        "Énergie thermique → Énergie électrique",
        "Énergie chimique → Énergie lumineuse",
        "Énergie lumineuse → Énergie chimique"
      ],
      "answer": 3,
      "explanation": "Les liaisons des molécules organiques synthétisées stockent l'énergie solaire sous forme chimique."
    },
    {
      "skillId": "C6_VID_3",
      "skillLabel": "Vidéo Ch.6 · Spectre de la chlorophylle",
      "prompt": "Quelles couleurs de la lumière blanche la chlorophylle absorbe-t-elle le plus efficacement ?",
      "type": "mcq",
      "choices": [
        "Le bleu et le rouge",
        "L'infrarouge uniquement",
        "Aucune couleur visible",
        "Le vert uniquement"
      ],
      "answer": 0,
      "explanation": "La chlorophylle absorbe le bleu (~440 nm) et le rouge (~660 nm) et réfléchit le vert."
    },
    {
      "skillId": "C6_VID_4",
      "skillLabel": "Vidéo Ch.6 · Rendement planétaire",
      "prompt": "Quelle proportion de la puissance solaire reçue par la Terre est utilisée par la photosynthèse ?",
      "type": "mcq",
      "choices": [
        "Environ 50 %",
        "Moins de 1 % (environ 0,1 % à l'échelle planétaire)",
        "Plus de 80 %",
        "Environ 30 %"
      ],
      "answer": 1,
      "explanation": "La photosynthèse ne convertit qu'une infime fraction (< 1 %) de l'énergie solaire incidente."
    },
    {
      "skillId": "C6_VID_5",
      "skillLabel": "Vidéo Ch.6 · Devenir du reste de l'énergie",
      "prompt": "Que devient l'essentiel de l'énergie lumineuse reçue par une feuille qui n'est PAS utilisée pour la photosynthèse ?",
      "type": "mcq",
      "choices": [
        "Elle disparaît totalement",
        "Elle est transformée en uranium",
        "Elle est réfléchie, transmise ou dissipée par échauffement et évapotranspiration",
        "Elle gèle la feuille"
      ],
      "answer": 2,
      "explanation": "La majeure partie chauffe la feuille, alimente l'évapotranspiration ou est réfléchie/transmise."
    },
    {
      "skillId": "C6_VID_6",
      "skillLabel": "Vidéo Ch.6 · Respiration vs Fermentation",
      "prompt": "Comment les cellules libèrent-elles l'énergie chimique stockée dans la matière organique ?",
      "type": "mcq",
      "choices": [
        "Par évaporation",
        "Par fusion nucléaire",
        "Par photosynthèse nocturne",
        "Par respiration cellulaire (avec O₂) ou fermentation (sans O₂)"
      ],
      "answer": 3,
      "explanation": "Respiration et fermentation oxydent le glucose pour fournir l'énergie nécessaire au fonctionnement cellulaire."
    },
    {
      "skillId": "C6_VID_7",
      "skillLabel": "Vidéo Ch.6 · Entrée dans la biosphère",
      "prompt": "Pourquoi la photosynthèse est-elle indispensable à presque tous les animaux (hétérotrophes) ?",
      "type": "mcq",
      "choices": [
        "Elle fournit la matière organique (nourriture) et le dioxygène (O₂) à la base des chaînes alimentaires",
        "Elle empêche la gravité",
        "Elle chauffe directement les animaux",
        "Elle fabrique l'eau des océans"
      ],
      "answer": 0,
      "explanation": "Les végétaux chlorophylliens sont les producteurs primaires qui alimentent les réseaux trophiques."
    },
    {
      "skillId": "C6_VID_8",
      "skillLabel": "Vidéo Ch.6 · Puissance humaine",
      "prompt": "D'où provient l'énergie qui permet à un être humain de maintenir sa température à 37 °C et d'effectuer un effort ?",
      "type": "mcq",
      "choices": [
        "De la radioactivité des os",
        "De l'énergie chimique des aliments (issue initialement de la photosynthèse)",
        "De l'air azoté respiré",
        "Directement du bronzage au soleil"
      ],
      "answer": 1,
      "explanation": "Notre alimentation nous apporte l'énergie chimique convertie par les végétaux à partir du Soleil."
    }
  ]
};
// === V11 : COMPLÉMENTS APPROFONDISSEMENT CIBLÉS (CH.6 — 0 HORS-SUJET) ===
window.CHAPTERS_DATA[6].m2.push(
  () => {
    const pSol = SciFmt.pick([200, 250, 300, 400]);
    const rend = 0.01;
    const pBio = +(pSol * rend).toFixed(1);
    return {
      skillId: 'C6_RENDEMENT_PARAM', skillLabel: 'Calcul de rendement photosynthétique (paramétré)',
      prompt: `Une prairie reçoit une puissance solaire moyenne de <strong>${pSol} W/m²</strong> et convertit exactement <strong>1 %</strong> de cette puissance en biomasse. Quelle puissance (en <strong>W/m²</strong>) est stockée sous forme chimique ?`,
      type: 'number', unit: 'W/m²', answer: pBio, displayAnswer: `${String(pBio).replace('.', ',')} W/m²`,
      hints: ["1 % correspond à un facteur 0,01.", `Calculez ${pSol} × 0,01.`],
      explanation: `Puissance convertie = ${pSol} × 0,01 = <strong>${String(pBio).replace('.', ',')} W/m²</strong>.`
    };
  },
  () => ({
    skillId: 'C6_PYRAMIDE_ENERGIE', skillLabel: 'Flux d\'énergie dans les chaînes alimentaires',
    prompt: "Pourquoi la biomasse disponible diminue-t-elle fortement d'un maillon trophique au suivant (producteurs → herbivores → carnivores) ?",
    type: 'mcq',
    choices: [
      "Parce que chaque organisme dissipe l'essentiel de l'énergie consommée en chaleur et respiration",
      "Parce que les carnivores ne font pas la respiration cellulaire",
      "Parce que l'énergie chimique disparaît sans se transformer",
      "Parce que les végétaux consomment plus de viande que les herbivores"
    ],
    answer: 0,
    hints: ["Que devient la majorité de l'énergie ingérée par un animal (maintien thermique, mouvements, pertes) ?"],
    explanation: "À chaque maillon, environ 90 % de l'énergie est dissipée (respiration, chaleur, matière non assimilée) : seuls ~10 % passent au niveau trophique suivant."
  }),
  () => ({
    skillId: 'C6_BIOMASSE_JUSTIFY', skillLabel: 'Justification · Rôle des producteurs primaires',
    prompt: "Expliquez en 1 à 2 phrases pourquoi la photosynthèse des végétaux est indispensable à presque tous les êtres vivants sur Terre.",
    type: 'justify',
    minGroups: 2,
    keywordGroups: [
      { label: 'énergie lumineuse / solaire', terms: ['solaire', 'lumineu', 'lumiere', 'soleil'] },
      { label: 'matière organique / énergie chimique', terms: ['organique', 'chimique', 'glucose', 'biomasse'] },
      { label: 'dioxygène / chaîne alimentaire', terms: ['dioxygene', 'o2', 'chaine alimentaire', 'nourrit', 'trophique'] }
    ],
    modelAnswer: "La photosynthèse convertit l'énergie solaire en énergie chimique (matière organique), qui nourrit l'ensemble des chaînes alimentaires et libère du dioxygène.",
    hints: ["Parlez de la conversion d'énergie (solaire → chimique/matière organique) et des chaînes alimentaires ou du dioxygène."],
    explanation: "Les organismes chlorophylliens convertissent l'<strong>énergie solaire</strong> en <strong>matière organique (énergie chimique)</strong> à la base des chaînes alimentaires, tout en produisant du dioxygène."
  }),
  () => {
    const kcal = SciFmt.pick([200, 300, 500, 600]);
    const kj = Math.round(kcal * 4.18);
    return {
      skillId: 'C6_KCAL_PARAM', skillLabel: 'Conversion kcal → kJ (paramétré)',
      prompt: `Un repas apporte <strong>${kcal} kcal</strong>. Sachant que 1 kcal = 4,18 kJ, quelle énergie cela représente-t-il en <strong>kJ</strong> (arrondi à l'unité) ?`,
      type: 'number', unit: 'kJ', answer: kj, displayAnswer: `${kj} kJ`,
      hints: ["Multipliez le nombre de kcal par 4,18."],
      explanation: `${kcal} × 4,18 = <strong>${kj} kJ</strong>.`
    };
  }
);
window.CHAPTERS_DATA[6].notions[1].app_skills.push('C6_RENDEMENT_PARAM', 'C6_PYRAMIDE_ENERGIE', 'C6_BIOMASSE_JUSTIFY');
window.CHAPTERS_DATA[6].notions[2].app_skills.push('C6_KCAL_PARAM');
