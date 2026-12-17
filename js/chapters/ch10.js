/* ============================================================================
   ODYSSÉE HORIZON — EXPÉDITION SPATIALE 1re (Enseignement Scientifique)
   Chapitre 10 — Fichier modulaire autonome (Lelivrescolaire.fr 1re 2023)
   Contient : Fiche cours, 3 Grandes Notions (Découverte + Approfondissement),
              Tâche Finale complexe & Défi du Labo.
   ============================================================================ */
window.CHAPTERS_DATA = window.CHAPTERS_DATA || {};

CHAPTERS_DATA[10] = {
      missionTitle: "Chronique Astronomique : Du géocentrisme à l'héliocentrisme & éclipses",
      labTitle: "Défi du Labo : Expliquer la rétrogradation de Mars et prédire une éclipse",
      methodSheet: `
        <h4 style="color:#0D9488;margin:0 0 6px;">1. Géocentrisme vs Héliocentrisme</h4>
        <ul>
          <li><strong>Modèle géocentrique</strong> (Aristote, Ptolémée) : la Terre est fixe au centre ; nécessite des <em>épicycles</em> complexes pour expliquer le mouvement rétrograde des planètes.</li>
          <li><strong>Modèle héliocentrique</strong> (Copernic 1543, Galilée 1610 avec la lunette : satellites de Jupiter &amp; phases de Vénus, Kepler : orbites elliptiques) : le Soleil est au centre, le mouvement rétrograde de Mars s'explique simplement quand la Terre la « double » sur son orbite.</li>
        </ul>
        <h4 style="color:#0D9488;margin:12px 0 6px;">2. Référentiels &amp; Système Terre-Lune</h4>
        <p>La trajectoire d'un astre dépend du <strong>référentiel</strong> choisi (héliocentrique ou géocentrique). La Lune tourne autour de la Terre en ~27,3 j (révolution sidérale) et présente toujours la même face (rotation synchrone). Les <strong>phases lunaires</strong> (cycle ~29,5 j) dépendent de sa position relative Terre-Soleil. <strong>Éclipse de Soleil</strong> : Nouvelle Lune (Terre–Lune–Soleil) ; <strong>Éclipse de Lune</strong> : Pleine Lune (Soleil–Terre–Lune).</p>`,
      m1: [
        () => ({
          skillId: 'C10_GALILEE', skillLabel: 'Observations de Galilée',
          prompt: "Quelle observation réalisée par <strong>Galilée</strong> avec sa lunette astronomique en 1610 a fortement remis en cause le géocentrisme ?",
          type: 'mcq', choices: [
            "Les satellites tournant autour de Jupiter et les phases complètes de Vénus",
            "La découverte de la radioactivité",
            "La forme de la maille CFC",
            "La mesure de l'albédo terrestre"
          ], answer: 0, explanation: "Les satellites de Jupiter prouvent que tous les astres ne tournent pas autour de la Terre !"
        }),
        () => ({
          skillId: 'C10_KEPLER', skillLabel: 'Apport de Johannes Kepler',
          prompt: "Quelle forme géométrique Johannes Kepler a-t-il attribuée aux trajectoires des planètes autour du Soleil ?",
          type: 'mcq', choices: ["Des ellipses (dont le Soleil occupe un foyer)", "Des cercles parfaits centrés sur la Terre", "Des carrés", "Des spirales ouvertes"],
          answer: 0, explanation: "La 1re loi de Kepler établit que les planètes décrivent des orbites elliptiques autour du Soleil."
        }),
        () => ({
          skillId: 'C10_ECLIPSE_SOL', skillLabel: 'Alignement lors d\'une éclipse de Soleil',
          prompt: "Quel alignement et quelle phase lunaire sont nécessaires pour observer une <strong>éclipse de Soleil</strong> depuis la Terre ?",
          type: 'mcq', choices: ["Soleil – Lune – Terre (Nouvelle Lune)", "Soleil – Terre – Lune (Pleine Lune)", "Lune – Soleil – Terre (Premier Quartier)"],
          answer: 0, explanation: "La Lune passe entre le Soleil et la Terre (Nouvelle Lune) et projette son ombre sur la Terre."
        }),
        () => ({
          skillId: 'C10_FACE_LUNE', skillLabel: 'Rotation synchrone de la Lune',
          prompt: "Pourquoi la Lune présente-t-elle toujours la même face à la Terre ?",
          type: 'mcq', choices: [
            "Sa période de rotation sur elle-même est égale à sa période de révolution autour de la Terre (~27,3 jours)",
            "La Lune ne tourne pas sur elle-même",
            "La Lune ne tourne pas autour de la Terre",
            "L'atmosphère lunaire bloque sa rotation"
          ], answer: 0, explanation: "La Lune tourne bien sur elle-même, exactement au même rythme que son tour autour de la Terre (rotation synchrone)."
        })
      ],
      m2: [
        () => ({
          skillId: 'C10_REFERENTIEL', skillLabel: 'Relativité du mouvement selon le référentiel',
          prompt: "Quelle est la trajectoire de la <strong>Terre</strong> dans le référentiel <strong>héliocentrique</strong> vs dans le référentiel <strong>géocentrique</strong> ?",
          type: 'mcq', choices: [
            "Quasi-circulaire (elliptique) dans l'héliocentrique ; immobile (un point) dans le géocentrique",
            "Immobile dans l'héliocentrique ; circulaire dans le géocentrique",
            "Rectiligne dans les deux référentiels"
          ], answer: 0, hints: ["Dans le référentiel géocentrique, l'origine est le centre de la Terre."],
          explanation: "Un objet est toujours immobile dans son propre référentiel !"
        }),
        () => ({
          skillId: 'C10_ECLIPSE_FREQ', skillLabel: 'Pourquoi n\'y a-t-il pas une éclipse chaque mois ?',
          prompt: "Pourquoi n'y a-t-il pas une éclipse de Soleil à chaque Nouvelle Lune ?",
          type: 'mcq', choices: [
            "Le plan de l'orbite lunaire est incliné d'environ 5° par rapport au plan de l'orbite terrestre (écliptique)",
            "La Lune disparaît certains mois",
            "La Terre change d'orbite chaque mois"
          ], answer: 0, hints: ["Les 3 astres sont-ils toujours alignés dans le même plan en 3D ?"],
          explanation: "L'inclinaison de 5° fait que la Lune passe généralement au-dessus ou au-dessous de l'alignement Terre-Soleil."
        })
      ],
      m3: [
        () => ({
          skillId: 'C10_SVG_RETRO', skillLabel: 'Expliquer la boucle rétrograde de Mars',
          prompt: "Observez le schéma ci-dessous. Dans le modèle héliocentrique, qu'est-ce qui provoque l'apparente <strong>boucle rétrograde</strong> de Mars vue depuis la Terre ?",
          svgHtml: SciSVG.retrogradeOrbit(),
          type: 'mcq', choices: [
            "La Terre, plus proche du Soleil, tourne plus vite et « double » Mars sur son orbite",
            "Mars fait réellement demi-tour dans l'espace",
            "Le Soleil inverse son sens de rotation",
            "La Lune dévie la lumière de Mars"
          ], answer: 0, explanation: "C'est un effet de perspective dû au dépassement de Mars par la Terre dans le référentiel géocentrique."
        })
      ],
      m4() {
        return [
          {
            dossier: "<strong>Chronique Astronomique (1/4) :</strong> On compare les distances : Terre–Soleil <span class='math-inline'>D_S = 150 × 10⁶ km</span>, Terre–Lune <span class='math-inline'>D_L = 384 000 km</span>.",
            skillId: 'C10_M4_1', skillLabel: 'Rapport des distances',
            prompt: "Environ combien de fois le Soleil est-il plus éloigné de la Terre que la Lune (arrondi à la dizaine) ?",
            type: 'number', unit: 'fois', answer: 390, displayAnswer: '~390 fois',
            hints: ["Divisez 150 000 000 par 384 000."], explanation: "150 000 000 / 384 000 ≈ <strong>391 fois</strong> (~400 fois)."
          },
          {
            dossier: "<strong>Chronique Astronomique (2/4) :</strong> Le diamètre du Soleil vaut <span class='math-inline'>1 392 000 km</span> et celui de la Lune <span class='math-inline'>3 474 km</span>.",
            skillId: 'C10_M4_2', skillLabel: 'Rapport des diamètres',
            prompt: "Environ combien de fois le diamètre du Soleil est-il plus grand que celui de la Lune (arrondi à la dizaine) ?",
            type: 'number', unit: 'fois', answer: 400, displayAnswer: '~400 fois',
            hints: ["Divisez 1 392 000 par 3 474."], explanation: "1 392 000 / 3 474 ≈ <strong>401 fois</strong>."
          },
          {
            dossier: "<strong>Chronique Astronomique (3/4) :</strong> Le Soleil est ~400 fois plus grand ET ~400 fois plus loin que la Lune.",
            skillId: 'C10_M4_3', skillLabel: 'Conséquence sur les éclipses totales',
            prompt: "Quelle conséquence spectaculaire entraîne cette coïncidence des diamètres apparents ?",
            type: 'mcq', choices: ["La Lune peut masquer exactement le disque solaire lors d'une éclipse totale de Soleil", "La Lune est aussi chaude que le Soleil", "Il fait nuit pendant 6 mois"],
            answer: 0, hints: ["Comparez la taille apparente (diamètre / distance) des deux astres dans le ciel."],
            explanation: "Leurs diamètres apparents (~0,5°) sont quasi identiques, permettant les éclipses totales de Soleil !"
          },
          {
            dossier: "<strong>Chronique Astronomique (4/4) :</strong> Une nuit, la Lune passe entièrement dans le cône d'ombre de la Terre et prend une teinte cuivrée.",
            skillId: 'C10_M4_4', skillLabel: 'Identifier une éclipse lunaire',
            prompt: "De quel phénomène s'agit-il et dans quelle phase est la Lune ?",
            type: 'mcq', choices: ["Une éclipse totale de Lune (Pleine Lune)", "Une éclipse de Soleil (Nouvelle Lune)", "Un mouvement rétrograde"],
            answer: 0, hints: ["La Terre est entre le Soleil et la Lune."],
            explanation: "C'est une éclipse de Lune (Soleil–Terre–Lune, donc Pleine Lune)."
          }
        ];
      },
      m5() {
        return [
          {
            dossier: "<strong>Défi du Labo (1/2) :</strong> La vitesse de la lumière vaut <span class='math-inline'>c = 300 000 km/s</span> et la distance Terre–Soleil vaut <span class='math-inline'>150 000 000 km</span>.",
            skillId: 'C10_LAB_1', skillLabel: 'Temps de parcours Terre–Soleil',
            prompt: "Combien de <strong>secondes</strong> met la lumière du Soleil pour parvenir jusqu'à la Terre ?",
            type: 'number', unit: 's', answer: 500, displayAnswer: '500 s (8 min 20 s)',
            explanation: "t = d / c = 150 000 000 / 300 000 = <strong>500 s</strong> (soit 8 min 20 s)."
          },
          {
            dossier: "<strong>Défi du Labo (2/2) :</strong> Entre Ptolémée (géocentrisme) et Copernic/Kepler (héliocentrisme), quel critère épistémologique a finalement fait triompher l'héliocentrisme ?",
            skillId: 'C10_LAB_2', skillLabel: 'Critère scientifique d\'un modèle',
            prompt: "Pourquoi le modèle héliocentrique a-t-il été adopté ?",
            type: 'mcq', choices: ["Il prédit plus simplement et plus précisément l'ensemble des observations (phases de Vénus, rétrogradation, mécanique newtonienne)", "Il était le plus ancien", "Il supprimait l'inclinaison de la Terre"],
            answer: 0, explanation: "Un modèle scientifique s'impose par sa capacité explicative, sa simplicité (parcimonie) et son accord avec l'expérience."
          }
        ];
      }
    };

// === V8 : PARCOURS STRUCTURÉ PAR GRANDES NOTIONS (CLASSE & MAISON) ===
window.CHAPTERS_DATA[10].notions = [
  {
    "id": "n1",
    "num": 1,
    "title": "Du géocentrisme à l'héliocentrisme",
    "subtitle": "Copernic, observations de Galilée & orbites elliptiques de Kepler",
    "problematique": "Quelles observations décisives ont permis d'abandonner le modèle géocentrique au profit du modèle héliocentrique ?",
    "docBadge": "DOC. COURS · CH.10 — ACTIVITÉ 1",
    "docContent": "<strong>La révolution astronomique (XVIe – XVIIe s.) :</strong><br>\n      • <strong>Modèle géocentrique (Ptolémée)</strong> : la Terre immobile est au centre de l'Univers.<br>\n      • <strong>Modèle héliocentrique (Copernic, 1543)</strong> : le Soleil est au centre et les planètes tournent autour.<br>\n      • <strong>Preuves de Galilée (1610, lunette astronomique)</strong> : découvre les <strong>4 satellites de Jupiter</strong> (tout ne tourne pas autour de la Terre !) et les <strong>phases complètes de Vénus</strong> (impossibles en géocentrisme).<br>\n      • <strong>Johannes Kepler</strong> montre que les orbites planétaires ne sont pas des cercles parfaits mais des <strong>ellipses</strong> dont le Soleil occupe un foyer.",
    "retenir": "Copernic propose l'héliocentrisme, Galilée le conforte grâce à la lunette astronomique (lunes de Jupiter, phases de Vénus), et Kepler montre que les planètes décrivent des orbites elliptiques autour du Soleil.",
    "decouverte": [
      {
        "skillId": "C10_DEC_N1_1",
        "skillLabel": "Découverte : Observations de Galilée",
        "prompt": "Quelle découverte réalisée par Galilée en 1610 prouve directement que tous les astres ne tournent pas autour de la Terre ?",
        "type": "mcq",
        "choices": [
          "Quatre lunes tournant autour de Jupiter",
          "La découverte de Pluton",
          "L'existence des trous noirs",
          "La mesure de la vitesse du son"
        ],
        "answer": 0,
        "explanation": "Les satellites galiléens (Io, Europe, Ganymède, Callisto) orbitent autour de Jupiter, réfutant l'idée d'un unique centre terrestre."
      },
      {
        "skillId": "C10_DEC_N1_2",
        "skillLabel": "Découverte : Forme des orbites (Kepler)",
        "prompt": "Selon la première loi de Kepler, quelle est la forme réelle de la trajectoire d'une planète autour du Soleil ?",
        "type": "mcq",
        "choices": [
          "Une ellipse dont le Soleil occupe un des foyers",
          "Un cercle parfait centré sur la Terre",
          "Une parabole ouverte",
          "Un carré"
        ],
        "answer": 0,
        "explanation": "Kepler a démontré que les orbites planétaires sont des ellipses (et non des cercles parfaits)."
      },
      {
        "skillId": "C10_DEC_N1_3",
        "skillLabel": "Découverte : Phases de Vénus",
        "prompt": "Pourquoi l'observation de toutes les phases de Vénus (comme la Lune) par Galilée soutient-elle l'héliocentrisme ?",
        "type": "mcq",
        "choices": [
          "Parce que cela implique que Vénus tourne autour du Soleil en passant tantôt devant, tantôt derrière lui",
          "Parce que Vénus émet sa propre lumière",
          "Parce que Vénus tourne autour de la Lune",
          "Parce que Vénus est immobile"
        ],
        "answer": 0,
        "explanation": "Une Vénus « pleine » de petite taille apparente n'est possible que si Vénus passe derrière le Soleil par rapport à la Terre."
      }
    ],
    "app_skills": [
      "C10_GALILEE",
      "C10_KEPLER"
    ]
  },
  {
    "id": "n2",
    "num": 2,
    "title": "Référentiels & mouvement rétrograde",
    "subtitle": "Relativité du mouvement & boucles apparentes de Mars",
    "problematique": "Pourquoi la planète Mars semble-t-elle parfois faire demi-tour dans le ciel terrestre ?",
    "docBadge": "DOC. COURS · CH.10 — ACTIVITÉ 2",
    "docContent": "<strong>La trajectoire dépend du référentiel choisi :</strong><br>\n      • Dans le <strong>référentiel héliocentrique</strong> (centré sur le Soleil), la Terre et Mars décrivent des ellipses simples dans le même sens, mais la Terre (plus proche du Soleil) tourne plus vite.<br>\n      • Dans le <strong>référentiel géocentrique</strong> (centré sur la Terre), lorsque la Terre « double » Mars sur sa voie intérieure, Mars semble brièvement reculer par rapport aux étoiles lointaines : c'est le <strong>mouvement rétrograde</strong> (effet de perspective, comme une voiture qu'on double sur l'autoroute !).",
    "retenir": "La description d'un mouvement dépend du référentiel. Le mouvement rétrograde apparent de Mars dans le référentiel géocentrique s'explique simplement dans le référentiel héliocentrique par le dépassement de Mars par la Terre, plus rapide.",
    "decouverte": [
      {
        "skillId": "C10_DEC_N2_1",
        "skillLabel": "Découverte : Choix du référentiel",
        "prompt": "Dans quel référentiel la trajectoire des planètes du Système solaire est-elle la plus simple (des ellipses) ?",
        "type": "mcq",
        "choices": [
          "Le référentiel héliocentrique (centré sur le Soleil)",
          "Le référentiel géocentrique (centré sur la Terre)",
          "Le référentiel terrestre (lié au sol)",
          "Le référentiel lunaire"
        ],
        "answer": 0,
        "explanation": "C'est dans le référentiel héliocentrique que les trajectoires planétaires sont de simples ellipses."
      },
      {
        "skillId": "C10_DEC_N2_2",
        "skillLabel": "Découverte : Cause du mouvement rétrograde",
        "prompt": "Pourquoi Mars semble-t-elle reculer temporairement dans le ciel vue depuis la Terre ?",
        "type": "mcq",
        "choices": [
          "Parce que la Terre, plus rapide sur son orbite intérieure, double Mars (effet de perspective)",
          "Parce que Mars inverse réellement son sens de rotation autour du Soleil",
          "Parce que le Soleil s'arrête de briller",
          "Parce que Mars entre en collision avec la Lune"
        ],
        "answer": 0,
        "explanation": "Mars ne recule jamais réellement : c'est un effet de perspective lors du dépassement par la Terre."
      },
      {
        "skillId": "C10_DEC_N2_3",
        "skillLabel": "Découverte : Référentiel géocentrique vs terrestre",
        "prompt": "Quelle différence existe entre le référentiel terrestre et le référentiel géocentrique ?",
        "type": "mcq",
        "choices": [
          "Le référentiel géocentrique est centré au centre de la Terre sans tourner avec elle, contrairement au référentiel terrestre lié au sol",
          "Le référentiel géocentrique est centré sur le Soleil",
          "Ils sont strictement identiques",
          "Le référentiel terrestre est centré sur Mars"
        ],
        "answer": 0,
        "explanation": "Le référentiel géocentrique ne participe pas à la rotation propre de la Terre en 24 h (utile pour étudier la Lune et les satellites)."
      }
    ],
    "app_skills": [
      "C10_REFERENTIEL",
      "C10_SVG_RETRO"
    ]
  },
  {
    "id": "n3",
    "num": 3,
    "title": "Le système Terre-Lune : phases & éclipses",
    "subtitle": "Rotation synchrone (27,3 j), lunaison (29,5 j) & alignements",
    "problematique": "Pourquoi la Lune nous montre-t-elle toujours la même face, et pourquoi n'y a-t-il pas une éclipse à chaque mois ?",
    "docBadge": "DOC. COURS · CH.10 — ACTIVITÉ 3",
    "docContent": "<strong>Danse du système Soleil–Terre–Lune :</strong><br>\n      • La Lune tourne sur elle-même exactement dans le même temps qu'elle fait le tour de la Terre (<strong>27,3 jours</strong>) : c'est la <strong>rotation synchrone</strong> → elle nous présente toujours la même face.<br>\n      • <strong>Lunaison (cycle complet des phases)</strong> : <strong>29,5 jours</strong> (car la Terre avance aussi autour du Soleil).<br>\n      • <strong>Éclipse de Soleil</strong> : alignement Soleil – <strong>Lune</strong> – Terre (Nouvelle Lune).<br>\n      • <strong>Éclipse de Lune</strong> : alignement Soleil – <strong>Terre</strong> – Lune (Pleine Lune).<br>\n      • Il n'y a pas d'éclipse chaque mois car le plan de l'orbite lunaire est <strong>incliné d'environ 5°</strong> par rapport à celui de la Terre.",
    "retenir": "La Lune présente toujours la même face par rotation synchrone (27,3 j). Les phases se répètent tous les 29,5 j. Les éclipses (Soleil en Nouvelle Lune, Lune en Pleine Lune) sont rares car le plan orbital lunaire est incliné de ~5°.",
    "decouverte": [
      {
        "skillId": "C10_DEC_N3_1",
        "skillLabel": "Découverte : Pourquoi la même face lunaire ?",
        "prompt": "Pourquoi voyons-nous toujours la même face de la Lune depuis la Terre ?",
        "type": "mcq",
        "choices": [
          "Parce que sa période de rotation sur elle-même est égale à sa période de révolution autour de la Terre (27,3 j)",
          "Parce que la Lune ne tourne pas sur elle-même",
          "Parce que l'autre face est toujours dans le noir",
          "Parce que la Lune est fixée à la Terre"
        ],
        "answer": 0,
        "explanation": "C'est la rotation synchrone : la Lune effectue un tour sur elle-même en 27,3 jours, exactement comme son tour autour de la Terre."
      },
      {
        "skillId": "C10_DEC_N3_2",
        "skillLabel": "Découverte : Alignement d'une éclipse de Soleil",
        "prompt": "Lors d'une éclipse de Soleil, dans quel ordre sont alignés les trois astres ?",
        "type": "mcq",
        "choices": [
          "Soleil — Lune — Terre (Nouvelle Lune)",
          "Soleil — Terre — Lune (Pleine Lune)",
          "Terre — Soleil — Lune",
          "Lune — Soleil — Terre"
        ],
        "answer": 0,
        "explanation": "La Lune s'interpose entre le Soleil et la Terre et projette son ombre sur la Terre."
      },
      {
        "skillId": "C10_DEC_N3_3",
        "skillLabel": "Découverte : Rareté des éclipses",
        "prompt": "Pourquoi n'observe-t-on pas une éclipse de Soleil à chaque Nouvelle Lune ?",
        "type": "mcq",
        "choices": [
          "Parce que le plan de l'orbite lunaire est incliné d'environ 5° par rapport à l'orbite terrestre",
          "Parce que la Lune disparaît parfois",
          "Parce que les nuages cachent toujours l'éclipse",
          "Parce que le Soleil est trop petit"
        ],
        "answer": 0,
        "explanation": "À cause de cette inclinaison de 5°, la Lune passe le plus souvent légèrement au-dessus ou en dessous de l'axe Soleil-Terre."
      }
    ],
    "app_skills": [
      "C10_ECLIPSE_SOL",
      "C10_FACE_LUNE",
      "C10_ECLIPSE_FREQ"
    ]
  }
];
window.CHAPTERS_DATA[10].tacheFinale = window.CHAPTERS_DATA[10].m4;

// === V9 : CLASSE INVERSÉE (CAPSULE VIDÉO + BANQUE QCM UNIQUE) ===
window.CHAPTERS_DATA[10].classeInversee = {
  "title": "La Terre dans l'Univers : Référentiels et phases de la Lune",
  "channel": "Réussir ! du Primaire à l'Université",
  "duration": "5 min 03",
  "youtubeId": "V2JIBzTDtqA",
  "url": "https://www.youtube.com/watch?v=V2JIBzTDtqA",
  "objectif": "Distinguer les référentiels géocentrique et héliocentrique, expliquer les phases de la Lune, sa rotation synchrone et les éclipses.",
  "pool": [
    {
      "skillId": "C10_VID_1",
      "skillLabel": "Vidéo Ch.10 · Référentiel héliocentrique",
      "prompt": "Sur quel astre est centré le référentiel héliocentrique ?",
      "type": "mcq",
      "choices": [
        "Le centre de la Terre",
        "La surface de la Lune",
        "Le centre du Soleil",
        "Le centre de Mars"
      ],
      "answer": 2,
      "explanation": "Dans le référentiel héliocentrique (centré sur le Soleil), les orbites des planètes sont des ellipses simples."
    },
    {
      "skillId": "C10_VID_2",
      "skillLabel": "Vidéo Ch.10 · Référentiel géocentrique",
      "prompt": "Pour étudier simplement le mouvement de la Lune ou d'un satellite artificiel, quel référentiel choisit-on ?",
      "type": "mcq",
      "choices": [
        "Le référentiel solaire",
        "Le référentiel héliocentrique",
        "Le référentiel de Jupiter",
        "Le référentiel géocentrique (centré au centre de la Terre)"
      ],
      "answer": 3,
      "explanation": "Dans le référentiel géocentrique, la Lune décrit une trajectoire quasi circulaire autour de la Terre."
    },
    {
      "skillId": "C10_VID_3",
      "skillLabel": "Vidéo Ch.10 · Rotation synchrone",
      "prompt": "Pourquoi la Lune nous présente-t-elle toujours la même face depuis la Terre ?",
      "type": "mcq",
      "choices": [
        "Sa période de rotation sur elle-même égale sa période de révolution autour de la Terre (27,3 j)",
        "Elle ne tourne pas sur elle-même",
        "Le Soleil éclaire toujours la même face",
        "Elle est plate comme un disque"
      ],
      "answer": 0,
      "explanation": "C'est la rotation synchrone : un tour sur elle-même dure exactement le même temps qu'un tour autour de la Terre."
    },
    {
      "skillId": "C10_VID_4",
      "skillLabel": "Vidéo Ch.10 · Origine des phases",
      "prompt": "Qu'est-ce qui explique les différentes phases de la Lune (croissant, quartier, Pleine Lune) ?",
      "type": "mcq",
      "choices": [
        "Les nuages masquent la Lune",
        "La portion de la face éclairée par le Soleil que l'on voit change selon la position de la Lune autour de la Terre",
        "La Lune s'allume et s'éteint toute seule",
        "L'ombre de la Terre cache la Lune tous les soirs"
      ],
      "answer": 1,
      "explanation": "La Lune est toujours éclairée à moitié par le Soleil, mais nous observons cette moitié sous un angle variable."
    },
    {
      "skillId": "C10_VID_5",
      "skillLabel": "Vidéo Ch.10 · Durée d'une lunaison",
      "prompt": "Quelle est la durée d'un cycle complet des phases lunaires (d'une Pleine Lune à la suivante) ?",
      "type": "mcq",
      "choices": [
        "Exactement 24 heures",
        "7 jours",
        "Environ 29,5 jours",
        "365,25 jours"
      ],
      "answer": 2,
      "explanation": "La lunaison dure ~29,5 jours (légèrement plus que les 27,3 j sidéraux car la Terre avance autour du Soleil)."
    },
    {
      "skillId": "C10_VID_6",
      "skillLabel": "Vidéo Ch.10 · Éclipse de Soleil",
      "prompt": "Lors de quelle phase lunaire une éclipse de Soleil peut-elle se produire ?",
      "type": "mcq",
      "choices": [
        "Uniquement à la Pleine Lune",
        "À n'importe quelle phase",
        "Au Premier Quartier",
        "Uniquement à la Nouvelle Lune (Soleil – Lune – Terre)"
      ],
      "answer": 3,
      "explanation": "La Lune doit se situer exactement entre le Soleil et la Terre (Nouvelle Lune)."
    },
    {
      "skillId": "C10_VID_7",
      "skillLabel": "Vidéo Ch.10 · Éclipse de Lune",
      "prompt": "Lors d'une éclipse de Lune, quel astre projette son ombre sur la Lune ?",
      "type": "mcq",
      "choices": [
        "La Terre (alignement Soleil – Terre – Lune)",
        "Vénus",
        "Mars",
        "Le Soleil"
      ],
      "answer": 0,
      "explanation": "À la Pleine Lune, si l'alignement est parfait, la Lune traverse le cône d'ombre de la Terre."
    },
    {
      "skillId": "C10_VID_8",
      "skillLabel": "Vidéo Ch.10 · Mouvement rétrograde",
      "prompt": "Pourquoi Mars semble-t-elle parfois reculer dans le ciel (mouvement rétrograde) ?",
      "type": "mcq",
      "choices": [
        "Parce que la Terre s'arrête",
        "Par effet de perspective lorsque la Terre double Mars sur son orbite intérieure",
        "Parce que Mars change vraiment de sens de rotation",
        "Parce que la gravité s'inverse"
      ],
      "answer": 1,
      "explanation": "Le mouvement rétrograde est une apparence dans le référentiel géocentrique due au dépassement de Mars par la Terre."
    }
  ]
};
// === V11 : COMPLÉMENTS APPROFONDISSEMENT CIBLÉS (CH.10 — 0 HORS-SUJET) ===
window.CHAPTERS_DATA[10].m2.push(
  () => ({
    skillId: 'C10_VENUS_PHASES', skillLabel: 'Observation décisive de Galilée (Vénus)',
    prompt: "Pourquoi l'observation des <strong>phases complètes de Vénus</strong> par Galilée (1610) a-t-elle réfuté le modèle géocentrique de Ptolémée ?",
    type: 'mcq',
    choices: [
      "Parce que Vénus ne peut apparaître « pleine » que si elle tourne autour du Soleil (et passe derrière lui par rapport à la Terre)",
      "Parce que Vénus brille par sa propre lumière nucléaire",
      "Parce que Vénus tourne autour de la Lune",
      "Parce que Galilée a vu que Vénus était carrée"
    ],
    answer: 0,
    hints: ["Dans le modèle de Ptolémée, Vénus reste toujours entre la Terre et le Soleil : elle ne peut jamais être vue pleine."],
    explanation: "Voir Vénus en phase pleine et de petite taille apparente prouve qu'elle passe derrière le Soleil : elle orbite donc autour du Soleil."
  }),
  () => ({
    skillId: 'C10_JUPITER_GALILEE', skillLabel: 'Satellites galiléens de Jupiter',
    prompt: "En observant quatre lunes tourner autour de Jupiter en 1610, qu'a démontré Galilée ?",
    type: 'mcq',
    choices: [
      "Que la Terre n'est pas l'unique centre de rotation de tous les astres de l'Univers",
      "Que Jupiter est plus proche de la Terre que la Lune",
      "Que le Soleil tourne autour de Jupiter",
      "Que les orbites des planètes sont parfaitement rectangulaires"
    ],
    answer: 0,
    hints: ["Dans le géocentrisme strict, tout devait tourner exclusivement autour de la Terre."],
    explanation: "Les satellites galiléens (Io, Europe, Ganymède, Callisto) tournent autour de Jupiter, montrant que la Terre n'est pas le centre unique de tous les mouvements célestes."
  }),
  () => ({
    skillId: 'C10_RETRO_JUSTIFY', skillLabel: 'Justification · Mouvement rétrograde de Mars',
    prompt: "Expliquez en 1 à 2 phrases pourquoi Mars semble parfois reculer dans le ciel (mouvement rétrograde) vue depuis la Terre.",
    type: 'justify',
    minGroups: 2,
    keywordGroups: [
      { label: 'Terre plus rapide / dépasse Mars', terms: ['rapide', 'double', 'depasse', 'rattrape', 'interieur'] },
      { label: 'référentiel géocentrique / perspective', terms: ['geocentrique', 'perspective', 'apparent', 'referentiel', 'terrestre'] },
      { label: 'orbite autour du Soleil', terms: ['soleil', 'orbite', 'heliocentrique'] }
    ],
    modelAnswer: "Dans le référentiel géocentrique, la Terre (sur une orbite plus rapide) rattrape et double Mars, créant un effet de perspective apparent où Mars semble reculer.",
    hints: ["Comparez la vitesse orbitale de la Terre et de Mars et précisez qu'il s'agit d'un effet de perspective dans le référentiel géocentrique."],
    explanation: "La Terre tourne plus vite autour du Soleil que Mars : lorsqu'elle <strong>double Mars</strong>, un effet de <strong>perspective dans le référentiel géocentrique</strong> fait apparaître une boucle rétrograde."
  }),
  () => ({
    skillId: 'C10_REF_TERR_HELIO', skillLabel: 'Choix du référentiel d\'étude',
    prompt: "Dans quel référentiel la trajectoire de la Terre est-elle une ellipse presque circulaire décrite en 365,25 jours ?",
    type: 'mcq',
    choices: [
      "Le référentiel héliocentrique (lié au centre du Soleil)",
      "Le référentiel géocentrique (lié au centre de la Terre)",
      "Le référentiel terrestre (lié au sol de la salle de classe)",
      "Le référentiel sélénocentrique (lié à la Lune)"
    ],
    answer: 0,
    hints: ["Pour observer la révolution de la Terre autour du Soleil, où doit se situer l'origine du référentiel ?"],
    explanation: "La révolution de la Terre autour du Soleil se décrit simplement dans le référentiel héliocentrique (lois de Kepler)."
  }),
  () => ({
    skillId: 'C10_INCLIN_5DEG', skillLabel: 'Condition géométrique des éclipses',
    prompt: "Quel alignement exact est nécessaire pour observer une <strong>éclipse de Lune</strong> ?",
    type: 'mcq',
    choices: [
      "Soleil — Terre — Lune (à la Pleine Lune, la Lune passe dans l'ombre de la Terre)",
      "Soleil — Lune — Terre (à la Nouvelle Lune)",
      "Terre — Soleil — Lune",
      "Mars — Terre — Lune"
    ],
    answer: 0,
    hints: ["Lors d'une éclipse de Lune, c'est la Terre qui projette son ombre sur la Lune."],
    explanation: "Une éclipse de Lune survient à la Pleine Lune lorsque la Terre s'interpose exactement entre le Soleil et la Lune."
  })
);
window.CHAPTERS_DATA[10].notions[0].app_skills.push('C10_VENUS_PHASES', 'C10_JUPITER_GALILEE');
window.CHAPTERS_DATA[10].notions[1].app_skills.push('C10_RETRO_JUSTIFY', 'C10_REF_TERR_HELIO');
window.CHAPTERS_DATA[10].notions[2].app_skills.push('C10_INCLIN_5DEG');
