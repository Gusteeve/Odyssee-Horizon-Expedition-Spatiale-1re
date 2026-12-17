/* ============================================================================
   ODYSSÉE HORIZON — EXPÉDITION SPATIALE 1re (Enseignement Scientifique)
   Chapitre 05 — Fichier modulaire autonome (Lelivrescolaire.fr 1re 2023)
   Contient : Fiche cours, 3 Grandes Notions (Découverte + Approfondissement),
              Tâche Finale complexe & Défi du Labo.
   ============================================================================ */
window.CHAPTERS_DATA = window.CHAPTERS_DATA || {};

CHAPTERS_DATA[5] = {
      missionTitle: "Modèle Climatique : Bilan radiatif et effet de serre planétaire",
      labTitle: "Défi du Labo : Simuler la fonte des glaces (rétroaction de l'albédo)",
      methodSheet: `
        <h4 style="color:#D97706;margin:0 0 6px;">1. Puissance solaire reçue &amp; Albédo</h4>
        <p>La Terre intercepte une puissance sur un disque <span class="math-inline">S_i = π R_T²</span>, répartie sur la sphère <span class="math-inline">4 π R_T²</span> ⇒ puissance moyenne incidente <span class="math-inline">≈ 340 W/m²</span> (soit 1 361 / 4).</p>
        <p>L'<strong>albédo</strong> <span class="math-inline">α = P_réfléchie / P_incidente</span> vaut en moyenne <strong>0,30</strong> sur Terre (neige fraîche ~0,85 ; océan ~0,07 ; Lune ~0,11). La part absorbée vaut <span class="math-inline">(1 − α) × P_incidente</span>.</p>
        <h4 style="color:#D97706;margin:12px 0 6px;">2. Équilibre thermique dynamique &amp; Effet de serre</h4>
        <p>La Terre émet un rayonnement <strong>infrarouge centré sur 10 µm</strong>. Les gaz à effet de serre (<strong>H₂O, CO₂, CH₄, N₂O</strong>) absorbent ces IR et en réémettent vers le sol, portant la température moyenne de <strong>−18 °C à +15 °C</strong> (+33 °C).</p>`,
      m1: [
        () => ({
          skillId: 'C5_ALBEDO_DEF', skillLabel: 'Définition de l\'albédo',
          prompt: "Que représente l'albédo <span class='math-inline'>α</span> d'une surface terrestre ?",
          type: 'mcq', choices: [
            "Le rapport entre la puissance solaire réfléchie et la puissance solaire incidente",
            "La température moyenne de la surface en kelvins",
            "La quantité de CO₂ émise par la surface",
            "La puissance infrarouge émise par le noyau terrestre"
          ], answer: 0, explanation: "α = P_réfléchie / P_incidente (sans unité, compris entre 0 et 1)."
        }),
        () => ({
          skillId: 'C5_GES', skillLabel: 'Gaz à effet de serre',
          prompt: "Lequel de ces gaz atmosphériques est un <strong>gaz à effet de serre (GES)</strong> majeur ?",
          type: 'mcq', choices: ["La vapeur d'eau (H₂O) et le dioxyde de carbone (CO₂)", "Le diazote (N₂)", "Le dioxygène (O₂)", "L'argon (Ar)"],
          answer: 0, explanation: "N₂ et O₂ (99 % de l'air) n'absorbent pas l'infrarouge ; ce sont H₂O, CO₂, CH₄ et N₂O qui assurent l'effet de serre."
        }),
        () => ({
          skillId: 'C5_IR_TERRE', skillLabel: 'Rayonnement émis par la Terre',
          prompt: "Dans quel domaine électromagnétique la Terre émet-elle essentiellement son rayonnement thermique ?",
          type: 'mcq', choices: ["Infrarouge (centré autour de 10 µm)", "Visible (centré autour de 500 nm)", "Ultraviolet (100 nm)", "Rayons gamma"],
          answer: 0, explanation: "À T ≈ 288 K (+15 °C), la loi de Wien donne λ_max ≈ 2898 / 288 ≈ 10 µm (infrarouge)."
        }),
        () => ({
          skillId: 'C5_ALBEDO_SURF', skillLabel: 'Comparer des albédos',
          prompt: "Classez ces surfaces de l'albédo le <strong>plus faible</strong> au <strong>plus élevé</strong> :",
          type: 'mcq', choices: ["Océan sombre < Forêt < Neige fraîche", "Neige fraîche < Océan sombre < Forêt", "Forêt < Neige fraîche < Océan sombre"],
          answer: 0, explanation: "L'océan (~0,07) absorbe presque tout, la forêt (~0,15) un peu moins, la neige fraîche (~0,85) réfléchit fortement."
        }),
        () => ({
          skillId: 'C5_TEMP_SANS_GES', skillLabel: 'Rôle thermique de l\'effet de serre',
          prompt: "Quelle serait environ la température moyenne à la surface de la Terre <strong>sans atmosphère (sans effet de serre)</strong> ?",
          type: 'mcq', choices: ["Environ −18 °C", "Environ +15 °C", "Environ +100 °C", "Environ −273 °C"],
          answer: 0, explanation: "Sans effet de serre naturel, la température moyenne serait de −18 °C (au lieu de +15 °C)."
        })
      ],
      m2: [
        () => {
          const alb = SciFmt.pick([0.25, 0.30, 0.35, 0.40]);
          const abs = Math.round(340 * (1 - alb));
          return {
            skillId: 'C5_CALC_ABS', skillLabel: 'Calculer la puissance absorbée avec albédo',
            prompt: `La puissance solaire incidente moyenne vaut <span class="math-inline">340 W/m²</span>. Pour un albédo <span class="math-inline">α = ${SciFmt.fr(alb,2)}</span>, quelle puissance surfacique est <strong>absorbée</strong> ?`,
            type: 'number', unit: 'W/m²', answer: abs, displayAnswer: `${abs} W/m²`,
            hints: ["L'albédo donne la part RÉFLÉCHIE. La part absorbée vaut (1 − α).", `Calculez 340 × (1 − ${SciFmt.fr(alb,2)}).`],
            diagnose(raw) {
              if (SciFmt.matchNum(raw, 340 * alb, 0.03)) return "Attention : vous avez calculé la puissance RÉFLÉCHIE ! Pour la puissance absorbée, utilisez (1 − α).";
              return null;
            },
            explanation: `P_absorbée = 340 × (1 − ${SciFmt.fr(alb,2)}) = <strong>${abs} W/m²</strong>.`
          };
        },
        () => ({
          skillId: 'C5_EQUILIBRE', skillLabel: 'Équilibre thermique dynamique',
          prompt: "Que signifie le fait que la Terre soit en <strong>équilibre thermique dynamique</strong> ?",
          type: 'mcq', choices: [
            "En moyenne, la puissance totale rayonnée vers l'espace égale la puissance solaire absorbée",
            "Il n'y a aucun échange d'énergie entre la Terre et l'espace",
            "La température est identique en tout point du globe",
            "L'albédo vaut exactement 1"
          ], answer: 0, hints: ["Un équilibre dynamique implique des flux entrants et sortants égaux."],
          explanation: "Tant que P_émise = P_absorbée, la température moyenne reste stable."
        })
      ],
      m3: [
        () => ({
          skillId: 'C5_SVG_BUDGET', skillLabel: 'Lire un schéma du bilan radiatif',
          prompt: "Sur ce bilan radiatif (albédo α = 0,30), quelle puissance moyenne la Terre doit-elle rayonner en infrarouge vers l'espace pour rester à l'équilibre ?",
          svgHtml: SciSVG.radiativeBudget(0.30),
          type: 'number', unit: 'W/m²', answer: 238, displayAnswer: '238 W/m²',
          explanation: "340 W/m² incidents − 102 W/m² réfléchis = 238 W/m² absorbés, donc <strong>238 W/m²</strong> réémis à l'équilibre."
        }),
        () => ({
          skillId: 'C5_SVG_ALBEDO2', skillLabel: 'Impact d\'une hausse d\'albédo',
          prompt: "Sur ce scénario de Terre fortement enneigée (α = 0,60), combien de W/m² sont <strong>réfléchis</strong> vers l'espace ?",
          svgHtml: SciSVG.radiativeBudget(0.60),
          type: 'number', unit: 'W/m²', answer: 204, displayAnswer: '204 W/m²',
          explanation: "340 × 0,60 = <strong>204 W/m²</strong> réfléchis."
        })
      ],
      m4() {
        return [
          {
            dossier: "<strong>Modèle Climatique (1/4) :</strong> La constante solaire au niveau de la Terre est <span class='math-inline'>P₀ = 1 360 W/m²</span>.",
            skillId: 'C5_M4_1', skillLabel: 'Facteur géométrique 1/4',
            prompt: "Le disque interceptant la lumière a une aire <span class='math-inline'>πR²</span> et la sphère terrestre une aire <span class='math-inline'>4πR²</span>. Quelle est la puissance incidente moyenne sur toute la sphère ?",
            type: 'number', unit: 'W/m²', answer: 340, displayAnswer: '340 W/m²',
            hints: ["Divisez 1 360 par 4."], explanation: "1 360 / 4 = <strong>340 W/m²</strong>."
          },
          {
            dossier: "<strong>Modèle Climatique (2/4) :</strong> L'albédo terrestre moyen vaut <span class='math-inline'>α = 0,30</span>.",
            skillId: 'C5_M4_2', skillLabel: 'Flux réfléchi',
            prompt: "Quelle puissance surfacique est réfléchie vers l'espace ?",
            type: 'number', unit: 'W/m²', answer: 102, displayAnswer: '102 W/m²',
            hints: ["340 × 0,30."], explanation: "340 × 0,30 = <strong>102 W/m²</strong>."
          },
          {
            dossier: "<strong>Modèle Climatique (3/4) :</strong> La surface reçoit 168 W/m² du Soleil + 324 W/m² d'infrarouges renvoyés par l'atmosphère.",
            skillId: 'C5_M4_3', skillLabel: 'Flux total reçu par le sol',
            prompt: "Quelle est la puissance totale reçue par 1 m² de surface terrestre ?",
            type: 'number', unit: 'W/m²', answer: 492, displayAnswer: '492 W/m²',
            hints: ["Additionnez les deux flux reçus par la surface."], explanation: "168 + 324 = <strong>492 W/m²</strong>."
          },
          {
            dossier: "<strong>Modèle Climatique (4/4) :</strong> Une hausse des GES augmente le rayonnement IR renvoyé vers le sol.",
            skillId: 'C5_M4_4', skillLabel: 'Conséquence d\'une hausse de GES',
            prompt: "Comment évolue alors la température moyenne de surface avant d'atteindre un nouvel équilibre ?",
            type: 'mcq', choices: ["Elle augmente (le sol absorbe plus qu'il n'émet temporairement)", "Elle diminue", "Elle reste strictement inchangée"],
            answer: 0, hints: ["Si le flux entrant dépasse le flux sortant, le système accumule de l'énergie thermique."],
            explanation: "Le déséquilibre radiatif positif provoque un réchauffement de la surface."
          }
        ];
      },
      m5() {
        return [
          {
            dossier: "<strong>Défi du Labo (1/2) :</strong> La banquise arctique fond et laisse place à l'océan sombre. L'albédo local passe de 0,80 à 0,10.",
            skillId: 'C5_LAB_1', skillLabel: 'Gain de puissance absorbée',
            prompt: "Pour un flux incident local de 200 W/m², de combien de W/m² la puissance <strong>absorbée</strong> augmente-t-elle ?",
            type: 'number', unit: 'W/m²', answer: 140, displayAnswer: '+140 W/m²',
            explanation: "Avant : 200×(1−0,80)=40 W/m². Après : 200×(1−0,10)=180 W/m². Gain = 180 − 40 = <strong>140 W/m²</strong> !"
          },
          {
            dossier: "<strong>Défi du Labo (2/2) :</strong> Cette hausse d'absorption accélère encore la fonte des glaces.",
            skillId: 'C5_LAB_2', skillLabel: 'Rétroaction positive',
            prompt: "Comment nomme-t-on ce phénomène amplificateur en climatologie ?",
            type: 'mcq', choices: ["Une rétroaction positive (amplificatrice)", "Une rétroaction négative (stabilisatrice)", "Un équilibre adiabatique"],
            answer: 0, explanation: "C'est une boucle de rétroaction positive : le réchauffement fait fondre la glace, baisse l'albédo et amplifie le réchauffement."
          }
        ];
      }
    };

// === V8 : PARCOURS STRUCTURÉ PAR GRANDES NOTIONS (CLASSE & MAISON) ===
window.CHAPTERS_DATA[5].notions = [
  {
    "id": "n1",
    "num": 1,
    "title": "Puissance solaire interceptée & albédo",
    "subtitle": "Flux incident (342 W/m²), réflexion & fraction absorbée",
    "problematique": "Quelle part de l'énergie solaire arrivant au sommet de l'atmosphère est réellement absorbée par la Terre ?",
    "docBadge": "DOC. COURS · CH.5 — ACTIVITÉ 1",
    "docContent": "<strong>Albédo terrestre :</strong><br>\n      • En moyenne sur toute la sphère terrestre, la puissance solaire incidente vaut environ <strong>342 W/m²</strong>.<br>\n      • L'<strong>albédo A</strong> (nombre sans unité entre 0 et 1) est la fraction de puissance solaire directement <strong>réfléchie</strong> vers l'espace : neige fraîche ~0,85 · nuages ~0,60 · forêt ~0,15 · océan ~0,07.<br>\n      • L'albédo moyen de la Terre vaut <strong>A ≈ 0,30 (30 %)</strong> ⇒ la fraction absorbée vaut <strong>(1 − A) ≈ 0,70 (70 %)</strong>.",
    "retenir": "L'albédo A mesure le pouvoir réfléchissant d'une surface (0 = tout absorbé, 1 = tout réfléchi). La Terre réfléchit environ 30 % du flux solaire incident (A ≈ 0,30) et en absorbe 70 %.",
    "decouverte": [
      {
        "skillId": "C5_DEC_N1_1",
        "skillLabel": "Découverte : Définition de l'albédo",
        "prompt": "Une banquise a un albédo A = 0,85 tandis que l'océan libre a un albédo A = 0,07. Quelle surface absorbe le PLUS d'énergie solaire ?",
        "type": "mcq",
        "choices": [
          "L'océan libre (absorbe 93 %)",
          "La banquise (absorbe 85 %)",
          "Les deux absorbent autant",
          "Aucune des deux n'absorbe le solaire"
        ],
        "answer": 0,
        "explanation": "L'océan sombre réfléchit seulement 7 % et absorbe 93 % du rayonnement solaire, contre seulement 15 % absorbés par la banquise."
      },
      {
        "skillId": "C5_DEC_N1_2",
        "skillLabel": "Découverte : Fraction absorbée",
        "prompt": "Si une surface reçoit 200 W/m² de rayonnement solaire et possède un albédo A = 0,30, quelle puissance (en W/m²) est <strong>absorbée</strong> ?",
        "type": "number",
        "unit": "W/m²",
        "answer": 140,
        "displayAnswer": "140 W/m²",
        "explanation": "Puissance absorbée = 200 × (1 − 0,30) = 200 × 0,70 = <strong>140 W/m²</strong>."
      },
      {
        "skillId": "C5_DEC_N1_3",
        "skillLabel": "Découverte : Conséquence de la fonte des glaces",
        "prompt": "Lorsque la banquise fond et laisse place à l'océan sombre, comment évolue l'albédo local ?",
        "type": "mcq",
        "choices": [
          "L'albédo diminue, ce qui augmente l'absorption solaire et amplifie le réchauffement",
          "L'albédo augmente et refroidit la planète",
          "L'albédo reste constant",
          "L'océan réfléchit davantage que la neige"
        ],
        "answer": 0,
        "explanation": "C'est une rétroaction positive : moins de glace = albédo plus faible = plus d'énergie absorbée = réchauffement accru."
      }
    ],
    "app_skills": [
      "C5_ALBEDO_DEF",
      "C5_ALBEDO_SURF",
      "C5_CALC_ABS",
      "C5_SVG_ALBEDO2"
    ]
  },
  {
    "id": "n2",
    "num": 2,
    "title": "Rayonnement infrarouge & effet de serre",
    "subtitle": "Émission IR terrestre, GES (H₂O, CO₂, CH₄) & +15 °C",
    "problematique": "Pourquoi la température moyenne sur Terre est-elle de +15 °C au lieu de −18 °C ?",
    "docBadge": "DOC. COURS · CH.5 — ACTIVITÉ 2",
    "docContent": "<strong>Mécanisme physique de l'effet de serre :</strong><br>\n      • Chauffée par le Soleil (principalement dans le <strong>visible</strong>), la surface terrestre (T ≈ 288 K) émet un rayonnement thermique dans l'<strong>infrarouge (IR)</strong>.<br>\n      • Les <strong>Gaz à Effet de Serre (GES)</strong> — vapeur d'eau (H₂O), dioxyde de carbone (CO₂), méthane (CH₄) — sont transparents au rayonnement solaire visible mais <strong>absorbent le rayonnement IR</strong> émis par le sol et en réémettent une partie vers la surface.<br>\n      • <strong>Sans effet de serre naturel</strong> : T_moy ≈ <strong>−18 °C</strong>. <strong>Avec effet de serre naturel</strong> : T_moy ≈ <strong>+15 °C</strong> (+33 °C !).",
    "retenir": "La surface terrestre réémet de l'énergie sous forme de rayonnement infrarouge, partiellement absorbé puis réémis vers le sol par les gaz à effet de serre (H₂O, CO₂, CH₄). Cet effet naturel maintient la Terre à +15 °C au lieu de −18 °C.",
    "decouverte": [
      {
        "skillId": "C5_DEC_N2_1",
        "skillLabel": "Découverte : Domaine d'émission de la Terre",
        "prompt": "Dans quel domaine du spectre électromagnétique la surface de la Terre (à ~15 °C) rayonne-t-elle principalement son énergie ?",
        "type": "mcq",
        "choices": [
          "Dans l'infrarouge (IR)",
          "Dans les rayons X",
          "Dans l'ultraviolet (UV)",
          "Dans la lumière bleue"
        ],
        "answer": 0,
        "explanation": "À 288 K, la loi de Wien donne λ_max ≈ 10 µm, qui se situe en plein domaine infrarouge."
      },
      {
        "skillId": "C5_DEC_N2_2",
        "skillLabel": "Découverte : Identifier les GES",
        "prompt": "Lequel de ces gaz n'est PAS un gaz à effet de serre (il laisse passer les infrarouges) ?",
        "type": "mcq",
        "choices": [
          "Le diazote (N₂) et le dioxygène (O₂)",
          "La vapeur d'eau (H₂O)",
          "Le dioxyde de carbone (CO₂)",
          "Le méthane (CH₄)"
        ],
        "answer": 0,
        "explanation": "Bien qu'ils constituent 99 % de l'air, N₂ et O₂ n'absorbent pas les infrarouges ; les GES sont H₂O, CO₂, CH₄, N₂O, O₃."
      },
      {
        "skillId": "C5_DEC_N2_3",
        "skillLabel": "Découverte : Gain thermique de l'effet de serre",
        "prompt": "Sans effet de serre naturel, la température moyenne sur Terre serait de −18 °C. Avec l'effet de serre, elle vaut +15 °C. Quel est le gain thermique (en °C) ?",
        "type": "number",
        "unit": "°C",
        "answer": 33,
        "displayAnswer": "+33 °C",
        "explanation": "15 − (−18) = <strong>33 °C</strong> de réchauffement naturel bénéfique à l'eau liquide."
      }
    ],
    "app_skills": [
      "C5_GES",
      "C5_IR_TERRE",
      "C5_TEMP_SANS_GES"
    ]
  },
  {
    "id": "n3",
    "num": 3,
    "title": "Équilibre radiatif dynamique & climat",
    "subtitle": "Puissance reçue = puissance émise & déséquilibre anthropique",
    "problematique": "À quelle condition la température moyenne d'une planète reste-t-elle stable dans le temps ?",
    "docBadge": "DOC. COURS · CH.5 — ACTIVITÉ 3",
    "docContent": "<strong>Équilibre dynamique :</strong><br>\n      • La température moyenne de la Terre est stable lorsque la <strong>puissance totale absorbée</strong> (solaire) est exactement égale à la <strong>puissance totale émise vers l'espace</strong> (infrarouge) : <strong>P_reçue = P_émise</strong>.<br>\n      • Si l'activité humaine augmente la concentration en GES, la puissance IR qui s'échappe vers l'espace diminue temporairement (<strong>P_reçue &gt; P_émise</strong>) : la Terre stocke de l'énergie et se réchauffe jusqu'à atteindre un nouvel équilibre plus chaud.",
    "retenir": "Une planète est à l'équilibre radiatif dynamique quand la puissance moyenne absorbée égale la puissance moyenne émise vers l'espace. L'ajout de GES rompt cet équilibre (P_reçue > P_émise) et entraîne un réchauffement global.",
    "decouverte": [
      {
        "skillId": "C5_DEC_N3_1",
        "skillLabel": "Découverte : Condition d'équilibre thermique",
        "prompt": "Que se passe-t-il si, sur une planète, la puissance moyenne absorbée devient supérieure à la puissance moyenne réémise vers l'espace ?",
        "type": "mcq",
        "choices": [
          "Sa température moyenne augmente",
          "Sa température moyenne diminue",
          "Sa température reste strictement stable",
          "Son albédo devient égal à 1"
        ],
        "answer": 0,
        "explanation": "Un bilan radiatif positif (P_reçue > P_émise) signifie un gain net d'énergie, donc une hausse de température."
      },
      {
        "skillId": "C5_DEC_N3_2",
        "skillLabel": "Découverte : Équilibre au sommet de l'atmosphère",
        "prompt": "À l'équilibre radiatif, la Terre reçoit 342 W/m² du Soleil et en réfléchit 102 W/m² (albédo). Quelle puissance infrarouge (en W/m²) doit-elle émettre vers l'espace ?",
        "type": "number",
        "unit": "W/m²",
        "answer": 240,
        "displayAnswer": "240 W/m²",
        "explanation": "Puissance absorbée = 342 − 102 = 240 W/m². À l'équilibre, P_émise = P_absorbée = <strong>240 W/m²</strong>."
      },
      {
        "skillId": "C5_DEC_N3_3",
        "skillLabel": "Découverte : Rôle de l'océan",
        "prompt": "Pourquoi parle-t-on d'équilibre « dynamique » pour le climat terrestre ?",
        "type": "mcq",
        "choices": [
          "Parce que des flux permanents d'énergie entrent et sortent en continu tout en se compensant",
          "Parce que la Terre ne reçoit plus d'énergie la nuit",
          "Parce que les gaz ne bougent pas",
          "Parce que la température varie de 100 °C chaque jour"
        ],
        "answer": 0,
        "explanation": "L'équilibre est dit dynamique car les échanges radiatifs entrants et sortants sont permanents et s'équilibrent globalement."
      }
    ],
    "app_skills": [
      "C5_EQUILIBRE",
      "C5_SVG_BUDGET"
    ]
  }
];
window.CHAPTERS_DATA[5].tacheFinale = window.CHAPTERS_DATA[5].m4;

// === V9 : CLASSE INVERSÉE (CAPSULE VIDÉO + BANQUE QCM UNIQUE) ===
window.CHAPTERS_DATA[5].classeInversee = {
  "title": "Le bilan radiatif terrestre (Vidéo Bilan)",
  "channel": "Éditions Lelivrescolaire.fr",
  "duration": "3 min 42",
  "youtubeId": "jvZZCZTwsiw",
  "url": "https://www.youtube.com/watch?v=jvZZCZTwsiw",
  "objectif": "Maîtriser les notions d'albédo, d'émission infrarouge terrestre, d'effet de serre atmosphérique et d'équilibre radiatif dynamique.",
  "pool": [
    {
      "skillId": "C5_VID_1",
      "skillLabel": "Vidéo Ch.5 · Albédo moyen",
      "prompt": "Quelle est approximativement la valeur de l'albédo moyen de la planète Terre ?",
      "type": "mcq",
      "choices": [
        "0,90 (90 %)",
        "0,30 (30 % du flux solaire est réfléchi)",
        "1,00 (100 %)",
        "0,01 (1 %)"
      ],
      "answer": 1,
      "explanation": "Environ 30 % du rayonnement solaire incident est renvoyé vers l'espace (nuages, glaces, surfaces claires)."
    },
    {
      "skillId": "C5_VID_2",
      "skillLabel": "Vidéo Ch.5 · Effet d'une surface sombre",
      "prompt": "Entre la neige fraîche et l'océan sombre, quelle surface a l'albédo le plus faible ?",
      "type": "mcq",
      "choices": [
        "La neige fraîche (albédo ~0,85)",
        "Elles ont le même albédo",
        "L'océan sombre (albédo ~0,07)",
        "Les nuages blancs"
      ],
      "answer": 2,
      "explanation": "Une surface sombre réfléchit très peu (albédo faible) et absorbe presque toute l'énergie solaire."
    },
    {
      "skillId": "C5_VID_3",
      "skillLabel": "Vidéo Ch.5 · Rayonnement émis par le sol",
      "prompt": "Sous quelle forme de rayonnement la surface terrestre réémet-elle son énergie thermique ?",
      "type": "mcq",
      "choices": [
        "Rayonnement gamma",
        "Rayons X",
        "Lumière bleue",
        "Rayonnement infrarouge (autour de 10 µm)"
      ],
      "answer": 3,
      "explanation": "À ~15 °C (288 K), le sol terrestre émet dans l'infrarouge moyen (~10 µm)."
    },
    {
      "skillId": "C5_VID_4",
      "skillLabel": "Vidéo Ch.5 · Mécanisme de l'effet de serre",
      "prompt": "Comment l'atmosphère provoque-t-elle l'effet de serre ?",
      "type": "mcq",
      "choices": [
        "Les GES absorbent une partie des infrarouges émis par le sol et en réémettent vers la surface",
        "Les GES bloquent toute la lumière solaire visible",
        "Les GES produisent de l'énergie nucléaire",
        "Les GES reflètent les infrarouges venus du Soleil"
      ],
      "answer": 0,
      "explanation": "L'atmosphère laisse passer l'essentiel du visible solaire mais absorbe les IR terrestres et renvoie un flux IR vers le sol."
    },
    {
      "skillId": "C5_VID_5",
      "skillLabel": "Vidéo Ch.5 · Température sans GES",
      "prompt": "Quelle serait la température moyenne sur Terre sans l'effet de serre naturel ?",
      "type": "mcq",
      "choices": [
        "Environ −273 °C",
        "Environ −18 °C",
        "Environ +50 °C",
        "Environ +15 °C"
      ],
      "answer": 1,
      "explanation": "Sans effet de serre, la Terre serait gelée à −18 °C au lieu de +15 °C en moyenne."
    },
    {
      "skillId": "C5_VID_6",
      "skillLabel": "Vidéo Ch.5 · Équilibre radiatif",
      "prompt": "À l'équilibre radiatif dynamique, quelle relation lie la puissance solaire absorbée et la puissance IR émise vers l'espace ?",
      "type": "mcq",
      "choices": [
        "Puissance absorbée = 2 × Puissance émise",
        "Puissance émise = 0",
        "Puissance absorbée = Puissance émise vers l'espace",
        "Puissance absorbée = 0"
      ],
      "answer": 2,
      "explanation": "L'équilibre thermique implique une égalité entre flux absorbé et flux réémis vers l'espace."
    },
    {
      "skillId": "C5_VID_7",
      "skillLabel": "Vidéo Ch.5 · Principaux GES",
      "prompt": "Quels gaz sont les principaux responsables de l'effet de serre atmosphérique ?",
      "type": "mcq",
      "choices": [
        "Diazote (N₂) et dioxygène (O₂)",
        "Hydrogène (H₂) uniquement",
        "Argon (Ar) et hélium (He)",
        "Vapeur d'eau (H₂O), dioxyde de carbone (CO₂) et méthane (CH₄)"
      ],
      "answer": 3,
      "explanation": "H₂O, CO₂ et CH₄ possèdent des liaisons moléculaires capables d'absorber le rayonnement infrarouge."
    },
    {
      "skillId": "C5_VID_8",
      "skillLabel": "Vidéo Ch.5 · Puissance reçue par le sol",
      "prompt": "D'où provient la puissance totale reçue par la surface du sol terrestre ?",
      "type": "mcq",
      "choices": [
        "De la somme du rayonnement solaire reçu et du rayonnement infrarouge renvoyé par l'atmosphère",
        "Uniquement du Soleil direct",
        "Uniquement du noyau terrestre",
        "De la réflexion de la Lune"
      ],
      "answer": 0,
      "explanation": "Le sol reçoit à la fois le flux solaire transmis et le flux infrarouge réémis par l'atmosphère."
    }
  ]
};
// === V11 : COMPLÉMENTS APPROFONDISSEMENT CIBLÉS (CH.5 — 0 HORS-SUJET) ===
window.CHAPTERS_DATA[5].m2.push(
  () => ({
    skillId: 'C5_GES_JUSTIFY', skillLabel: 'Justification · Mécanisme de l\'effet de serre',
    prompt: "Expliquez en 1 à 2 phrases comment les gaz à effet de serre (H₂O, CO₂, CH₄) maintiennent une température moyenne de +15 °C sur Terre.",
    type: 'justify',
    minGroups: 2,
    keywordGroups: [
      { label: 'infrarouge (IR)', terms: ['infrarouge', 'ir'] },
      { label: 'absorption / réémission', terms: ['absorb', 'reemett', 'renvoi', 'pieg'] },
      { label: 'surface terrestre', terms: ['terre', 'sol', 'surface', 'atmosphere'] }
    ],
    modelAnswer: "L'atmosphère laisse passer le rayonnement solaire, puis les GES absorbent une partie du rayonnement infrarouge émis par la Terre et le réémettent vers la surface.",
    hints: ["Quel type de rayonnement est émis par la surface terrestre, et que font les GES de ce rayonnement ?"],
    explanation: "La surface terrestre chauffée émet un rayonnement <strong>infrarouge (IR)</strong> que les gaz à effet de serre <strong>absorbent puis réémettent</strong> en partie vers le sol, réchauffant la Terre de +33 °C."
  }),
  () => {
    const alb = SciFmt.pick([0.25, 0.30, 0.35, 0.40]);
    const pInc = 340;
    const pAbs = Math.round(pInc * (1 - alb));
    return {
      skillId: 'C5_BILAN_PARAM', skillLabel: 'Puissance absorbée à l\'équilibre (paramétré)',
      prompt: `Pour une planète recevant en moyenne <strong>${pInc} W/m²</strong> avec un albédo moyen de <strong>${String(alb).replace('.', ',')}</strong>, quelle puissance surfacique (en <strong>W/m²</strong>) doit-elle émettre en infrarouge pour rester à l'équilibre radiatif ?`,
      type: 'number', unit: 'W/m²', answer: pAbs, displayAnswer: `${pAbs} W/m²`,
      hints: ["À l'équilibre radiatif, P_émise = P_absorbée = P_incidente × (1 − albédo).", `Calculez ${pInc} × (1 − ${String(alb).replace('.', ',')}).`],
      explanation: `À l'équilibre : P_émise = P_absorbée = ${pInc} × (1 − ${String(alb).replace('.', ',')}) = <strong>${pAbs} W/m²</strong>.`
    };
  },
  () => ({
    skillId: 'C5_RETRO_ALBEDO', skillLabel: 'Rétroaction positive de l\'albédo',
    prompt: "Lorsque la banquise polaire fond sous l'effet du réchauffement climatique, la surface sombre de l'océan est exposée. Quel est l'effet sur le bilan radiatif ?",
    type: 'mcq',
    choices: [
      "L'albédo diminue, la Terre absorbe davantage d'énergie solaire et se réchauffe encore plus",
      "L'albédo augmente, ce qui refroidit immédiatement la planète",
      "L'albédo ne change pas car la glace et l'eau liquide réfléchissent autant la lumière",
      "Le Soleil diminue sa puissance émise pour compenser"
    ],
    answer: 0,
    hints: ["Comparez l'albédo de la glace (~0,8) et celui de l'océan (~0,06)."],
    explanation: "La fonte de la glace remplace une surface très réfléchissante par un océan sombre : l'albédo baisse, l'absorption solaire augmente (rétroaction climatique positive)."
  })
);
window.CHAPTERS_DATA[5].notions[1].app_skills.push('C5_GES_JUSTIFY');
window.CHAPTERS_DATA[5].notions[2].app_skills.push('C5_BILAN_PARAM', 'C5_RETRO_ALBEDO');
