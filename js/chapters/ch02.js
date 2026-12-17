/* ============================================================================
   ODYSSÉE HORIZON — EXPÉDITION SPATIALE 1re (Enseignement Scientifique)
   Chapitre 02 — Fichier modulaire autonome (Lelivrescolaire.fr 1re 2023)
   Contient : Fiche cours, 3 Grandes Notions (Découverte + Approfondissement),
              Tâche Finale complexe & Défi du Labo.
   ============================================================================ */
window.CHAPTERS_DATA = window.CHAPTERS_DATA || {};

CHAPTERS_DATA[2] = {
      missionTitle: "Expertise Minéralogique : Identifier un métal précieux par sa maille CFC",
      labTitle: "Défi du Labo : Déterminer la nature d'un cristal inconnu par sa masse volumique",
      methodSheet: `
        <h4 style="color:#4F46E5;margin:0 0 6px;">1. Solide cristallin vs solide amorphe</h4>
        <p>Un <strong>cristal</strong> présente un empilement périodique et ordonné d'entités (ex : sel NaCl, quartz). Un <strong>solide amorphe</strong> (ex : verre, obsidienne) résulte d'un refroidissement rapide : ses entités sont désordonnées.</p>
        <h4 style="color:#4F46E5;margin:12px 0 6px;">2. Mailles cubiques : multiplicité Z &amp; compacité c</h4>
        <ul>
          <li><strong>Cubique Simple (CS)</strong> : 8 sommets × 1/8 ⇒ <span class="math-inline">Z = 1</span>, contact sur l'arête <span class="math-inline">a = 2R</span>, compacité <span class="math-inline">c ≈ 0,52</span> (52 %).</li>
          <li><strong>Cubique à Faces Centrées (CFC)</strong> : 8×1/8 + 6×1/2 ⇒ <span class="math-inline">Z = 4</span>, contact sur la diagonale de face <span class="math-inline">a√2 = 4R</span>, compacité <span class="math-inline">c ≈ 0,74</span> (74 %).</li>
        </ul>
        <h4 style="color:#4F46E5;margin:12px 0 6px;">3. Masse volumique</h4>
        <p><span class="math-inline">ρ = (Z × m_entité) / a³</span> (en kg/m³ ou g/cm³).</p>`,
      m1: [
        () => ({
          skillId: 'C2_Z_CS', skillLabel: 'Multiplicité de la maille CS',
          prompt: "Combien d'atomes appartiennent en propre à une maille <strong>cubique simple (CS)</strong> ?",
          type: 'number', unit: 'atome(s)', answer: 1, displayAnswer: '1',
          explanation: "8 atomes aux sommets, chacun partagé par 8 mailles : Z = 8 × (1/8) = <strong>1 atome</strong>."
        }),
        () => ({
          skillId: 'C2_Z_CFC', skillLabel: 'Multiplicité de la maille CFC',
          prompt: "Combien d'atomes appartiennent en propre à une maille <strong>cubique à faces centrées (CFC)</strong> ?",
          type: 'number', unit: 'atomes', answer: 4, displayAnswer: '4',
          explanation: "8 sommets × (1/8) + 6 faces × (1/2) = 1 + 3 = <strong>4 atomes</strong>."
        }),
        () => ({
          skillId: 'C2_AMORPHE', skillLabel: 'Cristal vs solide amorphe',
          prompt: "Pourquoi l'obsidienne (verre volcanique) est-elle un solide amorphe et non un cristal ?",
          type: 'mcq', choices: [
            "Le magma a refroidi trop brutalement pour que les atomes s'organisent de façon ordonnée",
            "Elle ne contient aucun élément chimique solide",
            "Sa maille est cubique simple",
            "Elle est composée uniquement d'eau"
          ], answer: 0, explanation: "Un refroidissement rapide fige les atomes dans le désordre (structure amorphe)."
        }),
        () => ({
          skillId: 'C2_COMPACITE', skillLabel: 'Compacité des mailles cubiques',
          prompt: "Quelle est la compacité (taux d'occupation du volume) d'une maille <strong>CFC</strong> ?",
          type: 'mcq', choices: ["Environ 74 % (0,74)", "Environ 52 % (0,52)", "100 % (1,00)", "Environ 25 % (0,25)"],
          answer: 0, explanation: "La maille CFC atteint la compacité maximale d'un empilement de sphères identiques : π√2 / 6 ≈ 0,74."
        }),
        () => ({
          skillId: 'C2_BIOMIN', skillLabel: 'Structures cristallines biologiques',
          prompt: "Lequel de ces exemples correspond à un <strong>biominéral</strong> cristallin produit par des êtres vivants ?",
          type: 'mcq', choices: ["La nacre des coquillages (carbonate de calcium)", "Le verre à vitre", "Le pétrole brut", "Le plastique polyéthylène"],
          answer: 0, explanation: "Les coquilles, os, dents (hydroxyapatite) ou calculs rénaux sont des structures cristallines biologiques."
        })
      ],
      m2: [
        () => {
          const R = SciFmt.pick([128, 144, 160]);
          const a = Math.round((4 * R) / Math.SQRT2);
          return {
            skillId: 'C2_ARETE_CFC', skillLabel: 'Calculer l\'arête a en maille CFC',
            prompt: `Un métal cristallise en maille <strong>CFC</strong> avec un rayon atomique <span class="math-inline">R = ${R} pm</span>. Calculez le paramètre de maille <span class="math-inline">a</span> (en pm, arrondi à l'entier).`,
            type: 'number', unit: 'pm', answer: a, displayAnswer: `${a} pm`,
            hints: ["En maille CFC, les atomes sont tangents le long de la diagonale d'une face : a√2 = 4R.", `Calculez a = (4 × ${R}) / √2.`],
            diagnose(raw) {
              if (SciFmt.matchNum(raw, 2 * R, 0.03)) return "Attention : a = 2R est valable pour la maille cubique simple (CS), pas pour la CFC (a = 4R / √2) !";
              return null;
            },
            explanation: `En CFC : a = 4R / √2 = (4 × ${R}) / 1,414 ≈ <strong>${a} pm</strong>.`
          };
        },
        () => {
          const R = SciFmt.pick([150, 168, 180]);
          const a = 2 * R;
          return {
            skillId: 'C2_ARETE_CS', skillLabel: 'Calculer l\'arête a en maille CS',
            prompt: `Le polonium cristallise en maille <strong>cubique simple (CS)</strong> avec <span class="math-inline">R = ${R} pm</span>. Quelle est la longueur d'arête <span class="math-inline">a</span> ?`,
            type: 'number', unit: 'pm', answer: a, displayAnswer: `${a} pm`,
            hints: ["En maille cubique simple, les atomes se touchent le long de l'arête du cube.", "Donc a = 2 × R."],
            explanation: `a = 2 × ${R} = <strong>${a} pm</strong>.`
          };
        },
        () => ({
          skillId: 'C2_NACL', skillLabel: 'Structure du chlorure de sodium NaCl',
          prompt: "Dans une maille de chlorure de sodium (NaCl), il y a 4 ions Cl⁻ et 4 ions Na⁺. Quelle est la formule statistique du cristal ?",
          type: 'mcq', choices: ["NaCl (rapport 1:1)", "Na₄Cl₄", "NaCl₂", "Na₂Cl"],
          answer: 0, hints: ["Simplifiez le rapport entre le nombre d'ions Na⁺ et d'ions Cl⁻."],
          explanation: "4 ions Na⁺ pour 4 ions Cl⁻ donnent un rapport 1 pour 1, d'où la formule électriquement neutre NaCl."
        })
      ],
      m3: [
        () => ({
          skillId: 'C2_SVG_CFC', skillLabel: 'Identifier une maille sur schéma',
          prompt: "Observez le modèle cristallin ci-dessous (les atomes orange sont au centre de chaque face). De quel type de maille s'agit-il et quelle est sa multiplicité Z ?",
          svgHtml: SciSVG.crystalCell('CFC'),
          type: 'mcq', choices: ["Cubique à faces centrées (CFC), Z = 4", "Cubique simple (CS), Z = 1", "Cubique centrée, Z = 2", "Amorphe, Z = 14"],
          answer: 0, explanation: "8 sommets (×1/8) + 6 centres de faces (×1/2) = 4 atomes par maille CFC."
        }),
        () => ({
          skillId: 'C2_SVG_CS', skillLabel: 'Compacité d\'une maille CS sur schéma',
          prompt: "Sur ce schéma de maille cubique simple, quelle proportion approximative du volume du cube est <strong>vide</strong> ?",
          svgHtml: SciSVG.crystalCell('CS'),
          type: 'mcq', choices: ["48 % (car la compacité vaut 52 %)", "26 % (car la compacité vaut 74 %)", "0 %", "75 %"],
          answer: 0, explanation: "La compacité de la maille CS vaut π/6 ≈ 52 %, donc 100 % − 52 % = 48 % du volume est vide."
        })
      ],
      m4() {
        return [
          {
            dossier: "<strong>Expertise Or (1/4) :</strong> Un bijoutier doute de la pureté d'un lingot d'or. L'or cristallise en maille <strong>CFC</strong> d'arête <span class='math-inline'>a = 4,08 × 10⁻¹⁰ m</span>.",
            skillId: 'C2_M4_1', skillLabel: 'Multiplicité de l\'or',
            prompt: "Combien d'atomes d'or contient une maille CFC ?",
            type: 'number', unit: 'atomes', answer: 4, displayAnswer: '4',
            hints: ["8 sommets × 1/8 + 6 faces × 1/2."], explanation: "Une maille CFC contient Z = <strong>4 atomes</strong>."
          },
          {
            dossier: "<strong>Expertise Or (2/4) :</strong> La masse d'un atome d'or est <span class='math-inline'>m = 3,27 × 10⁻²⁵ kg</span>.",
            skillId: 'C2_M4_2', skillLabel: 'Masse d\'une maille',
            prompt: "Calculez la masse totale des 4 atomes dans une maille (en <span class='math-inline'>10⁻²⁴ kg</span>, à 2 décimales).",
            type: 'number', unit: '×10⁻²⁴ kg', answer: 1.31, displayAnswer: '1,31 × 10⁻²⁴ kg',
            hints: ["Multipliez 4 × 3,27 × 10⁻²⁵ kg.", "4 × 3,27 = 13,08 ; 13,08 × 10⁻²⁵ = 1,31 × 10⁻²⁴."],
            explanation: "m_maille = 4 × 3,27 × 10⁻²⁵ = <strong>1,31 × 10⁻²⁴ kg</strong>."
          },
          {
            dossier: "<strong>Expertise Or (3/4) :</strong> Le volume de la maille vaut <span class='math-inline'>V = a³ = (4,08 × 10⁻¹⁰)³ ≈ 6,79 × 10⁻²⁹ m³</span>.",
            skillId: 'C2_M4_3', skillLabel: 'Masse volumique de l\'or',
            prompt: "Calculez la masse volumique théorique <span class='math-inline'>ρ = m_maille / V</span> de l'or pur (en <span class='math-inline'>g/cm³</span> ; rappel : 1 000 kg/m³ = 1 g/cm³).",
            type: 'number', unit: 'g/cm³', answer: 19.3, displayAnswer: '19,3 g/cm³',
            hints: ["Divisez 1,31 × 10⁻²⁴ par 6,79 × 10⁻²⁹ pour obtenir des kg/m³ (~19 300).", "Divisez par 1 000 pour convertir en g/cm³."],
            explanation: "ρ = 1,31×10⁻²⁴ / 6,79×10⁻²⁹ ≈ 19 300 kg/m³ = <strong>19,3 g/cm³</strong>."
          },
          {
            dossier: "<strong>Expertise Or (4/4) :</strong> Le lingot du bijoutier a une masse volumique mesurée de <strong>10,5 g/cm³</strong> (celle de l'argent).",
            skillId: 'C2_M4_4', skillLabel: 'Conclusion expérimentale',
            prompt: "Que peut-on conclure sur ce lingot ?",
            type: 'mcq', choices: ["Ce n'est pas de l'or pur (sa masse volumique est presque deux fois trop faible)", "C'est de l'or pur en maille cubique simple", "L'or a fondu en verre amorphe", "On ne peut rien conclure"],
            answer: 0, hints: ["Comparez 10,5 g/cm³ et 19,3 g/cm³."],
            explanation: "La masse volumique macroscopique reflète directement la structure microscopique : 10,5 g/cm³ exclut l'or pur."
          }
        ];
      },
      m5() {
        return [
          {
            dossier: "<strong>Défi du Labo (1/2) :</strong> Un cristal cubique de fer a une arête <span class='math-inline'>a = 360 pm</span> en maille CFC.",
            skillId: 'C2_LAB_1', skillLabel: 'Rayon atomique en CFC',
            prompt: "Quel est le rayon atomique R du fer dans cette maille (arrondi à l'entier en pm) ?",
            type: 'number', unit: 'pm', answer: 127, displayAnswer: '127 pm',
            explanation: "R = a√2 / 4 = 360 × 1,414 / 4 ≈ <strong>127 pm</strong>."
          },
          {
            dossier: "<strong>Défi du Labo (2/2) :</strong> À température ambiante, le fer adopte une structure cubique centrée (Z = 2, compacité 68 %) plutôt que CFC (74 %).",
            skillId: 'C2_LAB_2', skillLabel: 'Comparaison des compacités',
            prompt: "À masse atomique égale, laquelle des deux structures est la plus dense ?",
            type: 'mcq', choices: ["La structure CFC (compacité 74 % > 68 %)", "La structure cubique centrée", "Elles ont exactement la même compacité"],
            answer: 0, explanation: "Plus la compacité est élevée, plus la matière occupe de volume dans la maille, augmentant la masse volumique."
          }
        ];
      }
    };

// === V8 : PARCOURS STRUCTURÉ PAR GRANDES NOTIONS (CLASSE & MAISON) ===
window.CHAPTERS_DATA[2].notions = [
  {
    "id": "n1",
    "num": 1,
    "title": "État cristallin, état amorphe & biominéralisation",
    "subtitle": "Cristal ordonné, verre volcanique & cristaux du vivant",
    "problematique": "Quelle est la différence microscopique entre un cristal de quartz et un verre volcanique comme l'obsidienne ?",
    "docBadge": "DOC. COURS · CH.2 — ACTIVITÉ 1",
    "docContent": "<strong>Deux façons pour un magma de se solidifier :</strong><br>\n      • <strong>Refroidissement lent en profondeur</strong> (ex : granite) → les atomes ont le temps de s'empiler de façon régulière et périodique : on obtient un <strong>solide cristallin</strong>.<br>\n      • <strong>Refroidissement très rapide en surface</strong> (ex : obsidienne, verre) → les atomes sont figés dans le désordre : on obtient un <strong>solide amorphe</strong>.<br>\n      • <strong>Biominéralisation</strong> : les êtres vivants fabriquent aussi des cristaux (nacre des coquillages, émail des dents, squelette osseux, calculs rénaux).",
    "retenir": "Un cristal possède un empilement régulier et périodique d'entités (refroidissement lent), contrairement à un solide amorphe ou verre où les entités sont désordonnées (refroidissement brutal). Le vivant produit aussi des cristaux (biominéralisation).",
    "decouverte": [
      {
        "skillId": "C2_DEC_N1_1",
        "skillLabel": "Découverte : Cristal vs Amorphe",
        "prompt": "Quelle condition de refroidissement favorise la formation d'un solide amorphe (comme l'obsidienne) à partir d'un magma ?",
        "type": "mcq",
        "choices": [
          "Un refroidissement très rapide (brutal)",
          "Un refroidissement très lent sur des milliers d'années",
          "Une pression nulle uniquement",
          "La présence d'oxygène uniquement"
        ],
        "answer": 0,
        "explanation": "Un refroidissement brutal empêche les atomes de s'ordonner en réseau cristallin : la structure reste désordonnée (état amorphe)."
      },
      {
        "skillId": "C2_DEC_N1_2",
        "skillLabel": "Découverte : Exemples de biominéralisation",
        "prompt": "Parmi ces exemples, lequel illustre la biominéralisation chez les êtres vivants ?",
        "type": "mcq",
        "choices": [
          "La coquille calcaire d'un mollusque et l'émail dentaire",
          "La formation de granite au cœur d'une montagne",
          "La fabrication industrielle de verre à vitre",
          "La cristallisation du sel dans un marais salant sans organismes"
        ],
        "answer": 0,
        "explanation": "Les organismes vivants synthétisent des structures cristallines (carbonate de calcium, hydroxyapatite des os/dents) : c'est la biominéralisation."
      },
      {
        "skillId": "C2_DEC_N1_3",
        "skillLabel": "Découverte : Définition d'un cristal",
        "prompt": "Comment se caractérise un cristal à l'échelle microscopique ?",
        "type": "mcq",
        "choices": [
          "Par la répétition périodique dans l'espace d'un motif géométrique appelé maille",
          "Par un empilement aléatoire de molécules liquides",
          "Par l'absence totale de vide entre les atomes",
          "Par une couleur obligatoirement transparente"
        ],
        "answer": 0,
        "explanation": "Un cristal est défini par la répétition régulière dans les 3 directions d'une maille élémentaire."
      }
    ],
    "app_skills": [
      "C2_AMORPHE",
      "C2_BIOMIN",
      "C2_NACL"
    ]
  },
  {
    "id": "n2",
    "num": 2,
    "title": "Mailles cubiques (CS et CFC) & multiplicité Z",
    "subtitle": "Comptage par maille & relation arête–rayon",
    "problematique": "Comment dénombrer exactement les atomes appartenant en propre à une maille cubique ?",
    "docBadge": "DOC. COURS · CH.2 — ACTIVITÉ 2",
    "docContent": "<strong>Règles de partage dans un réseau cubique 3D :</strong><br>\n      • Un atome placé sur un <strong>sommet</strong> est partagé entre 8 mailles voisines ⇒ il compte pour <strong>1/8</strong>.<br>\n      • Un atome placé au <strong>centre d'une face</strong> est partagé entre 2 mailles ⇒ il compte pour <strong>1/2</strong>.<br>\n      • Un atome au <strong>centre du cube</strong> appartient entièrement à la maille ⇒ il compte pour <strong>1</strong>.<br>\n      • <strong>Maille Cubique Simple (CS)</strong> : 8 sommets (contact le long de l'arête : <strong>a = 2R</strong>).<br>\n      • <strong>Maille Cubique à Faces Centrées (CFC)</strong> : 8 sommets + 6 centres de faces (contact selon la diagonale d'une face : <strong>a√2 = 4R</strong>).",
    "retenir": "La multiplicité Z (nombre d'entités par maille) vaut Z = 8×(1/8) = 1 pour la maille CS (a = 2R) et Z = 8×(1/8) + 6×(1/2) = 4 pour la maille CFC (a√2 = 4R).",
    "decouverte": [
      {
        "skillId": "C2_DEC_N2_1",
        "skillLabel": "Découverte : Partage d'un sommet",
        "prompt": "Dans un cristal cubique, pour quelle fraction compte un atome situé à l'un des 8 sommets d'une maille ?",
        "type": "mcq",
        "choices": [
          "1/8",
          "1/2",
          "1/4",
          "1"
        ],
        "answer": 0,
        "explanation": "Chaque sommet appartient simultanément à 8 cubes adjacents : sa contribution à une maille est de 1/8."
      },
      {
        "skillId": "C2_DEC_N2_2",
        "skillLabel": "Découverte : Calculer Z en maille CFC",
        "prompt": "Une maille CFC possède 8 atomes aux sommets (1/8 chacun) et 6 atomes au centre des faces (1/2 chacun). Quelle est sa multiplicité totale <strong>Z</strong> ?",
        "type": "number",
        "unit": "atomes/maille",
        "answer": 4,
        "displayAnswer": "4",
        "explanation": "Z = 8 × (1/8) + 6 × (1/2) = 1 + 3 = <strong>4 atomes par maille</strong>."
      },
      {
        "skillId": "C2_DEC_N2_3",
        "skillLabel": "Découverte : Contact en maille CS",
        "prompt": "Dans une maille Cubique Simple (CS), les atomes de rayon R = 150 pm se touchent le long de l'arête (a = 2R). Quelle est la longueur de l'arête <strong>a</strong> ?",
        "type": "number",
        "unit": "pm",
        "answer": 300,
        "displayAnswer": "300 pm",
        "explanation": "a = 2 × 150 = <strong>300 pm</strong>."
      }
    ],
    "app_skills": [
      "C2_Z_CS",
      "C2_Z_CFC",
      "C2_ARETE_CS",
      "C2_ARETE_CFC",
      "C2_SVG_CS",
      "C2_SVG_CFC"
    ]
  },
  {
    "id": "n3",
    "num": 3,
    "title": "Compacité & masse volumique d'un cristal",
    "subtitle": "Taux de remplissage & lien microscopique–macroscopique",
    "problematique": "Comment la structure microscopique d'une maille permet-elle de prévoir la masse volumique macroscopique d'un métal ?",
    "docBadge": "DOC. COURS · CH.2 — ACTIVITÉ 3",
    "docContent": "<strong>Deux grandeurs macroscopiques calculables depuis la maille :</strong><br>\n      • <strong>Compacité C</strong> = Volume occupé par les atomes / Volume de la maille = <strong>[Z × (4/3)πR³] / a³</strong>.<br>\n      • Elle vaut toujours <strong>C ≈ 0,52 (52 %)</strong> pour une maille CS, et <strong>C ≈ 0,74 (74 %)</strong> pour une maille CFC (empilement le plus compact possible de sphères identiques).<br>\n      • <strong>Masse volumique ρ</strong> = Masse de la maille / Volume de la maille = <strong>(Z × m_atome) / a³</strong> (en kg/m³ ou g/cm³).",
    "retenir": "La compacité C = V_atomes / a³ mesure le taux d'occupation de l'espace (52 % en CS, 74 % en CFC). La masse volumique ρ = (Z · m_entité) / a³ relie directement la structure microscopique aux propriétés macroscopiques du cristal.",
    "decouverte": [
      {
        "skillId": "C2_DEC_N3_1",
        "skillLabel": "Découverte : Comparer compacité CS et CFC",
        "prompt": "Entre une maille Cubique Simple (CS) et une maille Cubique à Faces Centrées (CFC), laquelle laisse le moins de vide entre les atomes ?",
        "type": "mcq",
        "choices": [
          "La maille CFC (74 % occupé contre 52 % en CS)",
          "La maille CS (52 % contre 74 %)",
          "Elles ont exactement la même compacité",
          "Cela dépend de la masse de l'atome"
        ],
        "answer": 0,
        "explanation": "La maille CFC atteint la compacité maximale de 74 % (contre 52 % pour la maille CS)."
      },
      {
        "skillId": "C2_DEC_N3_2",
        "skillLabel": "Découverte : Comprendre la formule de ρ",
        "prompt": "Pour calculer la masse volumique ρ d'un cristal cubique d'arête a contenant Z atomes de masse m, quelle formule applique-t-on ?",
        "type": "mcq",
        "choices": [
          "ρ = (Z × m) / a³",
          "ρ = a³ / (Z × m)",
          "ρ = Z × m × a²",
          "ρ = (4/3)πR³ / a³"
        ],
        "answer": 0,
        "explanation": "La masse de la maille vaut Z × m et son volume vaut V = a³, donc ρ = (Z × m) / a³."
      },
      {
        "skillId": "C2_DEC_N3_3",
        "skillLabel": "Découverte : Pourcentage de vide en CFC",
        "prompt": "La compacité d'une maille CFC étant de 74 %, quel pourcentage du volume de la maille est constitué de <strong>vide</strong> ?",
        "type": "number",
        "unit": "%",
        "answer": 26,
        "displayAnswer": "26 %",
        "explanation": "100 % − 74 % = <strong>26 %</strong> de vide."
      }
    ],
    "app_skills": [
      "C2_COMPACITE"
    ]
  }
];
window.CHAPTERS_DATA[2].tacheFinale = window.CHAPTERS_DATA[2].m4;

// === V9 : CLASSE INVERSÉE (CAPSULE VIDÉO + BANQUE QCM UNIQUE) ===
window.CHAPTERS_DATA[2].classeInversee = {
  "title": "Les Cristaux : Solide cristallin, maille et solide amorphe",
  "channel": "e-profs - Physique Chimie",
  "duration": "3 min 06",
  "youtubeId": "MNajwJPsqis",
  "url": "https://www.youtube.com/watch?v=MNajwJPsqis",
  "objectif": "Distinguer solide cristallin et solide amorphe, comprendre la notion de maille (CS et CFC) et relier structure microscopique et forme macroscopique.",
  "pool": [
    {
      "skillId": "C2_VID_1",
      "skillLabel": "Vidéo Ch.2 · Définition d'un cristal",
      "prompt": "Qu'est-ce qui caractérise un solide cristallin à l'échelle microscopique ?",
      "type": "mcq",
      "choices": [
        "Un état liquide figé",
        "Un empilement totalement désordonné",
        "Un empilement régulier et ordonné d'entités (atomes, ions ou molécules) dans l'espace",
        "L'absence de toute liaison entre atomes"
      ],
      "answer": 2,
      "explanation": "Un cristal est un édifice ordonné obtenu par répétition périodique d'une maille élémentaire."
    },
    {
      "skillId": "C2_VID_2",
      "skillLabel": "Vidéo Ch.2 · Solide amorphe",
      "prompt": "Quel exemple courant correspond à un solide amorphe (structure désordonnée) ?",
      "type": "mcq",
      "choices": [
        "Le cristal de sel (NaCl)",
        "Le diamant",
        "Le quartz cristallisé",
        "Le verre ou l'obsidienne"
      ],
      "answer": 3,
      "explanation": "Le verre et l'obsidienne sont des solides amorphes issus d'un refroidissement trop rapide pour permettre la cristallisation."
    },
    {
      "skillId": "C2_VID_3",
      "skillLabel": "Vidéo Ch.2 · Notion de maille",
      "prompt": "Comment appelle-t-on le plus petit volume géométrique qui, répété périodiquement dans les 3 directions, reconstitue tout le cristal ?",
      "type": "mcq",
      "choices": [
        "La maille élémentaire",
        "L'isotope",
        "Le spectre",
        "La cellule plasmique"
      ],
      "answer": 0,
      "explanation": "La maille élémentaire est la brique géométrique de base d'un réseau cristallin."
    },
    {
      "skillId": "C2_VID_4",
      "skillLabel": "Vidéo Ch.2 · Maille Cubique Simple",
      "prompt": "Où sont situés les atomes dans une maille Cubique Simple (CS) ?",
      "type": "mcq",
      "choices": [
        "Aux 8 sommets et au centre des 6 faces",
        "Uniquement aux 8 sommets du cube",
        "Au milieu des 12 arêtes",
        "Uniquement au centre du cube"
      ],
      "answer": 1,
      "explanation": "La maille CS ne comporte des entités qu'aux 8 sommets du cube (Z = 8 × 1/8 = 1)."
    },
    {
      "skillId": "C2_VID_5",
      "skillLabel": "Vidéo Ch.2 · Maille CFC",
      "prompt": "Où sont placés les atomes dans une maille Cubique à Faces Centrées (CFC) ?",
      "type": "mcq",
      "choices": [
        "Uniquement sur une seule face",
        "Uniquement au centre des 6 faces",
        "Aux 8 sommets du cube et au centre de chacune des 6 faces",
        "Aux 8 sommets et au centre du cube"
      ],
      "answer": 2,
      "explanation": "La maille CFC possède 8 sommets + 6 centres de faces, soit Z = 4 entités par maille."
    },
    {
      "skillId": "C2_VID_6",
      "skillLabel": "Vidéo Ch.2 · Forme macroscopique",
      "prompt": "Pourquoi un cristal de sel (chlorure de sodium) présente-t-il naturellement une forme cubique visible à la loupe ?",
      "type": "mcq",
      "choices": [
        "Parce qu'il est taillé industriellement au laser",
        "Parce que l'eau est cubique",
        "Par pur hasard",
        "Parce que sa forme macroscopique reflète la géométrie cubique de sa maille microscopique"
      ],
      "answer": 3,
      "explanation": "La symétrie macroscopique d'un cristal traduit l'organisation ordonnée de sa maille à l'échelle atomique."
    },
    {
      "skillId": "C2_VID_7",
      "skillLabel": "Vidéo Ch.2 · Refroidissement du magma",
      "prompt": "Comment obtient-on un solide amorphe plutôt qu'un cristal lors de la solidification d'un liquide ou d'un magma ?",
      "type": "mcq",
      "choices": [
        "Par un refroidissement très rapide (trempe)",
        "Par un refroidissement extrêmement lent",
        "En diminuant la lumière",
        "En ajoutant du sel"
      ],
      "answer": 0,
      "explanation": "Un refroidissement rapide fige les atomes avant qu'ils n'aient le temps de s'ordonner en réseau."
    },
    {
      "skillId": "C2_VID_8",
      "skillLabel": "Vidéo Ch.2 · Multiplicité & compacité",
      "prompt": "Entre la maille CS et la maille CFC, laquelle possède le plus grand nombre d'atomes par maille (multiplicité Z) ?",
      "type": "mcq",
      "choices": [
        "La maille CS (Z = 8 contre Z = 4)",
        "La maille CFC (Z = 4 contre Z = 1 en CS)",
        "Aucune ne contient d'atomes",
        "Elles ont la même multiplicité Z = 2"
      ],
      "answer": 1,
      "explanation": "Z(CFC) = 8×1/8 + 6×1/2 = 4, contre Z(CS) = 8×1/8 = 1."
    }
  ]
};

// === V10 : COMPLÉMENTS APPROFONDISSEMENT CIBLÉS PAR NOTION (ZÉRO HORS-SUJET) ===
window.CHAPTERS_DATA[2].m2.push(
  () => ({
    skillId: 'C2_VERRE_MAGMA', skillLabel: 'Refroidissement magmatique (granite vs obsidienne)',
    prompt: "Deux roches volcaniques ont exactement la même composition chimique : le granite (gros cristaux visibles) et l'obsidienne (verre noir amorphe). Qu'est-ce qui explique cette différence de structure ?",
    type: 'mcq', choices: [
      "La vitesse de refroidissement du magma : lente en profondeur pour le granite, très rapide en surface pour l'obsidienne",
      "Le granite ne contient pas d'atomes de silicium",
      "L'obsidienne est refroidie pendant 10 millions d'années",
      "La couleur du Soleil lors de l'éruption"
    ],
    answer: 0,
    hints: ["Pensez au temps dont disposent les atomes pour s'organiser en réseau périodique.", "Un refroidissement brutal fige le désordre (état amorphe)."],
    explanation: "Un refroidissement lent laisse aux atomes le temps de s'ordonner en cristaux (granite) ; une trempe rapide fige un solide amorphe (obsidienne)."
  }),
  () => ({
    skillId: 'C2_VIDE_CS', skillLabel: 'Compacité & pourcentage de vide (CS vs CFC)',
    prompt: "La compacité d'une maille Cubique Simple (CS) est de 52 %. Quel pourcentage du volume de la maille est occupé par du <strong>vide</strong> ?",
    type: 'number', unit: '%', answer: 48, displayAnswer: '48 %',
    hints: ["Le volume total de la maille représente 100 %.", "Calculez 100 − 52."],
    explanation: "100 % − 52 % = <strong>48 % de vide</strong> (contre seulement 26 % de vide en CFC)."
  }),
  () => ({
    skillId: 'C2_RHO_CALC', skillLabel: 'Calcul de masse volumique d\'un cristal',
    prompt: "Une maille cubique contient 4 atomes de masse unitaire <span class=\"math-inline\">m = 1,0 × 10⁻²⁵ kg</span> dans un volume <span class=\"math-inline\">V = a³ = 5,0 × 10⁻²⁹ m³</span>. Quelle est sa masse volumique <strong>ρ</strong> (en kg/m³) ?",
    type: 'number', unit: 'kg/m³', answer: 8000, displayAnswer: '8 000 kg/m³',
    hints: ["Utilisez la formule ρ = (Z × m) / V.", "Numérateur : 4 × 10⁻²⁵ kg. Divisez par 5 × 10⁻²⁹ m³."],
    diagnose(raw) { if (SciFmt.matchNum(raw, 2000, 0.05)) return "Vous avez oublié de multiplier par Z = 4 atomes dans la maille !"; return null; },
    explanation: "ρ = (4 × 10⁻²⁵) / (5 × 10⁻²⁹) = 0,8 × 10⁴ = <strong>8 000 kg/m³</strong>."
  }),
  () => ({
    skillId: 'C2_COMPACITE_FORM', skillLabel: 'Formule de la compacité cristalline',
    prompt: "Comment calcule-t-on la compacité C d'une maille cubique d'arête a contenant Z atomes sphériques de rayon R ?",
    type: 'mcq', choices: [
      "C = [Z × (4/3)πR³] / a³",
      "C = (Z × m_atome) / a³",
      "C = a³ / [Z × (4/3)πR³]",
      "C = 4πR² / a²"
    ],
    answer: 0,
    hints: ["La compacité est un rapport de volumes (toujours inférieur à 1).", "Volume d'une sphère = (4/3)πR³, volume du cube = a³."],
    explanation: "La compacité est le taux de remplissage volumique : C = V_atomes / V_maille = [Z × (4/3)πR³] / a³."
  })
);
window.CHAPTERS_DATA[2].notions[0].app_skills.push('C2_VERRE_MAGMA', 'ch2_roches');
window.CHAPTERS_DATA[2].notions[2].app_skills.push('C2_VIDE_CS', 'C2_RHO_CALC', 'C2_COMPACITE_FORM');
// === V12 : JUSTIFICATION COURTE (CH.2 — 13/13 CHAPITRES ÉQUIPÉS) ===
window.CHAPTERS_DATA[2].m2.push(
  () => ({
    skillId: 'C2_CRISTAL_JUSTIFY', skillLabel: 'Justification · Cristal vs Solide amorphe',
    prompt: "Expliquez en 1 à 2 phrases ce qui distingue microscopiquement un cristal (comme le quartz) d'un solide amorphe (comme l'obsidienne), et le rôle de la vitesse de refroidissement.",
    type: 'justify',
    minGroups: 2,
    keywordGroups: [
      { label: 'empilement ordonné / périodique vs désordonné', terms: ['ordonn', 'periodique', 'maille', 'desordonn', 'regulier'] },
      { label: 'refroidissement lent vs rapide', terms: ['refroidi', 'lent', 'rapide', 'brutal', 'magma'] }
    ],
    modelAnswer: "Dans un cristal (refroidissement lent), les atomes forment un empilement ordonné et périodique ; dans un solide amorphe (refroidissement rapide), ils restent figés de manière désordonnée.",
    hints: ["Comparez l'organisation des atomes (ordonnée vs désordonnée) et la vitesse de refroidissement du magma."],
    explanation: "Un <strong>refroidissement lent</strong> laisse aux atomes le temps de s'organiser de façon <strong>ordonnée et périodique</strong> (cristal), tandis qu'un <strong>refroidissement rapide</strong> fige un solide <strong>désordonné</strong> (amorphe)."
  })
);
window.CHAPTERS_DATA[2].notions[0].app_skills.push('C2_CRISTAL_JUSTIFY');
