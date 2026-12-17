/* ============================================================================
   ODYSSÉE HORIZON — EXPÉDITION SPATIALE 1re (Enseignement Scientifique)
   Chapitre 01 — Fichier modulaire autonome (Lelivrescolaire.fr 1re 2023)
   Contient : Fiche cours, 3 Grandes Notions (Découverte + Approfondissement),
              Tâche Finale complexe & Défi du Labo.
   ============================================================================ */
window.CHAPTERS_DATA = window.CHAPTERS_DATA || {};

CHAPTERS_DATA[1] = {
      missionTitle: "Dossier Archéo-Nucléaire : Datation d'un vestige par le Carbone 14",
      labTitle: "Défi du Labo : Identifier l'isotope inconnu et calculer son âge radiométrique",
      methodSheet: `
        <h4 style="color:#4F46E5;margin:0 0 6px;">1. Abondance des éléments chimiques</h4>
        <ul>
          <li><strong>Univers</strong> : Hydrogène H (~75 % en masse) et Hélium He (~25 % en masse).</li>
          <li><strong>Terre</strong> : Oxygène O, Silicium Si, Aluminium Al, Fer Fe.</li>
          <li><strong>Êtres vivants</strong> : Carbone C, Hydrogène H, Oxygène O, Azote N (CHON).</li>
          <li>94 éléments naturels recensés sur Terre + 24 créés artificiellement = <strong>118 éléments</strong>.</li>
        </ul>
        <h4 style="color:#4F46E5;margin:12px 0 6px;">2. Radioactivité &amp; demi-vie</h4>
        <p>La désintégration radioactive est <strong>aléatoire, spontanée et inéluctable</strong>. Au bout d'une demi-vie <span class="math-inline">t₁/₂</span>, la moitié des noyaux radioactifs initiaux s'est désintégrée : après <span class="math-inline">n</span> demi-vies, il reste <span class="math-inline">N = N₀ / 2ⁿ</span>.</p>
        <h4 style="color:#4F46E5;margin:12px 0 6px;">3. Fusion &amp; Fission nucléaires</h4>
        <p><strong>Fusion</strong> (étoiles) : 2 noyaux légers fusionnent en un noyau plus lourd (ex : H → He). Le noyau le plus stable est le <strong>Fer (Z = 26)</strong>. <strong>Fission</strong> (centrales) : un noyau lourd se casse en deux noyaux plus légers sous l'impact d'un neutron.</p>`,
      m1: [
        () => ({
          skillId: 'C1_ABOND_UNIV', skillLabel: 'Abondance dans l\'Univers',
          prompt: "Quels sont les deux éléments chimiques qui représentent à eux seuls près de 99 % de la masse de matière dans l'Univers ?",
          type: 'mcq', choices: ["Hydrogène (H) et Hélium (He)", "Oxygène (O) et Carbone (C)", "Fer (Fe) et Silicium (Si)", "Azote (N) et Oxygène (O)"],
          answer: 0, explanation: "L'Univers est constitué à ~75 % d'hydrogène et ~25 % d'hélium en masse, issus de la nucléosynthèse primordiale."
        }),
        () => ({
          skillId: 'C1_ABOND_VIVANT', skillLabel: 'Éléments du vivant',
          prompt: "Quel quatuor d'éléments chimiques constitue l'essentiel de la matière des êtres vivants ?",
          type: 'mcq', choices: ["C, H, O, N", "O, Si, Al, Fe", "H, He, Li, Be", "Na, Cl, K, Ca"],
          answer: 0, explanation: "Les êtres vivants sont principalement constitués de Carbone (C), Hydrogène (H), Oxygène (O) et Azote (N)."
        }),
        () => {
          const n0 = SciFmt.pick([800, 1200, 1600, 2000]);
          const k = SciFmt.pick([1, 2, 3]);
          const ans = n0 / Math.pow(2, k);
          return {
            skillId: 'C1_DEMI_VIE', skillLabel: 'Calcul de décroissance radioactive',
            prompt: `Un échantillon contient initialement <span class="math-inline">${n0}</span> noyaux radioactifs. Combien de noyaux radioactifs reste-t-il après <strong>${k} demi-vie(s)</strong> ?`,
            type: 'number', unit: 'noyaux', answer: ans, displayAnswer: String(ans),
            explanation: `Après ${k} demi-vie(s), on divise par 2<sup>${k}</sup> = ${Math.pow(2,k)} : ${n0} / ${Math.pow(2,k)} = <strong>${ans} noyaux</strong>.`
          };
        },
        () => ({
          skillId: 'C1_FUSION_FISSION', skillLabel: 'Distinguer fusion et fission',
          prompt: "Au cœur des étoiles comme le Soleil, quelle réaction nucléaire transforme des noyaux d'hydrogène en noyaux d'hélium ?",
          type: 'mcq', choices: ["La fusion nucléaire", "La fission nucléaire", "La combustion chimique", "La condensation"],
          answer: 0, explanation: "La fusion nucléaire assemble deux noyaux légers en un noyau plus lourd en libérant une immense énergie."
        }),
        () => ({
          skillId: 'C1_RADIO_PROP', skillLabel: 'Caractère de la radioactivité',
          prompt: "Laquelle de ces affirmations est <strong>vraie</strong> concernant la désintégration d'un noyau radioactif ?",
          type: 'mcq', choices: ["Elle est aléatoire, spontanée et indépendante de la température", "Elle accélère quand on chauffe l'échantillon", "Elle s'arrête dans le vide spatial", "Elle peut être bloquée par un champ magnétique"],
          answer: 0, explanation: "La radioactivité ne dépend que de la nature du noyau (sa demi-vie) : aucun paramètre extérieur (T, P) ne la modifie."
        })
      ],
      m2: [
        () => {
          const ppm = SciFmt.pick([739000, 240000, 10400, 4600]);
          const pct = ppm / 10000;
          return {
            skillId: 'C1_PPM', skillLabel: 'Convertir des ppm en pourcentage',
            prompt: `Dans la Voie lactée, un élément a une abondance massique de <span class="math-inline">${ppm} ppm</span> (parties par million). Quelle est son abondance en <strong>pourcentage (%)</strong> ?`,
            type: 'number', unit: '%', answer: pct, displayAnswer: SciFmt.fr(pct, 2) + ' %',
            hints: ["1 % correspond à 10 000 ppm (car 1/100 = 10 000 / 1 000 000).", `Divisez ${ppm} par 10 000.`],
            diagnose(raw) {
              if (SciFmt.matchNum(raw, ppm / 1000, 0.02)) return "Attention : 1 % = 10 000 ppm (et non 1 000 ppm). Il faut diviser par 10⁴.";
              return null;
            },
            explanation: `${ppm} / 1 000 000 × 100 = ${ppm} / 10 000 = <strong>${SciFmt.fr(pct, 2)} %</strong>.`
          };
        },
        () => {
          const tHalf = SciFmt.pick([5730, 1600, 30]);
          const nSteps = SciFmt.pick([2, 3, 4]);
          const ans = tHalf * nSteps;
          const frac = Math.pow(2, nSteps);
          return {
            skillId: 'C1_AGE_DEMI_VIE', skillLabel: 'Trouver un âge à partir de la fraction restante',
            prompt: `Un isotope a une demi-vie <span class="math-inline">t₁/₂ = ${tHalf} ans</span>. Il ne reste plus que <span class="math-inline">1/${frac}</span> des noyaux initiaux. Quel âge a l'échantillon ?`,
            type: 'number', unit: 'ans', answer: ans, displayAnswer: `${ans} ans`,
            hints: [`Écrivez ${frac} comme une puissance de 2 (2ⁿ = ${frac}).`, `Il s'est écoulé ${nSteps} demi-vies : multipliez ${nSteps} par ${tHalf}.`],
            diagnose(raw) {
              if (SciFmt.matchNum(raw, tHalf * frac, 0.02)) return `Piège classique ! 1/${frac} correspond à ${nSteps} demi-vies (car 2^${nSteps} = ${frac}), pas ${frac} demi-vies.`;
              return null;
            },
            explanation: `Puisque 1/${frac} = (1/2)<sup>${nSteps}</sup>, il s'est écoulé ${nSteps} demi-vies, soit ${nSteps} × ${tHalf} = <strong>${ans} ans</strong>.`
          };
        },
        () => ({
          skillId: 'C1_FER_STABLE', skillLabel: 'Nucléosynthèse stellaire et limite du fer',
          prompt: "Pourquoi les réactions de fusion au cœur d'une étoile s'arrêtent-elles au noyau de Fer (Z = 26) ?",
          type: 'mcq', choices: [
            "Le fer est le noyau le plus stable : fusionner au-delà consomme de l'énergie au lieu d'en libérer",
            "Il n'y a pas assez de chaleur pour créer du carbone",
            "Le fer est un gaz qui s'échappe de l'étoile",
            "Au-delà du fer, tous les éléments sont artificiels"
          ],
          answer: 0,
          hints: ["Pensez à la stabilité des noyaux atomiques.", "Les éléments plus lourds que le fer se forment lors d'événements cataclysmiques (supernovae)."],
          explanation: "Le noyau de fer (Z=26) est le plus stable. Les éléments plus lourds sont synthétisés lors de l'explosion des étoiles massives (supernovae)."
        }),
        () => ({
          skillId: 'C1_CONSERV_NUC', skillLabel: 'Lois de conservation de Soddy',
          prompt: "Lors de la réaction nucléaire <span class=\"math-inline\">²³⁵₉₂U + ¹₀n → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + x ¹₀n</span>, combien de neutrons <span class=\"math-inline\">x</span> sont libérés ?",
          type: 'number', unit: 'neutrons', answer: 3, displayAnswer: '3',
          hints: ["La somme des nombres de masse A (en haut) se conserve avant et après la flèche.", "235 + 1 = 236 à gauche ; 141 + 92 = 233 à droite."],
          diagnose(raw) {
            if (SciFmt.matchNum(raw, 2, 0.01)) return "N'oubliez pas le neutron incident ¹₀n à gauche (235 + 1 = 236) !";
            return null;
          },
          explanation: "Conservation du nombre de nucléons : 235 + 1 = 141 + 92 + x ⇒ 236 = 233 + x ⇒ <strong>x = 3 neutrons</strong>."
        })
      ],
      m3: [
        () => {
          const tHalf = SciFmt.pick([10, 20, 50]);
          const n0 = SciFmt.pick([400, 800, 1000]);
          return {
            skillId: 'C1_GRAPH_DECAY', skillLabel: 'Lire une courbe de décroissance radioactive',
            prompt: `Observez la courbe de décroissance ci-dessous (N₀ = ${n0}). À quelle date <span class="math-inline">t</span> reste-t-il exactement <span class="math-inline">${n0/4}</span> noyaux ?`,
            svgHtml: SciSVG.decayCurve(tHalf, n0, 'jours'),
            type: 'number', unit: 'jours', answer: 2 * tHalf, displayAnswer: `${2 * tHalf} jours`,
            explanation: `${n0/4} correspond à N₀ / 4 = N₀ / 2², soit 2 demi-vies : t = 2 × ${tHalf} = <strong>${2 * tHalf} jours</strong>.`
          };
        },
        () => {
          const tHalf = SciFmt.pick([15, 25, 40]);
          const n0 = 800;
          return {
            skillId: 'C1_GRAPH_N3', skillLabel: 'Déterminer N(3·t₁/₂) sur graphique',
            prompt: `D'après la courbe ci-dessous, combien de noyaux radioactifs reste-t-il à <span class="math-inline">t = ${3*tHalf} ans</span> ?`,
            svgHtml: SciSVG.decayCurve(tHalf, n0, 'ans'),
            type: 'number', unit: 'noyaux', answer: 100, displayAnswer: '100',
            explanation: `t = ${3*tHalf} ans correspond à 3 demi-vies : N = 800 / 2³ = 800 / 8 = <strong>100 noyaux</strong>.`
          };
        },
        () => ({
          skillId: 'C1_MED_RADIO', skillLabel: 'Applications médicales de la radioactivité',
          prompt: "En médecine nucléaire, quelle est la principale différence entre la scintigraphie et la radiothérapie ?",
          svgHtml: SciSVG.decayCurve(6, 1000, 'h'),
          type: 'mcq', choices: [
            "La scintigraphie sert au diagnostic (faible dose, demi-vie courte) ; la radiothérapie détruit des cellules tumorales",
            "La scintigraphie utilise la fusion nucléaire et la radiothérapie la fission",
            "La radiothérapie sert uniquement à dater les os",
            "Elles utilisent toutes deux des isotopes à demi-vie de plusieurs milliards d'années"
          ],
          answer: 0, explanation: "En imagerie (scintigraphie, TEP), on injecte un traceur à demi-vie courte (ex : 6 h pour le technétium 99m) pour limiter l'irradiation."
        })
      ],
      m4() {
        return [
          {
            dossier: "<strong>Mission Archéo-Nucléaire (1/4) :</strong> Des archéologues découvrent une pirogue en bois dans une tourbière. Ils utilisent la datation au Carbone 14 (<span class='math-inline'>t₁/₂ = 5 730 ans</span>).",
            skillId: 'C1_M4_1', skillLabel: 'Principe du Carbone 14',
            prompt: "Pourquoi la quantité de ¹⁴C dans le bois commence-t-elle à décroître uniquement après la mort de l'arbre ?",
            type: 'mcq', choices: [
              "L'arbre cesse d'échanger du CO₂ atmosphérique par photosynthèse : le ¹⁴C n'est plus renouvelé",
              "La radioactivité ne démarre que lorsque le bois est sec",
              "L'arbre absorbe du fer qui détruit le ¹⁴C",
              "La demi-vie du ¹⁴C devient plus courte après la mort"
            ], answer: 0,
            hints: ["Comment un végétal vivant incorpore-t-il du carbone ?", "Tant qu'il vit, la photosynthèse maintient la proportion de ¹⁴C constante."],
            explanation: "À la mort de l'organisme, les échanges de carbone s'arrêtent et le stock de ¹⁴C décroît exponentiellement."
          },
          {
            dossier: "<strong>Mission Archéo-Nucléaire (2/4) :</strong> L'analyse au spectromètre montre que l'activité en ¹⁴C du bois ne représente plus que <strong>25 %</strong> de celle d'un arbre vivant.",
            skillId: 'C1_M4_2', skillLabel: 'Nombre de demi-vies',
            prompt: "À combien de demi-vies correspond un pourcentage restant de 25 % ?",
            type: 'number', unit: 'demi-vies', answer: 2, displayAnswer: '2',
            hints: ["100 % → 50 % (1 demi-vie) → 25 % (… ?).", "25 % = 1/4 = 1/2²."],
            explanation: "50 % après 1 demi-vie, puis 25 % après <strong>2 demi-vies</strong>."
          },
          {
            dossier: "<strong>Mission Archéo-Nucléaire (3/4) :</strong> Sachant que <span class='math-inline'>t₁/₂ = 5 730 ans</span> et qu'il s'est écoulé 2 demi-vies :",
            skillId: 'C1_M4_3', skillLabel: 'Calcul de l\'âge de la pirogue',
            prompt: "Quel est l'âge estimé de cette pirogue ?",
            type: 'number', unit: 'ans', answer: 11460, displayAnswer: '11 460 ans',
            hints: ["Multipliez le nombre de demi-vies trouvé précédemment par 5 730 ans."],
            explanation: "t = 2 × 5 730 = <strong>11 460 ans</strong>."
          },
          {
            dossier: "<strong>Mission Archéo-Nucléaire (4/4) :</strong> Un collègue propose d'utiliser aussi le ¹⁴C pour dater un fossile de dinosaure vieux de 70 millions d'années.",
            skillId: 'C1_M4_4', skillLabel: 'Limite de la méthode au ¹⁴C',
            prompt: "Pourquoi le Carbone 14 est-il inadapté pour dater un fossile de 70 millions d'années ?",
            type: 'mcq', choices: [
              "Au-delà d'environ 50 000 ans (~9 demi-vies), il ne reste plus assez de ¹⁴C mesurable",
              "Les dinosaures ne contenaient pas de carbone",
              "Le ¹⁴C n'existait pas encore au Crétacé",
              "La demi-vie du ¹⁴C est trop longue"
            ], answer: 0,
            hints: ["Calculez combien de demi-vies représentent 70 000 000 ans.", "Après 10 demi-vies, il reste moins de 0,1 % du ¹⁴C initial."],
            explanation: "La datation au ¹⁴C est limitée à ~50 000 ans. Pour des millions d'années, on utilise l'uranium-plomb ou le potassium-argon."
          }
        ];
      },
      m5() {
        return [
          {
            dossier: "<strong>Défi du Labo — Énigme Nucléaire (1/2) :</strong> Un échantillon de 640 mg d'un radio-isotope inconnu n'a plus que 80 mg d'isotope radioactif au bout de 24 jours.",
            skillId: 'C1_LAB_1', skillLabel: 'Déterminer t₁/₂ expérimentalement',
            prompt: "Quelle est la demi-vie <span class='math-inline'>t₁/₂</span> de cet isotope (en jours) ?",
            type: 'number', unit: 'jours', answer: 8, displayAnswer: '8 jours',
            explanation: "640 → 320 → 160 → 80 mg : cela correspond à 3 demi-vies en 24 jours, donc t₁/₂ = 24 / 3 = <strong>8 jours</strong> (c'est l'Iode 131 utilisé en médecine !)."
          },
          {
            dossier: "<strong>Défi du Labo — Énigme Nucléaire (2/2) :</strong> Avec <span class='math-inline'>t₁/₂ = 8 jours</span>, l'hôpital doit attendre que la masse radioactive passe sous la barre de 10 mg.",
            skillId: 'C1_LAB_2', skillLabel: 'Durée de décroissance sécuritaire',
            prompt: "Au bout de combien de jours au total (depuis les 640 mg initiaux) la masse atteint-elle exactement <strong>10 mg</strong> ?",
            type: 'number', unit: 'jours', answer: 48, displayAnswer: '48 jours',
            explanation: "640 / 10 = 64 = 2⁶ → 6 demi-vies × 8 jours = <strong>48 jours</strong>."
          }
        ];
      }
    };

// === V8 : PARCOURS STRUCTURÉ PAR GRANDES NOTIONS (CLASSE & MAISON) ===
window.CHAPTERS_DATA[1].notions = [
  {
    "id": "n1",
    "num": 1,
    "title": "Abondance des éléments chimiques",
    "subtitle": "Univers, Terre, êtres vivants & conversions ppm",
    "problematique": "Pourquoi la composition chimique de l'Univers, de la Terre et des êtres vivants est-elle si différente ?",
    "docBadge": "DOC. COURS · CH.1 — ACTIVITÉ 1",
    "docContent": "<strong>Observation spectroscopique &amp; analyses géochimiques :</strong><br>\n      • <strong>Univers</strong> : ~75 % d'Hydrogène (H) et ~25 % d'Hélium (He) en masse (99 % à eux deux), issus du Big Bang.<br>\n      • <strong>Croûte terrestre</strong> : dominée par l'Oxygène (O, 46 %), le Silicium (Si, 28 %), l'Aluminium (Al, 8 %) et le Fer (Fe, 5 %).<br>\n      • <strong>Êtres vivants</strong> : 96 % de la masse est formée par le quatuor <strong>C, H, O, N</strong> (Carbone, Hydrogène, Oxygène, Azote).<br>\n      • <em>Repère d'unité</em> : 1 % = 10 000 ppm (parties par million).",
    "retenir": "Les 118 éléments chimiques (94 naturels + 24 artificiels) ne sont pas répartis uniformément : H et He dominent l'Univers ; O, Si, Al, Fe dominent la Terre ; C, H, O, N constituent l'essentiel du vivant.",
    "decouverte": [
      {
        "skillId": "C1_DEC_N1_1",
        "skillLabel": "Découverte : Abondance dans l'Univers",
        "prompt": "D'après le document, quels deux éléments représentent près de 99 % de la masse de matière ordinaire dans l'Univers ?",
        "type": "mcq",
        "choices": [
          "Hydrogène (H) et Hélium (He)",
          "Oxygène (O) et Silicium (Si)",
          "Carbone (C) et Azote (N)",
          "Fer (Fe) et Nickel (Ni)"
        ],
        "answer": 0,
        "explanation": "L'Univers est composé d'environ 75 % d'hydrogène et 25 % d'hélium en masse, formés lors de la nucléosynthèse primordiale."
      },
      {
        "skillId": "C1_DEC_N1_2",
        "skillLabel": "Découverte : Comparer Terre et vivant",
        "prompt": "Quel élément chimique est très abondant dans la croûte terrestre (28 %) mais quasi absent des molécules organiques du vivant (CHON) ?",
        "type": "mcq",
        "choices": [
          "Le Silicium (Si)",
          "Le Carbone (C)",
          "L'Hydrogène (H)",
          "L'Oxygène (O)"
        ],
        "answer": 0,
        "explanation": "Le Silicium (Si) est le pilier des roches silicatées terrestres, tandis que la chimie du vivant repose sur le squelette carboné (C, H, O, N)."
      },
      {
        "skillId": "C1_DEC_N1_3",
        "skillLabel": "Découverte : Convertir des ppm en %",
        "prompt": "Sachant que 1 % = 10 000 ppm, une abondance de <strong>50 000 ppm</strong> correspond à quel pourcentage (%) ?",
        "type": "number",
        "unit": "%",
        "answer": 5,
        "displayAnswer": "5 %",
        "explanation": "50 000 / 10 000 = <strong>5 %</strong>."
      }
    ],
    "app_skills": [
      "C1_ABOND_UNIV",
      "C1_ABOND_VIVANT",
      "C1_PPM"
    ]
  },
  {
    "id": "n2",
    "num": 2,
    "title": "Nucléosynthèse stellaire, fusion & fission",
    "subtitle": "Étoiles, supernovae & lois de conservation de Soddy",
    "problematique": "Comment les étoiles fabriquent-elles les éléments chimiques lourds qui nous constituent ?",
    "docBadge": "DOC. COURS · CH.1 — ACTIVITÉ 2",
    "docContent": "<strong>Au cœur des étoiles (T &gt; 10⁷ K) :</strong><br>\n      • <strong>Fusion nucléaire</strong> : deux noyaux légers s'assemblent en un noyau plus lourd (ex : ²₁H + ³₁H → ⁴₂He + ¹₀n) en libérant une énorme énergie.<br>\n      • <strong>Limite du Fer (Z = 26)</strong> : le noyau de fer est le plus stable. Les éléments plus lourds (or, uranium…) naissent lors d'explosions d'étoiles massives (<strong>supernovae</strong>).<br>\n      • <strong>Fission nucléaire</strong> : un noyau lourd (ex : ²³⁵U) se casse en deux noyaux plus légers sous l'impact d'un neutron.<br>\n      • <strong>Lois de Soddy</strong> : lors de toute réaction nucléaire, le nombre total de nucléons <strong>A</strong> et la charge électrique <strong>Z</strong> sont conservés.",
    "retenir": "La fusion stellaire fabrique les éléments de l'hélium jusqu'au fer (Z = 26) ; les éléments plus lourds se forment dans les supernovae. Toute réaction nucléaire conserve ΣA (nucléons) et ΣZ (protons).",
    "decouverte": [
      {
        "skillId": "C1_DEC_N2_1",
        "skillLabel": "Découverte : Distinguer fusion et fission",
        "prompt": "Au cœur du Soleil, des noyaux d'hydrogène s'assemblent pour former de l'hélium. De quel type de réaction nucléaire s'agit-il ?",
        "type": "mcq",
        "choices": [
          "Une fusion nucléaire",
          "Une fission nucléaire",
          "Une réaction chimique de combustion",
          "Une ionisation"
        ],
        "answer": 0,
        "explanation": "L'assemblage de deux noyaux légers en un noyau plus lourd est une fusion nucléaire."
      },
      {
        "skillId": "C1_DEC_N2_2",
        "skillLabel": "Découverte : Origine des éléments lourds",
        "prompt": "Pourquoi les éléments plus lourds que le Fer (comme l'or ou l'uranium) ne se forment-ils pas lors de la vie calme d'une étoile ?",
        "type": "mcq",
        "choices": [
          "Parce que le Fer est le noyau le plus stable : fusionner au-delà nécessite l'énergie extrême d'une supernova",
          "Parce qu'il n'y a pas de protons dans les étoiles massives",
          "Parce que ces éléments existaient déjà tous au moment du Big Bang",
          "Parce que la gravité empêche les atomes lourds d'exister"
        ],
        "answer": 0,
        "explanation": "Au-delà du Fer (Z=26), la fusion consomme de l'énergie au lieu d'en libérer : seule une supernova ou fusion d'étoiles à neutrons peut les synthétiser."
      },
      {
        "skillId": "C1_DEC_N2_3",
        "skillLabel": "Découverte : Appliquer la loi de Soddy",
        "prompt": "Dans l'équation ²₁H + ³₁H → ⁴₂He + ᴬ₀n, quelle est la valeur du nombre de nucléons <strong>A</strong> du neutron libéré ?",
        "type": "number",
        "unit": "nucléon",
        "answer": 1,
        "displayAnswer": "1",
        "explanation": "Conservation de A : 2 + 3 = 4 + A, donc A = 5 − 4 = <strong>1</strong>."
      }
    ],
    "app_skills": [
      "C1_FUSION_FISSION",
      "C1_FER_STABLE",
      "C1_CONSERV_NUC"
    ]
  },
  {
    "id": "n3",
    "num": 3,
    "title": "Radioactivité, demi-vie & datation",
    "subtitle": "Décroissance exponentielle, Carbone 14 & médecine",
    "problematique": "Comment utiliser un phénomène aléatoire comme la radioactivité pour dater un vestige archéologique ?",
    "docBadge": "DOC. COURS · CH.1 — ACTIVITÉ 3",
    "docContent": "<strong>Propriétés d'un noyau radioactif :</strong><br>\n      • La désintégration d'un noyau instable est <strong>aléatoire, spontanée et inéluctable</strong> (indépendante de la température ou de la pression).<br>\n      • À l'échelle d'un grand nombre N₀ de noyaux, la population décroît selon une loi prévisible : au bout d'une <strong>demi-vie t₁/₂</strong>, il reste exactement <strong>N₀ / 2</strong> noyaux.<br>\n      • Après <em>n</em> demi-vies : <strong>N = N₀ / 2ⁿ</strong> (ex : après 2 t₁/₂ il reste 1/4 ; après 3 t₁/₂ il reste 1/8).<br>\n      • Pour le <strong>Carbone 14</strong> : t₁/₂ = 5 730 ans (datation de matière organique jusqu'à ~50 000 ans).",
    "retenir": "La désintégration radioactive est aléatoire à l'échelle d'un noyau mais statistiquement prévisible : N(n·t₁/₂) = N₀ / 2ⁿ. Cette horloge naturelle permet la datation (ex : ¹⁴C, t₁/₂ = 5 730 ans).",
    "decouverte": [
      {
        "skillId": "C1_DEC_N3_1",
        "skillLabel": "Découverte : Caractères de la radioactivité",
        "prompt": "Si l'on chauffe un échantillon radioactif à 1 000 °C, comment évolue sa demi-vie t₁/₂ ?",
        "type": "mcq",
        "choices": [
          "Elle reste strictement identique",
          "Elle diminue de moitié",
          "Elle double",
          "La radioactivité s'arrête"
        ],
        "answer": 0,
        "explanation": "La désintégration nucléaire est spontanée et inéluctable : les conditions extérieures (température, pression) n'ont aucun effet sur t₁/₂."
      },
      {
        "skillId": "C1_DEC_N3_2",
        "skillLabel": "Découverte : Fraction restante après 2 demi-vies",
        "prompt": "On dispose de 1 000 noyaux radioactifs. Combien en reste-t-il après <strong>2 demi-vies</strong> ?",
        "type": "number",
        "unit": "noyaux",
        "answer": 250,
        "displayAnswer": "250 noyaux",
        "explanation": "Après 1 demi-vie : 500 noyaux. Après 2 demi-vies : 500 / 2 = <strong>250 noyaux</strong> (soit 1/4 de N₀)."
      },
      {
        "skillId": "C1_DEC_N3_3",
        "skillLabel": "Découverte : Datation au Carbone 14",
        "prompt": "Un os préhistorique ne contient plus que <strong>50 %</strong> de son Carbone 14 initial (t₁/₂ = 5 730 ans). Quel est son âge ?",
        "type": "number",
        "unit": "ans",
        "answer": 5730,
        "displayAnswer": "5 730 ans",
        "explanation": "50 % correspond exactement à 1 demi-vie écoulée, soit <strong>5 730 ans</strong>."
      }
    ],
    "app_skills": [
      "C1_DEMI_VIE",
      "C1_RADIO_PROP",
      "C1_AGE_DEMI_VIE",
      "C1_GRAPH_DECAY",
      "C1_GRAPH_N3",
      "C1_MED_RADIO"
    ]
  }
];
window.CHAPTERS_DATA[1].tacheFinale = window.CHAPTERS_DATA[1].m4;

// === V9 : CLASSE INVERSÉE (CAPSULE VIDÉO + BANQUE QCM UNIQUE) ===
window.CHAPTERS_DATA[1].classeInversee = {
  "title": "Les éléments chimiques — 1re Enseignement scientifique",
  "channel": "Les génies des sciences",
  "duration": "12 min 40",
  "youtubeId": "a0Z4Ye8HnzM",
  "url": "https://www.youtube.com/watch?v=a0Z4Ye8HnzM",
  "objectif": "Comprendre l'origine des éléments chimiques (Big Bang, étoiles, supernovae), les isotopes, la fusion/fission et la datation par demi-vie.",
  "pool": [
    {
      "skillId": "C1_VID_1",
      "skillLabel": "Vidéo Ch.1 · Isotopes",
      "prompt": "Qu'est-ce qui caractérise deux isotopes d'un même élément chimique ?",
      "type": "mcq",
      "choices": [
        "L'un est un métal et l'autre un gaz",
        "Même numéro atomique Z (protons), mais nombre de masse A (neutrons) différent",
        "Même nombre de neutrons mais Z différent",
        "Même masse exacte mais charge différente"
      ],
      "answer": 1,
      "explanation": "Deux isotopes (ex : ¹²C et ¹⁴C) ont le même nombre de protons Z mais un nombre différent de neutrons."
    },
    {
      "skillId": "C1_VID_2",
      "skillLabel": "Vidéo Ch.1 · Abondance cosmique",
      "prompt": "Quels deux éléments chimiques dominent largement la matière ordinaire de l'Univers ?",
      "type": "mcq",
      "choices": [
        "L'uranium (U) et le plomb (Pb)",
        "Le carbone (C) et l'oxygène (O)",
        "L'hydrogène (H) et l'hélium (He)",
        "Le fer (Fe) et le silicium (Si)"
      ],
      "answer": 2,
      "explanation": "H (~75 %) et He (~25 %) représentent ~99 % de la masse de matière de l'Univers."
    },
    {
      "skillId": "C1_VID_3",
      "skillLabel": "Vidéo Ch.1 · Nucléosynthèse stellaire",
      "prompt": "Où se forment les éléments chimiques légers comme le carbone ou l'oxygène jusqu'au fer (Z = 26) ?",
      "type": "mcq",
      "choices": [
        "Lors de la photosynthèse",
        "Uniquement sur Terre dans les volcans",
        "Dans les centrales nucléaires",
        "Au cœur des étoiles par réactions de fusion nucléaire"
      ],
      "answer": 3,
      "explanation": "La fusion stellaire fabrique les éléments de l'hélium jusqu'au fer au cœur des étoiles."
    },
    {
      "skillId": "C1_VID_4",
      "skillLabel": "Vidéo Ch.1 · Supernovae",
      "prompt": "Lors de quel événement cosmique se forment les éléments plus lourds que le fer (or, uranium…) ?",
      "type": "mcq",
      "choices": [
        "Lors de l'explosion d'étoiles massives (supernovae)",
        "Dans les océans terrestres",
        "Au tout début du Big Bang",
        "Par évaporation des comètes"
      ],
      "answer": 0,
      "explanation": "La fusion s'arrête au fer (noyau le plus stable) : seuls les événements cataclysmiques comme les supernovae forment les noyaux plus lourds."
    },
    {
      "skillId": "C1_VID_5",
      "skillLabel": "Vidéo Ch.1 · Fusion vs Fission",
      "prompt": "Quelle est la différence fondamentale entre fusion nucléaire et fission nucléaire ?",
      "type": "mcq",
      "choices": [
        "Elles désignent exactement le même phénomène",
        "La fusion assemble deux noyaux légers ; la fission casse un noyau lourd en deux noyaux plus légers",
        "La fission a lieu dans le Soleil et la fusion dans les centrales actuelles",
        "La fusion ne conserve pas les protons"
      ],
      "answer": 1,
      "explanation": "Fusion = assemblage de noyaux légers (étoiles) ; Fission = cassure d'un noyau lourd par un neutron (centrales)."
    },
    {
      "skillId": "C1_VID_6",
      "skillLabel": "Vidéo Ch.1 · Demi-vie radioactive",
      "prompt": "Que représente la demi-vie t₁/₂ d'un isotope radioactif ?",
      "type": "mcq",
      "choices": [
        "La durée totale avant que tous les noyaux disparaissent",
        "Le temps nécessaire pour chauffer un noyau",
        "La durée au bout de laquelle la moitié des noyaux radioactifs initiaux se sont désintégrés",
        "La moitié de l'âge d'une étoile"
      ],
      "answer": 2,
      "explanation": "Après une durée t₁/₂, il reste N₀/2 noyaux radioactifs (puis N₀/4 après 2 t₁/₂, etc.)."
    },
    {
      "skillId": "C1_VID_7",
      "skillLabel": "Vidéo Ch.1 · Datation au Carbone 14",
      "prompt": "Pourquoi la quantité de Carbone 14 d'un organisme diminue-t-elle uniquement après sa mort ?",
      "type": "mcq",
      "choices": [
        "Parce que le ¹⁴C s'évapore dans l'air",
        "Parce que le ¹⁴C n'est pas radioactif chez un être vivant",
        "Parce que l'organisme fabrique du ¹⁴C après sa mort",
        "Parce qu'il cesse d'échanger du carbone avec l'atmosphère alors que le ¹⁴C continue de se désintégrer"
      ],
      "answer": 3,
      "explanation": "Tant qu'il vit, l'organisme renouvelle son ¹⁴C ; à sa mort, le stock n'est plus renouvelé et décroît avec t₁/₂ = 5 730 ans."
    },
    {
      "skillId": "C1_VID_8",
      "skillLabel": "Vidéo Ch.1 · Lois de conservation",
      "prompt": "Lors d'une réaction nucléaire équilibrée (lois de Soddy), quelles grandeurs se conservent de part et d'autre de la flèche ?",
      "type": "mcq",
      "choices": [
        "Le nombre total de nucléons A et la charge électrique totale Z",
        "La masse exacte des noyaux uniquement",
        "La température du milieu",
        "Le nombre de molécules chimiques"
      ],
      "answer": 0,
      "explanation": "Les lois de Soddy imposent la conservation de ΣA (nucléons) et ΣZ (charge)."
    }
  ]
};

// === V10 : COMPLÉMENTS APPROFONDISSEMENT CIBLÉS PAR NOTION (ZÉRO HORS-SUJET) ===
window.CHAPTERS_DATA[1].m2.push(
  () => ({
    skillId: 'C1_ABOND_CROUTE', skillLabel: 'Abondance croûte terrestre vs Univers',
    prompt: "L'oxygène représente 46 % de la masse de la croûte terrestre, contre moins de 1 % dans l'Univers. Quelle valeur en <strong>ppm</strong> correspond à 46 % ?",
    type: 'number', unit: 'ppm', answer: 460000, displayAnswer: '460 000 ppm',
    hints: ["1 % correspond à 10 000 ppm.", "Multipliez 46 par 10 000."],
    diagnose(raw) { if (SciFmt.matchNum(raw, 46000, 0.02)) return "Attention : 1 % = 10 000 ppm (et non 1 000 ppm)."; return null; },
    explanation: "46 % × 10 000 = <strong>460 000 ppm</strong>."
  }),
  () => ({
    skillId: 'C1_SODDY_ALPHA', skillLabel: 'Lois de conservation de Soddy (α)',
    prompt: "Lors de la désintégration alpha <span class=\"math-inline\">²²⁶₈₈Ra → ᴬ₈₆Rn + ⁴₂He</span>, quel est le nombre de nucléons <strong>A</strong> du noyau de Radon (Rn) formé ?",
    type: 'number', unit: 'nucléons', answer: 222, displayAnswer: '222',
    hints: ["Appliquez la conservation du nombre de nucléons A : 226 = A + 4.", "Calculez 226 − 4."],
    diagnose(raw) { if (SciFmt.matchNum(raw, 230, 0.01)) return "Vous avez additionné au lieu de soustraire : A = 226 − 4."; return null; },
    explanation: "Conservation de A : 226 = A + 4 ⇒ A = <strong>222</strong>."
  })
);
window.CHAPTERS_DATA[1].notions[0].app_skills.push('C1_ABOND_CROUTE');
window.CHAPTERS_DATA[1].notions[1].app_skills.push('C1_SODDY_ALPHA', 'ch1_iter');
// === V12 : JUSTIFICATION COURTE (CH.1 — 13/13 CHAPITRES ÉQUIPÉS) ===
window.CHAPTERS_DATA[1].m2.push(
  () => ({
    skillId: 'C1_RADIO_JUSTIFY', skillLabel: 'Justification · Principe de la datation au ¹⁴C',
    prompt: "Expliquez en 1 à 2 phrases pourquoi on peut déterminer l'âge d'un fossile organique grâce au Carbone 14 (t₁/₂ = 5 730 ans).",
    type: 'justify',
    minGroups: 2,
    keywordGroups: [
      { label: 'arrêt des échanges à la mort', terms: ['mort', 'cesse', 'renouvel', 'echange', 'atmosphere'] },
      { label: 'décroissance radioactive / demi-vie', terms: ['desintegr', 'decroi', 'demi-vie', 'radioact', '5730', '5 730'] }
    ],
    modelAnswer: "À la mort de l'organisme, les échanges de carbone avec l'atmosphère cessent : le stock de ¹⁴C n'est plus renouvelé et décroît par désintégration radioactive selon sa demi-vie connue (5 730 ans).",
    hints: ["Que se passe-t-il pour le stock de ¹⁴C au moment de la mort de l'être vivant, et comment évolue-t-il ensuite ?"],
    explanation: "Tant qu'il vit, un organisme maintient sa proportion de ¹⁴C. À sa <strong>mort</strong>, les échanges s'arrêtent et le ¹⁴C <strong>décroît</strong> par radioactivité (t₁/₂ = 5 730 ans), ce qui sert de chronomètre."
  })
);
window.CHAPTERS_DATA[1].notions[2].app_skills.push('C1_RADIO_JUSTIFY');
