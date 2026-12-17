/* ============================================================================
   ODYSSÉE HORIZON — EXPÉDITION SPATIALE 1re (Enseignement Scientifique)
   Chapitre 03 — Fichier modulaire autonome (Lelivrescolaire.fr 1re 2023)
   Contient : Fiche cours, 3 Grandes Notions (Découverte + Approfondissement),
              Tâche Finale complexe & Défi du Labo.
   ============================================================================ */
window.CHAPTERS_DATA = window.CHAPTERS_DATA || {};

CHAPTERS_DATA[3] = {
      missionTitle: "Enquête Microscopique : Identifier un agent pathogène et sa membrane",
      labTitle: "Défi du Labo : Choisir l'instrument et calculer le grossissement réel",
      methodSheet: `
        <h4 style="color:#4F46E5;margin:0 0 6px;">1. La théorie cellulaire</h4>
        <p>Élaborée au XIXe siècle (Schleiden, Schwann, Virchow) grâce aux progrès de la microscopie (Hooke 1665, Leeuwenhoek) : <strong>tout être vivant est constitué d'une ou plusieurs cellules</strong>, unité structurale et fonctionnelle du vivant, et <strong>toute cellule provient d'une autre cellule</strong>.</p>
        <h4 style="color:#4F46E5;margin:12px 0 6px;">2. Échelles et microscopies</h4>
        <ul>
          <li><span class="math-inline">1 mm = 10⁻³ m</span> · <span class="math-inline">1 µm = 10⁻⁶ m</span> · <span class="math-inline">1 nm = 10⁻⁹ m</span>.</li>
          <li><strong>Microscope optique</strong> : résolution ~0,2 µm (cellules, bactéries, noyau).</li>
          <li><strong>Microscope électronique (MET/MEB)</strong> : résolution ~1 nm (membrane plasmique ~7 nm, virus, organites).</li>
        </ul>
        <h4 style="color:#4F46E5;margin:12px 0 6px;">3. La membrane plasmique</h4>
        <p>Formée d'une <strong>bicouche de phospholipides</strong> (têtes hydrophiles vers l'eau, queues hydrophobes face à face au centre) et de protéines membranaires. Elle délimite un milieu intracellulaire et régule les échanges.</p>`,
      m1: [
        () => ({
          skillId: 'C3_THEORIE', skillLabel: 'Principes de la théorie cellulaire',
          prompt: "Quel énoncé fait partie des fondements de la <strong>théorie cellulaire</strong> ?",
          type: 'mcq', choices: [
            "Toute cellule provient d'une cellule préexistante par division",
            "Les cellules peuvent apparaître spontanément à partir de matière inerte",
            "Seuls les animaux possèdent des cellules",
            "Les virus sont des cellules complètes"
          ], answer: 0, explanation: "Virchow (1855) formule « Omnis cellula e cellula » : toute cellule provient d'une autre cellule."
        }),
        () => {
          const um = SciFmt.pick([5, 12, 25, 40]);
          return {
            skillId: 'C3_CONV_UM', skillLabel: 'Conversion µm → nm',
            prompt: `Une cellule mesure <span class="math-inline">${um} µm</span>. Combien mesure-t-elle en <strong>nanomètres (nm)</strong> ?`,
            type: 'number', unit: 'nm', answer: um * 1000, displayAnswer: `${um * 1000} nm`,
            explanation: `1 µm = 1 000 nm, donc ${um} µm = <strong>${um * 1000} nm</strong>.`
          };
        },
        () => ({
          skillId: 'C3_MEMBRANE', skillLabel: 'Structure de la membrane plasmique',
          prompt: "Comment sont orientés les phospholipides dans la membrane plasmique ?",
          type: 'mcq', choices: [
            "En bicouche : têtes hydrophiles vers les milieux aqueux, queues hydrophobes au centre",
            "En monocouche avec les queues hydrophobes vers l'eau",
            "En réseau cristallin cubique rigide",
            "De manière totalement aléatoire"
          ], answer: 0, explanation: "Les phospholipides sont amphiphiles : leurs queues hydrophobes fuient l'eau et se font face à l'intérieur de la bicouche."
        }),
        () => ({
          skillId: 'C3_MICRO_ELEC', skillLabel: 'Choix du microscope',
          prompt: "La membrane plasmique a une épaisseur d'environ <strong>7 nm</strong>. Quel instrument permet de l'observer ?",
          type: 'mcq', choices: ["Un microscope électronique (MET)", "Un microscope optique classique", "Une loupe binoculaire", "L'œil nu"],
          answer: 0, explanation: "La limite de résolution du microscope optique (~200 nm) est bien trop grande pour voir 7 nm : il faut un microscope électronique."
        }),
        () => ({
          skillId: 'C3_RAPPORT_SV', skillLabel: 'Surface et volume cellulaire',
          prompt: "Pourquoi la plupart des cellules ont-elles une taille microscopique (quelques dizaines de µm) ?",
          type: 'mcq', choices: [
            "Pour conserver un rapport Surface/Volume suffisant pour assurer les échanges membranaires",
            "Parce que le microscope optique ne peut voir que des petits objets",
            "Parce que l'ADN ne peut pas tenir dans une grande cellule",
            "Pour éviter la gravité"
          ], answer: 0, explanation: "Quand le rayon augmente, le volume croît plus vite (R³) que la surface (R²), ce qui limiterait les échanges."
        })
      ],
      m2: [
        () => {
          const imgMm = SciFmt.pick([40, 50, 60]);
          const realUm = SciFmt.pick([20, 25, 10]);
          const G = Math.round((imgMm * 1000) / realUm);
          return {
            skillId: 'C3_GROSSISSEMENT', skillLabel: 'Calculer un grandissement',
            prompt: `Sur une photographie, une cellule de taille réelle <span class="math-inline">${realUm} µm</span> mesure <span class="math-inline">${imgMm} mm</span>. Quel est le <strong>grandissement</strong> (sans unité) ?`,
            type: 'number', unit: '×', answer: G, displayAnswer: `× ${G}`,
            hints: ["Convertissez d'abord les deux longueurs dans la même unité : 1 mm = 1 000 µm.", `Calculez (${imgMm} × 1 000) / ${realUm}.`],
            diagnose(raw) {
              if (SciFmt.matchNum(raw, imgMm / realUm, 0.05)) return "Attention aux unités ! Il faut convertir les mm en µm (× 1 000) avant de diviser.";
              return null;
            },
            explanation: `${imgMm} mm = ${imgMm*1000} µm. Grandissement = ${imgMm*1000} / ${realUm} = <strong>× ${G}</strong>.`
          };
        },
        () => ({
          skillId: 'C3_GORTER', skillLabel: 'Expérience historique de Gorter et Grendel (1925)',
          prompt: "Gorter et Grendel ont extrait les lipides de globules rouges et mesuré que la surface couverte en monocouche était le <strong>double</strong> de la surface totale des cellules. Qu'en ont-ils déduit ?",
          type: 'mcq', choices: [
            "La membrane plasmique est constituée d'une bicouche lipidique",
            "Les globules rouges possèdent deux noyaux",
            "La membrane ne contient aucune protéine",
            "Les lipides se multiplient au contact de l'eau"
          ], answer: 0,
          hints: ["Si une monocouche couvre 2 fois la surface de la cellule, comment sont empilés les lipides sur la cellule ?"],
          explanation: "Un rapport surface monocouche / surface cellulaire ≈ 2 prouve l'organisation en bicouche lipidique."
        })
      ],
      m3: [
        () => ({
          skillId: 'C3_SVG_SCALE', skillLabel: 'Lire une échelle logarithmique du vivant',
          prompt: "D'après l'échelle ci-dessous, combien de fois une <strong>cellule végétale (100 µm)</strong> est-elle plus grande qu'un <strong>virus (100 nm)</strong> ?",
          svgHtml: SciSVG.cellScale(),
          type: 'number', unit: 'fois', answer: 1000, displayAnswer: '1 000 fois',
          explanation: "100 µm = 100 000 nm. Rapport : 100 000 / 100 = <strong>1 000 fois</strong>."
        }),
        () => ({
          skillId: 'C3_SVG_INST', skillLabel: 'Associer objet biologique et microscope',
          prompt: "D'après le schéma d'échelle, quel objet est visible au microscope électronique mais <strong>invisible</strong> au microscope optique ?",
          svgHtml: SciSVG.cellScale(),
          type: 'mcq', choices: ["Un virus de 100 nm", "Une cellule animale de 20 µm", "Une cellule végétale de 100 µm", "Une bactérie de 2 µm"],
          answer: 0, explanation: "Un virus de 100 nm (0,1 µm) est sous la limite de résolution du microscope optique (~0,2 µm)."
        })
      ],
      m4() {
        return [
          {
            dossier: "<strong>Enquête Microscopique (1/4) :</strong> Un laboratoire étudie un échantillon contenant des levures (6 µm) et des particules de 80 nm.",
            skillId: 'C3_M4_1', skillLabel: 'Convertir en µm',
            prompt: "Convertissez <strong>80 nm</strong> en micromètres (µm).",
            type: 'number', unit: 'µm', answer: 0.08, displayAnswer: '0,08 µm',
            hints: ["1 µm = 1 000 nm, donc divisez 80 par 1 000."], explanation: "80 / 1 000 = <strong>0,08 µm</strong>."
          },
          {
            dossier: "<strong>Enquête Microscopique (2/4) :</strong> Le biologiste dispose d'un microscope optique (résolution 0,2 µm) et d'un MET (résolution 0,001 µm).",
            skillId: 'C3_M4_2', skillLabel: 'Sélectionner l\'instrument',
            prompt: "Peut-il observer les particules de 0,08 µm au microscope optique ?",
            type: 'mcq', choices: ["Non, car 0,08 µm < 0,2 µm (il faut le microscope électronique)", "Oui, largement", "Uniquement avec un colorant vert"],
            answer: 0, hints: ["Comparez 0,08 µm à la limite de résolution 0,2 µm."],
            explanation: "Un objet plus petit que la limite de résolution (0,2 µm) ne peut pas être résolu au microscope optique."
          },
          {
            dossier: "<strong>Enquête Microscopique (3/4) :</strong> Au MET, la membrane de la levure mesure 7,5 nm d'épaisseur et apparaît sous forme de deux feuillets sombres séparés par un feuillet clair.",
            skillId: 'C3_M4_3', skillLabel: 'Interpréter l\'image MET',
            prompt: "Quelle structure moléculaire explique cet aspect en deux feuillets ?",
            type: 'mcq', choices: ["La bicouche de phospholipides", "Un empilement de cristaux de quartz", "Une paroi en fer pur", "Une simple couche d'eau"],
            answer: 0, hints: ["Rappelez-vous la structure membranaire vue en cours."],
            explanation: "Les deux feuillets sombres correspondent aux têtes polaires hydrophiles de la bicouche phospholipidique."
          },
          {
            dossier: "<strong>Enquête Microscopique (4/4) :</strong> Sur le cliché MET, une particule de 80 nm mesure 4 cm (40 mm).",
            skillId: 'C3_M4_4', skillLabel: 'Calculer le grandissement MET',
            prompt: "Quel est le grandissement de ce cliché électronique ?",
            type: 'number', unit: '×', answer: 500000, displayAnswer: '500 000',
            hints: ["40 mm = 40 000 000 nm.", "Divisez 40 000 000 par 80."],
            explanation: "40 mm = 40 × 10⁶ nm. Grandissement = 40 000 000 / 80 = <strong>500 000</strong>."
          }
        ];
      },
      m5() {
        return [
          {
            dossier: "<strong>Défi du Labo (1/2) :</strong> Une cellule sphérique double de rayon (de R à 2R). Son volume est multiplié par 2³ = 8 et sa surface par 2² = 4.",
            skillId: 'C3_LAB_1', skillLabel: 'Rapport Surface/Volume',
            prompt: "Par combien le rapport Surface/Volume (S/V) est-il multiplié quand le rayon double ?",
            type: 'number', unit: '', answer: 0.5, displayAnswer: '0,5 (divisé par 2)',
            explanation: "(4S)/(8V) = 0,5 × (S/V). Le rapport S/V est divisé par 2 !"
          },
          {
            dossier: "<strong>Défi du Labo (2/2) :</strong> Quelle stratégie les cellules intestinales utilisent-elles pour augmenter leur surface d'échange sans devenir gigantesques ?",
            skillId: 'C3_LAB_2', skillLabel: 'Adaptation membranaire',
            prompt: "Comment maximisent-elles leur surface membranaire ?",
            type: 'mcq', choices: ["Grâce à des replis microscopiques (microvillosités)", "En supprimant leur membrane plasmique", "En devenant parfaitement sphériques et lisses"],
            answer: 0, explanation: "Les microvillosités multiplient considérablement la surface d'absorption pour un même volume cellulaire."
          }
        ];
      }
    };

// === V8 : PARCOURS STRUCTURÉ PAR GRANDES NOTIONS (CLASSE & MAISON) ===
window.CHAPTERS_DATA[3].notions = [
  {
    "id": "n1",
    "num": 1,
    "title": "Théorie cellulaire & histoire de la microscopie",
    "subtitle": "Hooke, Schleiden, Schwann, Virchow · MO vs ME",
    "problematique": "Comment les progrès techniques du microscope ont-ils permis d'établir l'unité cellulaire du monde vivant ?",
    "docBadge": "DOC. COURS · CH.3 — ACTIVITÉ 1",
    "docContent": "<strong>Jalons historiques &amp; instruments :</strong><br>\n      • <strong>1665 (R. Hooke)</strong> : observe des « logettes » (cellules) dans du liège au microscope optique.<br>\n      • <strong>1838–1855 (Schleiden, Schwann, Virchow)</strong> : fondent la <strong>théorie cellulaire</strong> : (1) tout être vivant est constitué de cellules, (2) la cellule est l'unité structurale et fonctionnelle du vivant, (3) toute cellule provient d'une cellule préexistante.<br>\n      • <strong>Microscope Optique (MO)</strong> : lumière visible, résolution ~0,2 µm (cellules, noyaux, bactéries).<br>\n      • <strong>Microscope Électronique (ME)</strong> : faisceau d'électrons, résolution ~0,2 nm (virus, membranes, organites ultra-fins).",
    "retenir": "La théorie cellulaire (XIXe siècle) énonce que tout être vivant est composé de cellules et que toute cellule provient d'une cellule préexistante. Le microscope électronique (électrons) offre une résolution 1 000 fois supérieure au microscope optique (lumière).",
    "decouverte": [
      {
        "skillId": "C3_DEC_N1_1",
        "skillLabel": "Découverte : Principes de la théorie cellulaire",
        "prompt": "Quel énoncé complète la théorie cellulaire grâce aux travaux de Rudolf Virchow (1855) ?",
        "type": "mcq",
        "choices": [
          "Toute cellule provient d'une cellule préexistante (pas de génération spontanée)",
          "Seuls les végétaux possèdent des cellules",
          "Les cellules apparaissent spontanément dans l'eau",
          "Les virus sont des cellules complètes"
        ],
        "answer": 0,
        "explanation": "Virchow formule « Omnis cellula e cellula » : toute cellule naît de la division d'une cellule préexistante."
      },
      {
        "skillId": "C3_DEC_N1_2",
        "skillLabel": "Découverte : Choisir le bon microscope",
        "prompt": "Pour observer la double couche d'une membrane plasmique (épaisseur ~7 nm) ou un virus de 80 nm, quel instrument est indispensable ?",
        "type": "mcq",
        "choices": [
          "Un microscope électronique (ME)",
          "Un microscope optique classique (MO)",
          "Une loupe binoculaire",
          "L'œil nu"
        ],
        "answer": 0,
        "explanation": "La limite de résolution du microscope optique (~200 nm) est trop grande : seul le microscope électronique permet de descendre à l'échelle du nanomètre."
      },
      {
        "skillId": "C3_DEC_N1_3",
        "skillLabel": "Découverte : Nature du faisceau en ME",
        "prompt": "Qu'utilise un microscope électronique à la place de la lumière visible pour former une image ?",
        "type": "mcq",
        "choices": [
          "Un faisceau d'électrons",
          "Des ultrasons",
          "Des ondes radio",
          "Un faisceau de protons"
        ],
        "answer": 0,
        "explanation": "Un microscope électronique utilise un faisceau d'électrons dont la très courte longueur d'onde améliore fortement la résolution."
      }
    ],
    "app_skills": [
      "C3_THEORIE",
      "C3_MICRO_ELEC",
      "C3_SVG_INST"
    ]
  },
  {
    "id": "n2",
    "num": 2,
    "title": "Échelles du vivant, grossissement & rapport S/V",
    "subtitle": "Conversions µm / nm, échelle d'image & échanges cellulaires",
    "problematique": "Comment mesurer la taille réelle d'une cellule sur une photographie et expliquer pourquoi les cellules restent microscopiques ?",
    "docBadge": "DOC. COURS · CH.3 — ACTIVITÉ 2",
    "docContent": "<strong>Ordres de grandeur &amp; géométrie cellulaire :</strong><br>\n      • <strong>Conversions</strong> : 1 mm = 1 000 µm = 10⁻³ m · 1 µm = 1 000 nm = 10⁻⁶ m.<br>\n      • <strong>Grossissement G</strong> : <strong>G = Taille sur l'image / Taille réelle</strong> (dans la même unité !).<br>\n      • <strong>Rapport Surface / Volume (S/V)</strong> : pour un cube de côté <em>c</em>, S = 6c² et V = c³, donc <strong>S/V = 6 / c</strong>. Plus une cellule est petite, plus son rapport S/V est grand, ce qui facilite les échanges nutritifs à travers sa membrane.",
    "retenir": "1 mm = 1 000 µm et 1 µm = 1 000 nm. Le grossissement vaut G = L_image / L_réelle. La petite taille des cellules maximise le rapport Surface/Volume (S/V), indispensable à l'efficacité des échanges membranaires.",
    "decouverte": [
      {
        "skillId": "C3_DEC_N2_1",
        "skillLabel": "Découverte : Convertir µm en nm",
        "prompt": "Une bactérie mesure 2 µm de long. Quelle est sa taille en <strong>nanomètres (nm)</strong> ?",
        "type": "number",
        "unit": "nm",
        "answer": 2000,
        "displayAnswer": "2 000 nm",
        "explanation": "1 µm = 1 000 nm, donc 2 µm = <strong>2 000 nm</strong>."
      },
      {
        "skillId": "C3_DEC_N2_2",
        "skillLabel": "Découverte : Calculer une taille réelle",
        "prompt": "Sur une photo au grossissement G = ×1 000, une cellule mesure 30 mm (30 000 µm). Quelle est sa taille réelle en <strong>µm</strong> ?",
        "type": "number",
        "unit": "µm",
        "answer": 30,
        "displayAnswer": "30 µm",
        "explanation": "Taille réelle = 30 000 µm / 1 000 = <strong>30 µm</strong>."
      },
      {
        "skillId": "C3_DEC_N2_3",
        "skillLabel": "Découverte : Intérêt d'une petite taille",
        "prompt": "Quand le rayon d'une cellule augmente, comment évolue son rapport Surface / Volume (S/V) ?",
        "type": "mcq",
        "choices": [
          "Il diminue, ce qui rend les échanges proportionnellement moins efficaces",
          "Il augmente fortement",
          "Il reste constant",
          "Il devient nul"
        ],
        "answer": 0,
        "explanation": "Comme S/V = 6/c (ou 3/R), le rapport S/V diminue quand la taille augmente, limitant la taille maximale d'une cellule."
      }
    ],
    "app_skills": [
      "C3_CONV_UM",
      "C3_RAPPORT_SV",
      "C3_GROSSISSEMENT",
      "C3_SVG_SCALE"
    ]
  },
  {
    "id": "n3",
    "num": 3,
    "title": "La membrane plasmique, une bicouche lipidique",
    "subtitle": "Gorter & Grendel, phospholipides amphiphiles & protéines",
    "problematique": "Quelle architecture moléculaire permet à la membrane plasmique de séparer la cellule de son milieu aqueux tout en contrôlant les échanges ?",
    "docBadge": "DOC. COURS · CH.3 — ACTIVITÉ 3",
    "docContent": "<strong>Expérience historique de Gorter &amp; Grendel (1925) :</strong><br>\n      • En étalant en monocouche sur l'eau les lipides extraits de globules rouges, ils mesurent une surface égale au <strong>double (×2)</strong> de la surface totale des cellules ⇒ la membrane est une <strong>bicouche lipidique</strong>.<br>\n      • Les <strong>phospholipides</strong> sont <em>amphiphiles</em> : une tête <strong>hydrophile</strong> (attirée par l'eau) et deux queues <strong>hydrophobes</strong> (qui fuient l'eau et se font face au cœur de la membrane).<br>\n      • Des <strong>protéines membranaires</strong> insérées dans cette bicouche assurent le transport sélectif et la communication.",
    "retenir": "La membrane plasmique est une bicouche de phospholipides amphiphiles (têtes hydrophiles au contact de l'eau, queues hydrophobes au centre) stabilisée et rendue sélective par des protéines membranaires.",
    "decouverte": [
      {
        "skillId": "C3_DEC_N3_1",
        "skillLabel": "Découverte : Conclusion de Gorter & Grendel",
        "prompt": "Dans l'expérience de Gorter et Grendel (1925), la surface occupée par les lipides étalés vaut environ 2 fois la surface des globules rouges. Qu'en ont-ils déduit ?",
        "type": "mcq",
        "choices": [
          "La membrane plasmique est constituée d'une double couche (bicouche) de lipides",
          "La membrane ne contient aucun lipide",
          "La membrane est rigide comme un cristal",
          "Les globules rouges possèdent deux noyaux"
        ],
        "answer": 0,
        "explanation": "Un rapport de surface de 2 prouve que les lipides sont organisés en bicouche autour de la cellule."
      },
      {
        "skillId": "C3_DEC_N3_2",
        "skillLabel": "Découverte : Orientation des phospholipides",
        "prompt": "Dans la bicouche membranaire en milieu aqueux, où se placent les queues hydrophobes des phospholipides ?",
        "type": "mcq",
        "choices": [
          "Face à face à l'intérieur de la bicouche, à l'abri de l'eau",
          "Tournées vers le cytoplasme aqueux",
          "Uniquement à l'extérieur de la cellule",
          "Dans le noyau cellulaire"
        ],
        "answer": 0,
        "explanation": "Les queues hydrophobes fuient l'eau et se regroupent au cœur de la bicouche, tandis que les têtes hydrophiles touchent l'eau interne et externe."
      },
      {
        "skillId": "C3_DEC_N3_3",
        "skillLabel": "Découverte : Rôle des protéines membranaires",
        "prompt": "Quelle molécule insérée dans la bicouche lipidique permet le passage contrôlé d'ions ou de glucose à travers la membrane ?",
        "type": "mcq",
        "choices": [
          "Les protéines membranaires (canaux et transporteurs)",
          "La cellulose",
          "L'ADN nucléaire",
          "La chlorophylle"
        ],
        "answer": 0,
        "explanation": "Les protéines transmembranaires assurent les échanges sélectifs entre le milieu extracellulaire et le cytoplasme."
      }
    ],
    "app_skills": [
      "C3_MEMBRANE",
      "C3_GORTER"
    ]
  }
];
window.CHAPTERS_DATA[3].tacheFinale = window.CHAPTERS_DATA[3].m4;

// === V9 : CLASSE INVERSÉE (CAPSULE VIDÉO + BANQUE QCM UNIQUE) ===
window.CHAPTERS_DATA[3].classeInversee = {
  "title": "Une structure complexe : la cellule (Vidéo Bilan)",
  "channel": "Éditions Lelivrescolaire.fr",
  "duration": "3 min 11",
  "youtubeId": "6jE28mNXICQ",
  "url": "https://www.youtube.com/watch?v=6jE28mNXICQ",
  "objectif": "Retenir les piliers de la théorie cellulaire, l'apport des microscopes optique et électronique et l'architecture de la membrane plasmique.",
  "pool": [
    {
      "skillId": "C3_VID_1",
      "skillLabel": "Vidéo Ch.3 · Théorie cellulaire",
      "prompt": "Quel instrument technique a rendu possible la découverte des cellules au XVIIe siècle ?",
      "type": "mcq",
      "choices": [
        "L'oscilloscope",
        "Le télescope spatial",
        "Le spectromètre de masse",
        "Le microscope optique"
      ],
      "answer": 3,
      "explanation": "Robert Hooke (1665) et Antoni van Leeuwenhoek ont révélé le monde cellulaire grâce aux premiers microscopes optiques."
    },
    {
      "skillId": "C3_VID_2",
      "skillLabel": "Vidéo Ch.3 · Principe fondamental",
      "prompt": "Selon la théorie cellulaire, d'où provient toute nouvelle cellule ?",
      "type": "mcq",
      "choices": [
        "De la division d'une cellule préexistante",
        "De la fusion de deux cristaux",
        "D'une génération spontanée dans l'eau",
        "De l'air atmosphérique"
      ],
      "answer": 0,
      "explanation": "Toute cellule provient d'une cellule préexistante (Virchow, 1855)."
    },
    {
      "skillId": "C3_VID_3",
      "skillLabel": "Vidéo Ch.3 · Microscope électronique",
      "prompt": "Qu'a permis de découvrir l'invention du microscope électronique au XXe siècle ?",
      "type": "mcq",
      "choices": [
        "L'existence des planètes autour du Soleil",
        "L'ultrastructure interne des cellules et la bicouche de la membrane plasmique",
        "La masse de la Terre",
        "La couleur verte des feuilles uniquement"
      ],
      "answer": 1,
      "explanation": "Grâce à sa résolution nanométrique, le microscope électronique a révélé les organites et la bicouche membranaire."
    },
    {
      "skillId": "C3_VID_4",
      "skillLabel": "Vidéo Ch.3 · Composition membranaire",
      "prompt": "Quelles sont les deux grandes familles de molécules qui composent principalement la membrane plasmique ?",
      "type": "mcq",
      "choices": [
        "De l'ADN et du fer",
        "De l'amidon et du quartz",
        "Des lipides (phospholipides) et des protéines",
        "De la cellulose et de l'hélium"
      ],
      "answer": 2,
      "explanation": "La membrane plasmique est une bicouche de phospholipides dans laquelle sont insérées des protéines."
    },
    {
      "skillId": "C3_VID_5",
      "skillLabel": "Vidéo Ch.3 · Caractère amphiphile",
      "prompt": "Pourquoi les phospholipides s'organisent-ils spontanément en bicouche dans l'eau ?",
      "type": "mcq",
      "choices": [
        "Ils sont figés par le froid",
        "Ils sont entièrement solubles dans l'eau",
        "Ils sont aimantés comme du fer",
        "Ils possèdent une tête hydrophile (attirée par l'eau) et des queues hydrophobes (qui fuient l'eau)"
      ],
      "answer": 3,
      "explanation": "Les têtes hydrophiles se tournent vers l'eau (intérieur/extérieur) et les queues hydrophobes se regroupent au centre."
    },
    {
      "skillId": "C3_VID_6",
      "skillLabel": "Vidéo Ch.3 · Rôle de la membrane",
      "prompt": "Quel est le rôle principal de la membrane plasmique pour la cellule ?",
      "type": "mcq",
      "choices": [
        "Délimiter un espace interne stable tout en contrôlant les échanges avec l'extérieur",
        "Produire de la lumière visible",
        "Empêcher toute molécule d'entrer ou sortir",
        "Remplacer le noyau"
      ],
      "answer": 0,
      "explanation": "La membrane isole le cytoplasme tout en assurant des échanges sélectifs grâce aux protéines membranaires."
    },
    {
      "skillId": "C3_VID_7",
      "skillLabel": "Vidéo Ch.3 · Échelles du vivant",
      "prompt": "Quel classement place correctement les structures de la plus petite à la plus grande ?",
      "type": "mcq",
      "choices": [
        "Organite < Atome < Cellule < Molécule",
        "Atome < Molécule < Organite < Cellule < Organisme",
        "Molécule < Atome < Organisme < Cellule",
        "Cellule < Molécule < Atome < Organisme"
      ],
      "answer": 1,
      "explanation": "On passe de l'atome (~0,1 nm) à la molécule (~1 nm), l'organite (~1 µm), la cellule (~10–50 µm) puis l'organisme."
    },
    {
      "skillId": "C3_VID_8",
      "skillLabel": "Vidéo Ch.3 · Unité du vivant",
      "prompt": "Quelle structure est commune à TOUTES les cellules vivantes (bactéries, animaux, végétaux) ?",
      "type": "mcq",
      "choices": [
        "Un noyau entouré d'une enveloppe",
        "Des chloroplastes verts",
        "Une membrane plasmique délimitant un cytoplasme",
        "Une coquille calcaire"
      ],
      "answer": 2,
      "explanation": "Les procaryotes (bactéries) n'ont pas de noyau, mais toutes les cellules possèdent une membrane plasmique et un cytoplasme."
    }
  ]
};
// === V11 : COMPLÉMENTS APPROFONDISSEMENT CIBLÉS (CH.3 — 0 HORS-SUJET) ===
window.CHAPTERS_DATA[3].m2.push(
  () => ({
    skillId: 'C3_THEORIE_POSTULAT', skillLabel: 'Postulats de la théorie cellulaire',
    prompt: "Selon la théorie cellulaire (Schleiden, Schwann, Virchow), quelle affirmation est <strong>exacte</strong> ?",
    type: 'mcq',
    choices: [
      "Tout être vivant est constitué d'une ou plusieurs cellules, et toute cellule provient d'une cellule préexistante",
      "Les cellules peuvent apparaître spontanément à partir de matière inerte",
      "Seuls les animaux possèdent des cellules ; les végétaux sont faits de fibres continues",
      "Une cellule ne peut jamais se diviser pour en former deux autres"
    ],
    answer: 0,
    hints: ["Rappelez-vous les 3 grands principes : unité structurale, unité fonctionnelle, division cellulaire."],
    explanation: "La théorie cellulaire établit que tout être vivant est formé de cellules issues de la division de cellules préexistantes."
  }),
  () => ({
    skillId: 'C3_MEMBRANE_EPAIS', skillLabel: 'Épaisseur de la membrane plasmique',
    prompt: "L'épaisseur d'une membrane plasmique est d'environ <strong>7 nm</strong>. Combien cela représente-t-il en <strong>µm</strong> ?",
    type: 'number', unit: 'µm', answer: 0.007, displayAnswer: '0,007 µm',
    hints: ["1 µm = 1 000 nm.", "Divisez 7 par 1 000."],
    diagnose(raw) { if (SciFmt.matchNum(raw, 7000, 0.05)) return "Attention au sens : le nanomètre est 1 000 fois plus petit que le micromètre."; return null; },
    explanation: "7 nm = 7 / 1 000 µm = <strong>0,007 µm</strong> (invisible au microscope optique, résolution ~0,2 µm)."
  }),
  () => ({
    skillId: 'C3_BICOUCHE_JUSTIFY', skillLabel: 'Justification · Structure de la membrane',
    prompt: "Expliquez en 1 à 2 phrases pourquoi les phospholipides s'organisent spontanément en <strong>bicouche</strong> dans la membrane plasmique.",
    type: 'justify',
    minGroups: 2,
    keywordGroups: [
      { label: 'tête hydrophile / eau', terms: ['hydrophile', 'aime eau', 'vers eau', 'milieu aqueux'] },
      { label: 'queue hydrophobe', terms: ['hydrophobe', 'fuit eau', 'apolaire', 'interieur'] },
      { label: 'bicouche / double couche', terms: ['bicouche', 'double couche', 'deux couches'] }
    ],
    modelAnswer: "Les phospholipides ont une tête hydrophile (tournée vers l'eau) et une queue hydrophobe (qui fuit l'eau), d'où leur organisation en double couche.",
    hints: ["Mentionnez le comportement des deux pôles du phospholipide face à l'eau : hydrophile et hydrophobe."],
    explanation: "Chaque phospholipide est amphiphile : ses têtes <strong>hydrophiles</strong> s'orientent vers les milieux aqueux (extérieur et cytoplasme) tandis que ses queues <strong>hydrophobes</strong> se regroupent au cœur de la <strong>bicouche</strong>."
  })
);
window.CHAPTERS_DATA[3].notions[0].app_skills.push('C3_THEORIE_POSTULAT');
window.CHAPTERS_DATA[3].notions[2].app_skills.push('C3_MEMBRANE_EPAIS', 'C3_BICOUCHE_JUSTIFY');
