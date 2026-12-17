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
      <img src="${imgPath}?v=11" alt="${alt}" loading="lazy" />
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
    // --- CHAPITRE 3 : LA CELLULE (V11 : PHOTO MICROSCOPIE + GRAPH ÉCHELLES + SCHÉMA MEMBRANE) ---
    if (chId === 3) {
      if (nNum === 1 || sid.includes('THEORIE') || sid.includes('MICRO') || sid.includes('INST') || txt.includes('microscop') || txt.includes('hooke') || txt.includes('théorie cellulaire')) {
        return {
          code: 'PHOTO 03-N1',
          caption: '<strong>Microscopie optique (×400)</strong> — Cellules végétales d\'Élodée : paroi, cytoplasme et chloroplastes verts visibles en lumière transmise.',
          svg: this.photoCard('assets/ch03_cell_microscopy.jpg', '🔬 MICROSCOPIE OPTIQUE · ×400', 'Cellules végétales & chloroplastes', 'Photographie microscopique de cellules végétales avec chloroplastes')
        };
      }
      if (nNum === 3 || sid.includes('MEMBRANE') || sid.includes('GORTER') || sid.includes('LIPID') || txt.includes('membrane') || txt.includes('bicouche') || txt.includes('phospholip')) {
        return {
          code: 'SCHÉMA 03-N3',
          caption: '<strong>Bicouche phospholipidique (modèle de Gorter &amp; Grendel)</strong> — Têtes hydrophiles tournées vers l\'eau, queues hydrophobes au cœur (épaisseur ~7 nm).',
          svg: this.wrap(`
            <text x="24" y="22" fill="#A78BFA" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">MEMBRANE PLASMIQUE · BICOUCHE DE PHOSPHOLIPIDES (~7 nm)</text>
            <text x="24" y="42" fill="#7DD3FC" font-size="9.5" font-weight="700">Milieu extracellulaire (aqueux · hydrophile)</text>
            <g transform="translate(36,52)">
              ${Array.from({length: 13}, (_, i) => {
                const x = i * 38;
                return `<circle cx="${x+10}" cy="8" r="7" fill="#38BDF8" stroke="#BAE6FD" stroke-width="1"/>
                        <line x1="${x+7}" y1="15" x2="${x+6}" y2="34" stroke="#FBBF24" stroke-width="2"/>
                        <line x1="${x+13}" y1="15" x2="${x+14}" y2="34" stroke="#FBBF24" stroke-width="2"/>
                        <line x1="${x+7}" y1="40" x2="${x+6}" y2="59" stroke="#FBBF24" stroke-width="2"/>
                        <line x1="${x+13}" y1="40" x2="${x+14}" y2="59" stroke="#FBBF24" stroke-width="2"/>
                        <circle cx="${x+10}" cy="66" r="7" fill="#38BDF8" stroke="#BAE6FD" stroke-width="1"/>`;
              }).join('')}
            </g>
            <text x="24" y="146" fill="#7DD3FC" font-size="9.5" font-weight="700">Cytoplasme (aqueux · hydrophile) · Rapport surface lipides / surface cellule ≈ 2</text>
          `)
        };
      }
      return {
        code: 'GRAPH. 03-N2',
        caption: '<strong>Échelles du vivant (échelle logarithmique)</strong> — De la molécule (~1 nm) à la cellule eucaryote (~10–100 µm) et limites des microscopes.',
        svg: this.wrap(`
          <text x="24" y="22" fill="#38BDF8" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">ÉCHELLES DU VIVANT · POUVOIR DE RÉSOLUTION</text>
          <line x1="36" y1="92" x2="564" y2="92" stroke="#64748B" stroke-width="2"/>
          <g font-family="JetBrains Mono, monospace" font-size="9.5" fill="#CBD5E1" text-anchor="middle">
            <line x1="65" y1="84" x2="65" y2="100" stroke="#A78BFA" stroke-width="2"/><text x="65" y="116">1 nm</text><text x="65" y="74" fill="#A78BFA">Molécule</text>
            <line x1="175" y1="84" x2="175" y2="100" stroke="#F472B6" stroke-width="2"/><text x="175" y="116">100 nm</text><text x="175" y="74" fill="#F472B6">Virus</text>
            <line x1="295" y1="84" x2="295" y2="100" stroke="#38BDF8" stroke-width="2"/><text x="295" y="116">1 µm</text><text x="295" y="74" fill="#38BDF8">Bactérie</text>
            <line x1="425" y1="84" x2="425" y2="100" stroke="#34D399" stroke-width="2"/><text x="425" y="116">20 µm</text><text x="425" y="74" fill="#34D399">Cellule</text>
            <line x1="535" y1="84" x2="535" y2="100" stroke="#FBBF24" stroke-width="2"/><text x="535" y="116">1 mm</text><text x="535" y="74" fill="#FBBF24">Œil nu</text>
          </g>
          <rect x="46" y="128" width="235" height="18" rx="4" fill="rgba(167,139,250,0.22)" stroke="#A78BFA"/><text x="163" y="140" text-anchor="middle" fill="#EDE9FE" font-size="9" font-weight="700">Microscope électronique (MEB / MET)</text>
          <rect x="290" y="128" width="250" height="18" rx="4" fill="rgba(52,211,153,0.22)" stroke="#34D399"/><text x="415" y="140" text-anchor="middle" fill="#D1FAE5" font-size="9" font-weight="700">Microscope optique (≥ 0,2 µm) → Œil nu</text>
        `)
      };
    }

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
    // --- CHAPITRE 5 : BILAN RADIATIF TERRESTRE (V11 : PHOTO ISS ALBÉDO + GRAPH EFFET DE SERRE + SCHÉMA BILAN 342 W/m²) ---
    if (chId === 5) {
      if (nNum === 1 || sid.includes('ALBEDO') || sid.includes('ABS') || txt.includes('albédo') || txt.includes('réfléch') || txt.includes('glace')) {
        return {
          code: 'PHOTO 05-N1',
          caption: '<strong>Observation orbitale (ISS)</strong> — Nuages et banquise (albédo ~0,6–0,85) réfléchissent fortement la lumière, contrairement aux océans sombres (~0,06).',
          svg: this.photoCard('assets/ch05_earth_albedo.jpg', '🛰️ ORBITE BASSE · ALBÉDO', 'Nuages, banquise & océans', 'Photographie orbitale de la Terre montrant les nuages blancs et les océans sombres')
        };
      }
      if (nNum === 2 || sid.includes('GES') || sid.includes('IR') || sid.includes('SANS_GES') || txt.includes('infrarouge') || txt.includes('effet de serre') || txt.includes('-18')) {
        return {
          code: 'GRAPH. 05-N2',
          caption: '<strong>Effet de serre naturel (+33 °C)</strong> — Sans atmosphère : −18 °C ; avec les GES (H₂O, CO₂, CH₄) qui absorbent l\'IR : +15 °C en moyenne.',
          svg: this.wrap(`
            <text x="24" y="22" fill="#FBBF24" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">TEMPÉRATURE MOYENNE TERRESTRE · EFFET DE SERRE</text>
            <line x1="250" y1="36" x2="250" y2="140" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4,3"/>
            <text x="250" y="152" text-anchor="middle" fill="#94A3B8" font-size="9">0 °C</text>
            <rect x="130" y="50" width="120" height="28" rx="6" fill="rgba(56,189,248,0.35)" stroke="#38BDF8"/>
            <text x="122" y="68" text-anchor="end" fill="#BAE6FD" font-size="10" font-weight="700">Sans GES : −18 °C</text>
            <rect x="250" y="94" width="110" height="28" rx="6" fill="rgba(251,191,36,0.38)" stroke="#FBBF24"/>
            <text x="368" y="112" fill="#FDE68A" font-size="10" font-weight="800">Avec GES : +15 °C (ΔT = +33 °C)</text>
          `)
        };
      }
      return {
        code: 'SCHÉMA 05-N3',
        caption: '<strong>Équilibre radiatif dynamique (342 W/m²)</strong> — 30 % réfléchis (albédo ≈ 0,30), 70 % absorbés (240 W/m²) compensés par 240 W/m² d\'IR réémis.',
        svg: this.wrap(`
          <text x="24" y="22" fill="#38BDF8" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">BILAN RADIATIF TERRESTRE · FLUX MOYENS (W/m²)</text>
          <rect x="26" y="42" width="145" height="96" rx="10" fill="rgba(251,191,36,0.16)" stroke="#FBBF24"/>
          <text x="98" y="68" text-anchor="middle" fill="#FDE68A" font-size="11" font-weight="800">Soleil incident</text>
          <text x="98" y="92" text-anchor="middle" fill="#FBBF24" font-size="16" font-weight="800">342 W/m²</text>
          <text x="98" y="114" text-anchor="middle" fill="#CBD5E1" font-size="9">Moyenne planétaire</text>
          <rect x="215" y="42" width="150" height="44" rx="8" fill="rgba(56,189,248,0.18)" stroke="#38BDF8"/>
          <text x="290" y="68" text-anchor="middle" fill="#BAE6FD" font-size="10.5" font-weight="800">Réfléchi (30%) : 102 W/m²</text>
          <rect x="215" y="94" width="150" height="44" rx="8" fill="rgba(16,185,129,0.2)" stroke="#34D399"/>
          <text x="290" y="120" text-anchor="middle" fill="#A7F3D0" font-size="10.5" font-weight="800">Absorbé (70%) : 240 W/m²</text>
          <rect x="410" y="42" width="164" height="96" rx="10" fill="rgba(244,114,182,0.16)" stroke="#F472B6"/>
          <text x="492" y="68" text-anchor="middle" fill="#FBCFE8" font-size="11" font-weight="800">IR émis vers espace</text>
          <text x="492" y="94" text-anchor="middle" fill="#F472B6" font-size="16" font-weight="800">240 W/m²</text>
          <text x="492" y="116" text-anchor="middle" fill="#CBD5E1" font-size="9">P_reçue = P_émise → T stable</text>
        `)
      };
    }

    // --- CHAPITRE 6 : PHOTOSYNTHÈSE & NUTRITION (V11 : PHOTO FEUILLE + GRAPH SPECTRE CHLOROPHYLLE + SCHÉMA BILAN HUMAIN) ---
    if (chId === 6) {
      if (nNum === 1 || sid.includes('CHLORO') || sid.includes('PICS') || sid.includes('VERT') || txt.includes('chlorophylle') || txt.includes('spectre') || txt.includes('vert')) {
        return {
          code: 'GRAPH. 06-N1',
          caption: '<strong>Spectre d\'absorption de la chlorophylle</strong> — Forte absorption dans le bleu (~450 nm) et le rouge (~660 nm) ; le vert (~530 nm) est réfléchi.',
          svg: this.wrap(`
            <text x="24" y="22" fill="#34D399" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">ABSORPTION DE LA CHLOROPHYLLE SELON λ (nm)</text>
            <line x1="48" y1="132" x2="560" y2="132" stroke="#64748B" stroke-width="1.5"/>
            <line x1="48" y1="36" x2="48" y2="132" stroke="#64748B" stroke-width="1.5"/>
            <rect x="120" y="38" width="90" height="94" fill="rgba(59,130,246,0.18)"/>
            <rect x="235" y="38" width="110" height="94" fill="rgba(34,197,94,0.14)"/>
            <rect x="395" y="38" width="100" height="94" fill="rgba(239,68,68,0.18)"/>
            <path d="M55,126 C95,122 130,44 165,44 C205,44 235,122 290,124 C345,124 410,50 445,50 C480,50 515,124 550,128" fill="none" stroke="#34D399" stroke-width="3"/>
            <text x="165" y="148" text-anchor="middle" fill="#93C5FD" font-size="9.5" font-weight="700">Bleu (~450 nm)</text>
            <text x="290" y="148" text-anchor="middle" fill="#86EFAC" font-size="9.5" font-weight="700">Vert (réfléchi)</text>
            <text x="445" y="148" text-anchor="middle" fill="#FCA5A5" font-size="9.5" font-weight="700">Rouge (~660 nm)</text>
          `)
        };
      }
      if (nNum === 2 || sid.includes('RENDEMENT') || sid.includes('CHAINE') || txt.includes('rendement') || txt.includes('photosynth') || txt.includes('biomasse')) {
        return {
          code: 'PHOTO 06-N2',
          caption: '<strong>Feuille chlorophyllienne en lumière naturelle</strong> — À l\'échelle de la planète, moins de 1 % de la puissance solaire reçue est convertie en biomasse.',
          svg: this.photoCard('assets/ch06_leaf_chlorophyll.jpg', '🌿 BOTANIQUE · PHOTOSYNTHÈSE', 'Conversion lumière → énergie chimique (< 1 %)', 'Photographie macro d\'une feuille verte rétroéclairée')
        };
      }
      return {
        code: 'GRAPH. 06-N3',
        caption: '<strong>Bilan énergétique humain (1 kcal = 4,18 kJ)</strong> — Respiration cellulaire (avec O₂, haut rendement) vs fermentation (sans O₂).',
        svg: this.wrap(`
          <text x="24" y="22" fill="#FBBF24" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">PUISSANCE MÉTABOLIQUE HUMAINE &amp; CONVERSION</text>
          <rect x="34" y="44" width="155" height="92" rx="10" fill="rgba(56,189,248,0.16)" stroke="#38BDF8"/>
          <text x="111" y="70" text-anchor="middle" fill="#BAE6FD" font-size="10.5" font-weight="800">Repos (basal)</text>
          <text x="111" y="96" text-anchor="middle" fill="#38BDF8" font-size="18" font-weight="800">~100 W</text>
          <text x="111" y="118" text-anchor="middle" fill="#CBD5E1" font-size="9">≈ 8 600 kJ / jour</text>
          <rect x="220" y="44" width="155" height="92" rx="10" fill="rgba(251,191,36,0.16)" stroke="#FBBF24"/>
          <text x="297" y="70" text-anchor="middle" fill="#FDE68A" font-size="10.5" font-weight="800">Effort intense</text>
          <text x="297" y="96" text-anchor="middle" fill="#FBBF24" font-size="18" font-weight="800">400–800 W</text>
          <text x="297" y="118" text-anchor="middle" fill="#CBD5E1" font-size="9">~75 % dissipé en chaleur</text>
          <rect x="406" y="44" width="160" height="92" rx="10" fill="rgba(16,185,129,0.16)" stroke="#34D399"/>
          <text x="486" y="70" text-anchor="middle" fill="#A7F3D0" font-size="10.5" font-weight="800">Respiration (O₂)</text>
          <text x="486" y="96" text-anchor="middle" fill="#34D399" font-size="13" font-weight="800">C₆H₁₂O₆ + 6 O₂</text>
          <text x="486" y="118" text-anchor="middle" fill="#CBD5E1" font-size="9">→ 6 CO₂ + 6 H₂O + Énergie</text>
        `)
      };
    }

    // --- CHAPITRE 7 : ÉNERGIE SOLAIRE ET HUMANITÉ (V11 : PHOTO FERME SOLAIRE + GRAPH POUVOIR CALORIFIQUE + SCHÉMA FOSSILES) ---
    if (chId === 7) {
      if (nNum === 3 || sid.includes('PV') || sid.includes('VENT') || txt.includes('photovolta') || txt.includes('panneau') || txt.includes('renouvelable')) {
        return {
          code: 'PHOTO 07-N3',
          caption: '<strong>Centrale photovoltaïque (silicium)</strong> — Conversion directe du rayonnement solaire en électricité (rendement industriel typique : 15 à 22 %).',
          svg: this.photoCard('assets/ch07_solar_farm.jpg', '☀️ ÉNERGIE PHOTOVOLTAÏQUE', 'Conversion rayonnement → électricité', 'Photographie aérienne de panneaux solaires photovoltaïques')
        };
      }
      if (nNum === 2 || sid.includes('COMBUSTION') || sid.includes('CO2') || sid.includes('PC_') || txt.includes('combustion') || txt.includes('pouvoir calorifique') || txt.includes('co₂')) {
        return {
          code: 'GRAPH. 07-N2',
          caption: '<strong>Pouvoir calorifique &amp; émissions de CO₂</strong> — La combustion libère l\'énergie solaire stockée il y a des millions d\'années et rejette du CO₂ fossile.',
          svg: this.wrap(`
            <text x="24" y="22" fill="#FBBF24" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">POUVOIR CALORIFIQUE COMPARÉ (MJ/kg)</text>
            <g font-size="10" font-weight="700" fill="#E2E8F0">
              <text x="30" y="54">Bois sec</text><rect x="130" y="42" width="120" height="18" rx="4" fill="#34D399"/><text x="258" y="55" fill="#A7F3D0">~15 MJ/kg</text>
              <text x="30" y="84">Charbon</text><rect x="130" y="72" width="230" height="18" rx="4" fill="#94A3B8"/><text x="368" y="85" fill="#CBD5E1">~30 MJ/kg</text>
              <text x="30" y="114">Pétrole / Gazole</text><rect x="130" y="102" width="330" height="18" rx="4" fill="#F59E0B"/><text x="468" y="115" fill="#FDE68A">~43 MJ/kg</text>
              <text x="30" y="144">Gaz naturel (CH₄)</text><rect x="130" y="132" width="380" height="18" rx="4" fill="#38BDF8"/><text x="518" y="145" fill="#BAE6FD">~50 MJ/kg</text>
            </g>
          `)
        };
      }
      return {
        code: 'SCHÉMA 07-N1',
        caption: '<strong>Origine solaire des combustibles fossiles</strong> — Biomasse ancienne enfouie sans O₂ (millions d\'années) → ressources non renouvelables à l\'échelle humaine.',
        svg: this.wrap(`
          <text x="24" y="22" fill="#F59E0B" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">FORMATION DES COMBUSTIBLES FOSSILES (ÉCHELLE GÉOLOGIQUE)</text>
          <rect x="24" y="50" width="120" height="72" rx="10" fill="rgba(251,191,36,0.16)" stroke="#FBBF24"/><text x="84" y="82" text-anchor="middle" fill="#FDE68A" font-size="10.5" font-weight="800">1. Soleil +</text><text x="84" y="100" text-anchor="middle" fill="#CBD5E1" font-size="9.5">Photosynthèse</text>
          <text x="158" y="90" fill="#94A3B8" font-size="18">→</text>
          <rect x="176" y="50" width="130" height="72" rx="10" fill="rgba(16,185,129,0.16)" stroke="#34D399"/><text x="241" y="82" text-anchor="middle" fill="#A7F3D0" font-size="10.5" font-weight="800">2. Enfouissement</text><text x="241" y="100" text-anchor="middle" fill="#CBD5E1" font-size="9.5">Sans O₂ (anoxie)</text>
          <text x="320" y="90" fill="#94A3B8" font-size="18">→</text>
          <rect x="338" y="50" width="236" height="72" rx="10" fill="rgba(239,68,68,0.16)" stroke="#F87171"/><text x="456" y="80" text-anchor="middle" fill="#FECACA" font-size="10.5" font-weight="800">3. Charbon, Pétrole, Gaz</text><text x="456" y="100" text-anchor="middle" fill="#CBD5E1" font-size="9.5">Millions d'années · Non renouvelables</text>
        `)
      };
    }

    // --- CHAPITRE 8 : FORME DE LA TERRE (V11 : PHOTO HORIZON COURBE + SCHÉMA ÉRATOSTHÈNE + SCHÉMA COORDONNÉES/ORTHODROMIE) ---
    if (chId === 8) {
      if (nNum === 1 || sid.includes('ARISTOTE') || sid.includes('ERAT') || txt.includes('ératosthène') || txt.includes('rotondité') || txt.includes('syène')) {
        return {
          code: 'PHOTO 08-N1',
          caption: '<strong>Courbure terrestre observée depuis la stratosphère (~35 km)</strong> — Preuve directe de la sphéricité, déjà mesurée par Ératosthène (~205 av. J.-C.).',
          svg: this.photoCard('assets/ch08_earth_curvature.jpg', '🌍 STRATOSPHÈRE · 35 KM', 'Courbure de la Terre & géodésie', 'Photographie stratosphérique de la courbure de la Terre')
        };
      }
      if (nNum === 2 || sid.includes('METRE') || sid.includes('MERIDIEN') || sid.includes('TRIANG') || txt.includes('triangulation') || txt.includes('mètre') || txt.includes('delambre')) {
        return {
          code: 'SCHÉMA 08-N2',
          caption: '<strong>Triangulation (Delambre &amp; Méchain, 1792–1799)</strong> — Loi des sinus sur une chaîne de triangles pour définir le mètre (1/10 000 000 du quart de méridien).',
          svg: this.wrap(`
            <text x="24" y="22" fill="#38BDF8" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">TRIANGULATION GÉODÉSIQUE · LOI DES SINUS</text>
            <polygon points="70,132 230,132 165,44" fill="rgba(56,189,248,0.16)" stroke="#38BDF8" stroke-width="2.2"/>
            <polygon points="230,132 165,44 335,54" fill="rgba(167,139,250,0.16)" stroke="#A78BFA" stroke-width="2"/>
            <text x="64" y="146" fill="#BAE6FD" font-size="10" font-weight="800">A</text>
            <text x="234" y="146" fill="#BAE6FD" font-size="10" font-weight="800">B (base mesurée)</text>
            <text x="165" y="38" text-anchor="middle" fill="#FDE68A" font-size="10" font-weight="800">C (viseur)</text>
            <text x="385" y="72" fill="#F8FAFC" font-size="11.5" font-weight="800">a / sin(Â) = b / sin(B̂) = c / sin(Ĉ)</text>
            <text x="385" y="98" fill="#94A3B8" font-size="10">1 quart de méridien = 10 000 km</text>
            <text x="385" y="118" fill="#34D399" font-size="10" font-weight="700">→ Circonférence ≈ 40 000 km</text>
          `)
        };
      }
      return {
        code: 'SCHÉMA 08-N3',
        caption: '<strong>Coordonnées sphériques &amp; Orthodromie</strong> — Le plus court chemin entre deux points sur une sphère suit un arc de grand cercle (R ≈ 6 371 km).',
        svg: this.wrap(`
          <text x="24" y="22" fill="#34D399" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">LATITUDE, LONGITUDE &amp; PLUS COURT CHEMIN (ORTHODROMIE)</text>
          <circle cx="150" cy="92" r="54" fill="rgba(14,165,233,0.14)" stroke="#38BDF8" stroke-width="2"/>
          <ellipse cx="150" cy="92" rx="54" ry="16" fill="none" stroke="#94A3B8" stroke-dasharray="4,3"/>
          <ellipse cx="150" cy="92" rx="22" ry="54" fill="none" stroke="#94A3B8" stroke-dasharray="4,3"/>
          <path d="M110,66 Q150,42 192,68" fill="none" stroke="#FBBF24" stroke-width="3"/>
          <circle cx="110" cy="66" r="4" fill="#FBBF24"/><circle cx="192" cy="68" r="4" fill="#FBBF24"/>
          <text x="245" y="64" fill="#FDE68A" font-size="11" font-weight="800">Orthodromie (grand cercle)</text>
          <text x="245" y="84" fill="#CBD5E1" font-size="10">Distance minimale sur la sphère terrestre</text>
          <text x="245" y="108" fill="#7DD3FC" font-size="10.5" font-weight="700">Arc sur méridien : L = (Δφ / 360°) × 2πR</text>
          <text x="245" y="128" fill="#94A3B8" font-size="9.5">1° de latitude ≈ 111 km</text>
        `)
      };
    }

    // --- CHAPITRE 9 : ÂGE DE LA TERRE (V11 : PHOTO STRATES + GRAPH FRISES HISTORIQUES + SCHÉMA RADIOCHRONOLOGIE) ---
    if (chId === 9) {
      if (nNum === 2 || sid.includes('SEDIMENT') || sid.includes('DARWIN') || txt.includes('strate') || txt.includes('sédiment') || txt.includes('darwin') || txt.includes('géolog')) {
        return {
          code: 'PHOTO 09-N2',
          caption: '<strong>Strates sédimentaires superposées</strong> — L\'épaisseur cumulée des dépôts et l\'évolution biologique imposaient des centaines de millions d\'années.',
          svg: this.photoCard('assets/ch09_sedimentary_strata.jpg', '🪨 GÉOLOGIE · STRATIGRAPHIE', 'Empilement des couches sédimentaires', 'Photographie de strates sédimentaires dans un canyon')
        };
      }
      if (nNum === 1 || sid.includes('BUFFON') || sid.includes('KELVIN') || txt.includes('buffon') || txt.includes('kelvin') || txt.includes('refroidissement')) {
        return {
          code: 'GRAPH. 09-N1',
          caption: '<strong>Controverse historique du refroidissement</strong> — Buffon (~75 000 ans) et Lord Kelvin (~20–100 Ma) ignoraient la radioactivité interne et la convection mantellique.',
          svg: this.wrap(`
            <text x="24" y="22" fill="#FBBF24" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">ESTIMATIONS HISTORIQUES DE L'ÂGE DE LA TERRE</text>
            <g font-size="10" font-weight="700" fill="#E2E8F0">
              <text x="24" y="56">Buffon (1778)</text><rect x="155" y="44" width="38" height="18" rx="4" fill="#94A3B8"/><text x="202" y="57" fill="#CBD5E1">~75 000 ans</text>
              <text x="24" y="88">Kelvin (1862)</text><rect x="155" y="76" width="120" height="18" rx="4" fill="#F59E0B"/><text x="284" y="89" fill="#FDE68A">20 à 100 Ma (conduction seule)</text>
              <text x="24" y="120">Patterson (1956)</text><rect x="155" y="108" width="320" height="18" rx="4" fill="#34D399"/><text x="484" y="121" fill="#A7F3D0">4,57 Ga</text>
            </g>
            <text x="24" y="148" fill="#7DD3FC" font-size="9.5">La découverte de la radioactivité (1896) et de la convection du manteau résout la controverse.</text>
          `)
        };
      }
      return {
        code: 'GRAPH. 09-N3',
        caption: '<strong>Datation radiométrique (4,57 Ga)</strong> — Mesurée sur les météorites primitives (chondrites) et zircons terrestres via le couple Uranium / Plomb.',
        svg: this.wrap(`
          <text x="24" y="22" fill="#34D399" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">RADIOCHRONOLOGIE · COUPLE URANIUM → PLOMB</text>
          <rect x="28" y="44" width="165" height="88" rx="10" fill="rgba(56,189,248,0.16)" stroke="#38BDF8"/>
          <text x="110" y="70" text-anchor="middle" fill="#BAE6FD" font-size="10.5" font-weight="800">Météorites (chondrites)</text>
          <text x="110" y="96" text-anchor="middle" fill="#38BDF8" font-size="18" font-weight="800">4,57 Ga</text>
          <text x="110" y="116" text-anchor="middle" fill="#CBD5E1" font-size="9">Âge du Système solaire</text>
          <rect x="216" y="44" width="165" height="88" rx="10" fill="rgba(167,139,250,0.16)" stroke="#A78BFA"/>
          <text x="298" y="70" text-anchor="middle" fill="#EDE9FE" font-size="10.5" font-weight="800">Zircons (Jack Hills)</text>
          <text x="298" y="96" text-anchor="middle" fill="#A78BFA" font-size="18" font-weight="800">4,4 Ga</text>
          <text x="298" y="116" text-anchor="middle" fill="#CBD5E1" font-size="9">Plus vieux minéraux terrestres</text>
          <rect x="404" y="44" width="168" height="88" rx="10" fill="rgba(16,185,129,0.16)" stroke="#34D399"/>
          <text x="488" y="70" text-anchor="middle" fill="#A7F3D0" font-size="10.5" font-weight="800">Fermeture du minéral</text>
          <text x="488" y="94" text-anchor="middle" fill="#34D399" font-size="12" font-weight="800">Isotope père → fils</text>
          <text x="488" y="116" text-anchor="middle" fill="#CBD5E1" font-size="9">Chronomètre indépendant de T</text>
        `)
      };
    }

    // --- CHAPITRE 10 : LA TERRE DANS L'UNIVERS (V11 : PHOTO ÉCLIPSE + SCHÉMA HÉLIOCENTRISME + SCHÉMA RÉTROGRADE) ---
    if (chId === 10) {
      if (nNum === 3 || sid.includes('ECLIPSE') || sid.includes('LUNE') || txt.includes('éclipse') || txt.includes('lune') || txt.includes('phase')) {
        return {
          code: 'PHOTO 10-N3',
          caption: '<strong>Éclipse totale de Soleil</strong> — Alignement Soleil–Lune–Terre à la Nouvelle Lune (rare car l\'orbite lunaire est inclinée de ~5° sur l\'écliptique).',
          svg: this.photoCard('assets/ch10_solar_eclipse.jpg', '🌑 ASTROPHOTOGRAPHIE · TOTALITÉ', 'Éclipse totale de Soleil (alignement S–L–T)', 'Photographie astronomique d\'une éclipse totale de Soleil')
        };
      }
      if (nNum === 2 || sid.includes('RETRO') || sid.includes('REF') || txt.includes('rétrograde') || txt.includes('référentiel')) {
        return {
          code: 'SCHÉMA 10-N2',
          caption: '<strong>Mouvement rétrograde de Mars</strong> — Effet de perspective dans le référentiel géocentrique lorsque la Terre (plus rapide) double Mars sur son orbite.',
          svg: this.wrap(`
            <text x="24" y="22" fill="#38BDF8" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">RÉFÉRENTIELS &amp; BOUCLE DE RÉTROGRADATION (MARS)</text>
            <circle cx="110" cy="96" r="14" fill="#FBBF24"/>
            <circle cx="110" cy="96" r="42" fill="none" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="4,3"/>
            <circle cx="110" cy="96" r="68" fill="none" stroke="#F87171" stroke-width="1.5" stroke-dasharray="4,3"/>
            <circle cx="152" cy="96" r="5" fill="#38BDF8"/><circle cx="178" cy="96" r="5" fill="#F87171"/>
            <text x="235" y="64" fill="#BAE6FD" font-size="10.5" font-weight="800">Référentiel héliocentrique (Soleil fixe)</text>
            <text x="235" y="82" fill="#CBD5E1" font-size="9.5">Trajectoires quasi-circulaires / elliptiques (Kepler)</text>
            <text x="235" y="110" fill="#FCA5A5" font-size="10.5" font-weight="800">Référentiel géocentrique (Terre fixe)</text>
            <text x="235" y="128" fill="#CBD5E1" font-size="9.5">Boucle apparente quand la Terre double Mars</text>
          `)
        };
      }
      return {
        code: 'SCHÉMA 10-N1',
        caption: '<strong>Du géocentrisme à l\'héliocentrisme</strong> — Copernic, Galilée (phases de Vénus, lunes de Jupiter) et lois de Kepler (orbites elliptiques).',
        svg: this.wrap(`
          <text x="24" y="22" fill="#FBBF24" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">RÉVOLUTION COPERNICIENNE &amp; LOIS DE KEPLER</text>
          <rect x="26" y="44" width="256" height="96" rx="10" fill="rgba(148,163,184,0.14)" stroke="#64748B"/>
          <text x="154" y="68" text-anchor="middle" fill="#CBD5E1" font-size="11" font-weight="800">Géocentrisme (Ptolémée)</text>
          <text x="154" y="90" text-anchor="middle" fill="#94A3B8" font-size="9.5">Terre immobile au centre · épicycles</text>
          <text x="154" y="114" text-anchor="middle" fill="#FCA5A5" font-size="9.5">Réfuté par les phases complètes de Vénus</text>
          <rect x="314" y="44" width="260" height="96" rx="10" fill="rgba(251,191,36,0.16)" stroke="#FBBF24"/>
          <text x="444" y="68" text-anchor="middle" fill="#FDE68A" font-size="11" font-weight="800">Héliocentrisme (Copernic, Galilée, Kepler)</text>
          <text x="444" y="90" text-anchor="middle" fill="#CBD5E1" font-size="9.5">Soleil au foyer · orbites elliptiques</text>
          <text x="444" y="114" text-anchor="middle" fill="#34D399" font-size="9.5">Satellites de Jupiter observés en 1610</text>
        `)
      };
    }

    // --- CHAPITRE 11 : SON, MUSIQUE & GAMMES (V11 : PHOTO PIANO + GRAPH SPECTRE HARMONIQUES + GRAPH GAMMES PYTHAGORE/TEMPÉRÉE) ---
    if (chId === 11) {
      if (nNum === 1 || sid.includes('PUR') || sid.includes('COMP') || sid.includes('HARMONIQUE') || sid.includes('TIMBRE') || sid.includes('PERIODE') || txt.includes('harmonique') || txt.includes('timbre') || txt.includes('fréquence')) {
        return {
          code: 'GRAPH. 11-N1',
          caption: '<strong>Spectre en fréquence d\'un son composé</strong> — La fondamentale f₁ fixe la hauteur ; les harmoniques fₙ = n·f₁ déterminent le timbre de l\'instrument.',
          svg: this.wrap(`
            <text x="24" y="22" fill="#F472B6" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">SPECTRE D'UN SON COMPOSÉ · FONDAMENTALE &amp; HARMONIQUES</text>
            <line x1="48" y1="132" x2="555" y2="132" stroke="#64748B" stroke-width="1.5"/>
            <line x1="48" y1="36" x2="48" y2="132" stroke="#64748B" stroke-width="1.5"/>
            <rect x="110" y="44" width="16" height="88" rx="3" fill="#F472B6"/><text x="118" y="148" text-anchor="middle" fill="#FBCFE8" font-size="9.5" font-weight="800">f₁ (440 Hz)</text>
            <rect x="215" y="68" width="16" height="64" rx="3" fill="#38BDF8"/><text x="223" y="148" text-anchor="middle" fill="#BAE6FD" font-size="9.5">2f₁ (880)</text>
            <rect x="320" y="86" width="16" height="46" rx="3" fill="#A78BFA"/><text x="328" y="148" text-anchor="middle" fill="#EDE9FE" font-size="9.5">3f₁ (1320)</text>
            <rect x="425" y="102" width="16" height="30" rx="3" fill="#34D399"/><text x="433" y="148" text-anchor="middle" fill="#A7F3D0" font-size="9.5">4f₁ (1760)</text>
            <text x="470" y="62" fill="#FDE68A" font-size="9.5" font-weight="700">f = 1 / T</text>
          `)
        };
      }
      if (nNum === 3 || sid.includes('TEMP') || txt.includes('tempér') || txt.includes('2^(1/12)') || txt.includes('irrationnel') || txt.includes('transpos')) {
        return {
          code: 'GRAPH. 11-N3',
          caption: '<strong>Gamme tempérée (12 demi-tons égaux)</strong> — Rapport constant r = 2¹/¹² ≈ 1,0595 : permet de transposer dans toutes les tonalités sans quinte du loup.',
          svg: this.wrap(`
            <text x="24" y="22" fill="#38BDF8" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">GAMME TEMPÉRÉE · SUITE GÉOMÉTRIQUE DE RAISON 2^(1/12)</text>
            <g transform="translate(36,48)">
              ${Array.from({length: 13}, (_, i) => {
                const x = i * 40;
                const h = Math.round(28 + (i * 5));
                return `<rect x="${x}" y="${84 - h}" width="26" height="${h}" rx="4" fill="${i===0||i===12?'#F472B6':'#38BDF8'}" opacity="0.82"/>
                        <text x="${x+13}" y="98" text-anchor="middle" fill="#CBD5E1" font-size="8.5">${i}</text>`;
              }).join('')}
            </g>
            <text x="300" y="156" text-anchor="middle" fill="#FDE68A" font-size="9.5" font-weight="700">12 demi-tons : (2¹/¹²)¹² = 2 (octave exacte) · Quinte tempérée = 2⁷/¹² ≈ 1,4983</text>
          `)
        };
      }
      return {
        code: 'PHOTO 11-N2',
        caption: '<strong>Cordes &amp; marteaux d\'un piano à queue</strong> — Rapports de fréquences simples : octave (2/1) et quinte pure de Pythagore (3/2), avec écart de la quinte du loup.',
        svg: this.photoCard('assets/ch11_piano_strings.jpg', '🎹 ACOUSTIQUE · CONSONANCE', 'Cordes vibrantes, octaves (2/1) & quintes (3/2)', 'Photographie macro des cordes et marteaux d\'un piano à queue')
      };
    }

    // --- CHAPITRE 12 : NUMÉRISATION DU SON (V11 : PHOTO STUDIO + GRAPH ÉCHANTILLONNAGE SHANNON + SCHÉMA POIDS/COMPRESSION) ---
    if (chId === 12) {
      if (nNum === 1 || sid.includes('SHANNON') || sid.includes('ETAPES') || sid.includes('NUM') || txt.includes('shannon') || txt.includes('échantillon')) {
        return {
          code: 'GRAPH. 12-N1',
          caption: '<strong>Échantillonnage &amp; Théorème de Shannon</strong> — Pour numériser sans repliement, la fréquence d\'échantillonnage doit vérifier fₑ ≥ 2·f_max (CD : 44,1 kHz).',
          svg: this.wrap(`
            <text x="24" y="22" fill="#38BDF8" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">NUMÉRISATION · ÉCHANTILLONNAGE (fₑ ≥ 2 · f_max)</text>
            <line x1="36" y1="92" x2="564" y2="92" stroke="#64748B" stroke-width="1.2"/>
            <path d="M40,92 Q105,28 170,92 T300,92 T430,92 T560,92" fill="none" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="4,3"/>
            ${[40,72,105,138,170,202,235,268,300,332,365,398,430,462,495,528,560].map((x, idx) => {
              const y = Math.round(92 - 46 * Math.sin(idx * Math.PI / 4));
              return `<line x1="${x}" y1="92" x2="${x}" y2="${y}" stroke="#38BDF8" stroke-width="2"/><circle cx="${x}" cy="${y}" r="3.5" fill="#F472B6"/>`;
            }).join('')}
            <text x="300" y="150" text-anchor="middle" fill="#BAE6FD" font-size="9.5" font-weight="700">Signal analogique continu → Prélèvement périodique (Tₑ = 1/fₑ) → Suite binaire</text>
          `)
        };
      }
      if (nNum === 3 || sid.includes('COMP') || sid.includes('IMPACT') || txt.includes('compress') || txt.includes('mp3') || txt.includes('streaming')) {
        return {
          code: 'PHOTO 12-N3',
          caption: '<strong>Studio audio numérique &amp; compression</strong> — La compression avec perte (MP3/AAC) réduit la taille d\'un facteur 5 à 10 en éliminant les sons masqués par l\'oreille.',
          svg: this.photoCard('assets/ch12_audio_studio.jpg', '🎛️ STUDIO AUDIO · CODAGE', 'Signal numérique, formats WAV/MP3 & débit', 'Photographie d\'un studio audio numérique avec forme d\'onde')
        };
      }
      return {
        code: 'SCHÉMA 12-N2',
        caption: '<strong>Quantification &amp; taille d\'un fichier audio</strong> — Sur n bits : 2ⁿ paliers. Taille (bits) = fₑ × n × durée (s) × nb_voies (1 octet = 8 bits).',
        svg: this.wrap(`
          <text x="24" y="22" fill="#F472B6" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">QUANTIFICATION (2ⁿ NIVEAUX) &amp; TAILLE D'UN FICHIER</text>
          <rect x="28" y="46" width="160" height="86" rx="10" fill="rgba(244,114,182,0.16)" stroke="#F472B6"/>
          <text x="108" y="72" text-anchor="middle" fill="#FBCFE8" font-size="10.5" font-weight="800">8 bits → 256 niveaux</text>
          <text x="108" y="96" text-anchor="middle" fill="#F472B6" font-size="13" font-weight="800">16 bits → 65 536</text>
          <text x="108" y="116" text-anchor="middle" fill="#CBD5E1" font-size="9">Qualité CD audio</text>
          <rect x="214" y="46" width="358" height="86" rx="10" fill="rgba(56,189,248,0.14)" stroke="#38BDF8"/>
          <text x="393" y="74" text-anchor="middle" fill="#BAE6FD" font-size="12" font-weight="800">Taille (octets) = (fₑ × n × Δt × voies) / 8</text>
          <text x="393" y="98" text-anchor="middle" fill="#CBD5E1" font-size="9.5">Stéréo = 2 voies · Mono = 1 voie · 1 Mo = 10⁶ octets</text>
          <text x="393" y="118" text-anchor="middle" fill="#34D399" font-size="9.5" font-weight="700">CD (44,1 kHz, 16 bits, stéréo) ≈ 10,6 Mo / minute</text>
        `)
      };
    }

    // --- CHAPITRE 13 : ENTENDRE LA MUSIQUE (V11 : PHOTO CONCERT/SONOMÈTRE + GRAPH ÉCHELLE dB + SCHÉMA OREILLE/COCHLÉE) ---
    if (chId === 13) {
      if (nNum === 1 || sid.includes('COCHLEE') || sid.includes('REGEN') || sid.includes('OREILLE') || txt.includes('cochlée') || txt.includes('oreille') || txt.includes('cilié')) {
        return {
          code: 'SCHÉMA 13-N1',
          caption: '<strong>Chaîne de l\'audition (oreille externe → moyenne → interne)</strong> — Les cellules ciliées de la cochlée convertissent la vibration en message nerveux et ne se régénèrent pas.',
          svg: this.wrap(`
            <text x="24" y="22" fill="#F472B6" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">TRAJET DU SON DANS L'OREILLE HUMAINE</text>
            <rect x="20" y="50" width="122" height="74" rx="10" fill="rgba(56,189,248,0.16)" stroke="#38BDF8"/><text x="81" y="78" text-anchor="middle" fill="#BAE6FD" font-size="10.5" font-weight="800">Oreille externe</text><text x="81" y="98" text-anchor="middle" fill="#CBD5E1" font-size="9">Pavillon → Tympan</text>
            <text x="150" y="92" fill="#94A3B8" font-size="16">→</text>
            <rect x="166" y="50" width="132" height="74" rx="10" fill="rgba(251,191,36,0.16)" stroke="#FBBF24"/><text x="232" y="78" text-anchor="middle" fill="#FDE68A" font-size="10.5" font-weight="800">Oreille moyenne</text><text x="232" y="98" text-anchor="middle" fill="#CBD5E1" font-size="9">3 osselets (amplif.)</text>
            <text x="306" y="92" fill="#94A3B8" font-size="16">→</text>
            <rect x="322" y="50" width="256" height="74" rx="10" fill="rgba(244,114,182,0.18)" stroke="#F472B6"/><text x="450" y="76" text-anchor="middle" fill="#FBCFE8" font-size="10.5" font-weight="800">Oreille interne (Cochlée)</text><text x="450" y="96" text-anchor="middle" fill="#CBD5E1" font-size="9">Cellules ciliées (stock non renouvelable)</text><text x="450" y="112" text-anchor="middle" fill="#34D399" font-size="9">→ Nerf auditif → Cortex auditif</text>
          `)
        };
      }
      if (nNum === 3 || sid.includes('SEUIL') || sid.includes('PREV') || sid.includes('DUREE') || txt.includes('danger') || txt.includes('seuil') || txt.includes('exposition') || txt.includes('prévention')) {
        return {
          code: 'PHOTO 13-N3',
          caption: '<strong>Mesure acoustique en salle de concert</strong> — Seuil de danger dès 85 dB (8 h max) ; à 100 dB, la durée maximale sans risque chute à 15 minutes.',
          svg: this.photoCard('assets/ch13_concert_mic.jpg', '🎤 ACOUSTIQUE · PRÉVENTION', 'Mesure du niveau sonore & seuils d\'exposition', 'Photographie d\'un microphone de mesure acoustique dans une salle de concert')
        };
      }
      return {
        code: 'GRAPH. 13-N2',
        caption: '<strong>Échelle logarithmique des décibels (L = 10·log(I/I₀))</strong> — Doubler l\'intensité I ajoute +3 dB ; multiplier I par 10 ajoute +10 dB.',
        svg: this.wrap(`
          <text x="24" y="22" fill="#FBBF24" font-size="11" font-weight="800" font-family="Space Grotesk, sans-serif">ÉCHELLE LOGARITHMIQUE · INTENSITÉ I ET NIVEAU L (dB)</text>
          <g font-size="9.8" font-weight="700" fill="#E2E8F0">
            <text x="24" y="52">Chuchotement</text><rect x="145" y="40" width="90" height="16" rx="4" fill="#34D399"/><text x="244" y="52" fill="#A7F3D0">30 dB</text>
            <text x="24" y="78">Conversation</text><rect x="145" y="66" width="175" height="16" rx="4" fill="#38BDF8"/><text x="328" y="78" fill="#BAE6FD">60 dB</text>
            <text x="24" y="104">Seuil danger</text><rect x="145" y="92" width="255" height="16" rx="4" fill="#F59E0B"/><text x="408" y="104" fill="#FDE68A">85 dB (8 h)</text>
            <text x="24" y="130">Concert / Casque</text><rect x="145" y="118" width="320" height="16" rx="4" fill="#EF4444"/><text x="472" y="130" fill="#FCA5A5">105 dB (danger !)</text>
          </g>
          <text x="24" y="152" fill="#F472B6" font-size="9.5" font-weight="700">Règle d'or : 2 sources identiques = +3 dB · 10 sources identiques = +10 dB</text>
        `)
      };
    }

  }
};
