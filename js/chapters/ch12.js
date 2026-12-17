/* ============================================================================
   ODYSSÉE HORIZON — EXPÉDITION SPATIALE 1re (Enseignement Scientifique)
   Chapitre 12 — Fichier modulaire autonome (Lelivrescolaire.fr 1re 2023)
   Contient : Fiche cours, 3 Grandes Notions (Découverte + Approfondissement),
              Tâche Finale complexe & Défi du Labo.
   ============================================================================ */
window.CHAPTERS_DATA = window.CHAPTERS_DATA || {};

CHAPTERS_DATA[12] = {
      missionTitle: "Studio Numérique : Échantillonnage, compression MP3 et empreinte énergétique",
      labTitle: "Défi du Labo : Optimiser la taille d'un fichier audio stéréo et son taux de compression",
      methodSheet: `
        <h4 style="color:#E11D48;margin:0 0 6px;">1. Numérisation d'un signal analogique</h4>
        <p>Un son est un signal <strong>analogique</strong> (continu). Sa numérisation (discrétisation) comprend deux étapes :</p>
        <ul>
          <li><strong>Échantillonnage</strong> : prélèvement à intervalles réguliers de fréquence <span class="math-inline">f_e</span> (ex : CD = <strong>44,1 kHz</strong>). Pour fidélité, <span class="math-inline">f_e ≥ 2 × f_max</span> (théorème de Shannon).</li>
          <li><strong>Quantification</strong> : attribution d'une valeur codée sur <span class="math-inline">n</span> bits (soit <span class="math-inline">2ⁿ</span> niveaux possibles, ex : 16 bits = 65 536 niveaux).</li>
        </ul>
        <h4 style="color:#E11D48;margin:12px 0 6px;">2. Taille de fichier, compression &amp; impact</h4>
        <p><span class="math-inline">t (bits) = f_e × n × Δt × N_voies</span> (1 octet = <strong>8 bits</strong> ; 1 Mo = 10⁶ octets ; Stéréo = 2 voies).</p>
        <p><strong>Taux de compression</strong> : <span class="math-inline">τ = t_finale / t_initiale</span>. La compression <em>avec perte</em> (MP3, AAC) supprime des fréquences peu audibles. Les serveurs et réseaux de streaming consomment de l'électricité (impact environnemental non négligeable).</p>`,
      m1: [
        () => ({
          skillId: 'C12_ETAPES', skillLabel: 'Étapes de la numérisation',
          prompt: "Quelles sont les deux étapes fondamentales permettant de numériser un signal sonore analogique ?",
          type: 'mcq', choices: ["L'échantillonnage et la quantification", "La fusion et la fission", "La triangulation et l'orthodromie", "La respiration et la fermentation"],
          answer: 0, explanation: "On échantillonne dans le temps (f_e) puis on quantifie l'amplitude sur n bits."
        }),
        () => {
          const bits = SciFmt.pick([4, 8, 10]);
          const niv = Math.pow(2, bits);
          return {
            skillId: 'C12_QUANTIF', skillLabel: 'Nombre de niveaux de quantification',
            prompt: `Une quantification est réalisée sur <span class="math-inline">n = ${bits} bits</span>. Combien de valeurs (niveaux) différentes peut prendre chaque échantillon ?`,
            type: 'number', unit: 'niveaux', answer: niv, displayAnswer: String(niv),
            explanation: `Sur ${bits} bits, il y a 2<sup>${bits}</sup> = <strong>${niv} niveaux</strong>.`
          };
        },
        () => ({
          skillId: 'C12_SHANNON', skillLabel: 'Fréquence d\'échantillonnage CD',
          prompt: "L'oreille humaine entend jusqu'à ~20 kHz. Pourquoi les CD audio utilisent-ils une fréquence d'échantillonnage de <strong>44,1 kHz</strong> ?",
          type: 'mcq', choices: [
            "Parce qu'il faut échantillonner à au moins le double de la fréquence maximale du signal (f_e ≥ 2 × 20 kHz)",
            "Parce que 44,1 kHz est la fréquence du La₃",
            "Pour réduire la taille du fichier au minimum",
            "Parce qu'un octet contient 44 bits"
          ], answer: 0, explanation: "Condition de Shannon-Nyquist : f_e ≥ 2 × f_max = 40 kHz → d'où le standard 44,1 kHz."
        }),
        () => ({
          skillId: 'C12_IMPACT', skillLabel: 'Impact environnemental du numérique',
          prompt: "Pourquoi le streaming audio/vidéo intensif a-t-il un impact environnemental mesurable ?",
          type: 'mcq', choices: [
            "Les data centers, réseaux et terminaux consomment de l'électricité et des ressources pour stocker et transférer les données",
            "Les fichiers MP3 libèrent directement du CO₂ dans les écouteurs",
            "La numérisation détruit la couche d'ozone"
          ], answer: 0, explanation: "Chaque octet stocké et transféré mobilise des infrastructures informatiques énergivores."
        })
      ],
      m2: [
        () => {
          const fe = 10000; // 10 kHz
          const n = 8; // 8 bits = 1 octet
          const dt = SciFmt.pick([10, 20, 30]);
          const voies = 2; // stéréo
          const ko = (fe * n * dt * voies) / 8 / 1000;
          return {
            skillId: 'C12_TAILLE_ST', skillLabel: 'Calculer la taille d\'un fichier audio stéréo',
            prompt: `Un son <strong>stéréo (2 voies)</strong> de durée <span class="math-inline">${dt} s</span> est numérisé à <span class="math-inline">f_e = 10 kHz</span> sur <span class="math-inline">8 bits</span>. Quelle est sa taille en <strong>ko</strong> (1 ko = 1 000 octets) ?`,
            type: 'number', unit: 'ko', answer: ko, displayAnswer: `${ko} ko`,
            hints: ["t (bits) = 10 000 × 8 × " + dt + " × 2.", "Divisez par 8 pour avoir des octets, puis par 1 000 pour avoir des ko."],
            diagnose(raw) {
              if (SciFmt.matchNum(raw, ko / 2, 0.03)) return "Attention : le son est en STÉRÉO (N_voies = 2) ! Vous avez oublié le facteur ×2.";
              if (SciFmt.matchNum(raw, ko * 8, 0.03)) return "Attention : vous avez donné le résultat en kilobits (kb) ! Divisez par 8 pour obtenir des kilo-octets (ko).";
              return null;
            },
            explanation: `t = 10 000 × 8 × ${dt} × 2 = ${fe*n*dt*voies} bits = ${fe*dt*voies} octets = <strong>${ko} ko</strong>.`
          };
        },
        () => {
          const ti = SciFmt.pick([40, 50, 60]);
          const tf = ti / 10;
          return {
            skillId: 'C12_TAUX_COMP', skillLabel: 'Calculer un taux de compression',
            prompt: `Un fichier WAV de <span class="math-inline">${ti} Mo</span> est compressé en MP3 de <span class="math-inline">${tf} Mo</span>. Quel est le taux de compression <span class="math-inline">τ = t_f / t_i</span> (en décimal, ex : 0,25) ?`,
            type: 'number', unit: '', answer: 0.1, displayAnswer: '0,10 (soit 10 %)',
            hints: [`Calculez τ = ${tf} / ${ti}.`],
            explanation: `τ = ${tf} / ${ti} = <strong>0,10</strong> (le fichier compressé ne pèse plus que 10 % de la taille initiale).`
          };
        }
      ],
      m3: [
        () => ({
          skillId: 'C12_SVG_NUM', skillLabel: 'Interpréter un schéma d\'échantillonnage',
          prompt: "Sur le schéma de numérisation ci-dessous, comment peut-on améliorer la <strong>fidélité</strong> du signal numérique par rapport au signal analogique gris ?",
          svgHtml: SciSVG.audioSampling('44,1 kHz', 16),
          type: 'mcq', choices: [
            "En augmentant la fréquence d'échantillonnage f_e et/ou le nombre de bits n de quantification",
            "En diminuant f_e et le nombre de bits n",
            "En passant de la stéréo au mono"
          ], answer: 0, explanation: "Plus f_e est élevée et plus n est grand, plus la courbe en escalier épouse finement le signal analogique (au prix d'un fichier plus lourd)."
        })
      ],
      m4() {
        return [
          {
            dossier: "<strong>Studio Numérique (1/4) :</strong> Un morceau de <strong>3 minutes (180 s)</strong> est enregistré en qualité CD : <span class='math-inline'>f_e = 44 100 Hz</span>, <span class='math-inline'>n = 16 bits</span>, <strong>stéréo (2 voies)</strong>.",
            skillId: 'C12_M4_1', skillLabel: 'Débit binaire CD',
            prompt: "Quel est le débit en bits par seconde (bit/s) pour 1 seconde de ce CD stéréo ?",
            type: 'number', unit: 'bit/s', answer: 1411200, displayAnswer: '1 411 200 bit/s',
            hints: ["44 100 × 16 × 2."], explanation: "44 100 × 16 × 2 = <strong>1 411 200 bit/s</strong> (~1,41 Mbit/s)."
          },
          {
            dossier: "<strong>Studio Numérique (2/4) :</strong> Sur une durée de 180 secondes, cela représente <span class='math-inline'>254 016 000 bits</span>.",
            skillId: 'C12_M4_2', skillLabel: 'Taille en Mo',
            prompt: "Convertissez cette taille en <strong>méga-octets (Mo)</strong> (arrondi à 1 décimale ; 1 octet = 8 bits, 1 Mo = 10⁶ octets).",
            type: 'number', unit: 'Mo', answer: 31.8, displayAnswer: '31,8 Mo',
            hints: ["Divisez 254 016 000 par 8, puis par 1 000 000."], explanation: "254 016 000 / 8 / 10⁶ ≈ <strong>31,8 Mo</strong>."
          },
          {
            dossier: "<strong>Studio Numérique (3/4) :</strong> On compresse ce fichier de 31,8 Mo en MP3 avec un taux de compression <span class='math-inline'>τ = 0,10</span>.",
            skillId: 'C12_M4_3', skillLabel: 'Taille après compression',
            prompt: "Quelle est la taille du fichier MP3 (en Mo, à 2 décimales) ?",
            type: 'number', unit: 'Mo', answer: 3.18, displayAnswer: '3,18 Mo',
            hints: ["31,8 × 0,10."], explanation: "31,8 × 0,10 = <strong>3,18 Mo</strong> (10 fois plus léger !)."
          },
          {
            dossier: "<strong>Studio Numérique (4/4) :</strong> Un auditeur écoute ce morceau 50 fois par mois.",
            skillId: 'C12_M4_4', skillLabel: 'Sobriété numérique',
            prompt: "Quelle pratique réduit le plus l'impact énergétique sur les réseaux ?",
            type: 'mcq', choices: ["Télécharger le fichier compressé localement une fois plutôt que de le streamer en boucle en haute définition vidéo", "Le regarder en 4K sur YouTube à chaque écoute", "L'écouter uniquement en format WAV non compressé en 5G"],
            answer: 0, hints: ["Éviter les transferts réseau redondants économise l'énergie des serveurs et antennes."],
            explanation: "Le stockage local pour les écoutes répétées et l'audio seul (sans vidéo) réduisent fortement le trafic réseau."
          }
        ];
      },
      m5() {
        return [
          {
            dossier: "<strong>Défi du Labo (1/2) :</strong> Un dictaphone mono (1 voie) échantillonne la voix à <span class='math-inline'>f_e = 8 000 Hz</span> sur <span class='math-inline'>8 bits</span>.",
            skillId: 'C12_LAB_1', skillLabel: 'Fréquence max restituée',
            prompt: "D'après le critère de Shannon (<span class='math-inline'>f_e ≥ 2 f_max</span>), quelle est la fréquence sonore maximale (en Hz) correctement restituée ?",
            type: 'number', unit: 'Hz', answer: 4000, displayAnswer: '4 000 Hz',
            explanation: "f_max = f_e / 2 = 8 000 / 2 = <strong>4 000 Hz</strong> (suffisant pour la parole humaine !)."
          },
          {
            dossier: "<strong>Défi du Labo (2/2) :</strong> Ce dictaphone enregistre pendant <strong>100 secondes</strong>.",
            skillId: 'C12_LAB_2', skillLabel: 'Taille en ko',
            prompt: "Quelle est la taille du fichier (en ko, 1 ko = 1 000 octets) ?",
            type: 'number', unit: 'ko', answer: 800, displayAnswer: '800 ko',
            explanation: "8 000 × 8 × 100 / 8 = 800 000 octets = <strong>800 ko</strong>."
          }
        ];
      }
    };

// === V8 : PARCOURS STRUCTURÉ PAR GRANDES NOTIONS (CLASSE & MAISON) ===
window.CHAPTERS_DATA[12].notions = [
  {
    "id": "n1",
    "num": 1,
    "title": "Échantillonnage & théorème de Shannon",
    "subtitle": "Discrétisation temporelle (f_e) & condition de fidélité f_e ≥ 2·f_max",
    "problematique": "À quelle cadence minimale faut-il mesurer un signal sonore analogique pour le numériser sans perte d'aigus ?",
    "docBadge": "DOC. COURS · CH.12 — ACTIVITÉ 1",
    "docContent": "<strong>1re étape de la numérisation — L'échantillonnage :</strong><br>\n      • Un signal analogique est continu dans le temps. L'<strong>échantillonnage</strong> prélève sa valeur à intervalles réguliers T_e, à la <strong>fréquence d'échantillonnage f_e = 1 / T_e</strong> (en Hz).<br>\n      • <strong>Théorème de Nyquist-Shannon</strong> : pour restituer fidèlement un son contenant des fréquences jusqu'à f_max, il faut <strong>f_e ≥ 2 × f_max</strong>.<br>\n      • L'oreille humaine entendant jusqu'à <strong>20 kHz</strong>, le CD audio utilise <strong>f_e = 44,1 kHz</strong> (&gt; 40 kHz).",
    "retenir": "L'échantillonnage discrétise le signal dans le temps à la fréquence f_e. D'après le théorème de Shannon, il faut f_e ≥ 2·f_max pour numériser fidèlement un son (d'où f_e = 44,1 kHz pour un CD audio).",
    "decouverte": [
      {
        "skillId": "C12_DEC_N1_1",
        "skillLabel": "Découverte : Condition de Shannon",
        "prompt": "Pour numériser fidèlement la voix humaine jusqu'à f_max = 4 000 Hz, quelle est la fréquence d'échantillonnage minimale f_e (en Hz) selon Shannon ?",
        "type": "number",
        "unit": "Hz",
        "answer": 8000,
        "displayAnswer": "8 000 Hz",
        "explanation": "D'après Shannon : f_e ≥ 2 × f_max = 2 × 4 000 = <strong>8 000 Hz</strong> (norme téléphonique !)."
      },
      {
        "skillId": "C12_DEC_N1_2",
        "skillLabel": "Découverte : Choix des 44,1 kHz du CD",
        "prompt": "Pourquoi les ingénieurs ont-ils choisi une fréquence d'échantillonnage de 44,1 kHz pour le CD audio ?",
        "type": "mcq",
        "choices": [
          "Parce qu'elle est supérieure au double de la fréquence maximale audible (2 × 20 kHz = 40 kHz)",
          "Parce que c'est la fréquence de la note La",
          "Parce qu'un CD ne peut pas dépasser 44 secondes",
          "Parce que l'oreille entend jusqu'à 44,1 kHz"
        ],
        "answer": 0,
        "explanation": "44,1 kHz respecte le critère de Shannon (≥ 40 kHz) pour toute la bande audible humaine (20 Hz – 20 kHz)."
      },
      {
        "skillId": "C12_DEC_N1_3",
        "skillLabel": "Découverte : Étapes de la numérisation",
        "prompt": "Quelles sont les deux étapes successives de la numérisation d'un signal analogique ?",
        "type": "mcq",
        "choices": [
          "Échantillonnage (temps) puis quantification / codage (amplitude)",
          "Compression puis amplification",
          "Égalisation puis filtrage",
          "Gravure puis lecture laser"
        ],
        "answer": 0,
        "explanation": "On discrétise d'abord le temps (échantillonnage), puis l'amplitude sur un nombre fini de paliers (quantification en bits)."
      }
    ],
    "app_skills": [
      "C12_ETAPES",
      "C12_SHANNON",
      "C12_SVG_NUM"
    ]
  },
  {
    "id": "n2",
    "num": 2,
    "title": "Quantification & taille d'un fichier audio",
    "subtitle": "Codage sur n bits (2ⁿ niveaux), stéréo & calcul en octets",
    "problematique": "Comment calculer la taille mémoire d'un enregistrement audio non compressé à partir de ses réglages ?",
    "docBadge": "DOC. COURS · CH.12 — ACTIVITÉ 2",
    "docContent": "<strong>2e étape — Quantification &amp; Taille du fichier :</strong><br>\n      • La <strong>quantification sur n bits</strong> associe à chaque échantillon une valeur parmi <strong>2ⁿ paliers</strong> (ex : 8 bits = 256 niveaux ; 16 bits = 65 536 niveaux → plus n est grand, plus le son est fidèle).<br>\n      • <strong>Taille en bits</strong> = <strong>f_e (Hz) × n (bits) × nb_voies (1 mono / 2 stéréo) × durée (s)</strong>.<br>\n      • <strong>Conversion</strong> : <strong>1 octet = 8 bits</strong> · 1 ko = 1 000 octets · 1 Mo = 1 000 000 octets.",
    "retenir": "La quantification sur n bits offre 2ⁿ niveaux d'amplitude. La taille d'un fichier audio non compressé vaut : Taille (bits) = f_e × n_bits × voies × durée (et 1 octet = 8 bits).",
    "decouverte": [
      {
        "skillId": "C12_DEC_N2_1",
        "skillLabel": "Découverte : Nombre de paliers de quantification",
        "prompt": "Un codage sur <strong>4 bits</strong> permet de représenter combien de niveaux d'amplitude différents (2⁴) ?",
        "type": "number",
        "unit": "niveaux",
        "answer": 16,
        "displayAnswer": "16 niveaux",
        "explanation": "2⁴ = <strong>16 niveaux</strong>."
      },
      {
        "skillId": "C12_DEC_N2_2",
        "skillLabel": "Découverte : Convertir des bits en octets",
        "prompt": "Un fichier pèse 800 000 bits. Quelle est sa taille en <strong>octets</strong> (1 octet = 8 bits) ?",
        "type": "number",
        "unit": "octets",
        "answer": 100000,
        "displayAnswer": "100 000 octets (100 ko)",
        "explanation": "800 000 / 8 = <strong>100 000 octets</strong>."
      },
      {
        "skillId": "C12_DEC_N2_3",
        "skillLabel": "Découverte : Effet du passage en stéréo",
        "prompt": "Si l'on passe un enregistrement de mono (1 voie) à stéréo (2 voies) sans changer f_e ni le nombre de bits, comment évolue la taille du fichier ?",
        "type": "mcq",
        "choices": [
          "Elle double (×2)",
          "Elle est divisée par 2",
          "Elle reste identique",
          "Elle est multipliée par 8"
        ],
        "answer": 0,
        "explanation": "Deux canaux indépendants (gauche et droite) stockent deux fois plus de données."
      }
    ],
    "app_skills": [
      "C12_QUANTIF",
      "C12_TAILLE_ST"
    ]
  },
  {
    "id": "n3",
    "num": 3,
    "title": "Compression audio & impact environnemental",
    "subtitle": "MP3, masquage psychoacoustique, taux de compression & streaming",
    "problematique": "Comment le format MP3 divise-t-il par 10 la taille d'une chanson, et quel est l'impact écologique du streaming ?",
    "docBadge": "DOC. COURS · CH.12 — ACTIVITÉ 3",
    "docContent": "<strong>Compresser pour stocker et transmettre :</strong><br>\n      • <strong>Compression sans perte</strong> (FLAC, ZIP) : réduit la taille (~40 %) en éliminant les redondances, sans altérer le son.<br>\n      • <strong>Compression avec perte</strong> (MP3, AAC) : divise la taille par 5 à 10 en supprimant les fréquences inaudibles ou masquées par des sons plus forts (<strong>masquage psychoacoustique</strong>).<br>\n      • <strong>Taux de compression</strong> = Taille_finale / Taille_initiale.<br>\n      • <strong>Impact numérique</strong> : les data centers, réseaux 4G/5G et la fabrication des terminaux représentent une part croissante des émissions mondiales de CO₂ (télécharger en Wi-Fi ou écouter en local consomme moins que le streaming vidéo/4G en boucle).",
    "retenir": "La compression avec perte (MP3, AAC) exploite les limites de l'oreille humaine (masquage) pour réduire drastiquement la taille des fichiers. Réduire les flux inutiles et conserver ses appareils limite l'empreinte carbone du numérique.",
    "decouverte": [
      {
        "skillId": "C12_DEC_N3_1",
        "skillLabel": "Découverte : Principe du MP3",
        "prompt": "Comment le format MP3 parvient-il à réduire la taille d'un fichier audio d'un facteur 10 tout en restant agréable à l'écoute ?",
        "type": "mcq",
        "choices": [
          "Il supprime les fréquences inaudibles ou masquées par des sons plus forts (compression avec perte)",
          "Il accélère la chanson par 10",
          "Il supprime toutes les basses fréquences",
          "Il réduit le volume sonore de 90 %"
        ],
        "answer": 0,
        "explanation": "Le MP3 s'appuie sur la psychoacoustique pour éliminer les informations sonores non perçues par l'oreille humaine."
      },
      {
        "skillId": "C12_DEC_N3_2",
        "skillLabel": "Découverte : Calculer un taux de compression",
        "prompt": "Un fichier WAV de 40 Mo est compressé en MP3 de 4 Mo. Quel pourcentage de la taille initiale représente le fichier compressé ?",
        "type": "number",
        "unit": "%",
        "answer": 10,
        "displayAnswer": "10 %",
        "explanation": "4 / 40 = 0,10 = <strong>10 %</strong> (réduction de 90 %)."
      },
      {
        "skillId": "C12_DEC_N3_3",
        "skillLabel": "Découverte : Sobriété numérique",
        "prompt": "Pour écouter tous les jours la même playlist sur son téléphone, quelle pratique a le plus faible impact énergétique réseau ?",
        "type": "mcq",
        "choices": [
          "Télécharger la playlist en Wi-Fi pour l'écouter hors-ligne",
          "La lire en streaming vidéo 4K en 5G chaque jour",
          "La télécharger à nouveau à chaque écoute",
          "Laisser la vidéo tourner en arrière-plan"
        ],
        "answer": 0,
        "explanation": "Le stockage local évite les transferts réseau répétés vers les data centers."
      }
    ],
    "app_skills": [
      "C12_TAUX_COMP",
      "C12_IMPACT"
    ]
  }
];
window.CHAPTERS_DATA[12].tacheFinale = window.CHAPTERS_DATA[12].m4;

// === V9 : CLASSE INVERSÉE (CAPSULE VIDÉO + BANQUE QCM UNIQUE) ===
window.CHAPTERS_DATA[12].classeInversee = {
  "title": "Numériser un son — Échantillonnage, Quantification & Codage",
  "channel": "Florence RAFFIN — La physique-chimie au lycée",
  "duration": "3 min 38",
  "youtubeId": "6ZcPe66i5aI",
  "url": "https://www.youtube.com/watch?v=6ZcPe66i5aI",
  "objectif": "Identifier les étapes de numérisation d'un signal analogique (échantillonnage, quantification sur n bits, codage binaire) et leur impact sur la fidélité.",
  "pool": [
    {
      "skillId": "C12_VID_1",
      "skillLabel": "Vidéo Ch.12 · Analogique vs Numérique",
      "prompt": "Quelle différence oppose un signal analogique à un signal numérique ?",
      "type": "mcq",
      "choices": [
        "Le signal analogique est continu (temps et valeurs), le signal numérique est discret (suite de 0 et de 1)",
        "Le signal analogique est composé de 0 et de 1",
        "Ils sont strictement identiques",
        "Le signal numérique ne peut pas être stocké"
      ],
      "answer": 0,
      "explanation": "Numériser consiste à transformer une grandeur continue en une suite finie de valeurs binaires."
    },
    {
      "skillId": "C12_VID_2",
      "skillLabel": "Vidéo Ch.12 · Étape 1 : Échantillonnage",
      "prompt": "En quoi consiste l'échantillonnage d'un signal sonore ?",
      "type": "mcq",
      "choices": [
        "À convertir le son en image",
        "À prélever la valeur du signal à intervalles de temps réguliers (fréquence f_e)",
        "À supprimer les graves du morceau",
        "À amplifier le volume sonore"
      ],
      "answer": 1,
      "explanation": "L'échantillonnage discrétise le temps à la cadence f_e = 1 / T_e."
    },
    {
      "skillId": "C12_VID_3",
      "skillLabel": "Vidéo Ch.12 · Étape 2 : Quantification",
      "prompt": "En quoi consiste la quantification sur n bits ?",
      "type": "mcq",
      "choices": [
        "À enregistrer en stéréo",
        "À choisir la durée de la chanson",
        "À arrondir chaque échantillon à la valeur la plus proche parmi 2ⁿ paliers d'amplitude",
        "À compresser le fichier en MP3"
      ],
      "answer": 2,
      "explanation": "La quantification discrétise l'amplitude sur 2ⁿ niveaux (ex : 16 bits = 65 536 niveaux)."
    },
    {
      "skillId": "C12_VID_4",
      "skillLabel": "Vidéo Ch.12 · Étape 3 : Encodage",
      "prompt": "Sous quelle forme sont finalement stockées les valeurs quantifiées dans un ordinateur ?",
      "type": "mcq",
      "choices": [
        "En chiffres romains",
        "En fréquences lumineuses",
        "En ondes continues sur bande magnétique",
        "En code binaire (suite de bits 0 et 1)"
      ],
      "answer": 3,
      "explanation": "L'encodage traduit chaque niveau quantifié en un mot binaire de n bits."
    },
    {
      "skillId": "C12_VID_5",
      "skillLabel": "Vidéo Ch.12 · Fidélité & paramètres",
      "prompt": "Comment améliorer la fidélité d'un son numérisé par rapport au signal analogique d'origine ?",
      "type": "mcq",
      "choices": [
        "En augmentant la fréquence d'échantillonnage f_e et le nombre de bits n de quantification",
        "En passant de stéréo à mono",
        "En réduisant la durée du son",
        "En diminuant f_e et le nombre de bits"
      ],
      "answer": 0,
      "explanation": "Plus f_e et n sont élevés, plus le signal numérique colle au signal analogique (mais plus le fichier est lourd !)."
    },
    {
      "skillId": "C12_VID_6",
      "skillLabel": "Vidéo Ch.12 · Théorème de Shannon",
      "prompt": "D'après le critère de Shannon, quelle relation doit respecter f_e par rapport à la fréquence maximale f_max du son ?",
      "type": "mcq",
      "choices": [
        "f_e = f_max",
        "f_e ≥ 2 × f_max",
        "f_e ≤ f_max / 2",
        "f_e = 8 × f_max"
      ],
      "answer": 1,
      "explanation": "Il faut échantillonner au moins deux fois plus vite que la plus haute fréquence du signal (d'où 44,1 kHz pour 20 kHz)."
    },
    {
      "skillId": "C12_VID_7",
      "skillLabel": "Vidéo Ch.12 · Nombre de niveaux",
      "prompt": "Combien de valeurs d'amplitude différentes peut-on coder sur 8 bits ?",
      "type": "mcq",
      "choices": [
        "8 niveaux",
        "80 niveaux",
        "2⁸ = 256 niveaux",
        "16 niveaux"
      ],
      "answer": 2,
      "explanation": "n bits permettent de coder 2ⁿ paliers distincts (2⁸ = 256)."
    },
    {
      "skillId": "C12_VID_8",
      "skillLabel": "Vidéo Ch.12 · Compromis taille/qualité",
      "prompt": "Quelle est la conséquence directe d'une augmentation de f_e et du nombre de bits de quantification ?",
      "type": "mcq",
      "choices": [
        "La taille du fichier diminue",
        "La qualité diminue",
        "La durée du morceau change",
        "La qualité augmente mais la taille du fichier (en octets) augmente aussi"
      ],
      "answer": 3,
      "explanation": "Taille (bits) = f_e × n_bits × voies × durée : meilleure fidélité rime avec fichier plus volumineux (d'où l'utilité de la compression)."
    }
  ]
};
// === V11 : COMPLÉMENTS APPROFONDISSEMENT CIBLÉS (CH.12 — 0 HORS-SUJET) ===
window.CHAPTERS_DATA[12].m2.push(
  () => {
    const fMax = SciFmt.pick([4, 8, 15, 20]); // kHz
    const feMin = fMax * 2;
    return {
      skillId: 'C12_SHANNON_PARAM', skillLabel: 'Critère de Shannon (paramétré)',
      prompt: `Un signal audio contient des fréquences allant jusqu'à <strong>${fMax} kHz</strong>. Quelle est la fréquence d'échantillonnage minimale (en <strong>kHz</strong>) imposée par le théorème de Shannon ?`,
      type: 'number', unit: 'kHz', answer: feMin, displayAnswer: `${feMin} kHz`,
      hints: ["Théorème de Shannon : f_e ≥ 2 × f_max.", `Calculez 2 × ${fMax}.`],
      explanation: `D'après Shannon : f_e ≥ 2 × ${fMax} = <strong>${feMin} kHz</strong>.`
    };
  },
  () => {
    const bits = SciFmt.pick([4, 8, 10]);
    const niveaux = Math.pow(2, bits);
    return {
      skillId: 'C12_QUANTIF_NIVEAUX_PARAM', skillLabel: 'Nombre de niveaux de quantification (paramétré)',
      prompt: `Un convertisseur numérique quantifie un signal sonore sur <strong>${bits} bits</strong>. Combien de niveaux d'amplitude distincts (2ⁿ) peut-il coder ?`,
      type: 'number', unit: 'niveaux', answer: niveaux, displayAnswer: `${niveaux}`,
      hints: ["Avec n bits, on dispose de 2ⁿ valeurs possibles.", `Calculez 2^${bits}.`],
      explanation: `Sur ${bits} bits, on code 2^${bits} = <strong>${niveaux} niveaux</strong>.`
    };
  },
  () => {
    const fe = 10000; // 10 kHz
    const dur = SciFmt.pick([10, 20, 30, 40]); // secondes
    const octets = (fe * 16 * dur) / 8; // mono 16 bits = 2 octets/ech -> 20 000 * dur
    const ko = Math.round(octets / 1000);
    return {
      skillId: 'C12_TAILLE_MONO_PARAM', skillLabel: 'Taille d\'un fichier audio mono (paramétré)',
      prompt: `On enregistre un son <strong>mono</strong> (1 voie) pendant <strong>${dur} s</strong> à fₑ = <strong>10 000 Hz</strong>, quantifié sur <strong>16 bits</strong> (2 octets). Quelle est la taille du fichier en <strong>ko</strong> (1 ko = 1 000 octets) ?`,
      type: 'number', unit: 'ko', answer: ko, displayAnswer: `${ko} ko`,
      hints: ["Taille (octets) = f_e × (16/8) × durée × 1.", `Calculez (10 000 × 2 × ${dur}) / 1 000.`],
      explanation: `Taille = 10 000 × 2 × ${dur} = ${octets} octets = <strong>${ko} ko</strong>.`
    };
  },
  () => ({
    skillId: 'C12_COMP_PERTE_JUSTIFY', skillLabel: 'Justification · Compression MP3 avec perte',
    prompt: "Expliquez en 1 à 2 phrases comment un format compressé avec perte (MP3, AAC) réduit fortement la taille d'un fichier audio tout en restant agréable à l'oreille.",
    type: 'justify',
    minGroups: 2,
    keywordGroups: [
      { label: 'supprime / élimine des données', terms: ['supprim', 'elimin', 'enlev', 'retir', 'effac'] },
      { label: 'inaudibles / masquées par l\'oreille', terms: ['inaudibl', 'masqu', 'oreille', 'percep', 'psychoacoust', 'impercept'] }
    ],
    modelAnswer: "La compression avec perte supprime les fréquences inaudibles ou masquées par d'autres sons plus forts (modèle psychoacoustique de l'oreille humaine).",
    hints: ["Quelles informations sonores l'algorithme MP3 choisit-il de supprimer sans que l'oreille humaine ne s'en aperçoive ?"],
    explanation: "Les codecs avec perte (MP3/AAC) exploitent les limites de l'audition humaine en <strong>supprimant les fréquences inaudibles ou masquées</strong> par des sons voisins plus intenses."
  }),
  () => {
    const initMo = SciFmt.pick([30, 40, 50, 60]);
    const compMo = initMo / 10;
    return {
      skillId: 'C12_TAUX_PARAM', skillLabel: 'Taux de compression audio (paramétré)',
      prompt: `Un fichier WAV de <strong>${initMo} Mo</strong> est compressé en MP3 jusqu'à une taille de <strong>${compMo} Mo</strong>. Quel est le <strong>facteur de réduction</strong> (T_initial / T_compressé) ?`,
      type: 'number', unit: '', answer: 10, displayAnswer: '10',
      hints: ["Divisez la taille initiale par la taille finale."],
      explanation: `${initMo} / ${compMo} = <strong>10</strong> (le fichier est 10 fois plus léger, soit un taux de compression de 10 %).`
    };
  }
);
window.CHAPTERS_DATA[12].notions[0].app_skills.push('C12_SHANNON_PARAM');
window.CHAPTERS_DATA[12].notions[1].app_skills.push('C12_QUANTIF_NIVEAUX_PARAM', 'C12_TAILLE_MONO_PARAM');
window.CHAPTERS_DATA[12].notions[2].app_skills.push('C12_COMP_PERTE_JUSTIFY', 'C12_TAUX_PARAM');
