/* ============================================================================
   CORE / VISUALS.JS — Encarts visuels scientifiques (V10)
   Combine photographies documentaires réalistes (assets/chXX_*.jpg) et
   graphiques / schémas scientifiques quantitatifs, associés 1-à-1 à chaque
   activité, grande notion et question.
   ============================================================================ */
window.ProblemVisuals = {
  zoneAccent(chId, mode) {
    if (mode === 'esprit') return { color: '#34D399', bg: 'rgba(16,185,129,0.16)', border: 'rgba(52,211,153,0.45)', label: 'ESPRIT CRITIQUE' };
    if (chId >= 1 && chId <= 3) return { color: '#A78BFA', bg: 'rgba(139,92,246,0.18)', border: 'rgba(167,139,250,0.45)', label: 'SECTEUR MATIÈRE' };
    if (chId >= 4 && chId <= 7) return { color: '#FBBF24', bg: 'rgba(245,158,11,0.18)', border: 'rgba(251,191,36,0.45)', label: 'SECTEUR SOLEIL & ÉNERGIE' };
    if (chId >= 8 && chId <= 10) return { color: '#38BDF8', bg: 'rgba(56,189,248,0.18)', border: 'rgba(56,189,248,0.45)', label: 'SECTEUR TERRE & UNIVERS' };
    return { color: '#F472B6', bg: 'rgba(236,72,153,0.18)', border: 'rgba(244,114,182,0.45)', label: 'SECTEUR SON & MUSIQUE' };
  },

  modeLabel(s) {
    if (!s) return '🔬 ANALYSE';
    if (s.mode === 'esprit') return '🧠 ESPRIT CRITIQUE';
    if (s.mode === 'sprint') return '⚡ SPRINT CHRONO';
    if (s.mode === 'challenge') return '🏆 DÉFI SUP';
    if (s.actType === 'video') return '🎬 CLASSE INVERSÉE · QCM UNIQUE';
    if (s.actType === 'decouverte') return `🔍 DÉCOUVERTE · NOTION ${s.notionNum || ''}`;
    if (s.actType === 'approfondissement') return `🚀 APPROFONDISSEMENT · NOTION ${s.notionNum || ''}`;
    if (s.actType === 'final') return '🎯 TÂCHE FINALE';
    if (s.actType === 'lab') return '🧪 DÉFI DU LABO';
    return '🔬 ANALYSE';
  },

  photoCard(imgPath, tag, title, alt) {
    return `<div class="pve-photo-frame">
      <img src="${imgPath}" alt="${alt}" loading="lazy" />
      <div class="pve-photo-overlay">
        <span class="pve-photo-tag">${tag}</span>
        <span class="pve-photo-title">${title}</span>
      </div>
    </div>`;
  },

  wrap(inner, defs = '') {
    return `<svg viewBox="0 0 600 164" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Graphique scientifique du problème">
      <defs>
        <linearGradient id="pvBgGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0B132B"/>
          <stop offset="100%" stop-color="#132245"/>
        </linearGradient>
        <filter id="pvGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        ${defs}
      </defs>
      <rect x="2" y="2" width="596" height="160" rx="10" fill="url(#pvBgGrad)" stroke="rgba(148,163,184,0.22)" stroke-width="1"/>
      <g stroke="rgba(148,163,184,0.08)" stroke-width="1">
        <line x1="0" y1="41" x2="600" y2="41"/><line x1="0" y1="82" x2="600" y2="82"/><line x1="0" y1="123" x2="600" y2="123"/>
        <line x1="150" y1="0" x2="150" y2="164"/><line x1="300" y1="0" x2="300" y2="164"/><line x1="450" y1="0" x2="450" y2="164"/>
      </g>
      ${inner}
    </svg>`;
  },

  pickVisual(q, chId, mode, session) {
    const sid = (q.skillId || '').toUpperCase();
    const txt = ((q.skillLabel || '') + ' ' + (q.prompt || '')).toLowerCase();
    const nNum = (session && session.notionNum) ? session.notionNum : 0;
    const actType = (session && session.actType) ? session.actType : '';

    // --- ESPRIT CRITIQUE ---
    if (mode === 'esprit' || sid.startsWith('EC_')) {
      if (sid.includes('CORR') || txt.includes('corrélation')) {
        return {
          code: 'GRAPH. EC-01',
          caption: '<strong>Corrélation vs Causalité</strong> — Deux séries statistiques corrélées peuvent dépendre d\'un facteur confondant C.',
          svg: this.wrap(`
            <text x="26" y="24" fill="#34D399" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">ANALYSE STATISTIQUE · CORRÉLATION VS CAUSALITÉ</text>
            <g transform="translate(26,38)">
              <rect width="240" height="106" rx="8" fill="rgba(15,23,42,0.7)" stroke="rgba(52,211,153,0.3)"/>
              <line x1="22" y1="90" x2="225" y2="90" stroke="#64748B" stroke-width="1.5"/>
              <line x1="22" y1="16" x2="22" y2="90" stroke="#64748B" stroke-width="1.5"/>
              <polyline points="26,82 65,70 108,52 150,36 190,26 218,22" fill="none" stroke="#38BDF8" stroke-width="2.6"/>
              <polyline points="26,85 65,76 108,58 150,42 190,32 218,28" fill="none" stroke="#F472B6" stroke-width="2.6" stroke-dasharray="5,3"/>
              <text x="155" y="18" fill="#38BDF8" font-size="9.5" font-weight="700">Variable A</text>
              <text x="155" y="54" fill="#F472B6" font-size="9.5" font-weight="700">Variable B</text>
            </g>
            <g transform="translate(302,36)">
              <rect x="75" y="4" width="120" height="32" rx="8" fill="rgba(251,191,36,0.18)" stroke="#FBBF24" stroke-width="1.5"/>
              <text x="135" y="24" text-anchor="middle" fill="#FDE68A" font-size="10.5" font-weight="800">Facteur C caché</text>
              <line x1="108" y1="36" x2="62" y2="70" stroke="#FBBF24" stroke-width="2"/>
              <line x1="162" y1="36" x2="208" y2="70" stroke="#FBBF24" stroke-width="2"/>
              <rect x="8" y="72" width="102" height="30" rx="7" fill="rgba(56,189,248,0.16)" stroke="#38BDF8"/>
              <text x="59" y="91" text-anchor="middle" fill="#BAE6FD" font-size="10.5" font-weight="700">Variable A</text>
              <rect x="160" y="72" width="102" height="30" rx="7" fill="rgba(244,114,182,0.16)" stroke="#F472B6"/>
              <text x="211" y="91" text-anchor="middle" fill="#FBCFE8" font-size="10.5" font-weight="700">Variable B</text>
              <line x1="112" y1="87" x2="158" y2="87" stroke="#EF4444" stroke-width="1.8" stroke-dasharray="3,3"/>
              <text x="135" y="81" text-anchor="middle" fill="#FCA5A5" font-size="11" font-weight="800">≠ cause</text>
            </g>
          `)
        };
      }
      return {
        code: 'FIG. EC-02',
        caption: '<strong>Démarche scientifique &amp; Esprit critique</strong> — Vérification des sources, protocole reproductible et vigilance face aux biais cognitifs.',
        svg: this.wrap(`
          <text x="26" y="24" fill="#34D399" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">PROTOCOLE D'ÉVALUATION CRITIQUE · FILTRE DE FIABILITÉ</text>
          <g transform="translate(36,46)">
            <rect x="0" y="18" width="112" height="62" rx="10" fill="rgba(56,189,248,0.14)" stroke="#38BDF8" stroke-width="1.5"/>
            <text x="56" y="44" text-anchor="middle" fill="#E0F2FE" font-size="11" font-weight="800">1. Source</text>
            <text x="56" y="61" text-anchor="middle" fill="#94A3B8" font-size="9.5">Auteur · Pairs</text>
            <polygon points="142,44 150,49 142,54" fill="#34D399"/>
            <rect x="156" y="18" width="112" height="62" rx="10" fill="rgba(167,139,250,0.14)" stroke="#A78BFA" stroke-width="1.5"/>
            <text x="212" y="44" text-anchor="middle" fill="#EDE9FE" font-size="11" font-weight="800">2. Données</text>
            <text x="212" y="61" text-anchor="middle" fill="#94A3B8" font-size="9.5">Échantillon · Biais</text>
            <polygon points="298,44 306,49 298,54" fill="#34D399"/>
            <rect x="312" y="18" width="112" height="62" rx="10" fill="rgba(251,191,36,0.14)" stroke="#FBBF24" stroke-width="1.5"/>
            <text x="368" y="44" text-anchor="middle" fill="#FEF3C7" font-size="11" font-weight="800">3. Protocole</text>
            <text x="368" y="61" text-anchor="middle" fill="#94A3B8" font-size="9.5">Reproductible</text>
            <polygon points="454,44 462,49 454,54" fill="#34D399"/>
            <rect x="468" y="12" width="68" height="74" rx="12" fill="rgba(16,185,129,0.2)" stroke="#34D399" stroke-width="2"/>
            <text x="502" y="46" text-anchor="middle" fill="#6EE7B7" font-size="18" font-weight="800">✓</text>
            <text x="502" y="66" text-anchor="middle" fill="#A7F3D0" font-size="9.5" font-weight="700">SAVOIR</text>
          </g>
        `)
      };
    }

    // =========================================================================
    // CHAPITRE 1 : ÉLÉMENTS CHIMIQUES (Photos réalistes + Graphiques dédiés)
    // =========================================================================
    if (chId === 1) {
      // 1A. Abondance & ppm -> Graphique en barres empilées (Univers / Terre / Vivant)
      if (sid.includes('ABOND') || sid.includes('PPM') || sid.includes('DEC_N1') || txt.includes('abondance') || txt.includes('ppm') || txt.includes('croûte') || txt.includes('univers') && txt.includes('99') || (nNum === 1 && !txt.includes('supernova'))) {
        return {
          code: 'GRAPH. 01-N1',
          caption: '<strong>Graphique d\'abondance massique</strong> — Comparaison directe Univers (H, He), Croûte terrestre (O, Si, Al, Fe) et Vivant (C, H, O, N).',
          svg: this.wrap(`
            <text x="24" y="24" fill="#A78BFA" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">GRAPHIQUE COMPARATIF · ABONDANCE MASSIQUE DES ÉLÉMENTS (%)</text>
            <g transform="translate(24,42)">
              <text x="0" y="14" fill="#CBD5E1" font-size="10.5" font-weight="700">UNIVERS</text>
              <rect x="88" y="2" width="348" height="22" rx="4" fill="#38BDF8"/>
              <rect x="438" y="2" width="110" height="22" rx="4" fill="#A78BFA"/>
              <rect x="550" y="2" width="8" height="22" rx="2" fill="#FBBF24"/>
              <text x="262" y="17" text-anchor="middle" fill="#0F172A" font-size="10" font-weight="800">Hydrogène H (~75 %)</text>
              <text x="493" y="17" text-anchor="middle" fill="#0F172A" font-size="10" font-weight="800">He (~25 %)</text>
            </g>
            <g transform="translate(24,78)">
              <text x="0" y="14" fill="#CBD5E1" font-size="10.5" font-weight="700">TERRE</text>
              <rect x="88" y="2" width="215" height="22" rx="4" fill="#0EA5E9"/>
              <rect x="305" y="2" width="130" height="22" rx="4" fill="#94A3B8"/>
              <rect x="437" y="2" width="60" height="22" rx="4" fill="#F59E0B"/>
              <rect x="499" y="2" width="59" height="22" rx="4" fill="#475569"/>
              <text x="195" y="17" text-anchor="middle" fill="#0F172A" font-size="10" font-weight="800">Oxygène O (46 %)</text>
              <text x="370" y="17" text-anchor="middle" fill="#0F172A" font-size="10" font-weight="800">Silicium Si (28 %)</text>
              <text x="467" y="17" text-anchor="middle" fill="#0F172A" font-size="9.5" font-weight="800">Al·Fe</text>
            </g>
            <g transform="translate(24,114)">
              <text x="0" y="14" fill="#CBD5E1" font-size="10.5" font-weight="700">VIVANT</text>
              <rect x="88" y="2" width="180" height="22" rx="4" fill="#10B981"/>
              <rect x="270" y="2" width="130" height="22" rx="4" fill="#34D399"/>
              <rect x="402" y="2" width="90" height="22" rx="4" fill="#6EE7B7"/>
              <rect x="494" y="2" width="64" height="22" rx="4" fill="#059669"/>
              <text x="178" y="17" text-anchor="middle" fill="#064E3B" font-size="10" font-weight="800">Oxygène O</text>
              <text x="335" y="17" text-anchor="middle" fill="#064E3B" font-size="10" font-weight="800">Carbone C</text>
              <text x="447" y="17" text-anchor="middle" fill="#064E3B" font-size="10" font-weight="800">H · N</text>
            </g>
          `)
        };
      }
      // 1B. Supernovae / Nucléosynthèse stellaire -> PHOTO RÉALISTE HUBBLE SUPERNOVA
      if (txt.includes('supernova') || txt.includes('étoile') || txt.includes('nucléosynthèse') || txt.includes('isotope') && !txt.includes('demi-vie') && !txt.includes('carbone 14') || (nNum === 2 && actType === 'decouverte' && !txt.includes('soddy') && !txt.includes('équation'))) {
        return {
          code: 'PHOTO 01-N2',
          caption: '<strong>Rémanent de supernova (Observation astronomique)</strong> — La fusion stellaire forge les éléments jusqu\'au Fer ; les supernovae créent et dispersent les éléments plus lourds.',
          svg: this.photoCard('assets/ch01_supernova.jpg', 'OBSERVATION ASTROPHYSIQUE', 'Nucléosynthèse stellaire & Dispersion des éléments lourds', 'Rémanent de supernova dans l\'espace profond')
        };
      }
      // 1C. Équations nucléaires / Fusion / Fission / Soddy -> Schéma de réaction
      if (sid.includes('FUSION') || sid.includes('FER') || sid.includes('CONSERV') || sid.includes('SODDY') || sid.includes('ITER') || txt.includes('fusion') || txt.includes('fission') || txt.includes('soddy') || nNum === 2) {
        return {
          code: 'SCHÉMA 01-N2',
          caption: '<strong>Réactions nucléaires &amp; Lois de Soddy</strong> — Conservation stricte du nombre de nucléons (ΣA) et de la charge électrique (ΣZ).',
          svg: this.wrap(`
            <text x="24" y="24" fill="#A78BFA" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">FUSION STELLAIRE &amp; CONSERVATION DES NUCLÉONS (LOIS DE SODDY)</text>
            <g transform="translate(46,48)">
              <circle cx="42" cy="48" r="22" fill="rgba(56,189,248,0.22)" stroke="#38BDF8" stroke-width="2.2"/>
              <text x="42" y="52" text-anchor="middle" fill="#E0F2FE" font-size="12" font-weight="800">²H</text>
              <text x="86" y="53" text-anchor="middle" fill="#94A3B8" font-size="16" font-weight="800">+</text>
              <circle cx="130" cy="48" r="24" fill="rgba(167,139,250,0.22)" stroke="#A78BFA" stroke-width="2.2"/>
              <text x="130" y="52" text-anchor="middle" fill="#EDE9FE" font-size="12" font-weight="800">³H</text>
              <line x1="168" y1="48" x2="226" y2="48" stroke="#FBBF24" stroke-width="2.8"/>
              <polygon points="226,42 238,48 226,54" fill="#FBBF24"/>
              <circle cx="286" cy="48" r="30" fill="rgba(251,191,36,0.22)" stroke="#FBBF24" stroke-width="2.5" filter="url(#pvGlow)"/>
              <text x="286" y="52" text-anchor="middle" fill="#FEF3C7" font-size="13" font-weight="800">⁴He</text>
              <text x="336" y="53" text-anchor="middle" fill="#94A3B8" font-size="16" font-weight="800">+</text>
              <circle cx="372" cy="48" r="14" fill="rgba(52,211,153,0.25)" stroke="#34D399" stroke-width="2"/>
              <text x="372" y="52" text-anchor="middle" fill="#D1FAE5" font-size="11" font-weight="800">¹n</text>
              <rect x="408" y="20" width="118" height="56" rx="10" fill="rgba(15,23,42,0.75)" stroke="rgba(167,139,250,0.4)"/>
              <text x="467" y="42" text-anchor="middle" fill="#C4B5FD" font-size="10.5" font-weight="800">Σ A conservé</text>
              <text x="467" y="61" text-anchor="middle" fill="#7DD3FC" font-size="10.5" font-weight="800">Σ Z conservé</text>
            </g>
          `)
        };
      }
      // 1D. Tâche Finale / Datation Carbone 14 / Archéologie -> PHOTO RÉALISTE LABO ARCHÉO
      if (actType === 'final' || txt.includes('carbone 14') || txt.includes('archéo') || txt.includes('vestige') || txt.includes('préhistorique') || txt.includes('os ')) {
        return {
          code: 'PHOTO 01-C14',
          caption: '<strong>Datation archéologique au Carbone 14 (t₁/₂ = 5 730 ans)</strong> — Après la mort d\'un organisme, son stock de ¹⁴C décroît de moitié à chaque demi-vie.',
          svg: this.photoCard('assets/ch01_carbon14.jpg', 'LABORATOIRE ARCHÉO-NUCLÉAIRE', 'Échantillon organique préhistorique · Datation ¹⁴C', 'Vestige archéologique en bois et os sur table de laboratoire')
        };
      }
      // 1E. Courbe de décroissance radioactive -> Graphique quantitatif
      return {
        code: 'GRAPH. 01-N3',
        caption: '<strong>Courbe de décroissance radioactive</strong> — À chaque demi-vie t₁/₂, la population de noyaux radioactifs est divisée par 2 (N = N₀ / 2ⁿ).',
        svg: this.wrap(`
          <text x="24" y="24" fill="#A78BFA" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">COURBE DE DÉCROISSANCE RADIOACTIVE · N(t) = N₀ / 2ⁿ</text>
          <g transform="translate(46,36)">
            <line x1="20" y1="106" x2="360" y2="106" stroke="#64748B" stroke-width="1.6"/>
            <line x1="20" y1="12" x2="20" y2="106" stroke="#64748B" stroke-width="1.6"/>
            <path d="M20,18 Q95,62 180,82 T345,101" fill="none" stroke="#A78BFA" stroke-width="3" filter="url(#pvGlow)"/>
            <circle cx="20" cy="18" r="4.5" fill="#FBBF24"/><text x="28" y="22" fill="#FDE68A" font-size="9.5" font-weight="700">100 % (N₀)</text>
            <line x1="102" y1="62" x2="102" y2="106" stroke="#38BDF8" stroke-dasharray="3,3"/>
            <circle cx="102" cy="62" r="4.5" fill="#38BDF8"/><text x="108" y="58" fill="#BAE6FD" font-size="9.5" font-weight="700">50 % (N₀/2)</text>
            <line x1="184" y1="84" x2="184" y2="106" stroke="#38BDF8" stroke-dasharray="3,3"/>
            <circle cx="184" cy="84" r="4.5" fill="#38BDF8"/><text x="190" y="80" fill="#BAE6FD" font-size="9.5" font-weight="700">25 % (N₀/4)</text>
            <line x1="266" y1="95" x2="266" y2="106" stroke="#38BDF8" stroke-dasharray="3,3"/>
            <circle cx="266" cy="95" r="4.5" fill="#38BDF8"/><text x="272" y="90" fill="#BAE6FD" font-size="9.5" font-weight="700">12,5 % (N₀/8)</text>
            <text x="102" y="119" text-anchor="middle" fill="#94A3B8" font-size="9">1 t₁/₂</text>
            <text x="184" y="119" text-anchor="middle" fill="#94A3B8" font-size="9">2 t₁/₂</text>
            <text x="266" y="119" text-anchor="middle" fill="#94A3B8" font-size="9">3 t₁/₂</text>
          </g>
          <g transform="translate(425,44)">
            <rect width="150" height="96" rx="10" fill="rgba(15,23,42,0.75)" stroke="rgba(167,139,250,0.4)"/>
            <text x="75" y="26" text-anchor="middle" fill="#C4B5FD" font-size="10.5" font-weight="800">PROPRIÉTÉS</text>
            <text x="16" y="48" fill="#CBD5E1" font-size="9.5">• Aléatoire</text>
            <text x="16" y="66" fill="#CBD5E1" font-size="9.5">• Spontanée</text>
            <text x="16" y="84" fill="#CBD5E1" font-size="9.5">• Inéluctable</text>
          </g>
        `)
      };
    }

    // =========================================================================
    // CHAPITRE 2 : LES CRISTAUX (Photos macro minéralogie + Graphique compacité)
    // =========================================================================
    if (chId === 2) {
      // 2A. Cristal vs Amorphe / Obsidienne / Magma / Biominéralisation -> PHOTO MACRO QUARTZ & OBSIDIENNE
      if (sid.includes('AMORPHE') || sid.includes('ROCHE') || sid.includes('BIOMIN') || sid.includes('VERRE') || sid.includes('DEC_N1') || txt.includes('amorphe') || txt.includes('obsidienne') || txt.includes('verre') || txt.includes('granite') || txt.includes('biominéral') || nNum === 1) {
        return {
          code: 'PHOTO 02-N1',
          caption: '<strong>Quartz cristallisé vs Obsidienne amorphe</strong> — Refroidissement lent = réseau périodique ordonné (cristal) ; refroidissement brutal = structure désordonnée (verre).',
          svg: this.photoCard('assets/ch02_quartz_obsidian.jpg', 'MINÉRALOGIE MACRO', 'Cristal de Quartz (ordonné) vs Obsidienne volcanique (amorphe)', 'Cristal hexagonal de quartz à côté d\'une obsidienne noire')
        };
      }
      // 2B. Compacité & Masse volumique -> GRAPHIQUE QUANTITATIF COMPACITÉ & DENSITÉ
      if (sid.includes('COMPACITE') || sid.includes('VIDE') || sid.includes('RHO') || sid.includes('DEC_N3') || txt.includes('compacité') || txt.includes('masse volumique') || txt.includes('vide') || nNum === 3) {
        return {
          code: 'GRAPH. 02-N3',
          caption: '<strong>Graphique de compacité &amp; masse volumique</strong> — La maille CFC atteint la compacité maximale (74 % contre 52 % en CS) ; ρ = (Z · m) / a³.',
          svg: this.wrap(`
            <text x="24" y="24" fill="#A78BFA" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">TAUX D'OCCUPATION (COMPACITÉ C) &amp; MASSE VOLUMIQUE ρ = (Z·m)/a³</text>
            <g transform="translate(28,44)">
              <text x="0" y="16" fill="#BAE6FD" font-size="10.5" font-weight="800">MAILLE CS</text>
              <rect x="96" y="3" width="166" height="22" rx="4" fill="#38BDF8"/>
              <rect x="264" y="3" width="154" height="22" rx="4" fill="rgba(148,163,184,0.22)" stroke="#475569"/>
              <text x="179" y="18" text-anchor="middle" fill="#0F172A" font-size="10" font-weight="800">52 % atomes</text>
              <text x="341" y="18" text-anchor="middle" fill="#CBD5E1" font-size="9.5">48 % vide</text>

              <text x="0" y="54" fill="#DDD6FE" font-size="10.5" font-weight="800">MAILLE CFC</text>
              <rect x="96" y="41" width="237" height="22" rx="4" fill="#A78BFA"/>
              <rect x="335" y="41" width="83" height="22" rx="4" fill="rgba(148,163,184,0.22)" stroke="#475569"/>
              <text x="214" y="56" text-anchor="middle" fill="#0F172A" font-size="10" font-weight="800">74 % atomes (Max !)</text>
              <text x="376" y="56" text-anchor="middle" fill="#CBD5E1" font-size="9.5">26 % vide</text>

              <rect x="0" y="78" width="418" height="28" rx="7" fill="rgba(15,23,42,0.72)" stroke="rgba(167,139,250,0.35)"/>
              <text x="209" y="96" text-anchor="middle" fill="#E2E8F0" font-size="9.8" font-weight="700">Exemples CFC : Al (2,7 g/cm³) · Cu (8,9 g/cm³) · Ag (10,5 g/cm³) · Or (19,3 g/cm³)</text>
            </g>
            <g transform="translate(464,44)">
              <rect width="116" height="106" rx="10" fill="rgba(15,23,42,0.78)" stroke="rgba(251,191,36,0.4)"/>
              <text x="58" y="24" text-anchor="middle" fill="#FDE68A" font-size="9.8" font-weight="800">FORMULES</text>
              <text x="58" y="50" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-weight="700">C = Z·V_sph / a³</text>
              <text x="58" y="74" text-anchor="middle" fill="#7DD3FC" font-size="9.5" font-weight="700">ρ = Z·m / a³</text>
              <text x="58" y="96" text-anchor="middle" fill="#94A3B8" font-size="8.5">V_sph = 4/3 πR³</text>
            </g>
          `)
        };
      }
      // 2C. Cristaux cubiques / NaCl / Forme macroscopique / Tâche finale -> PHOTO MACRO HALITE & PYRITE
      if (actType === 'final' || sid.includes('NACL') || txt.includes('sel') || txt.includes('macroscopique') || txt.includes('pyrite') || txt.includes('halite') || (actType === 'video' && (txt.includes('maille') || txt.includes('forme')))) {
        return {
          code: 'PHOTO 02-N2',
          caption: '<strong>Cristaux cubiques naturels (Halite NaCl &amp; Pyrite)</strong> — La géométrie cubique visible à l\'œil nu reflète directement l\'empilement périodique de la maille.',
          svg: this.photoCard('assets/ch02_nacl_crystal.jpg', 'CRISTALLOGRAPHIE MACRO', 'Cristaux cubiques naturels (Halite & Pyrite)', 'Cristaux cubiques translucides de halite et cubes de pyrite sur ardoise')
        };
      }
      // 2D. Mailles CS & CFC -> Schéma géométrique 3D
      return {
        code: 'SCHÉMA 02-N2',
        caption: '<strong>Mailles cubiques CS et CFC</strong> — Partage des entités : sommet = 1/8, centre de face = 1/2 (Z = 1 en CS, Z = 4 en CFC).',
        svg: this.wrap(`
          <text x="24" y="24" fill="#A78BFA" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">MAILLES CUBIQUE SIMPLE (CS) &amp; CUBIQUE À FACES CENTRÉES (CFC)</text>
          <g transform="translate(75,38)">
            <polygon points="24,24 94,24 118,6 48,6" fill="rgba(56,189,248,0.12)" stroke="#38BDF8" stroke-width="1.5"/>
            <rect x="24" y="24" width="70" height="70" fill="rgba(56,189,248,0.08)" stroke="#38BDF8" stroke-width="1.6"/>
            <polygon points="94,24 118,6 118,76 94,94" fill="rgba(56,189,248,0.16)" stroke="#38BDF8" stroke-width="1.5"/>
            <circle cx="24" cy="24" r="6" fill="#38BDF8"/><circle cx="94" cy="24" r="6" fill="#38BDF8"/>
            <circle cx="24" cy="94" r="6" fill="#38BDF8"/><circle cx="94" cy="94" r="6" fill="#38BDF8"/>
            <circle cx="48" cy="6" r="5" fill="#7DD3FC"/><circle cx="118" cy="6" r="5" fill="#7DD3FC"/><circle cx="118" cy="76" r="5" fill="#7DD3FC"/>
            <text x="68" y="114" text-anchor="middle" fill="#BAE6FD" font-size="10" font-weight="800">CS : a = 2R · Z = 1</text>
          </g>
          <g transform="translate(260,38)">
            <polygon points="24,24 94,24 118,6 48,6" fill="rgba(167,139,250,0.12)" stroke="#A78BFA" stroke-width="1.5"/>
            <rect x="24" y="24" width="70" height="70" fill="rgba(167,139,250,0.08)" stroke="#A78BFA" stroke-width="1.6"/>
            <polygon points="94,24 118,6 118,76 94,94" fill="rgba(167,139,250,0.16)" stroke="#A78BFA" stroke-width="1.5"/>
            <circle cx="24" cy="24" r="5.5" fill="#A78BFA"/><circle cx="94" cy="24" r="5.5" fill="#A78BFA"/>
            <circle cx="24" cy="94" r="5.5" fill="#A78BFA"/><circle cx="94" cy="94" r="5.5" fill="#A78BFA"/>
            <circle cx="48" cy="6" r="4.5" fill="#C4B5FD"/><circle cx="118" cy="6" r="4.5" fill="#C4B5FD"/><circle cx="118" cy="76" r="4.5" fill="#C4B5FD"/>
            <circle cx="59" cy="59" r="6" fill="#FBBF24" filter="url(#pvGlow)"/><circle cx="71" cy="15" r="5" fill="#FBBF24"/><circle cx="106" cy="50" r="5" fill="#FBBF24"/>
            <text x="68" y="114" text-anchor="middle" fill="#DDD6FE" font-size="10" font-weight="800">CFC : a√2 = 4R · Z = 4</text>
          </g>
          <g transform="translate(428,44)">
            <rect width="148" height="92" rx="10" fill="rgba(15,23,42,0.75)" stroke="rgba(167,139,250,0.35)"/>
            <text x="74" y="24" text-anchor="middle" fill="#FDE68A" font-size="10" font-weight="800">PARTAGE</text>
            <text x="14" y="46" fill="#CBD5E1" font-size="9.5">• Sommet : 1/8</text>
            <text x="14" y="64" fill="#CBD5E1" font-size="9.5">• Face : 1/2</text>
            <text x="14" y="82" fill="#CBD5E1" font-size="9.5">• Centre : 1</text>
          </g>
        `)
      };
    }

    // =========================================================================
    // CHAPITRE 3 : LA CELLULE
    // =========================================================================
    if (chId === 3) {
      if (sid.includes('MEMBRANE') || sid.includes('GORTER') || sid.includes('OSMOSE') || sid.includes('DEC_N3') || txt.includes('membrane') || txt.includes('bicouche') || txt.includes('lipide') || nNum === 3) {
        return {
          code: 'SCHÉMA 03-N3',
          caption: '<strong>Membrane plasmique</strong> — Bicouche de phospholipides amphiphiles (têtes hydrophiles vers l\'eau, queues hydrophobes au centre) et protéines.',
          svg: this.wrap(`
            <text x="24" y="24" fill="#A78BFA" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">MODÈLE DE LA BICOUCHE PHOSPHOLIPIDIQUE</text>
            <text x="300" y="42" text-anchor="middle" fill="#7DD3FC" font-size="9.5" font-weight="700">MILIEU EXTRACELLULAIRE (AQUEUX)</text>
            <g transform="translate(44,50)">
              ${Array.from({length: 16}, (_, i) => {
                const x = 14 + i * 32;
                if (i === 6 || i === 7) return '';
                return `<circle cx="${x}" cy="10" r="8" fill="#38BDF8" stroke="#E0F2FE" stroke-width="1"/>
                  <line x1="${x-3}" y1="18" x2="${x-4}" y2="38" stroke="#FBBF24" stroke-width="2"/>
                  <line x1="${x+3}" y1="18" x2="${x+4}" y2="38" stroke="#FBBF24" stroke-width="2"/>
                  <line x1="${x-3}" y1="62" x2="${x-4}" y2="42" stroke="#FBBF24" stroke-width="2"/>
                  <line x1="${x+3}" y1="62" x2="${x+4}" y2="42" stroke="#FBBF24" stroke-width="2"/>
                  <circle cx="${x}" cy="70" r="8" fill="#38BDF8" stroke="#E0F2FE" stroke-width="1"/>`;
              }).join('')}
              <rect x="194" y="2" width="54" height="76" rx="18" fill="rgba(167,139,250,0.45)" stroke="#C4B5FD" stroke-width="2"/>
              <text x="221" y="44" text-anchor="middle" fill="#F5F3FF" font-size="9" font-weight="800">Protéine</text>
            </g>
            <text x="300" y="148" text-anchor="middle" fill="#7DD3FC" font-size="9.5" font-weight="700">CYTOPLASME (AQUEUX) · Cœur hydrophobe imperméable aux ions</text>
          `)
        };
      }
      return {
        code: 'GRAPH. 03-N2',
        caption: '<strong>Échelles du vivant &amp; Microscopie</strong> — De l\'atome (0,1 nm) à la cellule eucaryote (~10–50 µm) : domaines du microscope électronique (ME) et optique (MO).',
        svg: this.wrap(`
          <text x="24" y="24" fill="#A78BFA" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">UNITÉ STRUCTURALE DU VIVANT &amp; ÉCHELLES D'OBSERVATION</text>
          <g transform="translate(46,42)">
            <ellipse cx="95" cy="54" rx="74" ry="48" fill="rgba(16,185,129,0.14)" stroke="#34D399" stroke-width="2.2"/>
            <circle cx="84" cy="52" r="22" fill="rgba(167,139,250,0.28)" stroke="#A78BFA" stroke-width="2"/>
            <circle cx="88" cy="50" r="7" fill="#C4B5FD"/>
            <ellipse cx="134" cy="38" rx="14" ry="7" fill="rgba(251,191,36,0.3)" stroke="#FBBF24"/>
            <text x="95" y="114" text-anchor="middle" fill="#A7F3D0" font-size="9.5" font-weight="700">Cellule eucaryote (~10–50 µm)</text>
          </g>
          <g transform="translate(248,48)">
            <line x1="10" y1="50" x2="320" y2="50" stroke="#64748B" stroke-width="2"/>
            <circle cx="35" cy="50" r="5" fill="#F472B6"/><text x="35" y="34" text-anchor="middle" fill="#F9A8D4" font-size="9.5" font-weight="700">1 nm</text><text x="35" y="70" text-anchor="middle" fill="#94A3B8" font-size="8.5">Molécule</text>
            <circle cx="125" cy="50" r="5" fill="#A78BFA"/><text x="125" y="34" text-anchor="middle" fill="#DDD6FE" font-size="9.5" font-weight="700">100 nm</text><text x="125" y="70" text-anchor="middle" fill="#94A3B8" font-size="8.5">ME (virus)</text>
            <circle cx="215" cy="50" r="5" fill="#38BDF8"/><text x="215" y="34" text-anchor="middle" fill="#BAE6FD" font-size="9.5" font-weight="700">10 µm</text><text x="215" y="70" text-anchor="middle" fill="#94A3B8" font-size="8.5">MO (cellule)</text>
            <circle cx="300" cy="50" r="5" fill="#34D399"/><text x="300" y="34" text-anchor="middle" fill="#A7F3D0" font-size="9.5" font-weight="700">1 mm</text><text x="300" y="70" text-anchor="middle" fill="#94A3B8" font-size="8.5">Œil nu</text>
          </g>
        `)
      };
    }

    // =========================================================================
    // CHAPITRE 4 : LE RAYONNEMENT SOLAIRE (Photos NASA SDO & ISS + Courbe Wien)
    // =========================================================================
    if (chId === 4) {
      // 4A. Fusion solaire & E = mc² -> PHOTO RÉALISTE NASA SDO COURONNE SOLAIRE
      if (sid.includes('EINSTEIN') || sid.includes('EMC2') || sid.includes('FUSION') || sid.includes('DEC_N1') || txt.includes('einstein') || txt.includes('mc²') || txt.includes('masse') || txt.includes('fusion') || nNum === 1) {
        return {
          code: 'PHOTO 04-N1',
          caption: '<strong>Couronne solaire en UV extrême (Observation type SDO)</strong> — La fusion de l\'hydrogène en hélium convertit ~4,3 millions de tonnes/s en énergie (E = Δm·c²).',
          svg: this.photoCard('assets/ch04_solar_corona.jpg', 'OBSERVATION SOLAIRE UV', 'Fusion nucléaire solaire · E = Δm · c²', 'Surface du Soleil et boucles de plasma coronales')
        };
      }
      // 4B. Saisons, latitude, inclinaison -> PHOTO RÉALISTE NASA ISS TERRE + TERMINATEUR
      if (sid.includes('SAISONS') || sid.includes('LATITUDE') || sid.includes('SOLSTICE') || sid.includes('DIST') || sid.includes('DEC_N3') || txt.includes('saison') || txt.includes('latitude') || txt.includes('inclinaison') || txt.includes('équateur') || txt.includes('pôle') || nNum === 3) {
        return {
          code: 'PHOTO 04-N3',
          caption: '<strong>Terre vue depuis l\'orbite (Terminateur jour/nuit)</strong> — La sphéricité étale le flux solaire aux hautes latitudes ; l\'axe incliné de 23,5° crée les saisons.',
          svg: this.photoCard('assets/ch04_earth_seasons.jpg', 'OBSERVATION ORBITALE', 'Incidence solaire, latitude & axe incliné à 23,5°', 'Planète Terre vue de l\'espace montrant la limite jour-nuit')
        };
      }
      // 4C. Corps noir & Loi de Wien -> Graphique quantitatif des courbes de Planck
      return {
        code: 'GRAPH. 04-N2',
        caption: '<strong>Courbes du corps noir &amp; Loi de Wien</strong> — λ_max · T = 2,9 × 10⁻³ m·K : plus l\'étoile est chaude, plus son pic d\'émission se décale vers le bleu.',
        svg: this.wrap(`
          <text x="24" y="24" fill="#FBBF24" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">SPECTRE DU CORPS NOIR (LOI DE WIEN : λ_max · T = 2,9×10⁻³ m·K)</text>
          <g transform="translate(34,38)">
            <line x1="20" y1="102" x2="340" y2="102" stroke="#64748B" stroke-width="1.5"/>
            <line x1="20" y1="12" x2="20" y2="102" stroke="#64748B" stroke-width="1.5"/>
            <rect x="115" y="14" width="66" height="88" fill="url(#pvVisGrad)" opacity="0.26"/>
            <path d="M40,102 Q125,8 190,60 T335,98" fill="none" stroke="#38BDF8" stroke-width="2.5"/>
            <path d="M60,102 Q155,34 220,74 T335,99" fill="none" stroke="#FBBF24" stroke-width="2.5"/>
            <path d="M90,102 Q205,62 275,86 T335,100" fill="none" stroke="#F87171" stroke-width="2.5"/>
            <text x="148" y="114" text-anchor="middle" fill="#CBD5E1" font-size="9">Visible (400–800 nm)</text>
            <text x="86" y="28" fill="#7DD3FC" font-size="9" font-weight="700">Rigel (~11 000 K)</text>
            <text x="215" y="50" fill="#FDE68A" font-size="9" font-weight="700">Soleil (~5 800 K)</text>
            <text x="235" y="76" fill="#FCA5A5" font-size="9" font-weight="700">Bételgeuse (~3 500 K)</text>
          </g>
          <g transform="translate(404,44)">
            <rect width="170" height="94" rx="10" fill="rgba(15,23,42,0.78)" stroke="rgba(251,191,36,0.4)"/>
            <text x="85" y="26" text-anchor="middle" fill="#FDE68A" font-size="10.5" font-weight="800">REPÈRES WIEN</text>
            <text x="85" y="48" text-anchor="middle" fill="#E2E8F0" font-size="9.5">T(K) = T(°C) + 273</text>
            <text x="85" y="68" text-anchor="middle" fill="#7DD3FC" font-size="9.5">λ_max(nm)·T = 2,9×10⁶</text>
            <text x="85" y="86" text-anchor="middle" fill="#94A3B8" font-size="8.8">Bleu = chaud · Rouge = froid</text>
          </g>
        `, `<linearGradient id="pvVisGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#8B5CF6"/><stop offset="30%" stop-color="#3B82F6"/><stop offset="55%" stop-color="#10B981"/><stop offset="80%" stop-color="#F59E0B"/><stop offset="100%" stop-color="#EF4444"/></linearGradient>`)
      };
    }

    // --- CHAPITRE 5 : BILAN RADIATIF TERRESTRE ---
    if (chId === 5) {
      return {
        code: 'GRAPH. 05-A',
        caption: '<strong>Bilan radiatif &amp; Effet de serre</strong> — Équilibre entre rayonnement solaire absorbé (1 − A) et émission infrarouge terrestre piégée par les GES.',
        svg: this.wrap(`
          <text x="24" y="24" fill="#FBBF24" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">FLUX ÉNERGÉTIQUES TERRE-ATMOSPHÈRE · ALBÉDO &amp; INFRAROUGE</text>
          <rect x="24" y="126" width="552" height="24" rx="5" fill="rgba(14,165,233,0.28)" stroke="#38BDF8"/>
          <text x="300" y="142" text-anchor="middle" fill="#BAE6FD" font-size="10" font-weight="800">SURFACE TERRESTRE (Océans · Continents · Glaces)</text>
          <rect x="24" y="68" width="552" height="26" rx="6" fill="rgba(167,139,250,0.16)" stroke="rgba(167,139,250,0.45)" stroke-dasharray="4,3"/>
          <text x="300" y="85" text-anchor="middle" fill="#DDD6FE" font-size="9.5" font-weight="700">ATMOSPHÈRE &amp; GAZ À EFFET DE SERRE (H₂O, CO₂, CH₄)</text>
          <line x1="110" y1="36" x2="110" y2="122" stroke="#FBBF24" stroke-width="3.2"/>
          <polygon points="104,118 110,126 116,118" fill="#FBBF24"/>
          <text x="64" y="56" fill="#FDE68A" font-size="9.5" font-weight="700">Flux solaire</text>
          <line x1="168" y1="122" x2="215" y2="40" stroke="#7DD3FC" stroke-width="2.4"/>
          <polygon points="210,41 218,36 218,45" fill="#7DD3FC"/>
          <text x="225" y="52" fill="#BAE6FD" font-size="9.5" font-weight="700">Albédo (réfléchi)</text>
          <line x1="395" y1="124" x2="395" y2="40" stroke="#F87171" stroke-width="2.6"/>
          <polygon points="389,44 395,35 401,44" fill="#F87171"/>
          <text x="410" y="52" fill="#FCA5A5" font-size="9.5" font-weight="700">IR vers l'espace</text>
          <path d="M475,94 Q495,108 475,122" fill="none" stroke="#FB923C" stroke-width="2.6"/>
          <polygon points="471,117 475,125 480,118" fill="#FB923C"/>
          <text x="502" y="112" fill="#FED7AA" font-size="9.5" font-weight="700">Effet de serre</text>
        `)
      };
    }

    // --- CHAPITRE 6 : PHOTOSYNTHÈSE ---
    if (chId === 6) {
      return {
        code: 'SCHÉMA 06-A',
        caption: '<strong>Conversion biologique de l\'énergie solaire</strong> — Chlorophylle (bleu + rouge absorbés), rendement (~1 %) et respiration cellulaire.',
        svg: this.wrap(`
          <text x="24" y="24" fill="#FBBF24" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">PHOTOSYNTHÈSE (CHLOROPLASTE) &amp; CHAÎNE ÉNERGÉTIQUE DU VIVANT</text>
          <g transform="translate(32,44)">
            <circle cx="38" cy="48" r="24" fill="rgba(251,191,36,0.28)" stroke="#FBBF24" stroke-width="2.2" filter="url(#pvGlow)"/>
            <text x="38" y="52" text-anchor="middle" fill="#FEF3C7" font-size="10" font-weight="800">Lumière</text>
            <line x1="68" y1="48" x2="122" y2="48" stroke="#FBBF24" stroke-width="2.4"/>
            <polygon points="122,43 132,48 122,53" fill="#FBBF24"/>
            <ellipse cx="225" cy="48" rx="84" ry="42" fill="rgba(16,185,129,0.2)" stroke="#34D399" stroke-width="2.4"/>
            <text x="225" y="42" text-anchor="middle" fill="#A7F3D0" font-size="11" font-weight="800">CHLOROPLASTE</text>
            <text x="225" y="58" text-anchor="middle" fill="#CBD5E1" font-size="9.2">CO₂ + H₂O → Glucose + O₂</text>
            <text x="225" y="74" text-anchor="middle" fill="#6EE7B7" font-size="8.8">Rendement &lt; 1 %</text>
            <line x1="316" y1="48" x2="366" y2="48" stroke="#34D399" stroke-width="2.4"/>
            <polygon points="366,43 376,48 366,53" fill="#34D399"/>
            <rect x="382" y="18" width="154" height="60" rx="10" fill="rgba(56,189,248,0.14)" stroke="#38BDF8" stroke-width="1.8"/>
            <text x="459" y="42" text-anchor="middle" fill="#BAE6FD" font-size="10.5" font-weight="800">RESPIRATION / FERM.</text>
            <text x="459" y="60" text-anchor="middle" fill="#CBD5E1" font-size="9.2">Énergie chimique → Travail</text>
          </g>
        `)
      };
    }

    // --- CHAPITRE 7 : ÉNERGIES ---
    if (chId === 7) {
      return {
        code: 'SCHÉMA 07-A',
        caption: '<strong>Ressources énergétiques</strong> — Combustibles fossiles issus de la photosynthèse passée vs flux renouvelables (PV, éolien, hydraulique).',
        svg: this.wrap(`
          <text x="24" y="24" fill="#FBBF24" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">SOURCES D'ÉNERGIE · CONVERSION &amp; BILAN CARBONE</text>
          <g transform="translate(30,42)">
            <rect x="0" y="6" width="166" height="94" rx="10" fill="rgba(239,68,68,0.12)" stroke="rgba(248,113,113,0.45)"/>
            <text x="83" y="28" text-anchor="middle" fill="#FCA5A5" font-size="10.5" font-weight="800">FOSSILES (STOCK)</text>
            <text x="83" y="50" text-anchor="middle" fill="#E2E8F0" font-size="9.5">Charbon · Pétrole · Gaz</text>
            <text x="83" y="68" text-anchor="middle" fill="#94A3B8" font-size="9">Biomasse enfouie (Ma)</text>
            <text x="83" y="86" text-anchor="middle" fill="#F87171" font-size="9" font-weight="700">Combustion → CO₂</text>
            <rect x="188" y="6" width="166" height="94" rx="10" fill="rgba(56,189,248,0.12)" stroke="rgba(56,189,248,0.45)"/>
            <text x="271" y="28" text-anchor="middle" fill="#7DD3FC" font-size="10.5" font-weight="800">SOLAIRE (FLUX)</text>
            <rect x="225" y="40" width="92" height="32" rx="4" fill="rgba(14,165,233,0.35)" stroke="#38BDF8"/>
            <text x="271" y="88" text-anchor="middle" fill="#BAE6FD" font-size="9" font-weight="700">PV (élec) · Thermique</text>
            <rect x="376" y="6" width="166" height="94" rx="10" fill="rgba(16,185,129,0.12)" stroke="rgba(52,211,153,0.45)"/>
            <text x="459" y="28" text-anchor="middle" fill="#6EE7B7" font-size="10.5" font-weight="800">VENT &amp; EAU</text>
            <text x="459" y="50" text-anchor="middle" fill="#E2E8F0" font-size="9.5">Éolien · Hydraulique</text>
            <text x="459" y="68" text-anchor="middle" fill="#94A3B8" font-size="9">Moteur solaire indirect</text>
            <text x="459" y="86" text-anchor="middle" fill="#34D399" font-size="9" font-weight="700">Énergie mécanique → Élec</text>
          </g>
        `)
      };
    }

    // --- CHAPITRE 8 : FORME DE LA TERRE ---
    if (chId === 8) {
      return {
        code: 'SCHÉMA 08-A',
        caption: '<strong>Géodésie &amp; Méthode d\'Ératosthène</strong> — Proportionnalité C / 360° = d / α, triangulation et orthodromie.',
        svg: this.wrap(`
          <text x="24" y="24" fill="#38BDF8" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">EXPÉRIENCE D'ÉRATOSTHÈNE · MÉRIDIEN &amp; ORTHODROMIE</text>
          <g transform="translate(40,34)">
            <line x1="10" y1="36" x2="180" y2="36" stroke="#FBBF24" stroke-width="2" stroke-dasharray="5,3"/>
            <line x1="10" y1="74" x2="168" y2="74" stroke="#FBBF24" stroke-width="2"/>
            <circle cx="222" cy="74" r="52" fill="rgba(14,165,233,0.18)" stroke="#38BDF8" stroke-width="2.2"/>
            <line x1="222" y1="74" x2="170" y2="74" stroke="#34D399" stroke-width="1.8"/>
            <line x1="222" y1="74" x2="181" y2="41" stroke="#F472B6" stroke-width="1.8"/>
            <text x="122" y="28" fill="#F9A8D4" font-size="9" font-weight="700">Alexandrie (ombre α)</text>
            <text x="112" y="88" fill="#6EE7B7" font-size="9" font-weight="700">Syène (zénith)</text>
          </g>
          <g transform="translate(362,42)">
            <rect width="212" height="96" rx="10" fill="rgba(15,23,42,0.75)" stroke="rgba(56,189,248,0.4)"/>
            <text x="106" y="24" text-anchor="middle" fill="#7DD3FC" font-size="10.5" font-weight="800">PROPORTIONNALITÉ</text>
            <text x="106" y="48" text-anchor="middle" fill="#FDE68A" font-size="11.5" font-weight="800">C / 360° = d / α</text>
            <text x="106" y="70" text-anchor="middle" fill="#CBD5E1" font-size="9.2">C = 2πR ≈ 40 000 km</text>
            <text x="106" y="86" text-anchor="middle" fill="#94A3B8" font-size="8.8">Orthodromie = arc de grand cercle</text>
          </g>
        `)
      };
    }

    // --- CHAPITRE 9 : ÂGE DE LA TERRE ---
    if (chId === 9) {
      return {
        code: 'GRAPH. 09-A',
        caption: '<strong>Chronologie de l\'âge de la Terre</strong> — De Buffon (~75 ka) et Kelvin (20–40 Ma) à la radiochronologie U-Pb (4,57 Ga).',
        svg: this.wrap(`
          <text x="24" y="24" fill="#38BDF8" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">HISTOIRE DES SCIENCES · DE 75 000 ANS À 4,57 MILLIARDS D'ANNÉES</text>
          <g transform="translate(36,52)">
            <line x1="12" y1="48" x2="516" y2="48" stroke="#38BDF8" stroke-width="3"/>
            <circle cx="42" cy="48" r="6" fill="#94A3B8"/><text x="42" y="26" text-anchor="middle" fill="#CBD5E1" font-size="9.5" font-weight="800">Buffon</text><text x="42" y="72" text-anchor="middle" fill="#94A3B8" font-size="8.5">~75 ka</text>
            <circle cx="164" cy="48" r="6" fill="#FBBF24"/><text x="164" y="26" text-anchor="middle" fill="#FDE68A" font-size="9.5" font-weight="800">Kelvin</text><text x="164" y="72" text-anchor="middle" fill="#94A3B8" font-size="8.5">20–40 Ma</text>
            <circle cx="290" cy="48" r="6" fill="#34D399"/><text x="290" y="26" text-anchor="middle" fill="#A7F3D0" font-size="9.5" font-weight="800">Darwin / Géol.</text><text x="290" y="72" text-anchor="middle" fill="#94A3B8" font-size="8.5">&gt; 300 Ma</text>
            <circle cx="458" cy="48" r="8" fill="#A78BFA" filter="url(#pvGlow)"/><text x="458" y="24" text-anchor="middle" fill="#DDD6FE" font-size="10" font-weight="800">Patterson (U-Pb)</text><text x="458" y="74" text-anchor="middle" fill="#C4B5FD" font-size="9.5" font-weight="800">4,57 Ga</text>
          </g>
        `)
      };
    }

    // --- CHAPITRE 10 : TERRE DANS L'UNIVERS ---
    if (chId === 10) {
      return {
        code: 'SCHÉMA 10-A',
        caption: '<strong>Mécanique céleste &amp; Système Terre-Lune-Soleil</strong> — Héliocentrisme (Kepler), référentiels, phases lunaires et éclipses.',
        svg: this.wrap(`
          <text x="24" y="24" fill="#38BDF8" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">HÉLIOCENTRISME (KEPLER) · PHASES LUNAIRES &amp; ÉCLIPSES</text>
          <g transform="translate(34,36)">
            <ellipse cx="165" cy="60" rx="135" ry="44" fill="none" stroke="rgba(56,189,248,0.45)" stroke-width="1.8" stroke-dasharray="5,3"/>
            <circle cx="118" cy="60" r="20" fill="#FBBF24" filter="url(#pvGlow)"/>
            <text x="118" y="64" text-anchor="middle" fill="#0F172A" font-size="9.5" font-weight="800">Soleil</text>
            <circle cx="294" cy="60" r="11" fill="#38BDF8" stroke="#E0F2FE" stroke-width="1.5"/>
            <circle cx="294" cy="60" r="24" fill="none" stroke="rgba(148,163,184,0.45)" stroke-dasharray="3,2"/>
            <circle cx="270" cy="60" r="4.5" fill="#E2E8F0"/>
          </g>
          <g transform="translate(382,42)">
            <rect width="194" height="96" rx="10" fill="rgba(15,23,42,0.75)" stroke="rgba(56,189,248,0.4)"/>
            <text x="97" y="24" text-anchor="middle" fill="#7DD3FC" font-size="10" font-weight="800">REPÈRES ORBITAUX</text>
            <text x="14" y="46" fill="#CBD5E1" font-size="9.2">• Orbites elliptiques</text>
            <text x="14" y="64" fill="#CBD5E1" font-size="9.2">• Rotation Lune = 27,3 j</text>
            <text x="14" y="82" fill="#CBD5E1" font-size="9.2">• Plan lunaire incliné ~5°</text>
          </g>
        `)
      };
    }

    // --- CHAPITRE 11 : SON & MUSIQUE ---
    if (chId === 11) {
      return {
        code: 'GRAPH. 11-A',
        caption: '<strong>Acoustique musicale &amp; Gammes</strong> — Hauteur (f₁ = 1/T), timbre (harmoniques k·f₁), quintes (3/2) et gamme tempérée (2¹/¹²).',
        svg: this.wrap(`
          <text x="24" y="24" fill="#F472B6" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">SIGNAL PÉRIODIQUE · SPECTRE HARMONIQUE &amp; INTERVALLES</text>
          <g transform="translate(28,40)">
            <rect width="248" height="104" rx="8" fill="rgba(15,23,42,0.72)" stroke="rgba(244,114,182,0.35)"/>
            <path d="M16,54 C30,14 44,14 58,54 C72,94 86,94 100,54 C114,14 128,14 142,54 C156,94 170,94 184,54 C198,14 212,14 226,54" fill="none" stroke="#F472B6" stroke-width="2.5"/>
            <text x="124" y="96" text-anchor="middle" fill="#7DD3FC" font-size="9" font-weight="700">Période T = 1/f</text>
          </g>
          <g transform="translate(302,40)">
            <rect width="270" height="104" rx="8" fill="rgba(15,23,42,0.72)" stroke="rgba(167,139,250,0.35)"/>
            <rect x="44" y="22" width="16" height="62" rx="3" fill="#F472B6"/><text x="52" y="96" text-anchor="middle" fill="#F9A8D4" font-size="8.5">f₁</text>
            <rect x="96" y="42" width="16" height="42" rx="3" fill="#A78BFA"/><text x="104" y="96" text-anchor="middle" fill="#DDD6FE" font-size="8.5">2f₁</text>
            <rect x="148" y="54" width="16" height="30" rx="3" fill="#38BDF8"/><text x="156" y="96" text-anchor="middle" fill="#BAE6FD" font-size="8.5">3f₁</text>
            <rect x="200" y="66" width="16" height="18" rx="3" fill="#34D399"/><text x="208" y="96" text-anchor="middle" fill="#A7F3D0" font-size="8.5">4f₁</text>
            <text x="138" y="18" text-anchor="middle" fill="#CBD5E1" font-size="9.2" font-weight="700">Octave ×2 · Quinte ×3/2 · Tempérée 2^(1/12)</text>
          </g>
        `)
      };
    }

    // --- CHAPITRE 12 : SON NUMÉRIQUE ---
    if (chId === 12) {
      return {
        code: 'GRAPH. 12-A',
        caption: '<strong>Numérisation &amp; Compression audio</strong> — Échantillonnage (Shannon f_e ≥ 2 f_max), quantification sur n bits (2ⁿ niveaux) et taille mémoire.',
        svg: this.wrap(`
          <text x="24" y="24" fill="#F472B6" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">CHAÎNE DE NUMÉRISATION AUDIO · ÉCHANTILLONNAGE &amp; QUANTIFICATION</text>
          <g transform="translate(30,40)">
            <rect width="268" height="104" rx="8" fill="rgba(15,23,42,0.72)" stroke="rgba(244,114,182,0.35)"/>
            <path d="M16,66 Q72,12 134,54 T252,44" fill="none" stroke="rgba(148,163,184,0.45)" stroke-width="2" stroke-dasharray="4,3"/>
            <polyline points="20,64 46,64 46,42 74,42 74,32 102,32 102,42 130,42 130,56 158,56 158,74 186,74 186,70 214,70 214,52 246,52" fill="none" stroke="#38BDF8" stroke-width="2.4"/>
            <text x="134" y="96" text-anchor="middle" fill="#7DD3FC" font-size="9" font-weight="700">Signal analogique → Paliers numériques (0/1)</text>
          </g>
          <g transform="translate(322,42)">
            <rect width="248" height="100" rx="10" fill="rgba(15,23,42,0.75)" stroke="rgba(244,114,182,0.4)"/>
            <text x="124" y="24" text-anchor="middle" fill="#F9A8D4" font-size="10" font-weight="800">FORMULES CLÉS</text>
            <text x="16" y="46" fill="#E2E8F0" font-size="9.5">• Shannon : f_e ≥ 2 × f_max</text>
            <text x="16" y="65" fill="#E2E8F0" font-size="9.5">• Taille = f_e × n_bits × voies × t</text>
            <text x="16" y="84" fill="#94A3B8" font-size="9">• 1 octet = 8 bits · Taux = T_comp / T_init</text>
          </g>
        `)
      };
    }

    // --- CHAPITRE 13 : AUDITION ---
    return {
      code: 'GRAPH. 13-A',
      caption: '<strong>Échelle logarithmique des décibels</strong> — Cochlée (cellules ciliées non régénérables), seuils de danger (85 dB) et douleur (120 dB), +3 dB = ×2.',
      svg: this.wrap(`
        <text x="24" y="24" fill="#F472B6" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">ÉCHELLE DES DÉCIBELS (dB) · SEUILS DE RISQUE AUDITIF</text>
        <g transform="translate(30,44)">
          <rect x="0" y="24" width="160" height="24" rx="4" fill="#10B981"/>
          <rect x="162" y="24" width="130" height="24" rx="4" fill="#FBBF24"/>
          <rect x="294" y="24" width="120" height="24" rx="4" fill="#F97316"/>
          <rect x="416" y="24" width="124" height="24" rx="4" fill="#EF4444"/>
          <text x="80" y="40" text-anchor="middle" fill="#064E3B" font-size="9.5" font-weight="800">0–60 dB (Calme)</text>
          <text x="227" y="40" text-anchor="middle" fill="#451A03" font-size="9.5" font-weight="800">60–85 dB</text>
          <text x="354" y="40" text-anchor="middle" fill="#431407" font-size="9.5" font-weight="800">85–105 dB</text>
          <text x="478" y="40" text-anchor="middle" fill="#FFFFFF" font-size="9.5" font-weight="800">≥ 120 dB</text>
          <text x="294" y="16" text-anchor="middle" fill="#FDE68A" font-size="9.5" font-weight="800">⚠ Danger (85 dB)</text>
          <text x="478" y="16" text-anchor="middle" fill="#FCA5A5" font-size="9.5" font-weight="800">🚨 Douleur</text>
          <rect x="0" y="64" width="540" height="32" rx="8" fill="rgba(15,23,42,0.75)" stroke="rgba(244,114,182,0.35)"/>
          <text x="270" y="84" text-anchor="middle" fill="#E2E8F0" font-size="10" font-weight="700">2 sources ⇒ +3 dB   ·   10 sources ⇒ +10 dB   ·   Temps ÷ 2 tous les +3 dB</text>
        </g>
      `)
    };
  }
};
