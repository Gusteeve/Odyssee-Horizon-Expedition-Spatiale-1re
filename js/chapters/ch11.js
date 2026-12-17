/* ============================================================================
   ODYSSÉE HORIZON — EXPÉDITION SPATIALE 1re (Enseignement Scientifique)
   Chapitre 11 — Fichier modulaire autonome (Lelivrescolaire.fr 1re 2023)
   Contient : Fiche cours, 3 Grandes Notions (Découverte + Approfondissement),
              Tâche Finale complexe & Défi du Labo.
   ============================================================================ */
window.CHAPTERS_DATA = window.CHAPTERS_DATA || {};

CHAPTERS_DATA[11] = {
      missionTitle: "Atelier d'Acoustique : Harmoniques, quintes de Pythagore et gamme tempérée",
      labTitle: "Défi du Labo : Accorder un piano (quinte du loup vs tempérament égal)",
      methodSheet: `
        <h4 style="color:#E11D48;margin:0 0 6px;">1. Son pur vs son composé</h4>
        <p>Un <strong>son pur</strong> a un signal <strong>sinusoïdal</strong> (une seule fréquence <span class="math-inline">f</span>). Un <strong>son composé</strong> (instrument de musique) est périodique non sinusoïdal : il associe une <strong>fréquence fondamentale f₀</strong> (qui fixe la <strong>hauteur</strong>) et des <strong>harmoniques</strong> de fréquences <span class="math-inline">f_n = n × f₀</span> (qui fixent le <strong>timbre</strong>). Relation : <span class="math-inline">f = 1 / T</span>.</p>
        <h4 style="color:#E11D48;margin:12px 0 6px;">2. Intervalles &amp; Gammes musicales</h4>
        <ul>
          <li><strong>Octave</strong> : rapport de fréquences = <strong>2</strong>. <strong>Quinte juste</strong> : rapport = <strong>3/2 = 1,5</strong>.</li>
          <li><strong>Gamme de Pythagore</strong> : construite par cycle de quintes (3/2) ramenées dans l'octave ; comme <span class="math-inline">(3/2)¹² ≈ 129,75 ≠ 2⁷ = 128</span>, le cycle ne reboucle pas exactement → <strong>quinte du loup</strong>.</li>
          <li><strong>Gamme tempérée</strong> : divise l'octave en 12 demi-tons égaux de rapport <span class="math-inline">2^(1/12) ≈ 1,0595</span>.</li>
        </ul>`,
      m1: [
        () => ({
          skillId: 'C11_HAUTEUR_TIMBRE', skillLabel: 'Hauteur et timbre d\'un son musical',
          prompt: "Un violon et une flûte jouent tous les deux le même La₃ (440 Hz), mais on les reconnaît immédiatement. Quelle caractéristique diffère ?",
          type: 'mcq', choices: ["Le timbre (répartition des harmoniques)", "La fréquence fondamentale f₀", "La période T", "La vitesse du son"],
          answer: 0, explanation: "Même note = même f₀ (hauteur), mais spectres d'harmoniques différents = timbres différents."
        }),
        () => {
          const f0 = SciFmt.pick([220, 440, 330]);
          const n = SciFmt.pick([2, 3, 4]);
          return {
            skillId: 'C11_HARMONIQUE', skillLabel: 'Fréquence d\'un harmonique',
            prompt: `Un instrument joue une note de fréquence fondamentale <span class="math-inline">f₀ = ${f0} Hz</span>. Quelle est la fréquence de l'harmonique de rang <span class="math-inline">n = ${n}</span> ?`,
            type: 'number', unit: 'Hz', answer: f0 * n, displayAnswer: `${f0 * n} Hz`,
            explanation: `f_${n} = ${n} × f₀ = ${n} × ${f0} = <strong>${f0 * n} Hz</strong>.`
          };
        },
        () => ({
          skillId: 'C11_OCTAVE_QUINTE', skillLabel: 'Rapports d\'octave et de quinte',
          prompt: "Quels sont les rapports de fréquences caractéristiques d'une <strong>octave</strong> et d'une <strong>quinte juste</strong> ?",
          type: 'mcq', choices: ["Octave : 2 ; Quinte : 3/2 (1,5)", "Octave : 8 ; Quinte : 5", "Octave : 1,5 ; Quinte : 2", "Octave : 12 ; Quinte : 7"],
          answer: 0, explanation: "Monter d'une octave double la fréquence (×2) ; monter d'une quinte juste multiplie par 3/2."
        }),
        () => ({
          skillId: 'C11_GAMME_TEMP', skillLabel: 'Rapport d\'un demi-ton en gamme tempérée',
          prompt: "Dans la gamme tempérée à 12 demi-tons égaux, par quel facteur multiplie-t-on la fréquence pour monter d'<strong>un demi-ton</strong> ?",
          type: 'mcq', choices: ["2^(1/12) (racine douzième de 2 ≈ 1,0595)", "2 / 12", "3 / 2", "1 + 1/12"],
          answer: 0, explanation: "Comme 12 demi-tons font une octave (×2), chaque demi-ton multiplie par 2^(1/12) car (2^(1/12))¹² = 2."
        })
      ],
      m2: [
        () => {
          const Tms = SciFmt.pick([2, 4, 5, 2.5]);
          const f = Math.round(1000 / Tms);
          return {
            skillId: 'C11_FREQ_PERIODE', skillLabel: 'Calculer f = 1 / T',
            prompt: `Un son périodique a une période <span class="math-inline">T = ${SciFmt.fr(Tms,1)} ms</span>. Calculez sa fréquence fondamentale <span class="math-inline">f₀</span> en <strong>Hz</strong>.`,
            type: 'number', unit: 'Hz', answer: f, displayAnswer: `${f} Hz`,
            hints: ["Convertissez d'abord T en secondes (1 ms = 10⁻³ s).", `f = 1 / (${SciFmt.fr(Tms,1)} × 10⁻³) = 1 000 / ${SciFmt.fr(Tms,1)}.`],
            diagnose(raw) {
              if (SciFmt.matchNum(raw, 1 / Tms, 0.05)) return "Attention : T est en millisecondes (ms) ! Convertissez en secondes avant de calculer 1/T.";
              return null;
            },
            explanation: `T = ${SciFmt.fr(Tms/1000,4)} s ⇒ f = 1 / T = <strong>${f} Hz</strong>.`
          };
        },
        () => ({
          skillId: 'C11_LOUP', skillLabel: 'Origine mathématique de la quinte du loup',
          prompt: "Pourquoi la gamme de Pythagore (construite par quintes 3/2) ne reboucle-t-elle jamais exactement sur une octave ?",
          type: 'mcq', choices: [
            "Parce qu'aucune puissance de 3 n'est égale à une puissance de 2 : (3/2)¹² ≈ 129,75 ≠ 2⁷ = 128",
            "Parce que le nombre 12 est pair",
            "Parce que les cordes de violon sont trop courtes"
          ], answer: 0, hints: ["Comparez 3¹² (impair) et 2¹⁹ (pair)."],
          explanation: "3ⁿ est toujours impair et 2ᵐ toujours pair : (3/2)¹² ≠ 2⁷, créant un écart audible appelé quinte du loup."
        })
      ],
      m3: [
        () => ({
          skillId: 'C11_SVG_COMP', skillLabel: 'Distinguer son pur et son composé sur oscillogramme',
          prompt: "Observez le signal sonore ci-dessous. S'agit-il d'un <strong>son pur</strong> ou d'un <strong>son composé</strong> ?",
          svgHtml: SciSVG.soundWave(true, 440),
          type: 'mcq', choices: ["Un son composé (périodique mais non sinusoïdal : présence d'harmoniques)", "Un son pur (sinusoïdal parfait)", "Un bruit blanc non périodique"],
          answer: 0, explanation: "Le motif se répète périodiquement mais n'est pas une sinusoïde simple : il contient des harmoniques."
        }),
        () => ({
          skillId: 'C11_SVG_PUR', skillLabel: 'Reconnaître un son pur',
          prompt: "Ce signal sinusoïdal correspond à un diapason de fréquence 440 Hz. Combien d'harmoniques supérieurs (n ≥ 2) contient son spectre ?",
          svgHtml: SciSVG.soundWave(false, 440),
          type: 'number', unit: 'harmonique(s)', answer: 0, displayAnswer: '0',
          explanation: "Un son pur sinusoïdal ne possède qu'une seule raie à f₀ : <strong>0 harmonique supérieur</strong>."
        })
      ],
      m4() {
        return [
          {
            dossier: "<strong>Atelier d'Acoustique (1/4) :</strong> On part du La₃ de référence : <span class='math-inline'>f(La₃) = 440 Hz</span>.",
            skillId: 'C11_M4_1', skillLabel: 'Calculer l\'octave supérieure',
            prompt: "Quelle est la fréquence du <strong>La₄</strong> (une octave au-dessus du La₃) ?",
            type: 'number', unit: 'Hz', answer: 880, displayAnswer: '880 Hz',
            hints: ["Une octave multiplie la fréquence par 2."], explanation: "440 × 2 = <strong>880 Hz</strong>."
          },
          {
            dossier: "<strong>Atelier d'Acoustique (2/4) :</strong> On construit la quinte juste au-dessus du La₃ (le Mi₄).",
            skillId: 'C11_M4_2', skillLabel: 'Calculer une quinte juste',
            prompt: "Quelle est la fréquence du Mi₄ en quinte juste (rapport 3/2) à partir de 440 Hz ?",
            type: 'number', unit: 'Hz', answer: 660, displayAnswer: '660 Hz',
            hints: ["440 × 1,5."], explanation: "440 × 3/2 = <strong>660 Hz</strong>."
          },
          {
            dossier: "<strong>Atelier d'Acoustique (3/4) :</strong> En gamme tempérée, une quinte compte 7 demi-tons : rapport <span class='math-inline'>2^(7/12) ≈ 1,4983</span>.",
            skillId: 'C11_M4_3', skillLabel: 'Quinte tempérée',
            prompt: "Calculez la fréquence du Mi₄ en gamme tempérée : <span class='math-inline'>440 × 1,4983</span> (arrondi à 1 décimale).",
            type: 'number', unit: 'Hz', answer: 659.3, displayAnswer: '659,3 Hz',
            hints: ["Utilisez la calculatrice : 440 × 1,4983."], explanation: "440 × 1,4983 ≈ <strong>659,3 Hz</strong> (très proche de 660 Hz !)."
          },
          {
            dossier: "<strong>Atelier d'Acoustique (4/4) :</strong> Pourquoi les pianos modernes sont-ils accordés en gamme tempérée ?",
            skillId: 'C11_M4_4', skillLabel: 'Avantage de la gamme tempérée',
            prompt: "Quel avantage décisif offre la gamme tempérée aux musiciens ?",
            type: 'mcq', choices: ["Pouvoir jouer et transposer dans toutes les tonalités sans quinte du loup dissonante", "Toutes les quintes sont exactement égales à 3/2", "Elle ne comporte que 7 notes"],
            answer: 0, hints: ["Tous les demi-tons étant égaux, aucune tonalité n'est fausse."],
            explanation: "Le tempérament égal répartit l'infime écart sur les 12 demi-tons et permet la transposition universelle."
          }
        ];
      },
      m5() {
        return [
          {
            dossier: "<strong>Défi du Labo (1/2) :</strong> Une corde de guitare de longueur L = 60 cm joue un Do (f₀ = 264 Hz). La fréquence est inversement proportionnelle à la longueur vibrante.",
            skillId: 'C11_LAB_1', skillLabel: 'Longueur de corde à l\'octave',
            prompt: "À quelle longueur (en cm) faut-il raccourcir la corde pour jouer le Do à l'<strong>octave supérieure</strong> ?",
            type: 'number', unit: 'cm', answer: 30, displayAnswer: '30 cm',
            explanation: "Pour doubler la fréquence (octave), on divise la longueur vibrante par 2 : 60 / 2 = <strong>30 cm</strong>."
          },
          {
            dossier: "<strong>Défi du Labo (2/2) :</strong> Et pour jouer la quinte juste (f × 3/2) ?",
            skillId: 'C11_LAB_2', skillLabel: 'Longueur de corde à la quinte',
            prompt: "Quelle longueur vibrante (en cm) correspond à la quinte juste (2/3 de la corde) ?",
            type: 'number', unit: 'cm', answer: 40, displayAnswer: '40 cm',
            explanation: "60 × (2/3) = <strong>40 cm</strong> (découverte attribuée à Pythagore !)."
          }
        ];
      }
    };

// === V8 : PARCOURS STRUCTURÉ PAR GRANDES NOTIONS (CLASSE & MAISON) ===
window.CHAPTERS_DATA[11].notions = [
  {
    "id": "n1",
    "num": 1,
    "title": "Son pur, son composé, hauteur & timbre",
    "subtitle": "Fréquence fondamentale f₁ (T = 1/f) & spectre d'harmoniques",
    "problematique": "Comment notre oreille distingue-t-elle une même note (La 440 Hz) jouée au piano ou au violon ?",
    "docBadge": "DOC. COURS · CH.11 — ACTIVITÉ 1",
    "docContent": "<strong>Physique d'une note de musique :</strong><br>\n      • <strong>Son pur</strong> : signal sinusoïdal à une seule fréquence f (ex : diapason).<br>\n      • <strong>Son composé</strong> (instruments de musique) : signal périodique somme d'une <strong>fréquence fondamentale f₁</strong> et de ses <strong>harmoniques</strong> multiples entiers (fₙ = n × f₁ : 2f₁, 3f₁, 4f₁…).<br>\n      • <strong>Hauteur</strong> (grave/aigu) : déterminée par la fréquence fondamentale <strong>f₁ = 1 / T</strong> (Hz).<br>\n      • <strong>Timbre</strong> (identité de l'instrument) : déterminé par le nombre et l'amplitude relative des harmoniques dans le spectre.",
    "retenir": "Un son musical est un signal périodique composé d'une fondamentale f₁ (qui fixe la hauteur, T = 1/f₁) et d'harmoniques fₙ = n·f₁ dont les amplitudes définissent le timbre de l'instrument.",
    "decouverte": [
      {
        "skillId": "C11_DEC_N1_1",
        "skillLabel": "Découverte : Hauteur vs Timbre",
        "prompt": "Un piano et une guitare jouent exactement le même La₃ (440 Hz). Quelle caractéristique spectrale permet de reconnaître chaque instrument ?",
        "type": "mcq",
        "choices": [
          "Le timbre, lié aux amplitudes différentes des harmoniques",
          "La fréquence fondamentale, qui change d'instrument en instrument",
          "La vitesse du son dans l'air",
          "La durée de la note uniquement"
        ],
        "answer": 0,
        "explanation": "La fondamentale f₁ = 440 Hz est identique (même hauteur), mais le spectre d'harmoniques diffère (timbre différent)."
      },
      {
        "skillId": "C11_DEC_N1_2",
        "skillLabel": "Découverte : Fréquence d'un harmonique",
        "prompt": "Un son composé a pour fréquence fondamentale f₁ = 200 Hz. Quelle est la fréquence (en Hz) de son harmonique de rang <strong>n = 3</strong> ?",
        "type": "number",
        "unit": "Hz",
        "answer": 600,
        "displayAnswer": "600 Hz",
        "explanation": "f₃ = 3 × f₁ = 3 × 200 = <strong>600 Hz</strong>."
      },
      {
        "skillId": "C11_DEC_N1_3",
        "skillLabel": "Découverte : Lien période–fréquence",
        "prompt": "Un signal sonore a une période T = 0,002 s (2 ms). Quelle est sa fréquence f = 1/T (en Hz) ?",
        "type": "number",
        "unit": "Hz",
        "answer": 500,
        "displayAnswer": "500 Hz",
        "explanation": "f = 1 / 0,002 = <strong>500 Hz</strong>."
      }
    ],
    "app_skills": [
      "C11_HAUTEUR_TIMBRE",
      "C11_HARMONIQUE",
      "C11_FREQ_PERIODE",
      "C11_SVG_COMP",
      "C11_SVG_PUR"
    ]
  },
  {
    "id": "n2",
    "num": 2,
    "title": "Consonance & gammes de Pythagore",
    "subtitle": "Octave (×2), Quinte (×3/2) & problème de la quinte du loup",
    "problematique": "Pourquoi l'empilement de 12 quintes pures ne retombe-t-il jamais exactement sur une octave ?",
    "docBadge": "DOC. COURS · CH.11 — ACTIVITÉ 2",
    "docContent": "<strong>Mathématiques des intervalles consonants :</strong><br>\n      • Deux notes sont <strong>consonantes</strong> lorsque le rapport de leurs fréquences est une fraction simple : <strong>octave = 2/1</strong>, <strong>quinte = 3/2</strong>.<br>\n      • <strong>Construction de Pythagore</strong> : on multiplie successivement par 3/2 (et on divise par 2 pour rester dans l'octave).<br>\n      • <strong>Impasse arithmétique</strong> : (3/2)¹² = 129,75 alors que 2⁷ = 128 ! Car 3¹² ≠ 2¹⁹ (un nombre impair ne peut jamais égaler un nombre pair). Cet écart (le <em>comma</em>) crée une dernière quinte fausse appelée la <strong>quinte du loup</strong>.",
    "retenir": "Les gammes de Pythagore s'appuient sur la quinte pure (rapport 3/2) et l'octave (rapport 2). Comme (3/2)¹² ≠ 2⁷, le cycle des quintes ne se referme jamais exactement, ce qui crée une quinte fausse : la quinte du loup.",
    "decouverte": [
      {
        "skillId": "C11_DEC_N2_1",
        "skillLabel": "Découverte : Rapport d'une quinte pure",
        "prompt": "Une note a une fréquence de 200 Hz. Quelle est la fréquence (en Hz) de la note située une <strong>quinte pure (×3/2)</strong> au-dessus ?",
        "type": "number",
        "unit": "Hz",
        "answer": 300,
        "displayAnswer": "300 Hz",
        "explanation": "200 × (3/2) = <strong>300 Hz</strong>."
      },
      {
        "skillId": "C11_DEC_N2_2",
        "skillLabel": "Découverte : Rapport d'une octave",
        "prompt": "Une note a une fréquence de 440 Hz. Quelle est la fréquence (en Hz) de la même note à l'<strong>octave supérieure</strong> ?",
        "type": "number",
        "unit": "Hz",
        "answer": 880,
        "displayAnswer": "880 Hz",
        "explanation": "Monter d'une octave multiplie la fréquence par 2 : 440 × 2 = <strong>880 Hz</strong>."
      },
      {
        "skillId": "C11_DEC_N2_3",
        "skillLabel": "Découverte : Origine de la quinte du loup",
        "prompt": "Pourquoi le cycle des 12 quintes de Pythagore ne retombe-t-il jamais exactement sur une octave ?",
        "type": "mcq",
        "choices": [
          "Parce qu'une puissance de 3 (impair) ne peut jamais égaler une puissance de 2 (pair) : (3/2)¹² ≠ 2⁷",
          "Parce que les cordes s'usent trop vite",
          "Parce qu'il manque une touche sur le piano",
          "Parce que 3/2 est un nombre irrationnel"
        ],
        "answer": 0,
        "explanation": "Arithmétiquement, 3^m ≠ 2^n pour tous entiers m, n ≥ 1 : le cycle ne boucle jamais parfaitement."
      }
    ],
    "app_skills": [
      "C11_OCTAVE_QUINTE",
      "C11_LOUP"
    ]
  },
  {
    "id": "n3",
    "num": 3,
    "title": "La gamme tempérée & nombres irrationnels",
    "subtitle": "12 demi-tons égaux de rapport 2^(1/12) & transposition",
    "problematique": "Comment les musiciens ont-ils résolu le problème de la quinte du loup pour pouvoir jouer dans toutes les tonalités ?",
    "docBadge": "DOC. COURS · CH.11 — ACTIVITÉ 3",
    "docContent": "<strong>Le compromis génial de la gamme tempérée (XVIIe – XVIIIe s.) :</strong><br>\n      • On divise l'octave (rapport 2) en <strong>12 demi-tons strictement égaux</strong>.<br>\n      • Pour passer d'une note à la suivante (un demi-ton), on multiplie la fréquence par le nombre irrationnel <strong>r = 2^(1/12) ≈ 1,0595</strong> (car r¹² = 2).<br>\n      • <strong>Avantage</strong> : toutes les quintes (7 demi-tons : r⁷ ≈ 1,4983, très proche de 1,5) sont identiques → plus aucune quinte du loup et <strong>transposition libre</strong> dans toutes les tonalités !",
    "retenir": "La gamme tempérée divise l'octave en 12 demi-tons égaux de rapport irrationnel 2^(1/12) ≈ 1,0595. Elle supprime la quinte du loup et permet de transposer un morceau dans n'importe quelle tonalité.",
    "decouverte": [
      {
        "skillId": "C11_DEC_N3_1",
        "skillLabel": "Découverte : Rapport d'un demi-ton tempéré",
        "prompt": "Dans la gamme tempérée à 12 demi-tons égaux, par quel facteur multiplie-t-on la fréquence pour monter d'un demi-ton ?",
        "type": "mcq",
        "choices": [
          "2^(1/12) (≈ 1,0595)",
          "3/2 (= 1,5)",
          "2 / 12 (≈ 0,167)",
          "12 / 2 (= 6)"
        ],
        "answer": 0,
        "explanation": "Puisque 12 multiplications successives par r doivent donner une octave (×2), on a r¹² = 2, donc r = 2^(1/12)."
      },
      {
        "skillId": "C11_DEC_N3_2",
        "skillLabel": "Découverte : Avantage musical de la gamme tempérée",
        "prompt": "Quel est l'avantage décisif de la gamme tempérée sur la gamme de Pythagore ?",
        "type": "mcq",
        "choices": [
          "Elle supprime la quinte du loup et permet de jouer/transposer dans toutes les tonalités",
          "Toutes ses quintes valent exactement 3/2",
          "Elle ne comporte que 7 notes par octave",
          "Elle utilise uniquement des nombres entiers"
        ],
        "answer": 0,
        "explanation": "Au prix d'un écart imperceptible (1,4983 au lieu de 1,5), tous les intervalles deviennent homogènes sur tout le clavier."
      },
      {
        "skillId": "C11_DEC_N3_3",
        "skillLabel": "Découverte : Nombre de demi-tons dans une octave",
        "prompt": "Combien de demi-tons égaux composent une octave dans la gamme tempérée ?",
        "type": "number",
        "unit": "demi-tons",
        "answer": 12,
        "displayAnswer": "12",
        "explanation": "L'octave tempérée est divisée en <strong>12 demi-tons</strong> égaux."
      }
    ],
    "app_skills": [
      "C11_GAMME_TEMP"
    ]
  }
];
window.CHAPTERS_DATA[11].tacheFinale = window.CHAPTERS_DATA[11].m4;

// === V9 : CLASSE INVERSÉE (CAPSULE VIDÉO + BANQUE QCM UNIQUE) ===
window.CHAPTERS_DATA[11].classeInversee = {
  "title": "Musique et nombres (Vidéo Bilan)",
  "channel": "Éditions Lelivrescolaire.fr",
  "duration": "2 min 34",
  "youtubeId": "hrymB25otZI",
  "url": "https://www.youtube.com/watch?v=hrymB25otZI",
  "objectif": "Comprendre les liens mathématiques entre fréquences, consonance (octave, quinte), gammes de Pythagore et gamme tempérée.",
  "pool": [
    {
      "skillId": "C11_VID_1",
      "skillLabel": "Vidéo Ch.11 · Consonance",
      "prompt": "Quand dit-on que deux notes musicales sont particulièrement consonantes ?",
      "type": "mcq",
      "choices": [
        "Lorsque leurs volumes sont égaux",
        "Lorsque les notes sont jouées très fort",
        "Lorsque leurs fréquences diffèrent de 1 Hz",
        "Lorsque le rapport de leurs fréquences est une fraction simple (comme 2/1 ou 3/2)"
      ],
      "answer": 3,
      "explanation": "Les rapports simples (octave 2/1, quinte 3/2) font coïncider de nombreux harmoniques, créant une consonance agréable."
    },
    {
      "skillId": "C11_VID_2",
      "skillLabel": "Vidéo Ch.11 · Octave",
      "prompt": "Par quel nombre multiplie-t-on la fréquence d'une note pour monter d'une octave ?",
      "type": "mcq",
      "choices": [
        "Par 2",
        "Par 12",
        "Par 1,5",
        "Par 3/2"
      ],
      "answer": 0,
      "explanation": "Une octave correspond toujours à un doublement de fréquence (rapport 2/1)."
    },
    {
      "skillId": "C11_VID_3",
      "skillLabel": "Vidéo Ch.11 · Quinte pure",
      "prompt": "Quel est le rapport de fréquences exact d'une quinte pure dans la gamme de Pythagore ?",
      "type": "mcq",
      "choices": [
        "2/1 (= 2)",
        "3/2 (= 1,5)",
        "4/3",
        "2^(1/12)"
      ],
      "answer": 1,
      "explanation": "Pythagore construit ses gammes en enchaînant des quintes pures de rapport 3/2."
    },
    {
      "skillId": "C11_VID_4",
      "skillLabel": "Vidéo Ch.11 · Impasse de Pythagore",
      "prompt": "Pourquoi le cycle des 12 quintes de Pythagore ne retombe-t-il jamais exactement sur une octave ?",
      "type": "mcq",
      "choices": [
        "Parce que les instruments se désaccordent",
        "Parce que 12 est un nombre pair",
        "Parce que (3/2)¹² ≠ 2⁷ (une puissance de 3 ne peut jamais égaler une puissance de 2)",
        "Parce que la musique n'utilise pas les maths"
      ],
      "answer": 2,
      "explanation": "3¹² = 531 441 est impair alors que 2¹⁹ = 524 288 est pair : le cycle ne boucle jamais exactement."
    },
    {
      "skillId": "C11_VID_5",
      "skillLabel": "Vidéo Ch.11 · Quinte du loup",
      "prompt": "Comment appelle-t-on la dernière quinte fausse qui apparaît dans la gamme de Pythagore à 12 notes ?",
      "type": "mcq",
      "choices": [
        "Le timbre pur",
        "La fondamentale",
        "L'octave royale",
        "La quinte du loup"
      ],
      "answer": 3,
      "explanation": "La quinte du loup est si dissonante qu'elle empêchait de jouer dans certaines tonalités."
    },
    {
      "skillId": "C11_VID_6",
      "skillLabel": "Vidéo Ch.11 · Gamme tempérée",
      "prompt": "Comment la gamme tempérée divise-t-elle l'octave pour résoudre le problème de la quinte du loup ?",
      "type": "mcq",
      "choices": [
        "En 12 demi-tons strictement égaux de rapport 2^(1/12)",
        "En 10 intervalles égaux",
        "En supprimant les notes aiguës",
        "En 7 tons de rapport 3/2"
      ],
      "answer": 0,
      "explanation": "Le rapport irrationnel 2^(1/12) ≈ 1,0595 rend tous les demi-tons égaux et permet la transposition libre."
    },
    {
      "skillId": "C11_VID_7",
      "skillLabel": "Vidéo Ch.11 · Hauteur & Timbre",
      "prompt": "Quelle grandeur physique fixe la hauteur (grave/aigu) d'une note de musique ?",
      "type": "mcq",
      "choices": [
        "La taille de la salle",
        "Sa fréquence fondamentale f₁",
        "Le nombre d'harmoniques uniquement",
        "L'amplitude du signal"
      ],
      "answer": 1,
      "explanation": "La hauteur dépend de f₁ (plus f₁ est grande, plus le son est aigu) ; le timbre dépend du spectre d'harmoniques."
    },
    {
      "skillId": "C11_VID_8",
      "skillLabel": "Vidéo Ch.11 · Transposition",
      "prompt": "Quel grand avantage pratique offre la gamme tempérée aux musiciens modernes ?",
      "type": "mcq",
      "choices": [
        "Doubler la vitesse du son",
        "Obtenir des quintes égales à exactement 1,5000",
        "Pouvoir transposer un morceau dans n'importe quelle tonalité sans réaccorder l'instrument",
        "Jouer sans aucune harmonique"
      ],
      "answer": 2,
      "explanation": "Tous les intervalles étant réguliers sur le clavier, toutes les tonalités sonnent juste."
    }
  ]
};
// === V11 : COMPLÉMENTS APPROFONDISSEMENT CIBLÉS (CH.11 — 0 HORS-SUJET) ===
window.CHAPTERS_DATA[11].m2.push(
  () => {
    const f1 = SciFmt.pick([200, 220, 260, 300, 440]);
    const q = Math.round(f1 * 1.5);
    return {
      skillId: 'C11_QUINTE_PARAM', skillLabel: 'Calcul d\'une quinte pure (paramétré)',
      prompt: `Une note a une fréquence fondamentale de <strong>${f1} Hz</strong>. Quelle est la fréquence (en <strong>Hz</strong>) de sa quinte pure (rapport 3/2) ?`,
      type: 'number', unit: 'Hz', answer: q, displayAnswer: `${q} Hz`,
      hints: ["Une quinte pure correspond à un rapport de fréquences égal à 3/2 = 1,5.", `Calculez ${f1} × 1,5.`],
      explanation: `f_quinte = ${f1} × (3/2) = <strong>${q} Hz</strong>.`
    };
  },
  () => ({
    skillId: 'C11_CONSONANCE_JUSTIFY', skillLabel: 'Justification · Quinte du loup (Pythagore)',
    prompt: "Expliquez en 1 à 2 phrases pourquoi le cycle des 12 quintes pures de Pythagore ne retombe pas exactement sur un nombre entier d'octaves.",
    type: 'justify',
    minGroups: 2,
    keywordGroups: [
      { label: 'puissances de 3/2 vs 2', terms: ['3/2', 'puissance', '12', '7', 'impair', 'pair'] },
      { label: 'écart / quinte du loup / comma', terms: ['loup', 'comma', 'ecart', 'fausse', 'exact', 'jamais egal'] }
    ],
    modelAnswer: "Parce que (3/2)^12 ≈ 129,75 n'est jamais exactement égal à 2^7 = 128 (3^12 est impair alors que 2^19 est pair), ce qui crée un décalage appelé quinte du loup.",
    hints: ["Comparez (3/2)^12 et 2^7 (ou 3^12 impair vs 2^19 pair) et nommez l'écart qui en résulte."],
    explanation: "Arithmétiquement, <strong>3¹²</strong> (impair) ne peut jamais égaler <strong>2¹⁹</strong> (pair) : (3/2)¹² ≈ 129,75 ≠ 2⁷ = 128, ce qui produit la <strong>quinte du loup</strong>."
  }),
  () => {
    const f0 = SciFmt.pick([220, 440]);
    const oct = f0 * 2;
    return {
      skillId: 'C11_TEMP_DEMITON_PARAM', skillLabel: 'Octave dans la gamme tempérée (paramétré)',
      prompt: `Dans la gamme tempérée, on monte de <strong>12 demi-tons</strong> (chaque demi-ton multipliant la fréquence par 2¹/¹²) à partir de <strong>${f0} Hz</strong>. Quelle fréquence exacte (en <strong>Hz</strong>) obtient-on ?`,
      type: 'number', unit: 'Hz', answer: oct, displayAnswer: `${oct} Hz`,
      hints: ["(2^(1/12))^12 = 2 : 12 demi-tons forment exactement une octave.", `Calculez ${f0} × 2.`],
      explanation: `12 demi-tons tempérés correspondent à (2¹/¹²)¹² = 2 : ${f0} × 2 = <strong>${oct} Hz</strong>.`
    };
  },
  () => ({
    skillId: 'C11_TEMP_TRANSPOS', skillLabel: 'Avantage musical de la gamme tempérée',
    prompt: "Quel est l'avantage décisif de la gamme tempérée (12 demi-tons égaux) pour les instruments à sons fixes comme le piano ?",
    type: 'mcq',
    choices: [
      "Tous les demi-tons ayant le même rapport (2¹/¹²), on peut transposer un morceau dans n'importe quelle tonalité sans quinte du loup",
      "Toutes les quintes y sont mathématiquement égales à 3/2 exactement",
      "Elle ne contient que 7 notes par octave au lieu de 12",
      "Elle supprime totalement les harmoniques du piano"
    ],
    answer: 0,
    hints: ["Que devient l'écart entre deux notes consécutives dans la gamme tempérée ?"],
    explanation: "Grâce au rapport constant 2¹/¹², tous les intervalles sont identiques quelle que soit la note de départ : la transposition est libre et sans fausse quinte."
  }),
  () => ({
    skillId: 'C11_IRRATIONNEL_12', skillLabel: 'Nature mathématique de 2^(1/12)',
    prompt: "Le rapport de fréquence d'un demi-ton dans la gamme tempérée est $r = 2^{1/12} \\approx 1{,}0595$. Quelle est la nature mathématique de ce nombre ?",
    type: 'mcq',
    choices: [
      "C'est un nombre irrationnel (il ne peut pas s'écrire comme une fraction d'entiers p/q)",
      "C'est un entier naturel",
      "C'est exactement la fraction 3/2",
      "C'est un nombre négatif"
    ],
    answer: 0,
    hints: ["À la différence des fractions pythagoriciennes (3/2, 4/3), la racine douzième de 2 n'est pas rationnelle."],
    explanation: "2¹/¹² est un nombre irrationnel : la gamme tempérée sacrifie les fractions rationnelles exactes (sauf l'octave) pour obtenir 12 demi-tons parfaitement égaux."
  })
);
window.CHAPTERS_DATA[11].notions[1].app_skills.push('C11_QUINTE_PARAM', 'C11_CONSONANCE_JUSTIFY');
window.CHAPTERS_DATA[11].notions[2].app_skills.push('C11_TEMP_DEMITON_PARAM', 'C11_TEMP_TRANSPOS', 'C11_IRRATIONNEL_12');
