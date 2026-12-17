/* ============================================================================
   ODYSSÉE HORIZON — EXPÉDITION SPATIALE 1re (Enseignement Scientifique)
   Chapitre 09 — Fichier modulaire autonome (Lelivrescolaire.fr 1re 2023)
   Contient : Fiche cours, 3 Grandes Notions (Découverte + Approfondissement),
              Tâche Finale complexe & Défi du Labo.
   ============================================================================ */
window.CHAPTERS_DATA = window.CHAPTERS_DATA || {};

CHAPTERS_DATA[9] = {
      missionTitle: "Controverse Scientifique : Kelvin contre Darwin et la révolution radiométrique",
      labTitle: "Défi du Labo : Résoudre l'erreur de Lord Kelvin et dater une météorite",
      methodSheet: `
        <h4 style="color:#0D9488;margin:0 0 6px;">1. Les premières estimations historiques</h4>
        <ul>
          <li><strong>Buffon (1778)</strong> : modélise le refroidissement de boulets de fer → estime la Terre à <strong>~75 000 ans</strong> (jusqu'à 3 Ma dans ses notes).</li>
          <li><strong>Lord Kelvin (1862)</strong> : utilise la loi de conduction thermique (Fourier) en supposant une Terre solide qui se refroidit sans source interne de chaleur → <strong>20 à 40 Ma</strong>.</li>
          <li><strong>Géologues (Lyell) &amp; Biologistes (Darwin)</strong> : l'épaisseur des couches sédimentaires, la salinité des océans et la lenteur de l'évolution exigent <strong>plusieurs centaines de millions d'années</strong>.</li>
        </ul>
        <h4 style="color:#0D9488;margin:12px 0 6px;">2. La radiochronologie &amp; l'âge actuel</h4>
        <p>La découverte de la <strong>radioactivité</strong> (Becquerel, Curie, Rutherford) explique pourquoi Kelvin s'est trompé : la désintégration radioactive produit de la chaleur interne (et la convection mantellique transfère la chaleur). En 1956, <strong>Clair Patterson</strong> date des météorites primitives (couple Uranium-Plomb) et établit l'âge de la Terre à <strong>4,57 milliards d'années (4,57 Ga)</strong>.</p>`,
      m1: [
        () => ({
          skillId: 'C9_AGE_ACTUEL', skillLabel: 'Âge actuel de la Terre',
          prompt: "Quel est l'âge de la Terre actuellement établi par la communauté scientifique grâce à la radiochronologie ?",
          type: 'mcq', choices: ["Environ 4,57 milliards d'années (4,57 Ga)", "Environ 40 millions d'années", "Environ 75 000 ans", "Environ 13,8 milliards d'années"],
          answer: 0, explanation: "La Terre et le Système solaire se sont formés il y a environ 4,57 Ga (13,8 Ga est l'âge de l'Univers)."
        }),
        () => ({
          skillId: 'C9_KELVIN_ERR', skillLabel: 'Limite du modèle de Lord Kelvin',
          prompt: "Pourquoi le calcul de Lord Kelvin (20 à 40 millions d'années) a-t-il largement sous-estimé l'âge de la Terre ?",
          type: 'mcq', choices: [
            "Il ignorait la production de chaleur interne par radioactivité et la convection dans le manteau",
            "Il ne savait pas que la Terre était sphérique",
            "Il pensait que le Soleil était fait de charbon",
            "Il a inversé degrés Celsius et kelvins"
          ], answer: 0, explanation: "Un modèle mathématique exact peut donner un résultat faux si ses hypothèses physiques sont incomplètes !"
        }),
        () => ({
          skillId: 'C9_DARWIN', skillLabel: 'Arguments géologiques et biologiques',
          prompt: "Pourquoi Charles Darwin et les géologues du XIXe siècle contestaient-ils l'âge court calculé par Kelvin ?",
          type: 'mcq', choices: [
            "La sédimentation, l'érosion et l'évolution biologique par sélection naturelle nécessitent bien plus de 40 Ma",
            "Ils avaient déjà mesuré l'uranium dans les météorites",
            "Ils pensaient que la Terre avait moins de 10 000 ans",
            "Ils niaient l'existence de la chaleur terrestre"
          ], answer: 0, explanation: "Les strates sédimentaires et la biodiversité fossile imposaient une durée géologique de centaines de millions d'années."
        }),
        () => ({
          skillId: 'C9_METEORITES', skillLabel: 'Rôle des météorites (Clair Patterson)',
          prompt: "Pourquoi Clair Patterson (1956) a-t-il daté des <strong>météorites primitives</strong> pour déterminer l'âge de la Terre ?",
          type: 'mcq', choices: [
            "Les plus anciennes roches terrestres ont été recyclées par la tectonique, alors que les météorites sont contemporaines de la formation du Système solaire",
            "Les roches terrestres ne contiennent aucun atome radioactif",
            "Les météorites contiennent du Carbone 14",
            "C'était moins cher que de creuser"
          ], answer: 0, explanation: "La tectonique des plaques et l'érosion effacent la croûte primitive terrestre, contrairement aux météorites chondrites."
        })
      ],
      m2: [
        () => {
          const epKm = SciFmt.pick([10, 20, 30]);
          const tauxMmAn = SciFmt.pick([0.1, 0.2]);
          // epKm * 1e6 mm / tauxMmAn = years -> in Ma: epKm / tauxMmAn
          const ansMa = Math.round(epKm / tauxMmAn);
          return {
            skillId: 'C9_SEDIMENT', skillLabel: 'Estimer une durée par vitesse de sédimentation',
            prompt: `Des géologues mesurent une épaisseur cumulée de <span class="math-inline">${epKm} km</span> de sédiments déposés au rythme moyen de <span class="math-inline">${SciFmt.fr(tauxMmAn,1)} mm/an</span>. Quelle durée (en <strong>millions d'années, Ma</strong>) cela représente-t-il ?`,
            type: 'number', unit: 'Ma', answer: ansMa, displayAnswer: `${ansMa} Ma`,
            hints: [`Convertissez ${epKm} km en mm : 1 km = 1 000 000 mm (10⁶ mm).`, `Divisez ${epKm} × 10⁶ par ${SciFmt.fr(tauxMmAn,1)}, puis exprimez en Ma (÷ 10⁶).`],
            explanation: `Durée = (${epKm} × 10⁶ mm) / (${SciFmt.fr(tauxMmAn,1)} mm/an) = ${ansMa} × 10⁶ ans = <strong>${ansMa} Ma</strong>.`
          };
        },
        () => ({
          skillId: 'C9_BUFFON', skillLabel: 'Démarche expérimentale de Buffon',
          prompt: "Quelle démarche scientifique novatrice Buffon a-t-il introduite en 1778 pour estimer l'âge de la Terre ?",
          type: 'mcq', choices: [
            "Une approche expérimentale sur des modèles réduits (boulets chauffés) extrapolée à la taille de la Terre",
            "La mesure du décalage vers le rouge des galaxies",
            "L'analyse de la salinité des rivières",
            "La datation au Carbone 14"
          ], answer: 0, hints: ["Comment Buffon a-t-il testé le refroidissement d'une sphère ?"],
          explanation: "Buffon fut pionnier de la modélisation expérimentale pour répondre à une question géologique."
        })
      ],
      m3: [
        () => ({
          skillId: 'C9_SVG_TIME', skillLabel: 'Analyser la frise historique de l\'âge de la Terre',
          prompt: "Observez la frise ci-dessous. Par quel facteur environ l'âge de la Terre a-t-il été multiplié entre l'estimation haute de Kelvin (40 Ma) et le résultat de Patterson (4 570 Ma) ?",
          svgHtml: SciSVG.earthAgeTimeline(),
          type: 'mcq', choices: ["Environ × 114 (plus de 100 fois plus âgée)", "Environ × 2", "Environ × 10", "Environ × 1 000 000"],
          answer: 0, explanation: "4 570 / 40 ≈ 114 : la radiochronologie a révélé une Terre plus de cent fois plus ancienne que le calcul de Kelvin."
        })
      ],
      m4() {
        return [
          {
            dossier: "<strong>Controverse Scientifique (1/4) :</strong> Un élève compare la méthode de Kelvin (physique) et celle de Lyell (géologie) au XIXe siècle.",
            skillId: 'C9_M4_1', skillLabel: 'Nature de la controverse',
            prompt: "Qu'est-ce qui a permis de trancher scientifiquement le conflit entre physiciens et géologues ?",
            type: 'mcq', choices: ["Une découverte nouvelle (la radioactivité) qui a réconcilié physique et géologie", "Un vote à main levée à l'Académie", "L'abandon de la physique en géologie"],
            answer: 0, hints: ["Quel phénomène physique découvert en 1896 a tout changé ?"],
            explanation: "La radioactivité a apporté à la fois la source de chaleur manquante et l'horloge radiométrique absolue."
          },
          {
            dossier: "<strong>Controverse Scientifique (2/4) :</strong> Le couple Uranium 238 / Plomb 206 a une demi-vie <span class='math-inline'>t₁/₂ = 4,47 Ga</span>.",
            skillId: 'C9_M4_2', skillLabel: 'Proportion d\'Uranium 238 restante',
            prompt: "Dans une météorite formée il y a environ 4,5 Ga (soit ~1 demi-vie), quelle proportion approximative de l'²³⁸U initial reste-t-il aujourd'hui ?",
            type: 'number', unit: '%', answer: 50, displayAnswer: '50 %',
            hints: ["Au bout d'une demi-vie, la moitié des noyaux pères s'est désintégrée."],
            explanation: "Après ~1 demi-vie, il reste environ <strong>50 %</strong> de l'Uranium 238 initial."
          },
          {
            dossier: "<strong>Controverse Scientifique (3/4) :</strong> Pourquoi ne peut-on pas utiliser le Carbone 14 (<span class='math-inline'>t₁/₂ = 5 730 ans</span>) pour dater la Terre ?",
            skillId: 'C9_M4_3', skillLabel: 'Choix du chronomètre isotopique',
            prompt: "Quelle condition doit remplir un couple radioactif pour dater un objet de plusieurs milliards d'années ?",
            type: 'mcq', choices: ["Sa demi-vie doit être du même ordre de grandeur que l'âge à mesurer (milliards d'années)", "Sa demi-vie doit être inférieure à 1 heure", "Il doit être présent uniquement dans les végétaux"],
            answer: 0, hints: ["Comparez t₁/₂ du ¹⁴C et de l'²³⁸U."],
            explanation: "Il faut choisir un chronomètre dont la demi-vie est adaptée à l'échelle de temps étudiée."
          },
          {
            dossier: "<strong>Controverse Scientifique (4/4) :</strong> En épistémologie, l'histoire de l'âge de la Terre illustre :",
            skillId: 'C9_M4_4', skillLabel: 'Construction du savoir scientifique',
            prompt: "Quelle leçon méthodologique tire-t-on de cette controverse ?",
            type: 'mcq', choices: ["La science progresse par confrontation de modèles, remises en question et convergence interdisciplinaire", "Une théorie mathématique ne peut jamais être révisée", "Les géologues avaient tort sur toute la ligne"],
            answer: 0, hints: ["Comment travaillent physiciens, chimistes, géologues et biologistes ?"],
            explanation: "La connaissance scientifique se construit collectivement en testant et en affinant les modèles face aux nouvelles données."
          }
        ];
      },
      m5() {
        return [
          {
            dossier: "<strong>Défi du Labo (1/2) :</strong> Un cristal de zircon australien contient 75 % d'atomes pères et 25 % d'atomes fils (âge ~2 Ga, couple hypothétique de t₁/₂ = 4,5 Ga).",
            skillId: 'C9_LAB_1', skillLabel: 'Lien entre roches terrestres et météorites',
            prompt: "Les plus vieux minéraux terrestres connus (zircons de Jack Hills) ont environ 4,4 Ga. Pourquoi sont-ils légèrement plus jeunes que les météorites (4,57 Ga) ?",
            type: 'mcq', choices: ["Ils se sont cristallisés après la formation initiale et le début du refroidissement de la croûte terrestre", "Ils viennent d'une autre galaxie", "Ils ont perdu leur radioactivité"],
            answer: 0, explanation: "La croûte terrestre solide s'est formée peu après l'accrétion initiale de la planète."
          },
          {
            dossier: "<strong>Défi du Labo (2/2) :</strong> 1 milliard d'années (1 Ga) = 1 000 millions d'années (1 000 Ma).",
            skillId: 'C9_LAB_2', skillLabel: 'Conversion Ga → Ma',
            prompt: "Convertissez l'âge de la Terre (<strong>4,57 Ga</strong>) en <strong>millions d'années (Ma)</strong>.",
            type: 'number', unit: 'Ma', answer: 4570, displayAnswer: '4 570 Ma',
            explanation: "4,57 × 1 000 = <strong>4 570 Ma</strong>."
          }
        ];
      }
    };

// === V8 : PARCOURS STRUCTURÉ PAR GRANDES NOTIONS (CLASSE & MAISON) ===
window.CHAPTERS_DATA[9].notions = [
  {
    "id": "n1",
    "num": 1,
    "title": "Premières estimations : refroidissement (Buffon, Kelvin)",
    "subtitle": "Boulets chauffés, conduction thermique & hypothèse manquante",
    "problematique": "Pourquoi le calcul rigoureux de Lord Kelvin (20 à 40 Ma) a-t-il largement sous-estimé l'âge de la Terre ?",
    "docBadge": "DOC. COURS · CH.9 — ACTIVITÉ 1",
    "docContent": "<strong>Les modèles de refroidissement (XVIIIe – XIXe s.) :</strong><br>\n      • <strong>Buffon (1778)</strong> : mesure le temps de refroidissement de boulets de fer chauffés à blanc et extrapole à la Terre → environ <strong>75 000 ans</strong> (jusqu'à ~3 Ma dans ses notes).<br>\n      • <strong>Lord Kelvin (1862)</strong> : applique les équations de la conduction thermique à une Terre initialement en fusion → <strong>20 à 40 millions d'années</strong>.<br>\n      • <strong>Pourquoi Kelvin s'est trompé</strong> : il ignorait deux phénomènes majeurs découverts plus tard : la <strong>radioactivité interne</strong> (qui produit de la chaleur) et la <strong>convection du manteau</strong>.",
    "retenir": "Buffon (~75 000 ans) puis Kelvin (20–40 Ma) ont estimé l'âge de la Terre en modélisant son refroidissement. Le modèle de Kelvin était trop bas car il ignorait la production de chaleur radioactive interne et la convection mantellique.",
    "decouverte": [
      {
        "skillId": "C9_DEC_N1_1",
        "skillLabel": "Découverte : Expérience de Buffon",
        "prompt": "Sur quelle expérience Buffon s'est-il appuyé au XVIIIe siècle pour estimer l'âge de la Terre ?",
        "type": "mcq",
        "choices": [
          "Le refroidissement de boulets de fer chauffés à blanc",
          "La datation au Carbone 14 de météorites",
          "La mesure de la vitesse de la lumière",
          "L'observation des anneaux de Saturne"
        ],
        "answer": 0,
        "explanation": "Buffon a extrapolé le temps de refroidissement de boulets métalliques de différents diamètres jusqu'au diamètre terrestre."
      },
      {
        "skillId": "C9_DEC_N1_2",
        "skillLabel": "Découverte : L'erreur du modèle de Kelvin",
        "prompt": "Quelle source d'énergie interne de la Terre Lord Kelvin ignorait-il lorsqu'il a calculé un âge de 20 à 40 millions d'années ?",
        "type": "mcq",
        "choices": [
          "La radioactivité naturelle des roches (et la convection du manteau)",
          "La gravité de la Lune",
          "Les marées océaniques",
          "Le vent solaire"
        ],
        "answer": 0,
        "explanation": "La découverte de la radioactivité (Becquerel, Curie, 1896) a révélé une source interne de chaleur qui ralentit considérablement le refroidissement terrestre."
      },
      {
        "skillId": "C9_DEC_N1_3",
        "skillLabel": "Découverte : Nature de la démarche scientifique",
        "prompt": "Que montre historiquement l'erreur de Lord Kelvin malgré des calculs mathématiques impeccables ?",
        "type": "mcq",
        "choices": [
          "Un modèle scientifique dépend toujours de la validité de ses hypothèses de départ",
          "Les mathématiques ne servent à rien en géologie",
          "La physique contredit définitivement la biologie",
          "Les mesures expérimentales sont inutiles"
        ],
        "answer": 0,
        "explanation": "Même juste mathématiquement, un modèle donne un résultat erroné si une hypothèse physique essentielle manque."
      }
    ],
    "app_skills": [
      "C9_BUFFON",
      "C9_KELVIN_ERR"
    ]
  },
  {
    "id": "n2",
    "num": 2,
    "title": "Arguments géologiques & biologiques (Darwin, stratigraphie)",
    "subtitle": "Empilement sédimentaire, salinité des océans & temps de l'évolution",
    "problematique": "Pourquoi géologues et biologistes du XIXe siècle refusaient-ils l'âge trop court proposé par Kelvin ?",
    "docBadge": "DOC. COURS · CH.9 — ACTIVITÉ 2",
    "docContent": "<strong>La grande controverse du XIXe siècle :</strong><br>\n      • <strong>Stratigraphie &amp; sédimentation</strong> : les géologues observent des milliers de mètres de roches sédimentaires déposées très lentement (quelques mm/siècle) et érodées → nécessite des <strong>centaines de millions d'années</strong>.<br>\n      • <strong>Biologie (Charles Darwin, 1859)</strong> : la diversification lente des espèces par sélection naturelle exige un temps bien supérieur aux 20–40 Ma de Kelvin.<br>\n      • <strong>Salinité des océans (Joly, 1899)</strong> : en divisant le sel total des océans par l'apport annuel des fleuves, il trouve ~90 Ma (sans connaître le recyclage du sel).",
    "retenir": "Au XIXe siècle, l'épaisseur des couches sédimentaires, la lenteur de l'érosion et le temps nécessaire à l'évolution biologique (Darwin) indiquaient une Terre âgée de centaines de millions d'années, en conflit avec les 20–40 Ma de Kelvin.",
    "decouverte": [
      {
        "skillId": "C9_DEC_N2_1",
        "skillLabel": "Découverte : Argument de Darwin",
        "prompt": "Pourquoi Charles Darwin estimait-il que la Terre devait être beaucoup plus vieille que 20 millions d'années ?",
        "type": "mcq",
        "choices": [
          "Car l'évolution lente des espèces par sélection naturelle requiert des centaines de millions d'années",
          "Car il avait daté des météorites à l'uranium",
          "Car il mesurait la température du noyau terrestre",
          "Car les dinosaures vivaient il y a 10 milliards d'années"
        ],
        "answer": 0,
        "explanation": "Darwin soulignait que la lenteur des mécanismes évolutifs et de l'érosion géologique était incompatible avec un âge aussi court."
      },
      {
        "skillId": "C9_DEC_N2_2",
        "skillLabel": "Découverte : Méthode sédimentaire",
        "prompt": "Si des sédiments se déposent à la vitesse de 1 mm par an, combien d'années faut-il pour accumuler <strong>1 000 m</strong> (1 000 000 mm) de couches ?",
        "type": "number",
        "unit": "ans",
        "answer": 1000000,
        "displayAnswer": "1 000 000 ans (1 Ma)",
        "explanation": "1 000 000 mm / 1 mm·an⁻¹ = <strong>1 000 000 ans</strong> (1 million d'années)."
      },
      {
        "skillId": "C9_DEC_N2_3",
        "skillLabel": "Découverte : Limite de la méthode stratigraphique",
        "prompt": "Pourquoi la seule épaisseur des roches sédimentaires ne permet-elle pas de trouver l'âge exact de la Terre ?",
        "type": "mcq",
        "choices": [
          "Parce que l'érosion efface des couches et que la vitesse de dépôt n'est pas constante",
          "Parce que les sédiments ne contiennent jamais de fossiles",
          "Parce qu'il n'y a pas d'océans sur Terre",
          "Parce que les roches sédimentaires viennent de la Lune"
        ],
        "answer": 0,
        "explanation": "Les lacunes d'érosion et les variations de vitesse empêchent d'obtenir un âge absolu précis par la seule stratigraphie."
      }
    ],
    "app_skills": [
      "C9_DARWIN",
      "C9_SEDIMENT"
    ]
  },
  {
    "id": "n3",
    "num": 3,
    "title": "Datation radiométrique & météorites (4,57 Ga)",
    "subtitle": "Radioactivité Uranium-Plomb & travaux de Clair Patterson (1956)",
    "problematique": "Comment a-t-on finalement déterminé avec précision l'âge actuel de la Terre (4,57 milliards d'années) ?",
    "docBadge": "DOC. COURS · CH.9 — ACTIVITÉ 3",
    "docContent": "<strong>L'horloge absolue de la radioactivité :</strong><br>\n      • Les plus vieilles roches terrestres ayant été recyclées par la tectonique des plaques (rares zircons jusqu'à ~4,4 Ga), les géochimistes datent les <strong>météorites primitives (chondrites)</strong> formées en même temps que la Terre et le Système solaire.<br>\n      • En <strong>1956, Clair Patterson</strong> utilise la méthode radiométrique <strong>Uranium–Plomb (U-Pb)</strong> sur la météorite de Canyon Diablo et mesure l'âge de la Terre : <strong>4,55 à 4,57 milliards d'années (Ga)</strong>.",
    "retenir": "La datation radiométrique (Uranium-Plomb) des météorites primitives formées en même temps que le Système solaire (Clair Patterson, 1956) a établi l'âge précis de la Terre : 4,57 milliards d'années (Ga).",
    "decouverte": [
      {
        "skillId": "C9_DEC_N3_1",
        "skillLabel": "Découverte : Âge actuel de la Terre",
        "prompt": "Quel est l'âge de la Terre établi aujourd'hui par la communauté scientifique ?",
        "type": "mcq",
        "choices": [
          "Environ 4,57 milliards d'années (Ga)",
          "Environ 40 millions d'années",
          "Environ 13,8 milliards d'années",
          "Environ 75 000 ans"
        ],
        "answer": 0,
        "explanation": "La Terre et le Système solaire ont environ 4,57 milliards d'années (13,8 Ga est l'âge de l'Univers)."
      },
      {
        "skillId": "C9_DEC_N3_2",
        "skillLabel": "Découverte : Pourquoi dater des météorites ?",
        "prompt": "Pourquoi Clair Patterson a-t-il daté des météorites plutôt que de simples roches de la croûte terrestre ?",
        "type": "mcq",
        "choices": [
          "Parce que la tectonique des plaques et l'érosion ont recyclé les toutes premières roches terrestres, contrairement aux météorites primitives",
          "Parce que les roches terrestres ne contiennent aucun atome",
          "Parce que les météorites sont plus jeunes que la Terre",
          "Parce que le Carbone 14 ne fonctionne que sur les météorites"
        ],
        "answer": 0,
        "explanation": "Les chondrites sont des témoins intacts de la formation du Système solaire il y a 4,57 Ga."
      },
      {
        "skillId": "C9_DEC_N3_3",
        "skillLabel": "Découverte : Choix du chronomètre isotopique",
        "prompt": "Pourquoi ne peut-on PAS utiliser le Carbone 14 (t₁/₂ = 5 730 ans) pour dater la Terre ?",
        "type": "mcq",
        "choices": [
          "Sa demi-vie est beaucoup trop courte : il ne reste plus de ¹⁴C mesurable au-delà de ~50 000 ans",
          "Le Carbone 14 a une demi-vie de 100 milliards d'années",
          "Le Carbone 14 n'est pas radioactif",
          "Il ne fonctionne que sous l'eau"
        ],
        "answer": 0,
        "explanation": "Pour dater des milliards d'années, il faut un couple isotope à très longue demi-vie comme Uranium–Plomb (t₁/₂ ≈ 4,5 Ga)."
      }
    ],
    "app_skills": [
      "C9_AGE_ACTUEL",
      "C9_METEORITES",
      "C9_SVG_TIME"
    ]
  }
];
window.CHAPTERS_DATA[9].tacheFinale = window.CHAPTERS_DATA[9].m4;

// === V9 : CLASSE INVERSÉE (CAPSULE VIDÉO + BANQUE QCM UNIQUE) ===
window.CHAPTERS_DATA[9].classeInversee = {
  "title": "L'histoire de l'âge de la Terre (Vidéo Bilan)",
  "channel": "Éditions Lelivrescolaire.fr",
  "duration": "3 min 48",
  "youtubeId": "a8CL8pfx0U4",
  "url": "https://www.youtube.com/watch?v=a8CL8pfx0U4",
  "objectif": "Retracer la controverse historique sur l'âge de la Terre (Buffon, Kelvin, Darwin, géologues) jusqu'à la datation radiométrique (4,57 Ga).",
  "pool": [
    {
      "skillId": "C9_VID_1",
      "skillLabel": "Vidéo Ch.9 · Âge actuel",
      "prompt": "Quel est l'âge de la Terre aujourd'hui précisément déterminé par la science ?",
      "type": "mcq",
      "choices": [
        "75 000 ans",
        "4,57 milliards d'années (4,57 Ga)",
        "40 millions d'années",
        "13,8 milliards d'années"
      ],
      "answer": 1,
      "explanation": "La Terre s'est formée il y a environ 4,57 milliards d'années (4,57 × 10⁹ ans)."
    },
    {
      "skillId": "C9_VID_2",
      "skillLabel": "Vidéo Ch.9 · Modèle de Buffon",
      "prompt": "Quel phénomène physique Buffon a-t-il étudié au XVIIIe siècle pour proposer un âge de ~75 000 ans ?",
      "type": "mcq",
      "choices": [
        "La radioactivité de l'uranium",
        "La dérive des continents",
        "Le temps de refroidissement de sphères de fer chauffées",
        "L'expansion de l'Univers"
      ],
      "answer": 2,
      "explanation": "Buffon a modélisé la Terre comme un globe incandescent qui se refroidit progressivement."
    },
    {
      "skillId": "C9_VID_3",
      "skillLabel": "Vidéo Ch.9 · Estimation de Kelvin",
      "prompt": "Quel ordre de grandeur Lord Kelvin a-t-il calculé au XIXe siècle par conduction thermique ?",
      "type": "mcq",
      "choices": [
        "6 000 ans",
        "4,57 milliards d'années",
        "500 milliards d'années",
        "Entre 20 et 40 millions d'années (jusqu'à 100 Ma)"
      ],
      "answer": 3,
      "explanation": "Kelvin obtenait quelques dizaines de millions d'années, bien trop peu pour les géologues et biologistes."
    },
    {
      "skillId": "C9_VID_4",
      "skillLabel": "Vidéo Ch.9 · L'oubli de Kelvin",
      "prompt": "Quelle source interne de chaleur manquait dans le modèle physique de Lord Kelvin ?",
      "type": "mcq",
      "choices": [
        "La radioactivité naturelle (et la convection du manteau)",
        "Les volcans de la Lune",
        "La combustion du pétrole",
        "Le rayonnement des étoiles lointaines"
      ],
      "answer": 0,
      "explanation": "La désintégration radioactive à l'intérieur de la Terre fournit de la chaleur et ralentit son refroidissement."
    },
    {
      "skillId": "C9_VID_5",
      "skillLabel": "Vidéo Ch.9 · Arguments géologiques",
      "prompt": "Sur quoi s'appuyaient les géologues du XIXe siècle pour contester l'âge trop court de Kelvin ?",
      "type": "mcq",
      "choices": [
        "La datation au Carbone 14",
        "L'immense épaisseur des strates sédimentaires et la lenteur de l'érosion",
        "Des photographies satellites",
        "La vitesse de la lumière"
      ],
      "answer": 1,
      "explanation": "L'accumulation de kilomètres de roches sédimentaires exigeait des centaines de millions d'années."
    },
    {
      "skillId": "C9_VID_6",
      "skillLabel": "Vidéo Ch.9 · Argument biologique",
      "prompt": "Quel célèbre naturaliste soutenait que l'évolution des espèces nécessitait un temps bien plus long que 20 Ma ?",
      "type": "mcq",
      "choices": [
        "Galilée",
        "Isaac Newton",
        "Charles Darwin",
        "Pythagore"
      ],
      "answer": 2,
      "explanation": "Darwin estimait que la sélection naturelle exigeait des centaines de millions d'années."
    },
    {
      "skillId": "C9_VID_7",
      "skillLabel": "Vidéo Ch.9 · Rôle des météorites",
      "prompt": "Pourquoi Clair Patterson (1956) a-t-il daté des météorites primitives (chondrites) pour trouver l'âge de la Terre ?",
      "type": "mcq",
      "choices": [
        "Elles sont plus faciles à peser",
        "Les roches terrestres ne sont pas radioactives",
        "Elles contiennent du Carbone 14",
        "Elles se sont formées en même temps que la Terre et n'ont pas été recyclées par la tectonique"
      ],
      "answer": 3,
      "explanation": "Les météorites primitives conservent la composition isotopique initiale du Système solaire."
    },
    {
      "skillId": "C9_VID_8",
      "skillLabel": "Vidéo Ch.9 · Méthode définitive",
      "prompt": "Quelle méthode moderne a permis de trancher définitivement la controverse sur l'âge de la Terre ?",
      "type": "mcq",
      "choices": [
        "La datation radiométrique (ex : couple Uranium-Plomb)",
        "La mesure des marées",
        "Le comptage des cernes d'arbres",
        "La mesure de la salinité des océans"
      ],
      "answer": 0,
      "explanation": "La radiochronologie (U-Pb) fournit une horloge absolue indépendante des phénomènes géologiques de surface."
    }
  ]
};
// === V11 : COMPLÉMENTS APPROFONDISSEMENT CIBLÉS (CH.9 — 0 HORS-SUJET) ===
window.CHAPTERS_DATA[9].m2.push(
  () => ({
    skillId: 'C9_KELVIN_JUSTIFY', skillLabel: 'Justification · Erreur du modèle de Lord Kelvin',
    prompt: "Expliquez en 1 à 2 phrases pourquoi Lord Kelvin (1862) a fortement sous-estimé l'âge de la Terre (20 à 100 Ma au lieu de 4,57 Ga).",
    type: 'justify',
    minGroups: 2,
    keywordGroups: [
      { label: 'radioactivité interne', terms: ['radioactiv', 'desintegration', 'chaleur interne'] },
      { label: 'convection du manteau', terms: ['convection', 'manteau', 'conduction'] },
      { label: 'refroidissement trop rapide', terms: ['refroidi', 'source de chaleur', 'sous-estime', 'solide'] }
    ],
    modelAnswer: "Kelvin supposait une Terre solide se refroidissant uniquement par conduction, sans connaître la source de chaleur liée à la radioactivité interne ni les mouvements de convection du manteau.",
    hints: ["Citez les deux phénomènes physiques internes inconnus de Kelvin : radioactivité et convection mantellique."],
    explanation: "Kelvin ignorait la <strong>radioactivité naturelle</strong> (qui produit de la chaleur dans le manteau) et la <strong>convection</strong> du manteau (il ne modélisait que la conduction thermique)."
  }),
  () => ({
    skillId: 'C9_CONVECTION_MANTEAU', skillLabel: 'Transferts thermiques dans la Terre',
    prompt: "Quel mode de transfert thermique, négligé par Lord Kelvin dans son calcul, domine dans le manteau terrestre ?",
    type: 'mcq',
    choices: [
      "La convection (mouvements lents de matière solide chaude qui remonte)",
      "Le rayonnement électromagnétique visible",
      "L'évaporation de l'eau des océans",
      "La fusion nucléaire de l'hydrogène au noyau"
    ],
    answer: 0,
    hints: ["Dans le manteau, la matière rocheuse est animée de lents mouvements ascendants et descendants."],
    explanation: "La convection mantellique évacue efficacement la chaleur interne, ce qui maintient un fort gradient thermique en surface et faussait le modèle de conduction pure de Kelvin."
  }),
  () => ({
    skillId: 'C9_STRATIGRAPHIE_ORDRE', skillLabel: 'Principe de superposition en stratigraphie',
    prompt: "Dans une série de strates sédimentaires non déformées, où se trouvent les couches les plus anciennes ?",
    type: 'mcq',
    choices: [
      "À la base (en dessous des couches déposées ultérieurement)",
      "Au sommet (au-dessus de toutes les autres couches)",
      "Toujours exactement au milieu de la falaise",
      "L'ordre des strates ne donne aucune indication chronologique"
    ],
    answer: 0,
    hints: ["Les sédiments se déposent les uns par-dessus les autres au fil du temps."],
    explanation: "Selon le principe de superposition (Sténon), dans une série non renversée, une strate est plus jeune que celle qu'elle recouvre."
  }),
  () => {
    const ep = SciFmt.pick([2000, 3000, 4000, 5000]); // mètres
    const taux = 0.0001; // 0,1 mm/an = 1e-4 m/an -> durée = ep / 1e-4 = ep * 1e4 ans = ep/100 Ma
    const ma = ep / 100;
    return {
      skillId: 'C9_TAUX_SEDIM_PARAM', skillLabel: 'Estimation géologique par sédimentation (paramétré)',
      prompt: `Si une série de strates mesure <strong>${ep} m</strong> d'épaisseur et se dépose au rythme moyen de <strong>0,1 mm/an</strong> (soit 100 m par million d'années), quelle durée (en <strong>millions d'années</strong>) faut-il pour la former ?`,
      type: 'number', unit: 'Ma', answer: ma, displayAnswer: `${ma} Ma`,
      hints: ["100 m correspondent à 1 Ma.", `Divisez ${ep} par 100.`],
      explanation: `Durée = ${ep} m / (100 m/Ma) = <strong>${ma} Ma</strong>.`
    };
  },
  () => ({
    skillId: 'C9_ZIRCON_U_PB', skillLabel: 'Zircons terrestres vs météorites',
    prompt: "Pourquoi date-t-on l'âge de la Terre (4,57 Ga) grâce aux météorites (chondrites) plutôt que sur une roche terrestre quelconque ?",
    type: 'mcq',
    choices: [
      "Parce que la tectonique des plaques et l'érosion ont recyclé les roches primitives de la Terre, contrairement aux chondrites formées en même temps",
      "Parce que les roches terrestres ne contiennent aucun élément radioactif",
      "Parce que les météorites sont plus jeunes que la croûte terrestre",
      "Parce que le carbone 14 permet de dater les météorites sur 4,5 milliards d'années"
    ],
    answer: 0,
    hints: ["La Terre est géologiquement active (tectonique, volcanisme, érosion), contrairement aux petits corps primitifs."],
    explanation: "Les chondrites se sont formées en même temps que la Terre (4,57 Ga) mais n'ont pas subi le recyclage géologique de la croûte terrestre."
  })
);
window.CHAPTERS_DATA[9].notions[0].app_skills.push('C9_KELVIN_JUSTIFY', 'C9_CONVECTION_MANTEAU');
window.CHAPTERS_DATA[9].notions[1].app_skills.push('C9_STRATIGRAPHIE_ORDRE', 'C9_TAUX_SEDIM_PARAM');
window.CHAPTERS_DATA[9].notions[2].app_skills.push('C9_ZIRCON_U_PB');
