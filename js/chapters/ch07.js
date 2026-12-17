/* ============================================================================
   ODYSSÉE HORIZON — EXPÉDITION SPATIALE 1re (Enseignement Scientifique)
   Chapitre 07 — Fichier modulaire autonome (Lelivrescolaire.fr 1re 2023)
   Contient : Fiche cours, 3 Grandes Notions (Découverte + Approfondissement),
              Tâche Finale complexe & Défi du Labo.
   ============================================================================ */
window.CHAPTERS_DATA = window.CHAPTERS_DATA || {};

CHAPTERS_DATA[7] = {
      missionTitle: "Audit Énergétique : Fossiles, biomasse et dimensionnement photovoltaïque",
      labTitle: "Défi du Labo : Dimensionner une toiture solaire pour un lycée",
      methodSheet: `
        <h4 style="color:#D97706;margin:0 0 6px;">1. Les combustibles fossiles</h4>
        <p><strong>Charbon, pétrole et gaz naturel</strong> proviennent d'une faible fraction de matière organique photosynthétique enfouie dans les sédiments sans décomposition complète, transformée sur <strong>des dizaines de millions d'années</strong>. Ils sont donc <strong>non renouvelables</strong> à l'échelle humaine et leur combustion libère du <strong>CO₂</strong> (GES).</p>
        <h4 style="color:#D97706;margin:12px 0 6px;">2. Énergies renouvelables d'origine solaire</h4>
        <ul>
          <li><strong>Biomasse</strong> (issue de la photosynthèse) : bois-énergie, biométhane (méthanisation), biocarburants (bioéthanol).</li>
          <li><strong>Solaire direct</strong> : panneaux <strong>photovoltaïques</strong> (lumière → électricité, rendement ~15–22 %) et <strong>chauffe-eau solaire thermique</strong> (lumière → chaleur).</li>
          <li><strong>Solaire indirect</strong> : vent (éoliennes) et cycle de l'eau (hydroélectricité), mus par l'inégale répartition de l'énergie solaire.</li>
        </ul>`,
      m1: [
        () => ({
          skillId: 'C7_FOSSILE_ORIG', skillLabel: 'Origine des combustibles fossiles',
          prompt: "Quelle est l'origine première de l'énergie chimique stockée dans le charbon, le pétrole et le gaz naturel ?",
          type: 'mcq', choices: [
            "L'énergie solaire captée par photosynthèse il y a des dizaines de millions d'années",
            "La radioactivité du noyau terrestre",
            "L'énergie mécanique des marées",
            "La fusion de l'hydrogène dans l'atmosphère"
          ], answer: 0, explanation: "Les combustibles fossiles sont de l'énergie solaire ancienne stockée sous forme de biomasse enfouie et transformée."
        }),
        () => ({
          skillId: 'C7_NON_RENOUV', skillLabel: 'Ressources non renouvelables',
          prompt: "Pourquoi qualifie-t-on le pétrole de ressource <strong>non renouvelable</strong> ?",
          type: 'mcq', choices: [
            "Sa durée de formation (millions d'années) est infiniment plus longue que son rythme de consommation humaine",
            "Il ne peut pas brûler deux fois",
            "Il provient uniquement des météorites",
            "Il ne contient pas de carbone"
          ], answer: 0, explanation: "Une ressource est renouvelable si elle se régénère à l'échelle du temps humain."
        }),
        () => ({
          skillId: 'C7_PV_THERM', skillLabel: 'Photovoltaïque vs solaire thermique',
          prompt: "Quelle est la différence entre un panneau <strong>photovoltaïque</strong> et un <strong>chauffe-eau solaire</strong> ?",
          type: 'mcq', choices: [
            "Le photovoltaïque produit de l'électricité ; le chauffe-eau solaire chauffe directement un fluide (énergie thermique)",
            "Le photovoltaïque fonctionne uniquement la nuit",
            "Le chauffe-eau solaire utilise du pétrole",
            "Il n'y a aucune différence"
          ], answer: 0, explanation: "Le panneau photovoltaïque convertit l'énergie lumineuse en électricité ; le panneau thermique en chaleur."
        }),
        () => ({
          skillId: 'C7_BIOMASSE', skillLabel: 'Exemples de biomasse',
          prompt: "Lequel de ces carburants ou combustibles relève de la <strong>biomasse renouvelable</strong> ?",
          type: 'mcq', choices: ["Le biométhane issu de la fermentation de déchets agricoles", "Le charbon de houille", "Le gaz naturel fossile", "Le kérosène issu du pétrole"],
          answer: 0, explanation: "Le biométhane, le bois et le bioéthanol proviennent de biomasse actuelle renouvelable."
        })
      ],
      m2: [
        () => {
          const S = SciFmt.pick([10, 20, 25, 30]);
          const Pinc = 800;
          const rend = 0.20;
          const ans = S * Pinc * rend;
          return {
            skillId: 'C7_PV_CALC', skillLabel: 'Calculer la puissance électrique d\'un panneau PV',
            prompt: `Une installation photovoltaïque de surface <span class="math-inline">${S} m²</span> reçoit <span class="math-inline">800 W/m²</span> avec un rendement de <strong>20 %</strong>. Quelle puissance électrique (en W) produit-elle ?`,
            type: 'number', unit: 'W', answer: ans, displayAnswer: `${ans} W`,
            hints: ["Calculez d'abord la puissance solaire reçue : P_sol = S × 800.", "Multipliez ensuite par le rendement 0,20."],
            diagnose(raw) {
              if (SciFmt.matchNum(raw, S * Pinc, 0.02)) return "Vous avez oublié d'appliquer le rendement de 20 % (× 0,20) !";
              return null;
            },
            explanation: `P_élec = ${S} × 800 × 0,20 = <strong>${ans} W</strong>.`
          };
        },
        () => ({
          skillId: 'C7_VENT_SOL', skillLabel: 'Origine solaire du vent',
          prompt: "Pourquoi dit-on que l'énergie <strong>éolienne</strong> est une forme indirecte d'énergie solaire ?",
          type: 'mcq', choices: [
            "L'inégale répartition du chauffage solaire sur Terre crée les différences de pression qui mettent l'air en mouvement",
            "Les rayons solaires poussent directement les pales des éoliennes",
            "Les éoliennes sont recouvertes de chlorophylle",
            "Le Soleil attire l'atmosphère par gravité"
          ], answer: 0, hints: ["Quel est le moteur des mouvements atmosphériques et océaniques ?"],
          explanation: "Le chauffage inégal de la Terre par le Soleil est le moteur des vents et des courants marins."
        })
      ],
      m3: [
        () => ({
          skillId: 'C7_COMBUSTION_CO2', skillLabel: 'Bilan carbone fossile vs biomasse',
          prompt: "Sur le bilan radiatif terrestre, pourquoi brûler du charbon (fossile) aggrave-t-il davantage l'effet de serre que brûler du bois issu d'une forêt gérée durablement ?",
          svgHtml: SciSVG.radiativeBudget(0.30),
          type: 'mcq', choices: [
            "Le charbon réinjecte du carbone stocké sous terre depuis des millions d'années, alors que la repousse des arbres réabsorbe le CO₂ du bois",
            "Le bois ne rejette aucun CO₂ en brûlant",
            "Le charbon réduit l'albédo du Soleil",
            "Le bois produit de l'énergie nucléaire"
          ], answer: 0, explanation: "La combustion des fossiles transfère un stock géologique de carbone vers l'atmosphère, déséquilibrant le cycle du carbone."
        })
      ],
      m4() {
        return [
          {
            dossier: "<strong>Audit Énergétique (1/4) :</strong> Un lycée consomme <span class='math-inline'>120 000 kWh</span> d'électricité par an et veut installer des panneaux photovoltaïques (rendement 20 %).",
            skillId: 'C7_M4_1', skillLabel: 'Énergie produite par m²',
            prompt: "Dans cette région, 1 m² de toit reçoit <span class='math-inline'>1 500 kWh/an</span> d'énergie solaire. Quelle énergie électrique produit 1 m² de panneau (rendement 20 %) ?",
            type: 'number', unit: 'kWh/an', answer: 300, displayAnswer: '300 kWh/an',
            hints: ["1 500 × 0,20."], explanation: "1 500 × 0,20 = <strong>300 kWh/an par m²</strong>."
          },
          {
            dossier: "<strong>Audit Énergétique (2/4) :</strong> Le lycée souhaite couvrir <strong>50 %</strong> de sa consommation annuelle (120 000 kWh), soit 60 000 kWh/an.",
            skillId: 'C7_M4_2', skillLabel: 'Surface de panneaux nécessaire',
            prompt: "Quelle surface totale de panneaux (en m²) faut-il installer ?",
            type: 'number', unit: 'm²', answer: 200, displayAnswer: '200 m²',
            hints: ["Divisez 60 000 kWh par la production de 1 m² (300 kWh/m²)."],
            explanation: "60 000 / 300 = <strong>200 m²</strong> de panneaux."
          },
          {
            dossier: "<strong>Audit Énergétique (3/4) :</strong> Le lycée hésite entre du fioul (fossile) et du bois-énergie (biomasse) pour son chauffage.",
            skillId: 'C7_M4_3', skillLabel: 'Critère de renouvelabilité',
            prompt: "Quelle condition est indispensable pour que le chauffage au bois reste réellement renouvelable ?",
            type: 'mcq', choices: ["Replanter et gérer durablement la forêt au moins aussi vite qu'on la coupe", "Brûler le bois à plus de 5 800 K", "Mélanger le bois avec du pétrole"],
            answer: 0, hints: ["Comparez rythme de prélèvement et rythme de régénération."],
            explanation: "Sans gestion durable, la déforestation rendrait le bois non renouvelable."
          },
          {
            dossier: "<strong>Audit Énergétique (4/4) :</strong> L'électricité photovoltaïque varie selon l'ensoleillement et l'heure.",
            skillId: 'C7_M4_4', skillLabel: 'Enjeu de l\'intermittence',
            prompt: "Quel défi technique pose principalement l'énergie solaire photovoltaïque sur le réseau électrique ?",
            type: 'mcq', choices: ["Son intermittence (jour/nuit, météo), nécessitant stockage ou mix énergétique", "Ses émissions massives de CO₂ en fonctionnement", "Sa consommation d'uranium"],
            answer: 0, hints: ["Produit-on de l'électricité solaire la nuit ?"],
            explanation: "L'intermittence impose d'adapter le réseau, le stockage et le mix énergétique."
          }
        ];
      },
      m5() {
        return [
          {
            dossier: "<strong>Défi du Labo (1/2) :</strong> 1 kg de pétrole libère 42 MJ en brûlant. Un véhicule consomme 5 kg de carburant sur un trajet de 100 km.",
            skillId: 'C7_LAB_1', skillLabel: 'Énergie chimique consommée',
            prompt: "Quelle énergie chimique totale (en MJ) a été libérée pendant ce trajet ?",
            type: 'number', unit: 'MJ', answer: 210, displayAnswer: '210 MJ',
            explanation: "5 × 42 = <strong>210 MJ</strong>."
          },
          {
            dossier: "<strong>Défi du Labo (2/2) :</strong> Le moteur thermique a un rendement de 30 %.",
            skillId: 'C7_LAB_2', skillLabel: 'Énergie mécanique utile',
            prompt: "Quelle énergie (en MJ) a réellement servi à faire avancer la voiture ?",
            type: 'number', unit: 'MJ', answer: 63, displayAnswer: '63 MJ',
            explanation: "210 × 0,30 = <strong>63 MJ</strong> (les 147 MJ restants sont perdus en chaleur !)."
          }
        ];
      }
    };

// === V8 : PARCOURS STRUCTURÉ PAR GRANDES NOTIONS (CLASSE & MAISON) ===
window.CHAPTERS_DATA[7].notions = [
  {
    "id": "n1",
    "num": 1,
    "title": "Combustibles fossiles : de l'énergie solaire ancienne",
    "subtitle": "Charbon, pétrole, gaz & formation géologique sur des millions d'années",
    "problematique": "En quoi le charbon, le pétrole et le gaz naturel sont-ils de l'énergie solaire stockée il y a des millions d'années ?",
    "docBadge": "DOC. COURS · CH.7 — ACTIVITÉ 1",
    "docContent": "<strong>Origine biologique des combustibles fossiles :</strong><br>\n      • Il y a des dizaines à centaines de millions d'années (ex : Carbonifère), une petite fraction de la <strong>biomasse issue de la photosynthèse</strong> a échappé à la décomposition en s'enfouissant dans des sédiments pauvres en O₂.<br>\n      • Sous l'effet de l'augmentation de <strong>pression et température</strong> en profondeur, cette matière organique s'est transformée en <strong>charbon, pétrole ou gaz naturel</strong>.<br>\n      • Leur vitesse de consommation humaine étant des millions de fois plus rapide que leur formation, ce sont des <strong>stocks non renouvelables</strong>.",
    "retenir": "Les combustibles fossiles (charbon, pétrole, gaz) proviennent de la transformation lente (millions d'années) de biomasse ancienne issue de la photosynthèse. Ce sont des ressources de stock non renouvelables à l'échelle humaine.",
    "decouverte": [
      {
        "skillId": "C7_DEC_N1_1",
        "skillLabel": "Découverte : Origine des combustibles fossiles",
        "prompt": "De quoi proviennent originellement le pétrole, le charbon et le gaz naturel ?",
        "type": "mcq",
        "choices": [
          "De biomasse ancienne (végétaux/plancton) issue de la photosynthèse et enfouie sous des sédiments",
          "De la décomposition de roches volcaniques sans carbone",
          "De météorites riches en essence",
          "De la condensation directe de vapeur d'eau"
        ],
        "answer": 0,
        "explanation": "Les combustibles fossiles sont de la matière organique ancienne transformée par enfouissement (pression + température)."
      },
      {
        "skillId": "C7_DEC_N1_2",
        "skillLabel": "Découverte : Pourquoi sont-ils non renouvelables ?",
        "prompt": "Pourquoi qualifie-t-on le pétrole de ressource énergétique « non renouvelable » ?",
        "type": "mcq",
        "choices": [
          "Parce qu'il faut des millions d'années pour le former alors qu'on l'épuise en quelques siècles",
          "Parce qu'il ne peut pas brûler",
          "Parce qu'il ne provient pas du Soleil",
          "Parce qu'il n'existe plus de végétaux sur Terre"
        ],
        "answer": 0,
        "explanation": "C'est le décalage d'échelle de temps (millions d'années vs décennies) qui rend ces ressources non renouvelables."
      },
      {
        "skillId": "C7_DEC_N1_3",
        "skillLabel": "Découverte : Conditions de fossilisation",
        "prompt": "Quelle condition est indispensable pour que la matière organique ne soit pas détruite avant de devenir un combustible fossile ?",
        "type": "mcq",
        "choices": [
          "Un enfouissement rapide en milieu pauvre en dioxygène (anoxique)",
          "Une exposition prolongée à l'air libre",
          "Un refroidissement à −100 °C",
          "Une lumière solaire intense au fond des roches"
        ],
        "answer": 0,
        "explanation": "L'absence d'O₂ empêche les décomposeurs aérobies de minéraliser entièrement la matière organique."
      }
    ],
    "app_skills": [
      "C7_FOSSILE_ORIG",
      "C7_NON_RENOUV",
      "C7_BIOMASSE"
    ]
  },
  {
    "id": "n2",
    "num": 2,
    "title": "Combustion, pouvoir calorifique & émissions de CO₂",
    "subtitle": "Réaction de combustion & perturbation du cycle du carbone",
    "problematique": "Pourquoi brûler des combustibles fossiles perturbe-t-il brutalement le cycle naturel du carbone et le climat ?",
    "docBadge": "DOC. COURS · CH.7 — ACTIVITÉ 2",
    "docContent": "<strong>Bilan d'une combustion fossile :</strong><br>\n      • La combustion d'un hydrocarbure (ex : méthane CH₄) avec le dioxygène libère de l'énergie thermique, de l'eau et du <strong>CO₂</strong> :<br>\n        <strong>CH₄ + 2 O₂ → CO₂ + 2 H₂O</strong>.<br>\n      • Ce carbone était piégé dans le sous-sol depuis des millions d'années : son rejet massif dans l'atmosphère en quelques décennies <strong>augmente l'effet de serre</strong> et réchauffe la planète.<br>\n      • Le <strong>Pouvoir Calorifique (PC)</strong> indique l'énergie libérée par la combustion de 1 kg de combustible (en MJ/kg).",
    "retenir": "La combustion des ressources fossiles libère de l'énergie (mesurée par le pouvoir calorifique en MJ/kg) mais restitue brutalement dans l'atmosphère du CO₂ piégé depuis des millions d'années, renforçant l'effet de serre.",
    "decouverte": [
      {
        "skillId": "C7_DEC_N2_1",
        "skillLabel": "Découverte : Produits de la combustion",
        "prompt": "Quels sont les deux produits principaux de la combustion complète d'un hydrocarbure (pétrole, gaz) dans le dioxygène ?",
        "type": "mcq",
        "choices": [
          "Dioxyde de carbone (CO₂) et eau (H₂O)",
          "Dioxygène (O₂) et hydrogène (H₂)",
          "Azote (N₂) et carbone pur",
          "Glucose et eau"
        ],
        "answer": 0,
        "explanation": "Toute combustion complète d'un composé carboné produit du CO₂ et de l'eau (H₂O)."
      },
      {
        "skillId": "C7_DEC_N2_2",
        "skillLabel": "Découverte : Utiliser le Pouvoir Calorifique",
        "prompt": "L'essence a un pouvoir calorifique d'environ 45 MJ/kg. Quelle énergie (en MJ) libère la combustion de <strong>2 kg</strong> d'essence ?",
        "type": "number",
        "unit": "MJ",
        "answer": 90,
        "displayAnswer": "90 MJ",
        "explanation": "E = m × PC = 2 × 45 = <strong>90 MJ</strong>."
      },
      {
        "skillId": "C7_DEC_N2_3",
        "skillLabel": "Découverte : Impact sur le cycle du carbone",
        "prompt": "Pourquoi le CO₂ issu du pétrole réchauffe-t-il le climat contrairement au cycle naturel court de la biomasse ?",
        "type": "mcq",
        "choices": [
          "Il ajoute dans l'atmosphère un carbone fossile stocké depuis des millions d'années",
          "Il détruit la couche d'ozone",
          "Il empêche le Soleil d'éclairer la Terre",
          "Il refroidit les océans"
        ],
        "answer": 0,
        "explanation": "Brûler un stock géologique augmente la quantité nette de CO₂ atmosphérique bien plus vite que les puits naturels ne peuvent l'absorber."
      }
    ],
    "app_skills": [
      "C7_COMBUSTION_CO2"
    ]
  },
  {
    "id": "n3",
    "num": 3,
    "title": "Énergies renouvelables & transition énergétique",
    "subtitle": "Photovoltaïque, solaire thermique, éolien & hydraulique",
    "problematique": "Comment exploiter directement ou indirectement le flux solaire actuel pour remplacer les combustibles fossiles ?",
    "docBadge": "DOC. COURS · CH.7 — ACTIVITÉ 3",
    "docContent": "<strong>Les flux renouvelables pilotés par le Soleil :</strong><br>\n      • <strong>Solaire photovoltaïque (PV)</strong> : convertit directement la lumière en <strong>électricité</strong> (rendement ~15–22 %).<br>\n      • <strong>Solaire thermique</strong> : convertit la lumière en <strong>chaleur</strong> (chauffe-eau solaire).<br>\n      • <strong>Éolien &amp; Hydraulique</strong> : le Soleil chauffe inégalement l'atmosphère (vents) et évapore l'eau des océans (pluie, barrages) → énergie mécanique convertie en électricité.<br>\n      • <em>Formule utile</em> : <strong>P_élec = Rendement × P_solaire × Surface</strong>.",
    "retenir": "Le Soleil alimente directement le photovoltaïque (électricité) et le solaire thermique (chaleur), et indirectement l'éolien (vents), l'hydraulique (cycle de l'eau) et la biomasse : ce sont des énergies de flux renouvelables.",
    "decouverte": [
      {
        "skillId": "C7_DEC_N3_1",
        "skillLabel": "Découverte : Photovoltaïque vs Thermique",
        "prompt": "Quelle est la différence entre un panneau solaire photovoltaïque et un panneau solaire thermique ?",
        "type": "mcq",
        "choices": [
          "Le photovoltaïque produit de l'électricité, le thermique produit de la chaleur (eau chaude)",
          "Le photovoltaïque fonctionne uniquement la nuit",
          "Le thermique utilise du pétrole",
          "Ils produisent tous les deux uniquement de la vapeur"
        ],
        "answer": 0,
        "explanation": "Photovoltaïque = conversion lumière → électricité ; Thermique = conversion lumière → chaleur."
      },
      {
        "skillId": "C7_DEC_N3_2",
        "skillLabel": "Découverte : Origine solaire du vent",
        "prompt": "Pourquoi dit-on que l'énergie éolienne et l'énergie hydraulique sont des dérivées indirectes de l'énergie solaire ?",
        "type": "mcq",
        "choices": [
          "Car le Soleil provoque les différences de température (vents) et l'évaporation du cycle de l'eau",
          "Car les éoliennes sont recouvertes de panneaux solaires",
          "Car la Lune crée la pluie",
          "Car l'eau des barrages est chauffée par le noyau terrestre"
        ],
        "answer": 0,
        "explanation": "Sans rayonnement solaire, il n'y aurait ni circulation atmosphérique (vents) ni évaporation/précipitations (barrages)."
      },
      {
        "skillId": "C7_DEC_N3_3",
        "skillLabel": "Découverte : Puissance d'un panneau PV",
        "prompt": "Un panneau photovoltaïque de 1 m² reçoit 1 000 W de soleil et a un rendement de 20 % (0,20). Quelle puissance électrique (en W) produit-il ?",
        "type": "number",
        "unit": "W",
        "answer": 200,
        "displayAnswer": "200 W",
        "explanation": "P_élec = 0,20 × 1 000 × 1 = <strong>200 W</strong>."
      }
    ],
    "app_skills": [
      "C7_PV_THERM",
      "C7_PV_CALC",
      "C7_VENT_SOL"
    ]
  }
];
window.CHAPTERS_DATA[7].tacheFinale = window.CHAPTERS_DATA[7].m4;

// === V9 : CLASSE INVERSÉE (CAPSULE VIDÉO + BANQUE QCM UNIQUE) ===
window.CHAPTERS_DATA[7].classeInversee = {
  "title": "Énergie solaire et humanité (Vidéo Bilan)",
  "channel": "Éditions Lelivrescolaire.fr",
  "duration": "2 min 21",
  "youtubeId": "njOFfQJ7TwM",
  "url": "https://www.youtube.com/watch?v=njOFfQJ7TwM",
  "objectif": "Relier les combustibles fossiles à la photosynthèse ancienne, comprendre leur impact climatique et situer les énergies renouvelables d'origine solaire.",
  "pool": [
    {
      "skillId": "C7_VID_1",
      "skillLabel": "Vidéo Ch.7 · Origine des fossiles",
      "prompt": "Quelle est l'origine biologique commune du charbon, du pétrole et du gaz naturel ?",
      "type": "mcq",
      "choices": [
        "Des minéraux métalliques fondus",
        "Des gaz venus de Jupiter",
        "De l'eau de mer évaporée",
        "De la biomasse ancienne (issue de la photosynthèse) enfouie et transformée sur des millions d'années"
      ],
      "answer": 3,
      "explanation": "Les combustibles fossiles sont de la matière organique ancienne piégée dans des sédiments sans O₂."
    },
    {
      "skillId": "C7_VID_2",
      "skillLabel": "Vidéo Ch.7 · Ressource de stock",
      "prompt": "Pourquoi les combustibles fossiles ne sont-ils pas renouvelables à l'échelle humaine ?",
      "type": "mcq",
      "choices": [
        "Leur formation prend des millions d'années alors que nous les consommons en quelques décennies",
        "Ils n'existent que sur la Lune",
        "Leur quantité augmente chaque jour",
        "Ils ne brûlent qu'une seule fois par siècle"
      ],
      "answer": 0,
      "explanation": "Le rythme d'extraction humaine est sans commune mesure avec la lenteur géologique de leur formation."
    },
    {
      "skillId": "C7_VID_3",
      "skillLabel": "Vidéo Ch.7 · Combustion et climat",
      "prompt": "Quel gaz à effet de serre est massivement libéré lors de la combustion du charbon, du pétrole et du gaz ?",
      "type": "mcq",
      "choices": [
        "Le diazote (N₂)",
        "Le dioxyde de carbone (CO₂)",
        "Le dioxygène (O₂)",
        "L'hélium (He)"
      ],
      "answer": 1,
      "explanation": "Brûler du carbone fossile rejette du CO₂ stocké depuis des millions d'années, amplifiant le réchauffement climatique."
    },
    {
      "skillId": "C7_VID_4",
      "skillLabel": "Vidéo Ch.7 · Solaire photovoltaïque",
      "prompt": "Que produit un panneau solaire photovoltaïque à partir du rayonnement lumineux ?",
      "type": "mcq",
      "choices": [
        "Uniquement de l'eau chaude",
        "Du pétrole",
        "De l'électricité",
        "De la vapeur d'eau"
      ],
      "answer": 2,
      "explanation": "Les cellules photovoltaïques convertissent directement l'énergie lumineuse en énergie électrique."
    },
    {
      "skillId": "C7_VID_5",
      "skillLabel": "Vidéo Ch.7 · Éolien et hydraulique",
      "prompt": "En quoi l'énergie éolienne et l'énergie hydraulique dépendent-elles indirectement du Soleil ?",
      "type": "mcq",
      "choices": [
        "Elles ne dépendent pas du tout du Soleil",
        "Les éoliennes tournent grâce à la lumière directe",
        "Les rivières viennent du Soleil",
        "Le Soleil crée les vents (chauffage inégal) et le cycle de l'eau (évaporation → pluie → barrages)"
      ],
      "answer": 3,
      "explanation": "L'énergie solaire met en mouvement l'atmosphère (vents) et l'hydrosphère (pluies alimentant les barrages)."
    },
    {
      "skillId": "C7_VID_6",
      "skillLabel": "Vidéo Ch.7 · Biomasse moderne",
      "prompt": "Contrairement au pétrole, pourquoi le bois-énergie issu de forêts gérées durablement est-il considéré comme renouvelable ?",
      "type": "mcq",
      "choices": [
        "La repousse des arbres réabsorbe par photosynthèse le CO₂ sur une échelle de temps humaine",
        "Le bois brûle sans dioxygène",
        "Le bois ne contient pas de carbone",
        "Le bois se forme en 100 millions d'années"
      ],
      "answer": 0,
      "explanation": "Le cycle du carbone de la biomasse renouvelable est court (quelques décennies), contrairement au stock fossile."
    },
    {
      "skillId": "C7_VID_7",
      "skillLabel": "Vidéo Ch.7 · Énergie solaire thermique",
      "prompt": "Quel est l'usage principal d'un capteur solaire thermique installé sur un toit ?",
      "type": "mcq",
      "choices": [
        "Filtrer le CO₂",
        "Chauffer un fluide (eau chaude sanitaire ou chauffage)",
        "Recharger directement une batterie USB",
        "Produire du vent"
      ],
      "answer": 1,
      "explanation": "Un capteur solaire thermique convertit le rayonnement solaire en énergie thermique (chaleur)."
    },
    {
      "skillId": "C7_VID_8",
      "skillLabel": "Vidéo Ch.7 · Transition énergétique",
      "prompt": "Quel est l'objectif majeur de la transition énergétique actuelle ?",
      "type": "mcq",
      "choices": [
        "Augmenter la consommation de charbon",
        "Remplacer le Soleil par des lampes",
        "Réduire la part des combustibles fossiles émetteurs de CO₂ au profit de la sobriété et d'énergies bas-carbone",
        "Supprimer totalement l'électricité"
      ],
      "answer": 2,
      "explanation": "Limiter le réchauffement climatique impose de diminuer drastiquement nos émissions de CO₂ fossile."
    }
  ]
};
// === V11 : COMPLÉMENTS APPROFONDISSEMENT CIBLÉS (CH.7 — 0 HORS-SUJET) ===
window.CHAPTERS_DATA[7].m2.push(
  () => ({
    skillId: 'C7_ANOXIE_FOSSILE', skillLabel: 'Conditions de formation des combustibles fossiles',
    prompt: "Quelle condition géologique est indispensable pour qu'une biomasse ancienne se transforme en pétrole ou charbon au lieu de se décomposer entièrement ?",
    type: 'mcq',
    choices: [
      "Un enfouissement rapide en milieu pauvre en dioxygène (anoxique) soumis à forte pression et température",
      "Une exposition permanente à l'air libre et au vent pendant 10 ans",
      "Une congélation immédiate dans la banquise pendant un hiver",
      "Une combustion complète en présence d'un excès de dioxygène"
    ],
    answer: 0,
    hints: ["Que se passe-t-il si la matière organique reste en présence de dioxygène (décomposeurs) ?"],
    explanation: "Sans dioxygène (milieu anoxique), la matière organique enfouie échappe à la décomposition complète et se transforme lentement (millions d'années) sous l'effet de la pression et de la température."
  }),
  () => {
    const masse = SciFmt.pick([2, 3, 4, 5]);
    const pc = 43; // MJ/kg gazole
    const ener = masse * pc;
    return {
      skillId: 'C7_PC_PARAM', skillLabel: 'Énergie libérée par combustion (paramétré)',
      prompt: `Le pouvoir calorifique du gazole est de <strong>43 MJ/kg</strong>. Quelle énergie thermique (en <strong>MJ</strong>) libère la combustion complète de <strong>${masse} kg</strong> de gazole ?`,
      type: 'number', unit: 'MJ', answer: ener, displayAnswer: `${ener} MJ`,
      hints: ["Formule : E = m × PC (pouvoir calorifique).", `Calculez ${masse} × 43.`],
      explanation: `E = ${masse} kg × 43 MJ/kg = <strong>${ener} MJ</strong>.`
    };
  },
  () => ({
    skillId: 'C7_CO2_BILAN', skillLabel: 'Impact carbone des combustibles fossiles',
    prompt: "Pourquoi brûler du charbon ou du pétrole perturbe-t-il le cycle du carbone contrairement à une gestion durable du bois ?",
    type: 'mcq',
    choices: [
      "Cela relâche brutalement dans l'atmosphère du carbone piégé dans le sous-sol depuis des millions d'années",
      "La combustion du pétrole ne produit pas de CO₂, uniquement de l'eau",
      "Le bois ne contient aucun atome de carbone",
      "Le charbon absorbe le CO₂ atmosphérique lorsqu'il brûle"
    ],
    answer: 0,
    hints: ["Comparez l'échelle de temps de formation (millions d'années) et celle de la combustion (quelques siècles)."],
    explanation: "Les combustibles fossiles injectent dans l'atmosphère du carbone fossile stocké depuis des millions d'années, bien plus vite que les puits naturels ne peuvent l'absorber."
  }),
  () => ({
    skillId: 'C7_COMB_JUSTIFY', skillLabel: 'Justification · Origine solaire & non-renouvelable',
    prompt: "Expliquez en 1 à 2 phrases pourquoi les combustibles fossiles sont qualifiés d'« énergie solaire ancienne non renouvelable ».",
    type: 'justify',
    minGroups: 2,
    keywordGroups: [
      { label: 'photosynthèse / biomasse ancienne', terms: ['photosynthese', 'biomasse', 'vegeta', 'organisme', 'matiere organique'] },
      { label: 'millions d\'années / échelle géologique', terms: ['million', 'geologique', 'tres lent', 'lente'] },
      { label: 'épuisement / consommation rapide', terms: ['epuis', 'vite', 'rapide', 'renouvel'] }
    ],
    modelAnswer: "Ils proviennent de biomasse ancienne formée par photosynthèse il y a des millions d'années, et sont consommés infiniment plus vite qu'ils ne se reforment.",
    hints: ["Reliez leur origine (biomasse/photosynthèse) et leur durée de formation (millions d'années) à notre rythme de consommation."],
    explanation: "Issus de la <strong>photosynthèse ancienne</strong> enfouie sur des <strong>millions d'années</strong>, les combustibles fossiles sont consommés bien plus vite que leur vitesse de formation géologique."
  }),
  () => {
    const surf = SciFmt.pick([10, 15, 20, 25]);
    const pElec = Math.round(surf * 1000 * 0.20);
    return {
      skillId: 'C7_PV_SURF_PARAM', skillLabel: 'Puissance d\'un champ photovoltaïque (paramétré)',
      prompt: `Une toiture est équipée de <strong>${surf} m²</strong> de panneaux photovoltaïques de rendement <strong>20 %</strong> recevant un éclairement de <strong>1 000 W/m²</strong>. Quelle puissance électrique (en <strong>W</strong>) est produite ?`,
      type: 'number', unit: 'W', answer: pElec, displayAnswer: `${pElec} W`,
      hints: ["P_élec = Surface × Éclairement × Rendement.", `Calculez ${surf} × 1000 × 0,20.`],
      explanation: `P_élec = ${surf} × 1 000 × 0,20 = <strong>${pElec} W</strong> (soit ${(pElec/1000).toFixed(1).replace('.',',')} kW).`
    };
  }
);
window.CHAPTERS_DATA[7].notions[0].app_skills.push('C7_ANOXIE_FOSSILE');
window.CHAPTERS_DATA[7].notions[1].app_skills.push('C7_PC_PARAM', 'C7_CO2_BILAN', 'C7_COMB_JUSTIFY');
window.CHAPTERS_DATA[7].notions[2].app_skills.push('C7_PV_SURF_PARAM');
