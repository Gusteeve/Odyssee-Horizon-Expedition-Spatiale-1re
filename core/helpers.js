/* ============================================================================
   CORE / HELPERS.JS — Utilitaires scientifiques, AudioFX & Générateur SciSVG
   ============================================================================ */
const SciFmt = {
      randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; },
      pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; },
      shuffle(arr) {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
      },
      fr(n, dec = 2) {
        if (typeof n !== 'number' || !isFinite(n)) return String(n);
        const fixed = Number(n.toFixed(dec));
        return fixed.toString().replace('.', ',');
      },
      parseNum(raw) {
        if (raw == null) return NaN;
        let s = String(raw).trim().toLowerCase()
          .replace(/[\u00a0\u202f\s]+/g, '')
          .replace(/,/g, '.')
          .replace(/[−–—]/g, '-')
          .replace(/×10\^/g, 'e')
          .replace(/\*10\^/g, 'e')
          .replace(/x10\^/g, 'e');
        // Extrait le nombre en tête même si l'élève a saisi l'unité (ex: "460 000 ppm", "240 W/m²", "-18 °C")
        const m = s.match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(?:[a-zµμ°²³/%·^0-9-]*)$/);
        if (m) return Number(m[1]);
        const lead = s.match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)/);
        return lead ? Number(lead[1]) : NaN;
      },
      matchNum(raw, expected, relTol = 0.03, absTol = 0.05) {
        const val = this.parseNum(raw);
        if (isNaN(val)) return false;
        const effAbs = (expected !== 0 && Math.abs(expected) < 0.5)
          ? Math.min(absTol, Math.abs(expected) * 0.05)
          : absTol;
        const diff = Math.abs(val - expected);
        return diff <= Math.max(effAbs, Math.abs(expected) * relTol);
      },
      autoDiagnoseNum(raw, expected) {
        const val = this.parseNum(raw);
        if (isNaN(val) || !isFinite(expected) || expected === 0) return null;
        if (Math.abs(val + expected) <= Math.max(0.05, Math.abs(expected) * 0.04)) {
          return "Erreur de signe : votre valeur absolue est bonne, vérifiez le signe (+ ou −).";
        }
        const ratio = val / expected;
        if (Math.abs(ratio - 10) < 0.4 || Math.abs(ratio - 0.1) < 0.008) {
          return "Erreur d'un facteur 10 : vérifiez votre conversion d'unité ou la position de la virgule.";
        }
        if (Math.abs(ratio - 100) < 4 || Math.abs(ratio - 0.01) < 0.0008) {
          return "Erreur d'un facteur 100 : avez-vous pensé à convertir un pourcentage (× 100 ou ÷ 100) ?";
        }
        if (Math.abs(ratio - 1000) < 40 || Math.abs(ratio - 0.001) < 0.00008) {
          return "Erreur d'un facteur 1 000 : vérifiez les préfixes d'unités (kilo, milli, micro, nano).";
        }
        if (Math.abs(ratio - 1) <= 0.10) {
          return "Vous êtes très proche du résultat ! Vérifiez votre arrondi ou vos chiffres significatifs.";
        }
        return null;
      },
      // Pure-JS SHA-256 (synchrone, fonctionne hors-ligne & file://) pour ne jamais stocker de PIN en clair
      hashPin(pin) {
        const msg = 'OH1RE_2026_V12#' + String(pin || '').trim();
        const bytes = [];
        for (let i = 0; i < msg.length; i++) {
          let c = msg.charCodeAt(i);
          if (c < 128) bytes.push(c);
          else if (c < 2048) { bytes.push((c >> 6) | 192, (c & 63) | 128); }
          else { bytes.push((c >> 12) | 224, ((c >> 6) & 63) | 128, (c & 63) | 128); }
        }
        const bitLen = bytes.length * 8;
        bytes.push(0x80);
        while ((bytes.length % 64) !== 56) bytes.push(0);
        for (let i = 7; i >= 0; i--) bytes.push((i < 4 ? Math.floor(bitLen / Math.pow(2, i * 8)) : 0) & 0xff);
        const K = [
          0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
          0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
          0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
          0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
          0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
          0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
          0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
          0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
        ];
        const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
        const rrot = (x, n) => (x >>> n) | (x << (32 - n));
        const W = new Array(64);
        for (let off = 0; off < bytes.length; off += 64) {
          for (let i = 0; i < 16; i++) {
            W[i] = ((bytes[off + i*4] << 24) | (bytes[off + i*4 + 1] << 16) | (bytes[off + i*4 + 2] << 8) | bytes[off + i*4 + 3]) >>> 0;
          }
          for (let i = 16; i < 64; i++) {
            const s0 = rrot(W[i-15], 7) ^ rrot(W[i-15], 18) ^ (W[i-15] >>> 3);
            const s1 = rrot(W[i-2], 17) ^ rrot(W[i-2], 19) ^ (W[i-2] >>> 10);
            W[i] = (W[i-16] + s0 + W[i-7] + s1) >>> 0;
          }
          let [a,b,c,d,e,f,g,h] = H;
          for (let i = 0; i < 64; i++) {
            const S1 = rrot(e, 6) ^ rrot(e, 11) ^ rrot(e, 25);
            const ch = (e & f) ^ (~e & g);
            const t1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
            const S0 = rrot(a, 2) ^ rrot(a, 13) ^ rrot(a, 22);
            const maj = (a & b) ^ (a & c) ^ (b & c);
            const t2 = (S0 + maj) >>> 0;
            h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
          }
          H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
          H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
        }
        return H.map(x => x.toString(16).padStart(8, '0')).join('').slice(0, 24);
      },
      verifyPin(inputPin, userObj) {
        if (!userObj) return false;
        if (userObj.pinHash) return this.hashPin(inputPin) === userObj.pinHash;
        return String(inputPin) === String(userObj.pin || '');
      }
    };

    /* ========================================================================
       3. EFFETS SONORES SYNTHÉTISÉS (WEB AUDIO API)
       ======================================================================== */
    const AudioFX = {
      enabled: false,
      ctx: null,
      initCtx() {
        if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
          this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
      },
      toggle() {
        this.enabled = !this.enabled;
        if (this.enabled) { this.initCtx(); this.play('click'); }
        const btn = document.getElementById('btnToggleSound');
        if (btn) {
          btn.textContent = this.enabled ? '🔊 Son activé' : '🔇 Son coupé';
          btn.classList.toggle('is-active', this.enabled);
        }
      },
      tone(freq, dur, type = 'sine', gainVal = 0.08, delay = 0) {
        if (!this.enabled) return;
        try {
          this.initCtx();
          const t0 = this.ctx.currentTime + delay;
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(freq, t0);
          g.gain.setValueAtTime(gainVal, t0);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
          osc.connect(g); g.connect(this.ctx.destination);
          osc.start(t0); osc.stop(t0 + dur);
        } catch (e) {}
      },
      play(kind) {
        if (!this.enabled) return;
        if (kind === 'click') this.tone(540, 0.06, 'triangle', 0.05);
        else if (kind === 'ok') { this.tone(587, 0.11, 'sine', 0.08, 0); this.tone(880, 0.16, 'sine', 0.08, 0.09); }
        else if (kind === 'ko') { this.tone(240, 0.14, 'sawtooth', 0.05, 0); this.tone(190, 0.18, 'sawtooth', 0.05, 0.1); }
        else if (kind === 'win') { [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.15, 'triangle', 0.07, i * 0.08)); }
      }
    };

    /* ========================================================================
       4. SCHÉMAS SCIENTIFIQUES SVG DYNAMIQUES (SciSVG)
       ======================================================================== */
    const SciSVG = {
      decayCurve(tHalf, n0, unit = 'ans') {
        const pts = [];
        for (let k = 0; k <= 40; k++) {
          const tRatio = k / 10; // 0 to 4 half-lives
          const x = 60 + tRatio * 105;
          const y = 185 - Math.pow(0.5, tRatio) * 145;
          pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
        }
        return `<svg width="520" height="225" viewBox="0 0 520 225" xmlns="http://www.w3.org/2000/svg">
          <rect width="520" height="225" rx="10" fill="#FFFFFF"/>
          <line x1="60" y1="185" x2="495" y2="185" stroke="#334155" stroke-width="2"/>
          <line x1="60" y1="25" x2="60" y2="185" stroke="#334155" stroke-width="2"/>
          ${[0.5, 0.25, 0.125].map((f, idx) => {
            const y = 185 - f * 145;
            const x = 60 + (idx + 1) * 105;
            return `<line x1="60" y1="${y}" x2="${x}" y2="${y}" stroke="#94A3B8" stroke-dasharray="4 4"/>
                    <line x1="${x}" y1="${y}" x2="${x}" y2="185" stroke="#94A3B8" stroke-dasharray="4 4"/>
                    <circle cx="${x}" cy="${y}" r="4.5" fill="#6366F1"/>
                    <text x="${x}" y="203" text-anchor="middle" font-size="11" fill="#334155">${(idx+1)*tHalf} ${unit}</text>`;
          }).join('')}
          <polyline fill="none" stroke="#6366F1" stroke-width="3" points="${pts.join(' ')}"/>
          <text x="52" y="44" text-anchor="end" font-size="11" font-weight="700" fill="#0F172A">${n0}</text>
          <text x="52" y="116" text-anchor="end" font-size="11" fill="#475569">${n0/2}</text>
          <text x="52" y="152" text-anchor="end" font-size="11" fill="#475569">${n0/4}</text>
          <text x="280" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Temps t (demi-vie t₁/₂ = ${tHalf} ${unit})</text>
          <text x="16" y="105" transform="rotate(-90 16 105)" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Noyaux N(t)</text>
        </svg>`;
      },

      crystalCell(type = 'CFC') {
        const corners = [[90,70],[210,70],[210,180],[90,180],[140,35],[260,35],[260,145],[140,145]];
        const faces = [[150,125],[200,90],[175,52],[175,162],[115,107],[235,107]];
        return `<svg width="360" height="215" viewBox="0 0 360 215" xmlns="http://www.w3.org/2000/svg">
          <rect width="360" height="215" rx="10" fill="#FFFFFF"/>
          <g stroke="#94A3B8" stroke-width="1.6" fill="none">
            <rect x="140" y="35" width="120" height="110" stroke-dasharray="4 3"/>
            <line x1="90" y1="70" x2="140" y2="35"/><line x1="210" y1="70" x2="260" y2="35"/>
            <line x1="90" y1="180" x2="140" y2="145"/><line x1="210" y1="180" x2="260" y2="145"/>
            <rect x="90" y="70" width="120" height="110" stroke="#334155" stroke-width="2"/>
          </g>
          ${corners.map(([cx,cy]) => `<circle cx="${cx}" cy="${cy}" r="11" fill="#6366F1" stroke="#312E81" stroke-width="1.8"/>`).join('')}
          ${type === 'CFC' ? faces.map(([cx,cy]) => `<circle cx="${cx}" cy="${cy}" r="9.5" fill="#F59E0B" stroke="#78350F" stroke-width="1.6"/>`).join('') : ''}
          <text x="180" y="205" text-anchor="middle" font-size="12" font-weight="700" fill="#0F172A">Maille ${type === 'CFC' ? 'Cubique à Faces Centrées (CFC)' : 'Cubique Simple (CS)'}</text>
          <text x="150" y="193" text-anchor="middle" font-size="11" fill="#475569">Arête a</text>
        </svg>`;
      },

      cellScale() {
        const items = [
          { x: 55,  lbl: '10 nm',  sub: 'Membrane' },
          { x: 160, lbl: '100 nm', sub: 'Virus' },
          { x: 265, lbl: '1 µm',   sub: 'Bactérie' },
          { x: 375, lbl: '20 µm',  sub: 'Cellule animale' },
          { x: 475, lbl: '100 µm', sub: 'Cellule végétale' }
        ];
        return `<svg width="530" height="125" viewBox="0 0 530 125" xmlns="http://www.w3.org/2000/svg">
          <rect width="530" height="125" rx="10" fill="#FFFFFF"/>
          <rect x="30" y="20" width="200" height="22" rx="6" fill="#E0E7FF"/><text x="130" y="35" text-anchor="middle" font-size="11" font-weight="700" fill="#3730A3">Microscope électronique</text>
          <rect x="240" y="20" width="265" height="22" rx="6" fill="#D1FAE5"/><text x="372" y="35" text-anchor="middle" font-size="11" font-weight="700" fill="#065F46">Microscope optique</text>
          <line x1="35" y1="68" x2="500" y2="68" stroke="#0F172A" stroke-width="2.5"/>
          ${items.map(it => `<circle cx="${it.x}" cy="68" r="5" fill="#0284C7"/>
            <text x="${it.x}" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#0F172A">${it.lbl}</text>
            <text x="${it.x}" y="105" text-anchor="middle" font-size="10" fill="#475569">${it.sub}</text>`).join('')}
        </svg>`;
      },

      wienSpectrum(tempK, lambdaNm) {
        const peakX = Math.max(90, Math.min(430, 60 + (lambdaNm / 1200) * 400));
        return `<svg width="510" height="215" viewBox="0 0 510 215" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="visGrad" x1="0" x2="1"><stop offset="0%" stop-color="#7C3AED"/><stop offset="25%" stop-color="#2563EB"/><stop offset="50%" stop-color="#10B981"/><stop offset="75%" stop-color="#F59E0B"/><stop offset="100%" stop-color="#DC2626"/></linearGradient>
          </defs>
          <rect width="510" height="215" rx="10" fill="#FFFFFF"/>
          <rect x="193" y="30" width="133" height="145" fill="url(#visGrad)" opacity="0.22"/>
          <text x="260" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Visible (400–800 nm)</text>
          <line x1="60" y1="175" x2="480" y2="175" stroke="#334155" stroke-width="2"/>
          <line x1="60" y1="25" x2="60" y2="175" stroke="#334155" stroke-width="2"/>
          <path d="M 65 174 Q ${peakX-45} 165 ${peakX} 55 Q ${peakX+55} 150 470 171" fill="none" stroke="#D97706" stroke-width="3.2"/>
          <line x1="${peakX}" y1="55" x2="${peakX}" y2="175" stroke="#DC2626" stroke-dasharray="4 3" stroke-width="1.8"/>
          <circle cx="${peakX}" cy="55" r="4.5" fill="#DC2626"/>
          <text x="${peakX}" y="192" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">λmax = ${lambdaNm} nm</text>
          <text x="395" y="65" font-size="12" font-weight="700" fill="#92400E">Corps noir : T = ${tempK} K</text>
          <text x="270" y="209" text-anchor="middle" font-size="11" fill="#475569">Longueur d'onde λ (nm)</text>
        </svg>`;
      },

      radiativeBudget(albedo = 0.30) {
        const inc = 340;
        const ref = Math.round(inc * albedo);
        const abs = inc - ref;
        return `<svg width="520" height="205" viewBox="0 0 520 205" xmlns="http://www.w3.org/2000/svg">
          <rect width="520" height="205" rx="10" fill="#0F172A"/>
          <rect x="0" y="155" width="520" height="50" rx="0" fill="#0D9488"/>
          <rect x="0" y="95" width="520" height="60" fill="#38BDF8" opacity="0.22"/>
          <text x="20" y="128" font-size="11" font-weight="700" fill="#BAE6FD">Atmosphère (GES : H₂O, CO₂, CH₄)</text>
          <text x="20" y="184" font-size="12" font-weight="800" fill="#FFFFFF">Surface terrestre (+15 °C en moyenne)</text>
          <line x1="115" y1="20" x2="115" y2="152" stroke="#FBBF24" stroke-width="5"/>
          <text x="125" y="42" font-size="11" font-weight="700" fill="#FDE68A">Solaire incident : ${inc} W/m²</text>
          <line x1="255" y1="120" x2="255" y2="25" stroke="#93C5FD" stroke-width="4" stroke-dasharray="5 3"/>
          <text x="265" y="55" font-size="11" font-weight="700" fill="#BFDBFE">Réfléchi (α=${albedo.toFixed(2)}) : ${ref} W/m²</text>
          <text x="265" y="75" font-size="11" font-weight="700" fill="#6EE7B7">Absorbé : ${abs} W/m²</text>
          <line x1="415" y1="155" x2="415" y2="95" stroke="#F87171" stroke-width="4"/>
          <line x1="435" y1="100" x2="435" y2="153" stroke="#FB923C" stroke-width="4"/>
          <text x="360" y="143" font-size="10" font-weight="700" fill="#FECACA">IR (~10 µm) + Effet de serre</text>
        </svg>`;
      },

      chlorophyllSpectrum() {
        return `<svg width="500" height="195" viewBox="0 0 500 195" xmlns="http://www.w3.org/2000/svg">
          <rect width="500" height="195" rx="10" fill="#FFFFFF"/>
          <rect x="65" y="150" width="90" height="12" fill="#3B82F6"/>
          <rect x="155" y="150" width="120" height="12" fill="#22C55E"/>
          <rect x="275" y="150" width="145" height="12" fill="#EF4444"/>
          <line x1="65" y1="150" x2="440" y2="150" stroke="#334155" stroke-width="2"/>
          <line x1="65" y1="25" x2="65" y2="150" stroke="#334155" stroke-width="2"/>
          <path d="M 70 140 C 90 35, 125 35, 150 132 C 190 144, 240 144, 285 135 C 330 40, 365 40, 405 145" fill="none" stroke="#15803D" stroke-width="3.2"/>
          <text x="115" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#1D4ED8">Pic Bleu (~450 nm)</text>
          <text x="215" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#15803D">Vert non absorbé</text>
          <text x="355" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#B91C1C">Pic Rouge (~660 nm)</text>
          <text x="250" y="184" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Spectre d'absorption de la chlorophylle (nm)</text>
        </svg>`;
      },

      eratosthenes(angleDeg = 7.2) {
        return `<svg width="460" height="205" viewBox="0 0 460 205" xmlns="http://www.w3.org/2000/svg">
          <rect width="460" height="205" rx="10" fill="#FFFFFF"/>
          <circle cx="145" cy="115" r="78" fill="#E0F2FE" stroke="#0284C7" stroke-width="2.5"/>
          <circle cx="145" cy="115" r="3.5" fill="#0F172A"/>
          <line x1="145" y1="115" x2="223" y2="115" stroke="#0F172A" stroke-width="1.8"/>
          <line x1="145" y1="115" x2="213" y2="75" stroke="#0F172A" stroke-width="1.8"/>
          <line x1="213" y1="75" x2="245" y2="57" stroke="#0F172A" stroke-width="2.5"/>
          <line x1="223" y1="115" x2="430" y2="115" stroke="#F59E0B" stroke-width="2.2"/>
          <line x1="213" y1="75" x2="430" y2="75" stroke="#F59E0B" stroke-width="2.2"/>
          <text x="172" y="108" font-size="11" font-weight="800" fill="#DC2626">α = ${angleDeg}°</text>
          <text x="235" y="132" font-size="11" font-weight="700" fill="#0369A1">Syène (puits, 0°)</text>
          <text x="250" y="64" font-size="11" font-weight="700" fill="#0369A1">Alexandrie (ombre α)</text>
          <text x="335" y="98" font-size="11" font-weight="700" fill="#B45309">← Rayons solaires parallèles</text>
        </svg>`;
      },

      earthAgeTimeline() {
        const pts = [
          { x: 65,  y: 95, lbl: 'Buffon (1778)', val: '~75 000 ans', c: '#64748B' },
          { x: 185, y: 95, lbl: 'Kelvin (1862)', val: '20–40 Ma',    c: '#D97706' },
          { x: 305, y: 95, lbl: 'Darwin / Géol.',val: '> 300 Ma',    c: '#0D9488' },
          { x: 435, y: 95, lbl: 'Patterson (1956)',val: '4,57 Ga',   c: '#4F46E5' }
        ];
        return `<svg width="510" height="150" viewBox="0 0 510 150" xmlns="http://www.w3.org/2000/svg">
          <rect width="510" height="150" rx="10" fill="#FFFFFF"/>
          <line x1="40" y1="95" x2="475" y2="95" stroke="#CBD5E1" stroke-width="4"/>
          ${pts.map(p => `<circle cx="${p.x}" cy="${p.y}" r="8" fill="${p.c}"/>
            <text x="${p.x}" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#0F172A">${p.lbl}</text>
            <text x="${p.x}" y="124" text-anchor="middle" font-size="11" font-weight="800" fill="${p.c}">${p.val}</text>`).join('')}
          <text x="255" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="#0F172A">Évolution de l'estimation de l'âge de la Terre</text>
        </svg>`;
      },

      retrogradeOrbit() {
        return `<svg width="460" height="190" viewBox="0 0 460 190" xmlns="http://www.w3.org/2000/svg">
          <rect width="460" height="190" rx="10" fill="#0F172A"/>
          <circle cx="135" cy="95" r="14" fill="#FBBF24"/>
          <circle cx="135" cy="95" r="46" fill="none" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="4 3"/>
          <circle cx="135" cy="95" r="78" fill="none" stroke="#F87171" stroke-width="1.5" stroke-dasharray="4 3"/>
          <circle cx="181" cy="95" r="5.5" fill="#38BDF8"/>
          <circle cx="213" cy="95" r="5.5" fill="#EF4444"/>
          <text x="135" y="130" text-anchor="middle" font-size="10" fill="#FDE68A">Soleil</text>
          <text x="181" y="84" text-anchor="middle" font-size="10" fill="#BAE6FD">Terre</text>
          <text x="225" y="84" font-size="10" fill="#FCA5A5">Mars</text>
          <path d="M 275 130 C 310 120, 340 80, 325 75 C 310 70, 335 105, 395 65" fill="none" stroke="#F87171" stroke-width="2.8"/>
          <text x="345" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF">Boucle rétrograde</text>
          <text x="345" y="155" text-anchor="middle" font-size="10" fill="#94A3B8">Vue depuis la Terre (réf. géocentrique)</text>
        </svg>`;
      },

      soundWave(isComplex = true, f0 = 440) {
        const pts = [];
        for (let i = 0; i <= 200; i++) {
          const x = 40 + i * 2.1;
          const t = (i / 200) * Math.PI * 6;
          const yVal = isComplex ? (Math.sin(t) + 0.45 * Math.sin(2 * t) + 0.25 * Math.sin(3 * t)) / 1.5 : Math.sin(t);
          pts.push(`${x.toFixed(1)},${(95 - yVal * 55).toFixed(1)}`);
        }
        return `<svg width="490" height="175" viewBox="0 0 490 175" xmlns="http://www.w3.org/2000/svg">
          <rect width="490" height="175" rx="10" fill="#FFFFFF"/>
          <line x1="35" y1="95" x2="465" y2="95" stroke="#94A3B8" stroke-dasharray="4 3"/>
          <polyline fill="none" stroke="#E11D48" stroke-width="2.8" points="${pts.join(' ')}"/>
          <text x="245" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#0F172A">${isComplex ? `Son composé périodique (f₀ = ${f0} Hz + harmoniques)` : `Son pur sinusoïdal (f₀ = ${f0} Hz)`}</text>
          <text x="245" y="164" text-anchor="middle" font-size="11" fill="#475569">Temps t (ms) — Période T = 1 / f₀</text>
        </svg>`;
      },

      audioSampling(feLabel = '44,1 kHz', bits = 16) {
        const curve = [];
        const stems = [];
        for (let i = 0; i <= 160; i++) {
          const x = 45 + i * 2.5;
          const y = 95 - Math.sin((i / 160) * Math.PI * 4) * 52;
          curve.push(`${x.toFixed(1)},${y.toFixed(1)}`);
          if (i % 16 === 0) {
            const qy = Math.round(y / 14) * 14;
            stems.push(`<line x1="${x}" y1="95" x2="${x}" y2="${qy}" stroke="#0284C7" stroke-width="2"/><circle cx="${x}" cy="${qy}" r="4" fill="#E11D48"/>`);
          }
        }
        return `<svg width="480" height="175" viewBox="0 0 480 175" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="175" rx="10" fill="#FFFFFF"/>
          <line x1="40" y1="95" x2="450" y2="95" stroke="#94A3B8"/>
          <polyline fill="none" stroke="#CBD5E1" stroke-width="2.5" points="${curve.join(' ')}"/>
          ${stems.join('')}
          <text x="240" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#0F172A">Numérisation : fe = ${feLabel} · Quantification = ${bits} bits</text>
          <text x="240" y="164" text-anchor="middle" font-size="11" fill="#475569">Courbe grise : signal analogique · Points rouges : échantillons quantifiés</text>
        </svg>`;
      },

      decibelScale(level = 95) {
        const pct = Math.min(100, Math.max(0, (level / 130) * 100));
        const px = 40 + (pct / 100) * 420;
        return `<svg width="500" height="130" viewBox="0 0 500 130" xmlns="http://www.w3.org/2000/svg">
          <rect width="500" height="130" rx="10" fill="#FFFFFF"/>
          <rect x="40" y="48" width="275" height="22" rx="6" fill="#22C55E"/>
          <rect x="315" y="48" width="112" height="22" fill="#F59E0B"/>
          <rect x="427" y="48" width="33" height="22" rx="6" fill="#DC2626"/>
          <line x1="315" y1="36" x2="315" y2="82" stroke="#B45309" stroke-width="2"/>
          <text x="315" y="30" text-anchor="middle" font-size="10" font-weight="800" fill="#B45309">85 dB (Danger)</text>
          <line x1="427" y1="36" x2="427" y2="82" stroke="#991B1B" stroke-width="2"/>
          <text x="427" y="30" text-anchor="middle" font-size="10" font-weight="800" fill="#991B1B">120 dB (Douleur)</text>
          <polygon points="${px},74 ${px-7},88 ${px+7},88" fill="#0F172A"/>
          <text x="${px}" y="105" text-anchor="middle" font-size="12" font-weight="800" fill="#0F172A">${level} dB</text>
          <text x="40" y="88" font-size="10" fill="#475569">0 dB</text>
        </svg>`;
      }
    };

    /* ========================================================================
       5. CONTENU PÉDAGOGIQUE DES 13 CHAPITRES (LELIVRESCOLAIRE 1RE 2023)
       ======================================================================== */
    window.CHAPTERS_DATA = window.CHAPTERS_DATA || {};
    var CHAPTERS_DATA = window.CHAPTERS_DATA;

    /* ========================================================================
       5B. ENRICHISSEMENT MANUEL LELIVRESCOLAIRE 1RE (2023) & ESPRIT CRITIQUE
       ======================================================================== */
    function enrichTextbookContent() {
      const addM2 = (chId, fn) => { if (CHAPTERS_DATA[chId]?.m2) CHAPTERS_DATA[chId].m2.push(fn); };

      // Ch.1 : ITER, Rubidium 82, Iode 131, Abondances exactes
      addM2(1, () => ({
        skillId: 'ch1_iter', skillLabel: 'Fusion nucléaire (Projet ITER)', type: 'mcq',
        dossier: '<strong>📘 Activité Manuel (p. 32) — Projet ITER :</strong> Dans le tokamak, on fusionne un noyau de deutérium ²₁H et un noyau de tritium ³₁H pour obtenir un noyau d\'hélium ⁴₂He et une particule.',
        prompt: 'Quelle particule est libérée lors de la réaction ²₁H + ³₁H → ⁴₂He + ? afin de conserver les nombres A et Z ?',
        choices: ['Un neutron ¹₀n', 'Un proton ¹₁p', 'Un électron ⁰₋₁e', 'Un positon ⁰₁e'],
        answer: 0,
        hints: ['Somme des nombres de masse A : 2 + 3 = 5, or He a A = 4.', 'Somme des numéros atomiques Z : 1 + 1 = 2, or He a Z = 2.'],
        explanation: 'Par conservation de A (2+3 = 4+1) et Z (1+1 = 2+0), la particule émise est un neutron ¹₀n.'
      }));
      addM2(1, () => ({
        skillId: 'ch1_med', skillLabel: 'Radioactivité médicale (TEP)', type: 'mcq',
        dossier: '<strong>📘 Manuel (p. 28) — Scintigraphie TEP :</strong> On injecte du Rubidium 82 (demi-vie t₁/₂ = 1,3 min) pour imager le cœur, plutôt que du Césium 137 (t₁/₂ = 30,2 ans).',
        prompt: 'Pourquoi choisit-on un isotope de demi-vie très courte (1,3 min) en imagerie médicale ?',
        choices: ['Pour limiter la dose d\'irradiation du patient après l\'examen', 'Parce qu\'il n\'émet aucun rayonnement', 'Pour qu\'il reste actif dans le corps pendant 30 ans', 'Parce qu\'il se transforme en or stable'],
        answer: 0,
        hints: ['Au bout de 10 demi-vies (~13 min), l\'activité a déjà été divisée par plus de 1 000.', 'L\'objectif médical est d\'obtenir l\'image puis d\'éliminer vite la radioactivité.'],
        explanation: 'Une demi-vie courte assure une décroissance rapide après l\'examen (en ~13 min, il reste moins de 0,1 % du Rubidium 82), protégeant ainsi le patient.'
      }));

      // Ch.2 : Halite 260 g/L, Gabbro/Basalte, Silicates Al2SiO5
      addM2(2, () => ({
        skillId: 'ch2_roches', skillLabel: 'Refroidissement magmatique (Gabbro vs Basalte)', type: 'mcq',
        dossier: '<strong>📘 Manuel (p. 43) — Roches volcaniques et plutoniques :</strong> Le gabbro et le basalte ont la même composition chimique mais des textures différentes.',
        prompt: 'Pourquoi le basalte contient-il du verre (matière amorphe) alors que le gabbro est entièrement cristallisé (grenu) ?',
        choices: ['Le basalte a subi un refroidissement très rapide en surface', 'Le basalte a refroidi en profondeur sur des millions d\'années', 'Le gabbro ne contient pas d\'atomes de silicium', 'Le basalte est formé uniquement de sel NaCl'],
        answer: 0,
        hints: ['La cristallisation ordonnée demande du temps aux atomes pour s\'organiser.', 'En surface (lave), le refroidissement est brutal.'],
        explanation: 'Un refroidissement rapide en surface fige les atomes de manière désordonnée (verre amorphe + microlites du basalte), tandis qu\'un refroidissement lent en profondeur permet la croissance de gros cristaux jointifs (gabbro).'
      }));

      // Ch.3 : Aquaporines & Osmose hématies 9 g/L
      addM2(3, () => ({
        skillId: 'ch3_osmose', skillLabel: 'Membrane plasmique & Osmose (hématies)', type: 'mcq',
        dossier: '<strong>📘 Manuel (p. 64) — Globules rouges :</strong> Le sérum physiologique isotonique a une concentration en NaCl de 9 g/L. On place des hématies dans de l\'eau distillée (0 g/L).',
        prompt: 'Qu\'observe-t-on au microscope optique ?',
        choices: ['Les hématies gonflent puis éclatent (hémolyse) par entrée d\'eau', 'Les hématies se ratatinent (aspect crénelé)', 'Les hématies se divisent immédiatement par mitose', 'Rien ne change car la membrane est imperméable à l\'eau'],
        answer: 0,
        hints: ['L\'eau traverse les aquaporines vers le milieu le plus concentré en solutés (l\'intérieur de la cellule).', 'Un afflux massif d\'eau fait éclater la membrane plasmique.'],
        explanation: 'Par osmose (via les aquaporines découvertes par Agre), l\'eau entre massivement dans l\'hématie (9 g/L > 0 g/L), provoquant son gonflement puis sa lyse.'
      }));

      // Ch.4 : Stefan-Boltzmann & Classification Harvard (Proxima)
      addM2(4, () => ({
        skillId: 'ch4_harvard', skillLabel: 'Loi de Wien & Classification Harvard', type: 'num',
        dossier: '<strong>📘 Manuel (p. 86) — Proxima du Centaure :</strong> L\'étoile la plus proche du Soleil présente un pic d\'émission à λ_max = 950 nm (type spectral M). On donne β = 2,898 × 10⁻³ m·K.',
        prompt: 'Calculez la température de surface T de Proxima du Centaure (arrondie à la dizaine de K).',
        answer: 3050, displayAnswer: '3 050 K', unit: 'K',
        hints: ['Convertissez 950 nm en mètres : 950 × 10⁻⁹ m.', 'Appliquez T = 2,898×10⁻³ / (950×10⁻⁹).'],
        explanation: 'T = 2,898×10⁻³ / (950×10⁻⁹) ≈ 3 050 K (étoile naine rouge de type M, bien plus froide que le Soleil à 5 770 K).'
      }));

      // Ch.5 : Schéma bilan radiatif 340 W/m² & Vénus
      addM2(5, () => ({
        skillId: 'ch5_flux340', skillLabel: 'Bilan radiatif (schéma 340 W/m²)', type: 'num',
        dossier: '<strong>📘 Manuel (p. 107) — Flux moyens sur Terre :</strong> Sur les 340 W/m² incidents au sommet de l\'atmosphère, 100 W/m² sont réfléchis vers l\'espace et 70 W/m² sont absorbés par l\'atmosphère.',
        prompt: 'Quelle puissance surfacique (en W/m²) est directement absorbée par la surface terrestre ?',
        answer: 170, displayAnswer: '170 W/m²', unit: 'W/m²',
        hints: ['Conservation de l\'énergie solaire incidente : 340 = réfléchi + absorbé atmosphère + absorbé sol.', 'Calculez 340 − 100 − 70.'],
        explanation: '340 − 100 − 70 = 170 W/m² sont absorbés par le sol (qui reçoit en plus 320 W/m² de rayonnement infrarouge réémis par l\'atmosphère grâce à l\'effet de serre).'
      }));

      // Ch.6 : Pyramide de Lindeman & Michael Phelps
      addM2(6, () => ({
        skillId: 'ch6_phelps', skillLabel: 'Bilan énergétique humain (Michael Phelps)', type: 'num',
        dossier: '<strong>📘 Manuel (p. 124) — Sportif de haut niveau :</strong> Lors d\'un entraînement de 5 h à une puissance moyenne de 1 500 W, la dépense énergétique vaut E = P × t.',
        prompt: 'Calculez cette dépense énergétique d\'entraînement en MJ (mégajoules).',
        answer: 27, displayAnswer: '27 MJ', unit: 'MJ',
        hints: ['Convertissez 5 h en secondes : 5 × 3 600 = 18 000 s.', 'E = 1 500 × 18 000 = 27 000 000 J = 27 MJ.'],
        explanation: 'E = 1 500 W × (5 × 3 600 s) = 27 × 10⁶ J = 27 MJ (environ 6 453 kcal, auxquelles s\'ajoute le métabolisme basal).'
      }));

      // Ch.7 : Pouvoirs calorifiques & 1 tep
      addM2(7, () => ({
        skillId: 'ch7_pci', skillLabel: 'Pouvoir calorifique des combustibles', type: 'mcq',
        dossier: '<strong>📘 Manuel (p. 132) — Comparaison des combustibles :</strong> Méthane (55,6 MJ/kg), Essence (43 MJ/kg), Charbon (26,7 MJ/kg), Bûches de bois (15 MJ/kg).',
        prompt: 'Pour libérer la même quantité d\'énergie thermique que 1 kg d\'essence, quelle masse approximative de bûches de bois faut-il brûler ?',
        choices: ['Environ 2,9 kg de bois', 'Environ 0,35 kg de bois', 'Exactement 1 kg de bois', 'Environ 15 kg de bois'],
        answer: 0,
        hints: ['Divisez le pouvoir calorifique de l\'essence (43 MJ/kg) par celui du bois (15 MJ/kg).', '43 / 15 ≈ 2,87 kg.'],
        explanation: 'Il faut m = 43 / 15 ≈ 2,87 kg de bois sec pour obtenir la même énergie que 1 kg d\'essence.'
      }));

      // Ch.8 : Seul sur Mars (horizon) & GPS
      addM2(8, () => ({
        skillId: 'ch8_horizon', skillLabel: 'Distance à l\'horizon (Vendée Globe)', type: 'num',
        dossier: '<strong>📘 Manuel (p. 151) — Formule de l\'horizon :</strong> Pour un observateur à une altitude h sur une planète de rayon R, la distance à l\'horizon est a = √(2·R·h + h²). Pour un skipper (h = 1,75 m, R_T = 6 371 km).',
        prompt: 'À quelle distance approximative (en km, arrondie à 0,1 km) se situe l\'horizon marin du skipper ?',
        answer: 4.7, displayAnswer: '4,7 km', unit: 'km',
        hints: ['Convertissez R_T = 6 371 000 m et négligez h² devant 2·R·h.', 'a ≈ √(2 × 6 371 000 × 1,75) ≈ 4 722 m = 4,7 km.'],
        explanation: 'a = √(2 × 6 371 000 × 1,75) ≈ 4 722 m ≈ 4,7 km (et depuis le sommet d\'un mât de 29 m, l\'horizon recule jusqu\'à ~19 km !).'
      }));

      // Ch.9 : Clair Patterson (1956) & Zircons Jack Hills
      addM2(9, () => ({
        skillId: 'ch9_patterson', skillLabel: 'Datation radiométrique (Clair Patterson)', type: 'mcq',
        dossier: '<strong>📘 Manuel (p. 169) — L\'âge de la Terre :</strong> En 1953–1956, Clair Patterson analyse les isotopes du plomb (²⁰⁷Pb/²⁰⁴Pb et ²⁰⁶Pb/²⁰⁴Pb) dans des météorites comme Canyon Diablo.',
        prompt: 'Pourquoi Patterson a-t-il utilisé des météorites primitives plutôt que des roches terrestres de surface ?',
        choices: ['Parce que les roches terrestres ont été recyclées par la tectonique, contrairement aux météorites formées en même temps que la Terre', 'Parce que la Terre ne contient aucun atome de plomb', 'Parce que les météorites sont plus jeunes que la Terre', 'Parce que Kelvin avait interdit d\'étudier le granite'],
        answer: 0,
        hints: ['L\'activité interne terrestre (tectonique, érosion) détruit la croûte primitive.', 'Les météorites chondritiques conservent la composition initiale du système solaire.'],
        explanation: 'Les météorites se sont formées simultanément à la Terre sans être recyclées : leur droite isochrone Pb/Pb a permis à Patterson de fixer l\'âge de la Terre à ~4,55–4,57 Ga.'
      }));

      // Ch.10 : Eau douce 2,5 % & Exoplanète TRAPPIST-1 d
      addM2(10, () => ({
        skillId: 'ch10_trappist', skillLabel: 'Zone d\'habitabilité & TRAPPIST-1 d', type: 'mcq',
        dossier: '<strong>📘 Manuel (p. 189) — Exoplanètes :</strong> L\'exoplanète TRAPPIST-1 d (à 39,5 a.l.) a un Indice de Similarité avec la Terre (IST) de 0,90 et une température estimée de 9 °C.',
        prompt: 'Quelle condition physique primordiale définit la « zone d\'habitabilité » autour d\'une étoile ?',
        choices: ['Une distance permettant à l\'eau d\'exister à l\'état liquide en surface', 'Une absence totale d\'atmosphère et d\'effet de serre', 'Une distance exactement égale à 150 millions de km quelle que soit l\'étoile', 'La présence obligatoire d\'une lune de même taille que la Terre'],
        answer: 0,
        hints: ['La zone d\'habitabilité dépend de la luminosité de l\'étoile (elle est très proche d\'une naine rouge comme TRAPPIST-1).', 'Le critère clé concerne l\'état physique de l\'eau.'],
        explanation: 'La zone d\'habitabilité est la plage de distances où le flux stellaire permet le maintien d\'eau liquide en surface (sous une pression atmosphérique adéquate).'
      }));

      // Ch.11 : Saturn V 350 MW vs 10 000 moustiques
      addM2(11, () => ({
        skillId: 'ch11_moustiques', skillLabel: 'Addition de niveaux sonores (10 000 moustiques)', type: 'num',
        dossier: '<strong>📘 Manuel (p. 210) — Addition de sources identiques :</strong> Un moustique à 1 m produit un niveau sonore de 35 dB. Multiplier l\'intensité sonore par 10 ajoute +10 dB.',
        prompt: 'Quel niveau sonore (en dB) produisent 10 000 moustiques (soit 10⁴ moustiques) volant ensemble à 1 m ?',
        answer: 75, displayAnswer: '75 dB', unit: 'dB',
        hints: ['10 000 = 10⁴ : on ajoute donc 4 × 10 dB = +40 dB.', 'Calculez 35 + 40.'],
        explanation: 'L = 35 + 10·log₁₀(10 000) = 35 + 40 = 75 dB (l\'équivalent d\'un aspirateur, loin du décollage de Saturn V !).'
      }));

      // Ch.12 : CD 700 Mo & Streaming 3-4 % GES
      addM2(12, () => ({
        skillId: 'ch12_mp3', skillLabel: 'Compression audio (FLAC vs MP3)', type: 'mcq',
        dossier: '<strong>📘 Manuel (p. 221) — Compression :</strong> Un fichier WAV de qualité CD (1 411 kbit/s) compressé en MP3 à 128 kbit/s a un taux de compression d\'environ 9 % (facteur ~11).',
        prompt: 'Sur quel principe psychoacoustique repose la compression avec perte de type MP3 ou AAC ?',
        choices: ['Elle supprime les fréquences inaudibles ou masquées par des sons plus forts (effet de masquage)', 'Elle ralentit la musique par deux pour réduire la durée', 'Elle convertit obligatoirement le fichier stéréo en texte brut', 'Elle augmente la fréquence d\'échantillonnage à 192 kHz'],
        answer: 0,
        hints: ['Contrairement au FLAC (sans perte), le MP3 élimine des informations jugées peu perceptibles par l\'oreille humaine.', 'Un son faible proche en fréquence d\'un son fort est masqué.'],
        explanation: 'Le MP3 exploite les limites de l\'oreille humaine (effet de masquage fréquentiel et temporel) pour supprimer définitivement certaines données et diviser la taille par ~5 à 12.'
      }));

      // Ch.13 : Seuils OMS, 102 dB concerts, SNR 37 dB
      addM2(13, () => ({
        skillId: 'ch13_oms', skillLabel: 'Protection auditive (SNR) & Limite légale', type: 'num',
        dossier: '<strong>📘 Manuel (p. 235) — Concert :</strong> En France, le niveau moyen légal d\'un concert est plafonné à 102 dB. Un spectateur porte des bouchons en mousse d\'atténuation SNR = 32 dB.',
        prompt: 'Quel niveau sonore approximatif (en dB) atteint alors son tympan ?',
        answer: 70, displayAnswer: '70 dB', unit: 'dB',
        hints: ['L\'atténuation SNR se soustrait directement au niveau ambiant en dB.', 'Calculez 102 − 32.'],
        explanation: '102 − 32 = 70 dB, ce qui passe nettement sous le seuil de risque de 80 dB et protège durablement les ~15 000 cellules ciliées non renouvelables de la cochlée.'
      }));
    }
    window.addEventListener('DOMContentLoaded', enrichTextbookContent);

    const ESPRIT_CRITIQUE_QUESTIONS = [
      {
        skillId: 'ec_corr', skillLabel: 'Esprit Critique · Corrélation vs Causalité', type: 'mcq',
        dossier: '<strong>📘 Manuel (p. 11) — Étude Messerli (2012) :</strong> Une étude publiée montre une forte corrélation statistique (r = 0,79) entre la consommation de chocolat par habitant d\'un pays et son nombre de prix Nobel.',
        prompt: 'Quelle conclusion scientifiquement rigoureuse peut-on tirer de ce graphique ?',
        choices: [
          'Une corrélation n\'implique pas une causalité : un facteur tiers (niveau de richesse, investissement en recherche) peut expliquer les deux variables',
          'Manger du chocolat rend directement plus intelligent et fait gagner le prix Nobel',
          'Les lauréats du prix Nobel consomment tous au moins 10 kg de chocolat par an',
          'Les statistiques sont toujours fausses en sciences'
        ],
        answer: 0,
        hints: ['Deux grandeurs peuvent évoluer ensemble sans que l\'une cause l\'autre.', 'Pensez au niveau de vie / PIB des pays étudiés.'],
        explanation: 'Corrélation ≠ causalité ! Ici, le niveau économique et l\'investissement dans l\'éducation constituent un facteur de confusion expliquant à la fois la consommation de chocolat et le nombre de prix Nobel.'
      },
      {
        skillId: 'ec_biais', skillLabel: 'Esprit Critique · Biais de confirmation', type: 'mcq',
        dossier: '<strong>📘 Manuel (p. 13) — Biais cognitifs :</strong> En préparant un exposé sur le climat, un élève ne clique que sur les vidéos qui confirment son opinion initiale et ignore les rapports du GIEC qui la nuancent.',
        prompt: 'De quel biais cognitif s\'agit-il ?',
        choices: ['Le biais de confirmation', 'L\'effet Doppler', 'Le réflexe stapédien', 'La loi de Wien'],
        answer: 0,
        hints: ['Ce biais nous pousse à privilégier les informations qui valident ce que l\'on croit déjà.', 'Son nom contient le mot « confirmation ».'],
        explanation: 'Le biais de confirmation consiste à rechercher et retenir préférentiellement les informations qui confortent nos croyances préalables, au détriment d\'une démarche scientifique objective.'
      },
      {
        skillId: 'ec_savoir', skillLabel: 'Esprit Critique · Savoir, Opinion, Croyance', type: 'mcq',
        dossier: '<strong>📘 Manuel (p. 14) — Distinguer les registres :</strong> « La Terre a un rayon moyen de 6 371 km, mesuré par géodésie et satellites » vs « Je trouve que l\'astronomie est la plus belle des sciences ».',
        prompt: 'Comment qualifier rigoureusement ces deux affirmations ?',
        choices: [
          'La première est un savoir scientifique (vérifiable et réfutable), la seconde est une opinion personnelle',
          'Les deux sont de simples opinions subjectives',
          'La première est une croyance et la seconde est un fait mesurable',
          'Les deux sont des lois physiques démontrées'
        ],
        answer: 0,
        hints: ['Un savoir scientifique s\'appuie sur des preuves reproductibles.', 'Un jugement esthétique (« la plus belle ») relève de l\'opinion.'],
        explanation: 'Un savoir scientifique est fondé sur des observations, mesures et méthodes reproductibles, alors qu\'une opinion exprime une préférence ou un jugement personnel.'
      },
      {
        skillId: 'ec_ia', skillLabel: 'Esprit Critique · Fiabilité des sources & Images IA', type: 'mcq',
        dossier: '<strong>📘 Manuel (p. 16) — Vérification d\'image :</strong> Sur un réseau social circule une « photo d\'archive » montrant Rosalind Franklin recevant le prix Nobel en 1962 avec Watson et Crick.',
        prompt: 'Pourquoi la vérification historique prouve-t-elle immédiatement que cette image est un faux (généré par IA) ?',
        choices: [
          'Rosalind Franklin est décédée en 1958 et le prix Nobel n\'est pas décerné à titre posthume',
          'La photographie n\'existait pas encore en 1962',
          'Rosalind Franklin était astronome et n\'a jamais étudié l\'ADN',
          'Le prix Nobel n\'a jamais été remis à des biologistes'
        ],
        answer: 0,
        hints: ['Croiser la date de l\'événement (1962) avec la biographie de Rosalind Franklin (1920–1958).', 'Le croisement de sources fiables permet de démasquer les images générées par IA.'],
        explanation: 'Décédée en 1958, Rosalind Franklin ne pouvait pas être présente en 1962. Croiser les sources historiques et vérifier la provenance d\'une image est un réflexe clé d\'esprit critique.'
      },
      {
        skillId: 'ec_hopital', skillLabel: 'Esprit Critique · Interpréter un pourcentage', type: 'mcq',
        dossier: '<strong>📘 Manuel (p. 11) — Piège statistique :</strong> En France, environ 57 % des décès ont lieu à l\'hôpital. Un internaute en conclut : « L\'hôpital est l\'endroit le plus dangereux du pays, mieux vaut éviter d\'y aller ! ».',
        prompt: 'Quelle erreur de raisonnement cet internaute commet-il ?',
        choices: [
          'Il inverse la causalité : les personnes gravement malades sont amenées à l\'hôpital pour être soignées',
          'Il confond les pourcentages et les décibels',
          'Il oublie que 57 % est inférieur à 50 %',
          'Il n\'y a aucune erreur, son raisonnement est valide'
        ],
        answer: 0,
        hints: ['Qui se rend à l\'hôpital en priorité ?', 'C\'est la gravité de l\'état de santé qui mène à l\'hôpital, et non l\'hôpital qui cause la maladie.'],
        explanation: 'C\'est un biais de sélection et une inversion de causalité : les hôpitaux accueillent précisément les patients les plus gravement atteints.'
      }
    ];

    /* ========================================================================
       5C. 13 LABORATOIRES & SIMULATEURS INTERACTIFS (1 PAR CHAPITRE : CH. 1–13)
       ======================================================================== */
window.SciFmt = SciFmt;
window.AudioFX = AudioFX;
window.SciSVG = SciSVG;
