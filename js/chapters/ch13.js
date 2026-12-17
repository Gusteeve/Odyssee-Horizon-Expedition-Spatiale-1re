/* ============================================================================
   ODYSSÉE HORIZON — EXPÉDITION SPATIALE 1re (Enseignement Scientifique)
   Chapitre 13 — Fichier modulaire autonome (Lelivrescolaire.fr 1re 2023)
   Contient : Fiche cours, 3 Grandes Notions (Découverte + Approfondissement),
              Tâche Finale complexe & Défi du Labo.
   ============================================================================ */
window.CHAPTERS_DATA = window.CHAPTERS_DATA || {};

CHAPTERS_DATA[13] = {
      missionTitle: "Clinique Auditive : Décibels, cochlée et protection en concert",
      labTitle: "Défi du Labo : Calculer le niveau sonore de plusieurs sources et l'atténuation",
      methodSheet: `
        <h4 style="color:#E11D48;margin:0 0 6px;">1. Anatomie de l'oreille &amp; perception</h4>
        <ul>
          <li><strong>Oreille externe</strong> (pavillon, conduit, tympan) : capte et dirige les vibrations aériennes.</li>
          <li><strong>Oreille moyenne</strong> (osselets : marteau, enclume, étrier) : amplifie et transmet les vibrations mécaniques.</li>
          <li><strong>Oreille interne (cochlée)</strong> : les <strong>cellules ciliées</strong> convertissent la vibration mécanique en <strong>message nerveux</strong> envoyé au cortex auditif. Ces cellules sont fragiles et <strong>ne se régénèrent pas</strong>.</li>
        </ul>
        <h4 style="color:#E11D48;margin:12px 0 6px;">2. Niveau d'intensité sonore &amp; protection</h4>
        <p><span class="math-inline">L = 10 × log₁₀(I / I₀)</span> (en dB) avec <span class="math-inline">I₀ = 10⁻¹² W/m²</span>. Règle d'or : <strong>doubler l'intensité I ajoute +3 dB</strong> ; multiplier I par 10 ajoute <strong>+10 dB</strong>.</p>
        <p>Seuil de danger : <strong>85 dB</strong> (exposition prolongée) ; seuil de douleur : <strong>120 dB</strong>. Des bouchons d'atténuation −20 dB divisent l'intensité sonore par 100 !</p>`,
      m1: [
        () => ({
          skillId: 'C13_COCHLEE', skillLabel: 'Rôle des cellules ciliées',
          prompt: "Dans quelle partie de l'oreille les vibrations mécaniques sont-elles transformées en <strong>message nerveux</strong> ?",
          type: 'mcq', choices: ["Dans la cochlée (oreille interne) grâce aux cellules ciliées", "Dans le tympan (oreille externe)", "Dans les osselets (oreille moyenne)", "Dans le pavillon"],
          answer: 0, explanation: "Les cellules ciliées de la cochlée assurent la transduction mécano-électrique vers le nerf auditif."
        }),
        () => ({
          skillId: 'C13_REGENERATION', skillLabel: 'Fragilité du capital auditif',
          prompt: "Pourquoi une exposition répétée à des sons trop forts entraîne-t-elle une surdité <strong>irréversible</strong> ?",
          type: 'mcq', choices: [
            "Les cellules ciliées détruites dans la cochlée ne se régénèrent pas chez l'humain",
            "Le pavillon de l'oreille rétrécit",
            "Le tympan se transforme en os",
            "Le cerveau oublie les fréquences graves"
          ], answer: 0, explanation: "Nous naissons avec un stock limité d'environ 15 000 cellules ciliées qui ne se renouvellent pas."
        }),
        () => {
          const L1 = SciFmt.pick([70, 80, 85, 90]);
          return {
            skillId: 'C13_PLUS3DB', skillLabel: 'Addition de deux sources identiques (+3 dB)',
            prompt: `Une enceinte produit un niveau sonore de <span class="math-inline">${L1} dB</span>. Quel niveau sonore obtient-on en allumant <strong>deux enceintes identiques</strong> côte à côte ?`,
            type: 'number', unit: 'dB', answer: L1 + 3, displayAnswer: `${L1 + 3} dB`,
            explanation: `Doubler l'intensité sonore ajoute +3 dB (et non pas ×2 !) : ${L1} + 3 = <strong>${L1 + 3} dB</strong>.`
          };
        },
        () => ({
          skillId: 'C13_SEUILS', skillLabel: 'Seuils de danger et de douleur',
          prompt: "Quels sont les seuils de <strong>danger</strong> (exposition prolongée) et de <strong>douleur</strong> pour l'oreille humaine ?",
          type: 'mcq', choices: ["Danger : 85 dB · Douleur : 120 dB", "Danger : 40 dB · Douleur : 80 dB", "Danger : 100 dB · Douleur : 200 dB"],
          answer: 0, explanation: "Dès 85 dB, le risque auditif dépend de la durée d'exposition ; à 120 dB, la lésion peut être immédiate."
        })
      ],
      m2: [
        () => {
          const L1 = SciFmt.pick([60, 75, 80]);
          return {
            skillId: 'C13_DIX_SOURCES', skillLabel: '10 sources identiques (+10 dB)',
            prompt: `Un violon joue à <span class="math-inline">${L1} dB</span>. Quel niveau sonore produisent <strong>10 violons identiques</strong> jouant ensemble ?`,
            type: 'number', unit: 'dB', answer: L1 + 10, displayAnswer: `${L1 + 10} dB`,
            hints: ["Multiplier l'intensité I par 10 ajoute 10 × log₁₀(10) = +10 dB.", `Ajoutez 10 dB à ${L1} dB.`],
            diagnose(raw) {
              if (SciFmt.matchNum(raw, L1 * 10, 0.02)) return "Piège classique ! Les décibels ne s'additionnent pas linéairement : 10 sources ajoutent +10 dB (pas ×10) !";
              return null;
            },
            explanation: `10 × I ⇒ +10 dB : ${L1} + 10 = <strong>${L1 + 10} dB</strong>.`
          };
        },
        () => {
          const exp = SciFmt.pick([-5, -4, -3]);
          const ans = (12 + exp) * 10;
          return {
            skillId: 'C13_LOG_CALC', skillLabel: 'Calculer L = 10 log(I / I₀)',
            prompt: `L'intensité sonore vaut <span class="math-inline">I = 10^(${exp}) W/m²</span> (avec <span class="math-inline">I₀ = 10⁻¹² W/m²</span>). Calculez le niveau sonore <span class="math-inline">L</span> en dB.`,
            type: 'number', unit: 'dB', answer: ans, displayAnswer: `${ans} dB`,
            hints: [`I / I₀ = 10^(${exp}) / 10⁻¹² = 10^(${12 + exp}).`, `L = 10 × (${12 + exp}).`],
            explanation: `L = 10 × log₁₀(10^${12+exp}) = 10 × ${12+exp} = <strong>${ans} dB</strong>.`
          };
        }
      ],
      m3: [
        () => ({
          skillId: 'C13_SVG_DB', skillLabel: 'Évaluer un risque sur l\'échelle des décibels',
          prompt: "Observez l'échelle ci-dessous (niveau mesuré en concert : <strong>102 dB</strong>). Quelle est la durée maximale d'exposition recommandée sans protection à ce niveau (règle : temps divisé par 2 chaque +3 dB à partir de 8 h à 85 dB) ?",
          svgHtml: SciSVG.decibelScale(102),
          type: 'mcq', choices: ["Environ 10 à 15 minutes seulement !", "8 heures sans aucun risque", "24 heures"],
          answer: 0, explanation: "Entre 85 dB et 102 dB (+17 dB ≈ 5 à 6 doublements), la durée sûre est divisée par ~50 : de 8 h on tombe à ~10 minutes !"
        })
      ],
      m4() {
        return [
          {
            dossier: "<strong>Clinique Auditive (1/4) :</strong> En concert, le niveau sonore devant la scène atteint <span class='math-inline'>105 dB</span>.",
            skillId: 'C13_M4_1', skillLabel: 'Effet de bouchons d\'oreille',
            prompt: "Un spectateur porte des bouchons filtrants offrant une atténuation de <strong>−20 dB</strong>. Quel niveau sonore perçoit son tympan ?",
            type: 'number', unit: 'dB', answer: 85, displayAnswer: '85 dB',
            hints: ["Soustrayez simplement l'atténuation en dB : 105 − 20."], explanation: "105 − 20 = <strong>85 dB</strong> (ramené au seuil de vigilance !)."
          },
          {
            dossier: "<strong>Clinique Auditive (2/4) :</strong> Une baisse de −20 dB correspond à une division de l'intensité sonore I par :",
            skillId: 'C13_M4_2', skillLabel: 'Facteur de réduction d\'intensité',
            prompt: "Par combien l'intensité acoustique I reçue par l'oreille est-elle divisée grâce à ces bouchons (−20 dB) ?",
            type: 'number', unit: '', answer: 100, displayAnswer: '100',
            hints: ["−10 dB divise par 10 ; −20 dB divise par 10²."], explanation: "10^(20/10) = 10² = <strong>100 fois moins d'énergie acoustique</strong> !"
          },
          {
            dossier: "<strong>Clinique Auditive (3/4) :</strong> S'éloigner des enceintes double la distance à la source (en champ libre, cela baisse le niveau d'environ −6 dB).",
            skillId: 'C13_M4_3', skillLabel: 'Atténuation géométrique',
            prompt: "De 105 dB à 2 m des enceintes, quel niveau obtient-on en reculant à 4 m ?",
            type: 'number', unit: 'dB', answer: 99, displayAnswer: '99 dB',
            hints: ["105 − 6."], explanation: "105 − 6 = <strong>99 dB</strong>."
          },
          {
            dossier: "<strong>Clinique Auditive (4/4) :</strong> Après un concert sans protection, un ami entend un sifflement persistant (acouphène).",
            skillId: 'C13_M4_4', skillLabel: 'Réflexe de prévention',
            prompt: "Quelle conduite adopter en cas d'acouphène ou de baisse auditive qui persiste après une nuit de repos ?",
            type: 'mcq', choices: ["Consulter rapidement un médecin / ORL (urgence auditive)", "Remettre ses écouteurs à fond pour masquer le sifflement", "Attendre 6 mois sans rien faire"],
            answer: 0, hints: ["Les cellules ciliées souffrent : une prise en charge précoce est essentielle."],
            explanation: "Un acouphène persistant après un traumatisme sonore nécessite un avis médical rapide."
          }
        ];
      },
      m5() {
        return [
          {
            dossier: "<strong>Défi du Labo (1/2) :</strong> Quatre motos identiques démarrent en même temps. Chacune émet seule <span class='math-inline'>84 dB</span>.",
            skillId: 'C13_LAB_1', skillLabel: '4 sources identiques (+6 dB)',
            prompt: "Quel est le niveau sonore total produit par les 4 motos ensemble ?",
            type: 'number', unit: 'dB', answer: 90, displayAnswer: '90 dB',
            explanation: "4 = 2 × 2 ⇒ +3 dB + 3 dB = +6 dB ⇒ 84 + 6 = <strong>90 dB</strong>."
          },
          {
            dossier: "<strong>Défi du Labo (2/2) :</strong> L'oreille humaine perçoit les fréquences approximativement entre :",
            skillId: 'C13_LAB_2', skillLabel: 'Domaine audible humain',
            prompt: "Quel est l'intervalle de fréquences audibles par une oreille humaine jeune et saine ?",
            type: 'mcq', choices: ["20 Hz à 20 000 Hz (20 kHz)", "0 Hz à 440 Hz", "100 kHz à 1 000 kHz"],
            answer: 0, explanation: "En dessous de 20 Hz : infrasons ; au-dessus de 20 kHz : ultrasons."
          }
        ];
      }
    };

// === V8 : PARCOURS STRUCTURÉ PAR GRANDES NOTIONS (CLASSE & MAISON) ===
window.CHAPTERS_DATA[13].notions = [
  {
    "id": "n1",
    "num": 1,
    "title": "De l'oreille externe à la cochlée",
    "subtitle": "Tympan, osselets, cellules ciliées non régénérables & cerveau",
    "problematique": "Comment une vibration de l'air est-elle transformée en message nerveux interprété par le cerveau, et pourquoi sa fragilité est-elle irréversible ?",
    "docBadge": "DOC. COURS · CH.13 — ACTIVITÉ 1",
    "docContent": "<strong>Trajet du son dans l'appareil auditif :</strong><br>\n      • <strong>Oreille externe</strong> : pavillon + conduit auditif captent l'onde sonore et font vibrer le <strong>tympan</strong>.<br>\n      • <strong>Oreille moyenne</strong> : la chaîne des <strong>3 osselets</strong> (marteau, enclume, étrier) amplifie et transmet les vibrations mécaniques.<br>\n      • <strong>Oreille interne (cochlée)</strong> : les <strong>cellules ciliées</strong> convertissent les vibrations en <strong>messages nerveux électriques</strong> transmis au cortex auditif par le nerf auditif.<br>\n      • <strong>Fragilité majeure</strong> : notre stock de ~15 000 cellules ciliées est <strong>définitif (non régénérable)</strong> ; détruites par un bruit excessif, elles causent surdité ou acouphènes définitifs.",
    "retenir": "L'onde sonore fait vibrer le tympan puis les osselets jusqu'à la cochlée, où les cellules ciliées génèrent un message nerveux. Ces cellules ne se régénèrent pas : toute lésion auditive est irréversible.",
    "decouverte": [
      {
        "skillId": "C13_DEC_N1_1",
        "skillLabel": "Découverte : Rôle de la cochlée",
        "prompt": "Dans quelle partie de l'oreille les vibrations mécaniques sont-elles converties en messages nerveux électriques ?",
        "type": "mcq",
        "choices": [
          "Dans la cochlée (oreille interne), grâce aux cellules ciliées",
          "Dans le pavillon de l'oreille externe",
          "Dans le tympan uniquement",
          "Dans les os du crâne"
        ],
        "answer": 0,
        "explanation": "Les cellules ciliées de la cochlée jouent le rôle de transducteurs mécano-électriques."
      },
      {
        "skillId": "C13_DEC_N1_2",
        "skillLabel": "Découverte : Irréversibilité des lésions",
        "prompt": "Pourquoi les dommages causés par une exposition prolongée à une musique trop forte sont-ils définitifs chez l'humain ?",
        "type": "mcq",
        "choices": [
          "Parce que les cellules ciliées détruites ne se régénèrent pas",
          "Parce que le tympan ne peut jamais cicatriser",
          "Parce que le nerf auditif disparaît en 24 h",
          "Parce que l'air ne rentre plus dans l'oreille"
        ],
        "answer": 0,
        "explanation": "Nous naissons avec un capital fixe de cellules ciliées qui ne se renouvelle jamais."
      },
      {
        "skillId": "C13_DEC_N1_3",
        "skillLabel": "Découverte : Bande passante humaine",
        "prompt": "Quelle est la plage approximative des fréquences audibles par une oreille humaine jeune et en bonne santé ?",
        "type": "mcq",
        "choices": [
          "De 20 Hz à 20 000 Hz (20 kHz)",
          "De 0 Hz à 500 Hz",
          "De 1 000 Hz à 100 000 Hz",
          "Uniquement autour de 440 Hz"
        ],
        "answer": 0,
        "explanation": "L'audition humaine s'étend environ de 20 Hz (graves) à 20 000 Hz (aigus), limite haute qui baisse avec l'âge."
      }
    ],
    "app_skills": [
      "C13_COCHLEE",
      "C13_REGENERATION"
    ]
  },
  {
    "id": "n2",
    "num": 2,
    "title": "Intensité sonore & échelle logarithmique des décibels",
    "subtitle": "L = 10·log(I/I₀), règle du +3 dB (×2) et +10 dB (×10)",
    "problematique": "Pourquoi deux enceintes de 80 dB chacune ne produisent-elles pas 160 dB mais seulement 83 dB ?",
    "docBadge": "DOC. COURS · CH.13 — ACTIVITÉ 2",
    "docContent": "<strong>Échelle logarithmique du niveau d'intensité sonore L :</strong><br>\n      • <strong>L = 10 × log(I / I₀)</strong>, en décibels (dB), avec I₀ = 10⁻¹² W/m² (seuil d'audibilité = 0 dB).<br>\n      • Les décibels ne s'additionnent <strong>jamais</strong> directement ! Ce sont les intensités I (en W/m²) qui s'additionnent :<br>\n      • <strong>2 sources identiques</strong> (I × 2) ⇒ <strong>L + 3 dB</strong>.<br>\n      • <strong>10 sources identiques</strong> (I × 10) ⇒ <strong>L + 10 dB</strong>.",
    "retenir": "Le niveau sonore L = 10·log(I/I₀) suit une échelle logarithmique : doubler l'intensité sonore ajoute +3 dB, la multiplier par 10 ajoute +10 dB. Les niveaux en dB ne s'additionnent jamais directement.",
    "decouverte": [
      {
        "skillId": "C13_DEC_N2_1",
        "skillLabel": "Découverte : Addition de 2 sources identiques",
        "prompt": "Une trompette produit un niveau sonore de 85 dB. Quel niveau sonore (en dB) produisent <strong>2 trompettes identiques</strong> jouant ensemble ?",
        "type": "number",
        "unit": "dB",
        "answer": 88,
        "displayAnswer": "88 dB",
        "explanation": "Doubler l'intensité sonore ajoute +3 dB : 85 + 3 = <strong>88 dB</strong> (et non 170 dB !)."
      },
      {
        "skillId": "C13_DEC_N2_2",
        "skillLabel": "Découverte : Addition de 10 sources identiques",
        "prompt": "Un violon produit 70 dB. Quel niveau sonore (en dB) produisent <strong>10 violons identiques</strong> jouant à l'unisson ?",
        "type": "number",
        "unit": "dB",
        "answer": 80,
        "displayAnswer": "80 dB",
        "explanation": "Multiplier l'intensité par 10 ajoute +10 dB : 70 + 10 = <strong>80 dB</strong>."
      },
      {
        "skillId": "C13_DEC_N2_3",
        "skillLabel": "Découverte : Seuil d'audibilité",
        "prompt": "À quel niveau sonore en décibels correspond le seuil d'audibilité humain I₀ = 10⁻¹² W/m² ?",
        "type": "number",
        "unit": "dB",
        "answer": 0,
        "displayAnswer": "0 dB",
        "explanation": "L = 10 × log(I₀ / I₀) = 10 × log(1) = <strong>0 dB</strong>."
      }
    ],
    "app_skills": [
      "C13_PLUS3DB",
      "C13_DIX_SOURCES",
      "C13_LOG_CALC"
    ]
  },
  {
    "id": "n3",
    "num": 3,
    "title": "Seuils de danger, durée d'exposition & prévention",
    "subtitle": "Seuil 85 dB, dose sonore (temps ÷ 2 tous les +3 dB) & protections",
    "problematique": "Pourquoi une musique à 94 dB est-elle déjà dangereuse au bout d'une heure alors qu'à 85 dB on peut l'écouter 8 heures ?",
    "docBadge": "DOC. COURS · CH.13 — ACTIVITÉ 3",
    "docContent": "<strong>Dose sonore = Niveau × Durée d'exposition :</strong><br>\n      • <strong>Seuil de danger</strong> : <strong>85 dB</strong> (exposition maximale sans risque ≈ 8 h/jour).<br>\n      • <strong>Règle de la dose sonore</strong> : à chaque fois que le niveau augmente de <strong>+3 dB</strong>, l'intensité double, donc la <strong>durée maximale tolérable est divisée par 2</strong> (85 dB → 8 h ; 88 dB → 4 h ; 91 dB → 2 h ; 94 dB → 1 h ; 100 dB → 15 min !).<br>\n      • <strong>Seuil de douleur</strong> : <strong>120 dB</strong> (lésion immédiate).<br>\n      • <strong>Prévention</strong> : bouchons d'oreilles, pauses au calme, s'éloigner des enceintes, limiter le volume du casque.",
    "retenir": "Le danger auditif dépend du niveau sonore (seuil 85 dB, douleur 120 dB) ET de la durée d'exposition : chaque hausse de +3 dB divise par 2 le temps d'écoute sans risque. Bouchons, distance et pauses protègent le capital auditif.",
    "decouverte": [
      {
        "skillId": "C13_DEC_N3_1",
        "skillLabel": "Découverte : Seuils de danger et de douleur",
        "prompt": "À partir de quels niveaux sonores situe-t-on le seuil de danger (exposition prolongée) et le seuil de douleur ?",
        "type": "mcq",
        "choices": [
          "Danger à 85 dB · Douleur à 120 dB",
          "Danger à 40 dB · Douleur à 60 dB",
          "Danger à 120 dB · Douleur à 200 dB",
          "Il n'y a aucun danger sous 110 dB"
        ],
        "answer": 0,
        "explanation": "85 dB marque le seuil de danger pour une écoute prolongée (8 h) et 120 dB le seuil de douleur immédiate."
      },
      {
        "skillId": "C13_DEC_N3_2",
        "skillLabel": "Découverte : Durée maximale d'exposition",
        "prompt": "La durée maximale sans risque est de 8 h à 85 dB. Sachant qu'elle est divisée par 2 tous les +3 dB, quelle est-elle (en heures) à <strong>88 dB</strong> ?",
        "type": "number",
        "unit": "heures",
        "answer": 4,
        "displayAnswer": "4 heures",
        "explanation": "85 + 3 = 88 dB ⇒ temps divisé par 2 : 8 / 2 = <strong>4 heures</strong>."
      },
      {
        "skillId": "C13_DEC_N3_3",
        "skillLabel": "Découverte : Bon réflexe en concert",
        "prompt": "Lors d'un concert à 100 dB, quelle mesure protège efficacement les cellules ciliées ?",
        "type": "mcq",
        "choices": [
          "Porter des bouchons d'oreilles, s'éloigner des enceintes et faire des pauses au calme",
          "Se coller aux enceintes pour mieux entendre les basses",
          "Écouter de la musique au casque juste après pour rééquilibrer",
          "Mettre les mains dans ses poches"
        ],
        "answer": 0,
        "explanation": "Atténuer le niveau (bouchons + distance) et accorder des pauses au calme réduit drastiquement la dose sonore reçue."
      }
    ],
    "app_skills": [
      "C13_SEUILS",
      "C13_SVG_DB"
    ]
  }
];
window.CHAPTERS_DATA[13].tacheFinale = window.CHAPTERS_DATA[13].m4;

// === V9 : CLASSE INVERSÉE (CAPSULE VIDÉO + BANQUE QCM UNIQUE) ===
window.CHAPTERS_DATA[13].classeInversee = {
  "title": "Entendre et protéger son audition — 1re Enseignement scientifique",
  "channel": "La science infuse",
  "duration": "3 min 03",
  "youtubeId": "X7N571Q1WK4",
  "url": "https://www.youtube.com/watch?v=X7N571Q1WK4",
  "objectif": "Suivre le trajet du son dans les trois parties de l'oreille jusqu'au cortex auditif et comprendre pourquoi les lésions auditives sont irréversibles.",
  "pool": [
    {
      "skillId": "C13_VID_1",
      "skillLabel": "Vidéo Ch.13 · Bande passante humaine",
      "prompt": "Quelle est la plage approximative des fréquences audibles par l'oreille humaine ?",
      "type": "mcq",
      "choices": [
        "De 0 Hz à 100 Hz",
        "De 20 Hz à 20 000 Hz (20 kHz)",
        "De 20 000 Hz à 100 000 Hz",
        "De 500 Hz à 2 000 Hz"
      ],
      "answer": 1,
      "explanation": "Les basses fréquences (~20 Hz) sont les sons graves et les hautes (~20 kHz) les sons aigus."
    },
    {
      "skillId": "C13_VID_2",
      "skillLabel": "Vidéo Ch.13 · Oreille externe",
      "prompt": "Quel est le rôle du pavillon et du conduit auditif (oreille externe) ?",
      "type": "mcq",
      "choices": [
        "Produire le message nerveux",
        "Fabriquer les osselets",
        "Capter les ondes sonores et les diriger vers le tympan",
        "Interpréter les paroles"
      ],
      "answer": 2,
      "explanation": "L'oreille externe canalise les variations de pression de l'air jusqu'au tympan."
    },
    {
      "skillId": "C13_VID_3",
      "skillLabel": "Vidéo Ch.13 · Oreille moyenne",
      "prompt": "Quels éléments de l'oreille moyenne transmettent les vibrations du tympan à l'oreille interne ?",
      "type": "mcq",
      "choices": [
        "Les cellules ciliées",
        "Le nerf optique",
        "Les cordes vocales",
        "Les trois osselets : marteau, enclume et étrier"
      ],
      "answer": 3,
      "explanation": "La chaîne des 3 osselets amplifie et transmet les vibrations mécaniques jusqu'à la cochlée."
    },
    {
      "skillId": "C13_VID_4",
      "skillLabel": "Vidéo Ch.13 · Rôle de la cochlée",
      "prompt": "Que font les cellules ciliées situées dans la cochlée (oreille interne) ?",
      "type": "mcq",
      "choices": [
        "Elles transforment les vibrations mécaniques en message nerveux électrique",
        "Elles régénèrent le tympan",
        "Elles produisent des sons",
        "Elles bloquent les bruits forts"
      ],
      "answer": 0,
      "explanation": "Les cellules ciliées traduisent le mouvement mécanique en influx nerveux envoyé par le nerf auditif."
    },
    {
      "skillId": "C13_VID_5",
      "skillLabel": "Vidéo Ch.13 · Traitement cérébral",
      "prompt": "Quelle région du cerveau reçoit le message nerveux auditif pour interpréter voix et musique ?",
      "type": "mcq",
      "choices": [
        "Le cervelet uniquement",
        "Le cortex auditif (dans le lobe temporal)",
        "La rétine",
        "La moelle épinière"
      ],
      "answer": 1,
      "explanation": "Le nerf auditif achemine les messages au cortex auditif du lobe temporal."
    },
    {
      "skillId": "C13_VID_6",
      "skillLabel": "Vidéo Ch.13 · Irréversibilité",
      "prompt": "Pourquoi une destruction des cellules ciliées par un son trop fort entraîne-t-elle une perte auditive définitive ?",
      "type": "mcq",
      "choices": [
        "Parce que l'air ne peut plus vibrer",
        "Parce que les osselets fondent",
        "Parce que les cellules ciliées ne se régénèrent pas chez l'être humain",
        "Parce que le cerveau oublie les sons"
      ],
      "answer": 2,
      "explanation": "Notre capital de cellules ciliées est fixe dès la naissance : toute cellule détruite est perdue à jamais."
    },
    {
      "skillId": "C13_VID_7",
      "skillLabel": "Vidéo Ch.13 · Facteurs de risque",
      "prompt": "Quels paramètres déterminent le danger d'une exposition sonore au-delà de 80–85 dB ?",
      "type": "mcq",
      "choices": [
        "Uniquement le style de musique",
        "L'heure de la journée",
        "La couleur des enceintes",
        "Le niveau sonore (dB), la durée d'exposition et la distance à la source"
      ],
      "answer": 3,
      "explanation": "Le risque dépend de la dose sonore : plus le niveau est élevé, plus la durée tolérable diminue vite (÷2 tous les +3 dB)."
    },
    {
      "skillId": "C13_VID_8",
      "skillLabel": "Vidéo Ch.13 · Règle du +3 dB",
      "prompt": "Si l'on double le nombre de sources sonores identiques (intensité × 2), de combien augmente le niveau en décibels ?",
      "type": "mcq",
      "choices": [
        "De +3 dB",
        "De +10 dB",
        "De +30 dB",
        "Il est multiplié par 2"
      ],
      "answer": 0,
      "explanation": "L'échelle des décibels est logarithmique : doubler l'intensité sonore ajoute exactement +3 dB."
    }
  ]
};
// === V11 : COMPLÉMENTS APPROFONDISSEMENT CIBLÉS (CH.13 — 0 HORS-SUJET) ===
window.CHAPTERS_DATA[13].m2.push(
  () => ({
    skillId: 'C13_OSSELETS_ROLE', skillLabel: 'Rôle de l\'oreille moyenne (osselets)',
    prompt: "Quel est le rôle principal de la chaîne des trois osselets (marteau, enclume, étrier) dans l'oreille moyenne ?",
    type: 'mcq',
    choices: [
      "Transmettre et amplifier mécaniquement les vibrations du tympan vers l'oreille interne (cochlée)",
      "Produire directement les messages nerveux vers le cerveau",
      "Filtrer les couleurs de la lumière",
      "Régénérer les cellules ciliées détruites"
    ],
    answer: 0,
    hints: ["L'oreille moyenne assure le couplage mécanique entre l'air (tympan) et le liquide de la cochlée."],
    explanation: "Les trois osselets transmettent et amplifient les vibrations mécaniques du tympan jusqu'à la fenêtre ovale de la cochlée."
  }),
  () => ({
    skillId: 'C13_CILIEES_JUSTIFY', skillLabel: 'Justification · Surdité irréversible',
    prompt: "Expliquez en 1 à 2 phrases pourquoi une exposition répétée à des sons très forts (concert, casque à fond) peut entraîner une perte auditive définitive.",
    type: 'justify',
    minGroups: 2,
    keywordGroups: [
      { label: 'cellules ciliées / cochlée', terms: ['ciliee', 'cochlee', 'oreille interne'] },
      { label: 'détruites / non régénérables', terms: ['detruit', 'endommage', 'regener', 'renouvel', 'irreversib', 'definiti'] }
    ],
    modelAnswer: "Les vibrations trop intenses détruisent les cellules ciliées de la cochlée, qui forment un stock limité et ne se régénèrent pas chez l'humain.",
    hints: ["Nommez les cellules sensorielles de la cochlée et leur propriété biologique vis-à-vis de la régénération."],
    explanation: "Les <strong>cellules ciliées</strong> de la cochlée, qui traduisent les vibrations en signaux nerveux, sont <strong>détruites</strong> par les surcharges sonores et <strong>ne se régénèrent pas</strong>."
  }),
  () => {
    const baseDb = SciFmt.pick([70, 75, 80, 85]);
    const doubled = baseDb + 3;
    return {
      skillId: 'C13_DB_ADD_PARAM', skillLabel: 'Addition de 2 sources identiques (paramétré)',
      prompt: `Une enceinte seule produit un niveau sonore de <strong>${baseDb} dB</strong>. Quel niveau sonore (en <strong>dB</strong>) mesure-t-on si l'on allume une <strong>deuxième enceinte identique</strong> au même endroit ?`,
      type: 'number', unit: 'dB', answer: doubled, displayAnswer: `${doubled} dB`,
      hints: ["Doubler l'intensité sonore I ajoute toujours +3 dB (on n'additionne jamais les décibels !).", `Calculez ${baseDb} + 3.`],
      diagnose(raw) { if (SciFmt.matchNum(raw, baseDb * 2, 0.02)) return "Piège classique : les décibels suivent une échelle logarithmique, on n'additionne pas ! 2 sources identiques = +3 dB."; return null; },
      explanation: `2 sources identiques ⇒ I est multipliée par 2 ⇒ L augmente de +3 dB : ${baseDb} + 3 = <strong>${doubled} dB</strong>.`
    };
  },
  () => {
    const step = SciFmt.pick([1, 2, 3]);
    const db = 85 + step * 3;
    const h = 8 / Math.pow(2, step);
    return {
      skillId: 'C13_DUREE_DIV2_PARAM', skillLabel: 'Durée maximale d\'exposition (paramétré)',
      prompt: `La durée maximale d'exposition sans risque est de <strong>8 heures à 85 dB</strong>, et elle est divisée par 2 à chaque hausse de +3 dB. Quelle est la durée maximale (en <strong>heures</strong>) à <strong>${db} dB</strong> ?`,
      type: 'number', unit: 'h', answer: h, displayAnswer: `${h} h`,
      hints: [`${db} dB = 85 dB + ${step} × 3 dB.`, `Divisez 8 heures par 2^${step} (= ${Math.pow(2, step)}).`],
      explanation: `Une hausse de +${step * 3} dB divise la durée autorisée par ${Math.pow(2, step)} : 8 / ${Math.pow(2, step)} = <strong>${h} h</strong>.`
    };
  },
  () => ({
    skillId: 'C13_PROTECTION_CONCERT', skillLabel: 'Gestes de prévention auditive',
    prompt: "Lors d'un concert à 100 dB, quelle combinaison de comportements protège efficacement votre capital auditif ?",
    type: 'mcq',
    choices: [
      "Porter des bouchons d'oreilles adaptés, s'éloigner des enceintes et faire des pauses au calme",
      "Se coller aux caissons de basses pour habituer les tympans",
      "Écouter de la musique forte au casque juste après le concert",
      "Boire de l'eau froide pour régénérer la cochlée"
    ],
    answer: 0,
    hints: ["Atténuation (bouchons), distance aux enceintes et pauses de récupération."],
    explanation: "S'éloigner des enceintes, porter des bouchons filtrants et accorder des pauses au calme réduisent fortement la dose sonore reçue par la cochlée."
  })
);
window.CHAPTERS_DATA[13].notions[0].app_skills.push('C13_OSSELETS_ROLE', 'C13_CILIEES_JUSTIFY');
window.CHAPTERS_DATA[13].notions[1].app_skills.push('C13_DB_ADD_PARAM');
window.CHAPTERS_DATA[13].notions[2].app_skills.push('C13_DUREE_DIV2_PARAM', 'C13_PROTECTION_CONCERT');
