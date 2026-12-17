/* ============================================================================
   ODYSSÉE HORIZON — EXPÉDITION SPATIALE 1re (Enseignement Scientifique)
   Chapitre 04 — Fichier modulaire autonome (Lelivrescolaire.fr 1re 2023)
   Contient : Fiche cours, 3 Grandes Notions (Découverte + Approfondissement),
              Tâche Finale complexe & Défi du Labo.
   ============================================================================ */
window.CHAPTERS_DATA = window.CHAPTERS_DATA || {};

CHAPTERS_DATA[4] = {
      missionTitle: "Observatoire Solaire : Masse convertie et température de surface d'une étoile",
      labTitle: "Défi du Labo : Classer deux étoiles par la loi de Wien",
      methodSheet: `
        <h4 style="color:#D97706;margin:0 0 6px;">1. Énergie solaire et relation d'Einstein</h4>
        <p>La fusion de l'hydrogène au cœur du Soleil s'accompagne d'une perte de masse <span class="math-inline">Δm</span> convertie en énergie : <span class="math-inline">E = Δm × c²</span> avec <span class="math-inline">c = 3,00 × 10⁸ m/s</span>. Le Soleil perd environ <strong>4 millions de tonnes par seconde</strong> (<span class="math-inline">4 × 10⁹ kg/s</span>).</p>
        <h4 style="color:#D97706;margin:12px 0 6px;">2. Corps noir et loi de Wien</h4>
        <p>Un corps chaud émet un rayonnement dont le maximum d'émission <span class="math-inline">λ_max</span> dépend uniquement de sa température absolue <span class="math-inline">T</span> (en kelvins, <span class="math-inline">T(K) = θ(°C) + 273,15</span>) :</p>
        <p><span class="math-inline">λ_max × T = 2,898 × 10⁻³ m·K</span> (soit <span class="math-inline">2,90 × 10⁶ nm·K</span>). Pour le Soleil : <span class="math-inline">T ≈ 5 800 K</span> ⇒ <span class="math-inline">λ_max ≈ 500 nm</span> (visible).</p>
        <h4 style="color:#D97706;margin:12px 0 6px;">3. Latitude et saisons</h4>
        <p>La puissance surfacique reçue au sol varie selon l'angle d'incidence des rayons (plus rasants aux pôles → surface éclairée plus grande → énergie diluée). Les <strong>saisons</strong> sont dues à l'<strong>inclinaison de l'axe de rotation terrestre (23,5°)</strong>, et non à la distance Terre-Soleil.</p>`,
      m1: [
        () => ({
          skillId: 'C4_EINSTEIN', skillLabel: 'Relation masse-énergie',
          prompt: "Quelle relation d'Einstein relie l'énergie libérée E par la fusion solaire et la perte de masse Δm ?",
          type: 'mcq', choices: ["E = Δm × c²", "E = Δm / c²", "E = ½ × Δm × c", "E = Δm × c"],
          answer: 0, explanation: "E = Δm × c² avec E en joules (J), Δm en kg et c = 3,00 × 10⁸ m/s."
        }),
        () => {
          const tempC = SciFmt.pick([27, 100, 527, 5527]);
          const ans = tempC + 273;
          return {
            skillId: 'C4_KELVIN', skillLabel: 'Conversion °C → K',
            prompt: `Convertissez la température <span class="math-inline">θ = ${tempC} °C</span> en <strong>kelvins (K)</strong> (arrondi à l'entier).`,
            type: 'number', unit: 'K', answer: ans, displayAnswer: `${ans} K`,
            explanation: `T(K) = θ(°C) + 273,15 ≈ ${tempC} + 273 = <strong>${ans} K</strong>.`
          };
        },
        () => ({
          skillId: 'C4_SAISONS', skillLabel: 'Origine des saisons',
          prompt: "Quelle est la cause principale de l'alternance des <strong>saisons</strong> sur Terre ?",
          type: 'mcq', choices: [
            "L'inclinaison de l'axe de rotation de la Terre (~23,5°) par rapport au plan de son orbite",
            "La variation de la distance Terre-Soleil au cours de l'année",
            "Les variations de l'activité interne du Soleil chaque trimestre",
            "La rotation de la Lune autour de la Terre"
          ], answer: 0, explanation: "En France, la Terre est d'ailleurs plus proche du Soleil en janvier (hiver) qu'en juillet (été) : c'est l'inclinaison de l'axe qui explique les saisons !"
        }),
        () => ({
          skillId: 'C4_COULEUR_ETOILE', skillLabel: 'Couleur et température d\'une étoile',
          prompt: "Selon la loi de Wien, entre une étoile <strong>bleue</strong> et une étoile <strong>rouge</strong>, laquelle a la température de surface la plus élevée ?",
          type: 'mcq', choices: ["L'étoile bleue (λ_max plus petite ⇒ T plus élevée)", "L'étoile rouge (λ_max plus grande ⇒ T plus élevée)", "Elles ont la même température"],
          answer: 0, explanation: "λ_max × T = constante : plus la longueur d'onde est petite (bleu ~400 nm), plus la température T est élevée."
        }),
        () => ({
          skillId: 'C4_LATITUDE', skillLabel: 'Puissance surfacique et latitude',
          prompt: "À l'équinoxe, pourquoi fait-il plus chaud à l'équateur qu'aux pôles ?",
          type: 'mcq', choices: [
            "Une même puissance solaire éclaire une surface plus petite à l'équateur (rayons perpendiculaires) qu'aux pôles (rayons rasants)",
            "L'équateur est deux fois plus proche du Soleil que les pôles",
            "Les pôles ne reçoivent jamais de rayons solaires",
            "La loi de Wien ne s'applique qu'à l'équateur"
          ], answer: 0, explanation: "À incidence rasante, le faisceau solaire s'étale sur une plus grande surface, ce qui diminue la puissance reçue par m²."
        })
      ],
      m2: [
        () => {
          const T = SciFmt.pick([5800, 4000, 10000, 3000]);
          const lam = Math.round(2898000 / T);
          return {
            skillId: 'C4_WIEN_CALC', skillLabel: 'Appliquer la loi de Wien (calcul de λ_max)',
            prompt: `Une étoile a une température de surface <span class="math-inline">T = ${T} K</span>. Calculez sa longueur d'onde d'émission maximale <span class="math-inline">λ_max</span> en <strong>nm</strong> (arrondi à l'entier).`,
            type: 'number', unit: 'nm', answer: lam, displayAnswer: `${lam} nm`,
            hints: ["Loi de Wien : λ_max (en m) = 2,898 × 10⁻³ / T.", `En nanomètres : λ_max (nm) = 2 898 000 / ${T}.`],
            diagnose(raw) {
              if (SciFmt.matchNum(raw, lam / 1e9, 0.05)) return "Vous avez donné la réponse en mètres : multipliez par 10⁹ pour obtenir des nanomètres (nm) !";
              return null;
            },
            explanation: `λ_max = 2,898 × 10⁻³ / ${T} ≈ ${lam} × 10⁻⁹ m = <strong>${lam} nm</strong>.`
          };
        },
        () => {
          const dm = SciFmt.pick([1, 2, 4]);
          const ans = dm * 9;
          return {
            skillId: 'C4_EMC2_CALC', skillLabel: 'Calculer E = Δm·c²',
            prompt: `La fusion convertit <span class="math-inline">Δm = ${dm} kg</span> de matière en énergie (<span class="math-inline">c = 3,0 × 10⁸ m/s</span>). Quelle énergie est libérée, exprimée en <span class="math-inline">10¹⁶ J</span> ?`,
            type: 'number', unit: '×10¹⁶ J', answer: ans, displayAnswer: `${ans} × 10¹⁶ J`,
            hints: ["Calculez d'abord c² = (3,0 × 10⁸)² = 9,0 × 10¹⁶.", `Multipliez par Δm = ${dm} kg.`],
            diagnose(raw) {
              if (SciFmt.matchNum(raw, dm * 3, 0.05)) return "N'oubliez pas d'élever la vitesse de la lumière c AU CARRÉ : 3² = 9 !";
              return null;
            },
            explanation: `E = ${dm} × (3,0 × 10⁸)² = ${dm} × 9,0 × 10¹⁶ = <strong>${ans} × 10¹⁶ J</strong>.`
          };
        }
      ],
      m3: [
        () => {
          const T = SciFmt.pick([5800, 4800, 7250]);
          const lam = Math.round(2898000 / T);
          return {
            skillId: 'C4_SVG_WIEN', skillLabel: 'Exploiter un spectre de corps noir',
            prompt: `D'après le spectre d'émission du corps noir ci-dessous, dans quel domaine électromagnétique se situe le maximum d'émission <span class="math-inline">λ_max = ${lam} nm</span> ?`,
            svgHtml: SciSVG.wienSpectrum(T, lam),
            type: 'mcq', choices: ["Domaine du visible (400 à 800 nm)", "Domaine des ultraviolets (< 400 nm)", "Domaine des infrarouges (> 800 nm)", "Domaine des ondes radio"],
            answer: 0, explanation: `${lam} nm est compris entre 400 nm et 800 nm : le pic d'émission est dans le spectre visible.`
          };
        },
        () => ({
          skillId: 'C4_SVG_WIEN_IR', skillLabel: 'Rayonnement d\'une étoile froide',
          prompt: "Sur ce spectre (<span class='math-inline'>T = 2 900 K</span>, <span class='math-inline'>λ_max = 1 000 nm</span>), dans quel domaine l'étoile émet-elle le maximum d'énergie ?",
          svgHtml: SciSVG.wienSpectrum(2900, 1000),
          type: 'mcq', choices: ["Infrarouge (> 800 nm)", "Ultraviolet (< 400 nm)", "Visible vert (~550 nm)", "Rayons X"],
          answer: 0, explanation: "1 000 nm > 800 nm : le pic se trouve dans l'infrarouge (étoile froide rougeâtre)."
        })
      ],
      m4() {
        return [
          {
            dossier: "<strong>Observatoire Solaire (1/4) :</strong> La puissance rayonnée par le Soleil est <span class='math-inline'>P = 3,85 × 10²⁶ W</span> (soit 3,85 × 10²⁶ J chaque seconde).",
            skillId: 'C4_M4_1', skillLabel: 'Puissance et énergie en 1 s',
            prompt: "Quelle énergie (en <span class='math-inline'>10²⁶ J</span>) le Soleil rayonne-t-il en 1 seconde ?",
            type: 'number', unit: '×10²⁶ J', answer: 3.85, displayAnswer: '3,85 × 10²⁶ J',
            hints: ["1 watt = 1 joule par seconde."], explanation: "E = P × Δt = 3,85 × 10²⁶ × 1 = <strong>3,85 × 10²⁶ J</strong>."
          },
          {
            dossier: "<strong>Observatoire Solaire (2/4) :</strong> Avec <span class='math-inline'>E = Δm·c²</span> et <span class='math-inline'>c² = 9,0 × 10¹⁶ m²/s²</span> :",
            skillId: 'C4_M4_2', skillLabel: 'Perte de masse solaire par seconde',
            prompt: "Calculez la masse perdue par le Soleil chaque seconde, en <span class='math-inline'>10⁹ kg</span> (arrondi à 1 décimale).",
            type: 'number', unit: '×10⁹ kg', answer: 4.3, displayAnswer: '4,3 × 10⁹ kg/s',
            hints: ["Δm = E / c² = (3,85 × 10²⁶) / (9,0 × 10¹⁶).", "3,85 / 9 ≈ 0,428 ⇒ 0,428 × 10¹⁰ = 4,3 × 10⁹."],
            explanation: "Δm = 3,85×10²⁶ / 9,0×10¹⁶ ≈ <strong>4,3 × 10⁹ kg/s</strong> (~4,3 millions de tonnes/s)."
          },
          {
            dossier: "<strong>Observatoire Solaire (3/4) :</strong> L'étoile Bételgeuse a un pic d'émission à <span class='math-inline'>λ_max = 828 nm</span>.",
            skillId: 'C4_M4_3', skillLabel: 'Température de Bételgeuse',
            prompt: "Calculez la température de surface de Bételgeuse en kelvins (arrondi à la centaine).",
            type: 'number', unit: 'K', answer: 3500, displayAnswer: '3 500 K',
            hints: ["T = 2 898 000 / λ_max(nm).", "2 898 000 / 828 = 3 500."],
            explanation: "T = 2 898 000 / 828 = <strong>3 500 K</strong>."
          },
          {
            dossier: "<strong>Observatoire Solaire (4/4) :</strong> Comparaison Soleil (5 800 K) vs Bételgeuse (3 500 K).",
            skillId: 'C4_M4_4', skillLabel: 'Couleur apparente de Bételgeuse',
            prompt: "Quelle couleur apparente présente Bételgeuse dans le ciel nocturne par rapport au Soleil ?",
            type: 'mcq', choices: ["Rouge-orangé (plus froide que le Soleil)", "Bleu intense (plus chaude que le Soleil)", "Ultraviolette invisible"],
            answer: 0, hints: ["Plus T est basse, plus le spectre se décale vers le rouge/IR."],
            explanation: "À 3 500 K, Bételgeuse est une supergéante rouge-orangé."
          }
        ];
      },
      m5() {
        return [
          {
            dossier: "<strong>Défi du Labo (1/2) :</strong> Un corps humain à 37 °C (<span class='math-inline'>T ≈ 310 K</span>) rayonne comme un corps noir.",
            skillId: 'C4_LAB_1', skillLabel: 'λ_max du corps humain',
            prompt: "Calculez <span class='math-inline'>λ_max</span> du rayonnement émis par le corps humain en <strong>µm</strong> (à 1 décimale).",
            type: 'number', unit: 'µm', answer: 9.3, displayAnswer: '9,3 µm',
            explanation: "λ_max = 2 898 / 310 ≈ <strong>9,3 µm</strong> (infrarouge thermique, détecté par les caméras thermiques !)."
          },
          {
            dossier: "<strong>Défi du Labo (2/2) :</strong> L'étoile Sirius a une température de surface de 10 000 K.",
            skillId: 'C4_LAB_2', skillLabel: 'λ_max de Sirius',
            prompt: "Calculez <span class='math-inline'>λ_max</span> de Sirius en <strong>nm</strong> (arrondi à l'entier).",
            type: 'number', unit: 'nm', answer: 290, displayAnswer: '290 nm',
            explanation: "λ_max = 2 898 000 / 10 000 ≈ <strong>290 nm</strong> (dans l'ultraviolet, d'où son éclat blanc-bleuté)."
          }
        ];
      }
    };

// === V8 : PARCOURS STRUCTURÉ PAR GRANDES NOTIONS (CLASSE & MAISON) ===
window.CHAPTERS_DATA[4].notions = [
  {
    "id": "n1",
    "num": 1,
    "title": "Énergie solaire & relation d'Einstein (E = Δm·c²)",
    "subtitle": "Fusion nucléaire au cœur du Soleil & perte de masse",
    "problematique": "D'où provient la gigantesque puissance rayonnée par le Soleil depuis 4,6 milliards d'années ?",
    "docBadge": "DOC. COURS · CH.4 — ACTIVITÉ 1",
    "docContent": "<strong>Moteur nucléaire du Soleil :</strong><br>\n      • Au cœur du Soleil (~15 millions de K), la <strong>fusion nucléaire</strong> transforme l'hydrogène en hélium.<br>\n      • La masse d'hélium formée est légèrement inférieure à la masse d'hydrogène consommée : cette <strong>perte de masse Δm</strong> (~4 millions de tonnes chaque seconde !) est convertie en énergie rayonnée selon la relation d'Einstein :<br>\n      • <strong>E = Δm × c²</strong> (avec E en Joules, Δm en kg, et c = 3,0 × 10⁸ m/s).",
    "retenir": "Le Soleil tire son énergie de la fusion nucléaire de l'hydrogène en hélium. La perte de masse Δm associée est convertie en énergie rayonnée selon la relation d'Einstein E = Δm · c².",
    "decouverte": [
      {
        "skillId": "C4_DEC_N1_1",
        "skillLabel": "Découverte : Source d'énergie du Soleil",
        "prompt": "Quelle transformation est à l'origine de l'énergie rayonnée par le Soleil ?",
        "type": "mcq",
        "choices": [
          "La fusion nucléaire de l'hydrogène en hélium",
          "La combustion chimique du charbon",
          "La fission de l'uranium",
          "Le frottement des planètes"
        ],
        "answer": 0,
        "explanation": "C'est la fusion nucléaire au cœur du Soleil qui convertit une petite fraction de masse en énergie rayonnée."
      },
      {
        "skillId": "C4_DEC_N1_2",
        "skillLabel": "Découverte : Évolution de la masse du Soleil",
        "prompt": "Puisque le Soleil rayonne de l'énergie en permanence (E = Δm·c²), comment évolue sa masse au cours du temps ?",
        "type": "mcq",
        "choices": [
          "Elle diminue légèrement à chaque seconde",
          "Elle augmente en absorbant la lumière",
          "Elle reste rigoureusement constante",
          "Elle varie selon les saisons terrestres"
        ],
        "answer": 0,
        "explanation": "Le Soleil perd environ 4 millions de tonnes de masse par seconde, converties en rayonnement électromagnétique."
      },
      {
        "skillId": "C4_DEC_N1_3",
        "skillLabel": "Découverte : Unités dans E = Δm·c²",
        "prompt": "Pour obtenir l'énergie E en Joules (J) avec c = 3,0×10⁸ m/s, en quelle unité doit impérativement être exprimée la perte de masse Δm ?",
        "type": "mcq",
        "choices": [
          "En kilogrammes (kg)",
          "En grammes (g)",
          "En tonnes (t)",
          "En litres (L)"
        ],
        "answer": 0,
        "explanation": "Dans le Système International, la masse s'exprime en kilogrammes (kg) pour obtenir des Joules (J)."
      }
    ],
    "app_skills": [
      "C4_EINSTEIN",
      "C4_EMC2_CALC"
    ]
  },
  {
    "id": "n2",
    "num": 2,
    "title": "Rayonnement du corps noir & loi de Wien",
    "subtitle": "Spectre thermique, couleur des étoiles & température en Kelvin",
    "problematique": "Comment les astrophysiciens mesurent-ils la température de surface d'une étoile située à des années-lumière ?",
    "docBadge": "DOC. COURS · CH.4 — ACTIVITÉ 2",
    "docContent": "<strong>Modèle du corps noir &amp; Loi de Wien :</strong><br>\n      • Tout corps chaud émet un rayonnement thermique dont le spectre dépend uniquement de sa température de surface <strong>T (en Kelvin : T(K) = T(°C) + 273)</strong>.<br>\n      • <strong>Loi de Wien</strong> : <strong>λ_max × T = 2,9 × 10⁻³ m·K</strong> (ou λ_max(nm) × T(K) = 2,9 × 10⁶).<br>\n      • Plus une étoile est <strong>chaude</strong>, plus λ_max est <strong>petite</strong> (étoile bleue : ~10 000–30 000 K ; Soleil jaune-blanc : ~5 800 K ; étoile rouge froide : ~3 000 K).",
    "retenir": "La loi de Wien (λ_max · T = 2,9×10⁻³ m·K) permet de déduire la température de surface T (en Kelvin) d'une étoile à partir de sa longueur d'onde d'émission maximale λ_max. Une étoile bleue est plus chaude qu'une étoile rouge.",
    "decouverte": [
      {
        "skillId": "C4_DEC_N2_1",
        "skillLabel": "Découverte : Couleur et température stellaire",
        "prompt": "Entre Rigel (étoile bleue) et Bételgeuse (étoile rouge), laquelle possède la température de surface la plus élevée ?",
        "type": "mcq",
        "choices": [
          "Rigel (l'étoile bleue)",
          "Bételgeuse (l'étoile rouge)",
          "Elles ont la même température",
          "La couleur ne dépend pas de la température"
        ],
        "answer": 0,
        "explanation": "Selon la loi de Wien, une longueur d'onde λ_max plus courte (bleu) correspond à une température T plus élevée."
      },
      {
        "skillId": "C4_DEC_N2_2",
        "skillLabel": "Découverte : Conversion °C vers Kelvin",
        "prompt": "Un objet est à la température de 27 °C. Quelle est sa température absolue en <strong>Kelvin (K)</strong> ?",
        "type": "number",
        "unit": "K",
        "answer": 300,
        "displayAnswer": "300 K",
        "explanation": "T(K) = T(°C) + 273 = 27 + 273 = <strong>300 K</strong>."
      },
      {
        "skillId": "C4_DEC_N2_3",
        "skillLabel": "Découverte : Appliquer la loi de Wien",
        "prompt": "Le spectre solaire présente un maximum vers λ_max = 500 nm. Sachant que λ_max(nm) × T(K) = 2,9 × 10⁶, quelle est la température de surface du Soleil (en K) ?",
        "type": "number",
        "unit": "K",
        "answer": 5800,
        "displayAnswer": "5 800 K",
        "explanation": "T = 2 900 000 / 500 = <strong>5 800 K</strong>."
      }
    ],
    "app_skills": [
      "C4_KELVIN",
      "C4_COULEUR_ETOILE",
      "C4_WIEN_CALC",
      "C4_SVG_WIEN",
      "C4_SVG_WIEN_IR"
    ]
  },
  {
    "id": "n3",
    "num": 3,
    "title": "Puissance solaire reçue, latitude & saisons",
    "subtitle": "Inclinaison de l'axe terrestre (23,5°) & étalement du faisceau",
    "problematique": "Pourquoi fait-il plus chaud à l'équateur qu'aux pôles, et pourquoi existe-t-il des saisons sur Terre ?",
    "docBadge": "DOC. COURS · CH.4 — ACTIVITÉ 3",
    "docContent": "<strong>Géométrie de l'ensoleillement terrestre :</strong><br>\n      • La Terre étant sphérique, un même faisceau de rayons solaires parallèles frappe l'équateur presque à la verticale (surface réduite → <strong>puissance surfacique élevée</strong>) et arrive rasant aux pôles (surface étalée → <strong>puissance surfacique faible</strong>).<br>\n      • <strong>Cause des saisons</strong> : l'axe de rotation de la Terre est <strong>incliné de 23,5°</strong> par rapport à la perpendiculaire au plan de l'orbite (et <em>non</em> la variation de distance Terre-Soleil !). En été dans l'hémisphère Nord, les rayons y arrivent plus redressés et les jours sont plus longs.",
    "retenir": "La puissance solaire reçue par m² diminue de l'équateur vers les pôles à cause de la sphéricité de la Terre. Les saisons sont dues à l'inclinaison de l'axe de rotation terrestre (23,5°), qui fait varier l'angle d'incidence des rayons et la durée du jour.",
    "decouverte": [
      {
        "skillId": "C4_DEC_N3_1",
        "skillLabel": "Découverte : Cause réelle des saisons",
        "prompt": "Quelle est la cause principale de l'alternance des saisons sur Terre ?",
        "type": "mcq",
        "choices": [
          "L'inclinaison de l'axe de rotation de la Terre (23,5°)",
          "Le fait que la Terre soit plus proche du Soleil en été",
          "La variation de la puissance du Soleil tous les 6 mois",
          "L'ombre projetée par la Lune"
        ],
        "answer": 0,
        "explanation": "C'est l'inclinaison constante de 23,5° de l'axe terrestre au cours de la révolution autour du Soleil qui cause les saisons (en janvier, la Terre est d'ailleurs au plus près du Soleil !)."
      },
      {
        "skillId": "C4_DEC_N3_2",
        "skillLabel": "Découverte : Effet de la latitude",
        "prompt": "À l'équinoxe, un faisceau solaire de même puissance éclaire une surface de 1 m² à l'équateur et de 2 m² à 60° de latitude. Comment varie la puissance reçue par m² à 60° ?",
        "type": "mcq",
        "choices": [
          "Elle est divisée par 2",
          "Elle est multipliée par 2",
          "Elle reste identique",
          "Elle est divisée par 4"
        ],
        "answer": 0,
        "explanation": "La même puissance étant répartie sur une surface double, la puissance surfacique (W/m²) est divisée par 2."
      },
      {
        "skillId": "C4_DEC_N3_3",
        "skillLabel": "Découverte : Saisons inversées",
        "prompt": "Lorsque c'est l'été en France (hémisphère Nord, juin), quelle saison connaît l'Australie (hémisphère Sud) ?",
        "type": "mcq",
        "choices": [
          "L'hiver",
          "L'été également",
          "Le printemps",
          "Il n'y a pas de saisons dans l'hémisphère Sud"
        ],
        "answer": 0,
        "explanation": "Lorsque le pôle Nord est incliné vers le Soleil (été boréal), le pôle Sud en est éloigné : c'est l'hiver austral."
      }
    ],
    "app_skills": [
      "C4_SAISONS",
      "C4_LATITUDE"
    ]
  }
];
window.CHAPTERS_DATA[4].tacheFinale = window.CHAPTERS_DATA[4].m4;

// === V9 : CLASSE INVERSÉE (CAPSULE VIDÉO + BANQUE QCM UNIQUE) ===
window.CHAPTERS_DATA[4].classeInversee = {
  "title": "Rayonnement solaire : Einstein, corps noir & loi de Wien",
  "channel": "NOVELCLASS",
  "duration": "7 min 14",
  "youtubeId": "1UF-3-BLfaU",
  "url": "https://www.youtube.com/watch?v=1UF-3-BLfaU",
  "objectif": "Relier la fusion solaire à E = Δm·c², exploiter la loi de Wien pour trouver la température d'une étoile et expliquer les variations d'ensoleillement.",
  "pool": [
    {
      "skillId": "C4_VID_1",
      "skillLabel": "Vidéo Ch.4 · Équivalence masse-énergie",
      "prompt": "Quelle formule relie la perte de masse Δm du Soleil à l'énergie rayonnée E ?",
      "type": "mcq",
      "choices": [
        "E = Δm × c²",
        "E = Δm × T",
        "E = Δm / c",
        "E = c / Δm²"
      ],
      "answer": 0,
      "explanation": "La relation d'Einstein E = Δm·c² montre qu'une petite perte de masse libère une énergie colossale."
    },
    {
      "skillId": "C4_VID_2",
      "skillLabel": "Vidéo Ch.4 · Loi de Wien",
      "prompt": "Comment évolue la longueur d'onde maximale λ_max d'une étoile quand sa température de surface T augmente ?",
      "type": "mcq",
      "choices": [
        "λ_max devient nulle",
        "λ_max diminue (le spectre se décale vers le bleu)",
        "λ_max augmente (le spectre se décale vers le rouge)",
        "λ_max ne change pas"
      ],
      "answer": 1,
      "explanation": "Comme λ_max × T = 2,9×10⁻³ m·K, λ_max et T sont inversement proportionnelles."
    },
    {
      "skillId": "C4_VID_3",
      "skillLabel": "Vidéo Ch.4 · Unité de température",
      "prompt": "Dans la loi de Wien (λ_max · T = 2,9×10⁻³ m·K), en quelle unité doit être exprimée la température T ?",
      "type": "mcq",
      "choices": [
        "En Joules (J)",
        "En degrés Fahrenheit (°F)",
        "En Kelvin (K)",
        "En degrés Celsius (°C)"
      ],
      "answer": 2,
      "explanation": "T doit toujours être en Kelvin : T(K) = T(°C) + 273,15."
    },
    {
      "skillId": "C4_VID_4",
      "skillLabel": "Vidéo Ch.4 · Couleur des étoiles",
      "prompt": "Quelle est la couleur apparente des étoiles les plus chaudes (T > 10 000 K) ?",
      "type": "mcq",
      "choices": [
        "Noire",
        "Verte fluo",
        "Rouge sombre",
        "Bleue / blanc-bleu"
      ],
      "answer": 3,
      "explanation": "Les étoiles les plus chaudes rayonnent intensément dans les courtes longueurs d'onde (bleu/UV)."
    },
    {
      "skillId": "C4_VID_5",
      "skillLabel": "Vidéo Ch.4 · Température du Soleil",
      "prompt": "Quel est l'ordre de grandeur de la température de surface du Soleil (photosphère) ?",
      "type": "mcq",
      "choices": [
        "Environ 5 800 K (≈ 5 500 °C)",
        "Environ 300 K",
        "Environ 100 000 K",
        "Environ 500 K"
      ],
      "answer": 0,
      "explanation": "Avec un pic d'émission vers 500 nm, la surface solaire est à ~5 800 K."
    },
    {
      "skillId": "C4_VID_6",
      "skillLabel": "Vidéo Ch.4 · Puissance surfacique & latitude",
      "prompt": "Pourquoi la puissance solaire reçue par m² est-elle plus faible aux pôles qu'à l'équateur ?",
      "type": "mcq",
      "choices": [
        "Les pôles sont 10 fois plus loin du Soleil",
        "Les rayons arrivent plus inclinés et s'étalent sur une plus grande surface au sol",
        "L'air absorbe 100 % du Soleil aux pôles",
        "Le Soleil n'éclaire jamais les pôles"
      ],
      "answer": 1,
      "explanation": "La sphéricité de la Terre étale un même faisceau lumineux sur une surface plus grande aux hautes latitudes."
    },
    {
      "skillId": "C4_VID_7",
      "skillLabel": "Vidéo Ch.4 · Origine des saisons",
      "prompt": "Qu'est-ce qui explique l'alternance des saisons au cours d'une année ?",
      "type": "mcq",
      "choices": [
        "La rotation de la Lune",
        "La variation de distance Terre-Soleil",
        "L'inclinaison de l'axe de rotation de la Terre (~23,5°)",
        "Les taches solaires"
      ],
      "answer": 2,
      "explanation": "L'axe incliné de 23,5° fait varier la hauteur du Soleil dans le ciel et la durée du jour selon la période de l'année."
    },
    {
      "skillId": "C4_VID_8",
      "skillLabel": "Vidéo Ch.4 · Modèle du corps noir",
      "prompt": "De quel unique paramètre dépend le profil spectral d'émission thermique d'un corps noir ?",
      "type": "mcq",
      "choices": [
        "De sa composition chimique en fer",
        "De son âge",
        "De sa masse totale",
        "De sa température de surface T"
      ],
      "answer": 3,
      "explanation": "Le spectre d'un corps noir ne dépend que de sa température absolue T."
    }
  ]
};

// === V10 : COMPLÉMENTS APPROFONDISSEMENT CIBLÉS PAR NOTION (ZÉRO HORS-SUJET) ===
window.CHAPTERS_DATA[4].m2.push(
  () => ({
    skillId: 'C4_EMC2_PUISS', skillLabel: 'Puissance solaire et perte de masse',
    prompt: "Le Soleil rayonne une puissance <span class=\"math-inline\">P = 3,9 × 10²⁶ W</span>. Sachant que <span class=\"math-inline\">E = Δm · c²</span> (avec c = 3,0×10⁸ m/s, donc c² = 9×10¹⁶ m²/s²), environ combien de <strong>milliards de kg</strong> le Soleil perd-il chaque seconde ?",
    type: 'number', unit: 'milliards de kg/s', answer: 4.3, displayAnswer: '4,3 milliards de kg/s',
    hints: ["En 1 seconde, E = 3,9 × 10²⁶ J. Divisez E par c² = 9 × 10¹⁶.", "3,9×10²⁶ / 9×10¹⁶ ≈ 4,3 × 10⁹ kg, soit 4,3 milliards de kg."],
    explanation: "Δm = E / c² ≈ 3,9×10²⁶ / 9×10¹⁶ ≈ 4,3×10⁹ kg/s, soit environ <strong>4,3 milliards de kg</strong> chaque seconde !"
  }),
  () => ({
    skillId: 'C4_FUSION_COEUR', skillLabel: 'Réaction de fusion au cœur du Soleil',
    prompt: "Pourquoi la masse d'un noyau d'Hélium 4 formé au cœur du Soleil est-elle légèrement inférieure à la masse des 4 protons initiaux ?",
    type: 'mcq', choices: [
      "Parce que le défaut de masse Δm est converti en énergie rayonnée (E = Δm·c²)",
      "Parce que les protons s'évaporent dans l'espace",
      "Parce que la gravité annule la masse",
      "Parce que la fusion détruit la charge électrique"
    ],
    answer: 0,
    hints: ["Reliez perte de masse et libération d'énergie (relation d'Einstein)."],
    explanation: "Lors de la fusion H → He, le défaut de masse Δm est intégralement converti en énergie selon E = Δm·c²."
  }),
  () => ({
    skillId: 'C4_SOLSTICE_OMBRE', skillLabel: 'Angle d\'incidence & puissance surfacique',
    prompt: "Un faisceau solaire de puissance 1 000 W éclaire une surface de 1 m² à l'équateur (rayons verticaux) et s'étale sur 2,5 m² à une haute latitude. Quelle puissance surfacique (en W/m²) reçoit le sol à cette haute latitude ?",
    type: 'number', unit: 'W/m²', answer: 400, displayAnswer: '400 W/m²',
    hints: ["Puissance surfacique = Puissance / Surface.", "Divisez 1 000 W par 2,5 m²."],
    diagnose(raw) { if (SciFmt.matchNum(raw, 2500, 0.02)) return "Attention : la puissance s'étale, elle diminue donc (divisez par 2,5)."; return null; },
    explanation: "P_surf = 1 000 / 2,5 = <strong>400 W/m²</strong>."
  }),
  () => ({
    skillId: 'C4_DIST_SAISONS', skillLabel: 'Idée reçue : distance Terre-Soleil et saisons',
    prompt: "La Terre est au plus près du Soleil (périhélie, 147 millions de km) début janvier, en plein hiver dans l'hémisphère Nord. Que prouve ce fait astronomique ?",
    type: 'mcq', choices: [
      "Que les saisons ne sont PAS dues à la distance Terre-Soleil, mais à l'inclinaison de l'axe terrestre (23,5°)",
      "Que l'hiver est plus chaud que l'été en France",
      "Que le Soleil brille moins fort en janvier",
      "Que la Terre tourne en carré"
    ],
    answer: 0,
    hints: ["Si la distance causait les saisons, il ferait chaud en janvier en France et dans les deux hémisphères en même temps !"],
    explanation: "L'inclinaison de l'axe terrestre (23,5°) domine largement la faible variation de distance orbitale et explique l'inversion des saisons entre Nord et Sud."
  })
);
window.CHAPTERS_DATA[4].notions[0].app_skills.push('C4_EMC2_PUISS', 'C4_FUSION_COEUR');
window.CHAPTERS_DATA[4].notions[2].app_skills.push('C4_SOLSTICE_OMBRE', 'C4_DIST_SAISONS');
// === V12 : JUSTIFICATION COURTE (CH.4 — 13/13 CHAPITRES ÉQUIPÉS) ===
window.CHAPTERS_DATA[4].m2.push(
  () => ({
    skillId: 'C4_SAISONS_JUSTIFY', skillLabel: 'Justification · Origine astronomique des saisons',
    prompt: "Expliquez en 1 à 2 phrases pourquoi il fait plus chaud en été qu'en hiver en France (en précisant le rôle de l'inclinaison de la Terre).",
    type: 'justify',
    minGroups: 2,
    keywordGroups: [
      { label: 'inclinaison de l\'axe (23,4°)', terms: ['inclin', '23,4', '23.4', 'axe'] },
      { label: 'angle d\'incidence / étalement / durée du jour', terms: ['angle', 'surface', 'etale', 'concentr', 'duree du jour', 'puissance'] }
    ],
    modelAnswer: "Les saisons sont dues à l'inclinaison de l'axe de rotation terrestre (23,4°) : en été, les rayons solaires arrivent plus verticalement (puissance concentrée sur une plus petite surface) et les jours sont plus longs.",
    hints: ["Ce n'est pas la distance Terre-Soleil : pensez à l'inclinaison de l'axe (23,4°) et à la surface éclairée par un même faisceau lumineux."],
    explanation: "L'<strong>inclinaison de l'axe terrestre (23,4°)</strong> modifie l'<strong>angle d'incidence</strong> des rayons solaires (puissance surfacique plus concentrée en été) ainsi que la durée d'ensoleillement."
  })
);
window.CHAPTERS_DATA[4].notions[2].app_skills.push('C4_SAISONS_JUSTIFY');
