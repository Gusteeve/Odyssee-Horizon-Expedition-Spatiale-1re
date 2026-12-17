/* ============================================================================
   CORE / SHEETS-SYNC.JS — Synchronisation bidirectionnelle Google Sheets (V12.3)
   - Google Sheets (Config_Classe) FAIT FOI : liste élèves, chapitres, cap, PAP/DYS, PIN
   - Enregistrement immédiat du PIN choisi par l'élève à sa 1re connexion
   - Ajout / suppression d'élèves depuis le jeu répercutés sur Google Sheets
   ============================================================================ */
const DEFAULT_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbyNUA80gmWLt8bmOwWf4MLGuoXhS5bHaWR5dLvr9a3PqLsBcNxoKRcxQUXWa25MsMFRuw/exec';

const SheetsSync = {
  _syncing: false,
  getUrl() {
    return (window.App && App.state && App.state.classSettings && App.state.classSettings.sheetsUrl) || DEFAULT_SHEETS_URL || '';
  },
  async sendRow(payload) {
    const url = this.getUrl();
    if (!url || !/^https:\/\/script\.google\.com\//.test(url)) return false;
    try {
      await fetch(url, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      return true;
    } catch (e) {
      return false;
    }
  },
  async pushEvent(u, sessionObj, score, total, pct, passed) {
    if (!u || u.isProf) return;
    const st = App.computeStats(u);
    await this.sendRow({
      action: 'log_session',
      timestamp: new Date().toISOString(),
      eleve: u.prenom,
      rang: st.rank,
      xp: st.xp,
      modulesValides: st.totalModules,
      autonomieTotale: st.totalAutonomy,
      credits: u.credits || 0,
      vaisseau: ShipSVG.tierInfo(u.equippedLab).title,
      mode: sessionObj.mode,
      chapitre: sessionObj.chId || 0,
      module: sessionObj.actLabel || sessionObj.modNum || 0,
      modKey: sessionObj.modKey || '',
      score: `${score}/${total}`,
      pourcentage: pct,
      valide: passed ? 'OUI' : 'NON'
    });
  },
  async pushStudentPin(u, pin) {
    if (!u || u.isProf) return false;
    return await this.sendRow({
      action: 'set_student_pin',
      timestamp: new Date().toISOString(),
      eleve: u.prenom,
      pin: String(pin || '').trim()
    });
  },
  async pushClassConfig(opts) {
    const url = this.getUrl();
    if (!url || !window.App) return false;
    const cs = App.state.classSettings || {};
    const students = Object.values(App.state.users || {})
      .filter(x => !x.isProf)
      .map(s => ({
        id: s.id,
        prenom: s.prenom,
        pap: Boolean((cs.adaptedStudents || {})[s.id]),
        pin: /^\d{4}$/.test(String(s.pin || '')) ? String(s.pin) : ''
      }));
    return await this.sendRow({
      action: 'save_class_config',
      timestamp: new Date().toISOString(),
      weeklyCap: cs.weeklyCap || '',
      openChapters: cs.openChapters || {},
      adaptedStudents: cs.adaptedStudents || {},
      students,
      replaceRoster: Boolean(opts && opts.replaceRoster)
    });
  },
  async pullClassConfig() {
    const url = this.getUrl();
    if (!url || !/^https:\/\/script\.google\.com\//.test(url) || !window.App) return false;
    try {
      const res = await fetch(`${url}?action=get_config&_t=${Date.now()}`, { method: 'GET' });
      if (!res.ok) return false;
      const data = await res.json();
      if (data && data.ok && data.config) {
        const cs = App.state.classSettings;
        if (data.config.openChapters && Object.keys(data.config.openChapters).length > 0) {
          cs.openChapters = { ...cs.openChapters, ...data.config.openChapters };
        }
        if (typeof data.config.weeklyCap === 'string' && data.config.weeklyCap.trim()) {
          cs.weeklyCap = data.config.weeklyCap.trim();
        }
        // Google Sheets FAIT FOI pour la liste des élèves, PAP/DYS et codes PIN
        if (Array.isArray(data.config.students) && data.config.students.length > 0) {
          const oldByName = {};
          Object.values(App.state.users || {}).forEach(u => {
            if (!u.isProf && u.prenom) oldByName[u.prenom.trim().toLowerCase()] = u;
          });
          const newUsers = {};
          if (App.state.users.prof) newUsers.prof = App.state.users.prof;
          const newAdapted = {};
          data.config.students.forEach((s, idx) => {
            const prenom = String(s.prenom || '').trim();
            if (!prenom) return;
            const key = prenom.toLowerCase();
            const existing = oldByName[key];
            const cleanPin = /^\d{4}$/.test(String(s.pin || '')) ? String(s.pin) : '';
            let stuObj;
            if (existing) {
              stuObj = existing;
              stuObj.prenom = prenom;
            } else {
              const slug = prenom.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || ('e' + idx);
              const uid = 'stu_' + slug + (newUsers['stu_' + slug] ? '_' + idx : '');
              stuObj = App.createEmptyUser({ id: uid, prenom, pin: cleanPin });
            }
            // Le Sheet fait foi pour le PIN : si le prof efface la cellule G, le PIN est réinitialisé (1re co.)
            stuObj.pin = cleanPin || null;
            stuObj.pinHash = cleanPin ? SciFmt.hashPin(cleanPin) : null;
            newUsers[stuObj.id] = stuObj;
            newAdapted[stuObj.id] = Boolean(s.pap);
          });
          App.state.users = newUsers;
          cs.adaptedStudents = newAdapted;
          if (App.state.rememberedUserId && !newUsers[App.state.rememberedUserId]) {
            App.state.rememberedUserId = null;
          }
        } else if (data.config.adaptedStudents) {
          const byName = {};
          Object.values(App.state.users || {}).forEach(u => {
            if (!u.isProf && u.prenom) byName[u.prenom.trim().toLowerCase()] = u.id;
          });
          Object.entries(data.config.adaptedStudents).forEach(([k, val]) => {
            const targetId = App.state.users[k] ? k : byName[String(k).trim().toLowerCase()];
            if (targetId) cs.adaptedStudents[targetId] = Boolean(val);
          });
        }
        App.saveState();
        App.populateLoginSelect();
        if (typeof App.updateLoginPinUI === 'function') App.updateLoginPinUI();
        if (App.currentUserId) {
          const banner = document.getElementById('missionSummaryText');
          if (banner && cs.weeklyCap) banner.textContent = cs.weeklyCap;
          App.renderObservatorySVG();
          App.renderStationCards();
        }
        return true;
      }
    } catch (e) { /* Silencieux si doGet() indisponible */ }
    return false;
  },
  async pullStudentProgress(u) {
    const url = this.getUrl();
    if (!u || u.isProf || !url || !/^https:\/\/script\.google\.com\//.test(url)) return false;
    try {
      const res = await fetch(`${url}?action=get_student&eleve=${encodeURIComponent(u.prenom)}&_t=${Date.now()}`, { method: 'GET' });
      if (!res.ok) return false;
      const data = await res.json();
      if (data && data.ok && Array.isArray(data.sessions) && data.sessions.length > 0) {
        let updated = false;
        data.sessions.forEach(row => {
          const chId = Number(row.chapitre);
          const mk = row.modKey;
          if (!chId || !mk || !u.chapters || !u.chapters[chId]) return;
          if (row.valide === 'OUI') {
            const mods = u.chapters[chId].modules;
            if (!mods[mk] || !mods[mk].done) {
              const parts = String(row.score || '1/1').split('/');
              mods[mk] = { done: true, bestScore: Number(parts[0]) || 1, bestTotal: Number(parts[1]) || 1 };
              updated = true;
            }
          }
        });
        if (typeof data.maxXp === 'number' && data.maxXp > (u.xp || 0)) { u.xp = data.maxXp; updated = true; }
        if (updated && window.App) { App.saveState(); App.updateTopbar(); App.showMap(); }
        return updated;
      }
    } catch (e) { /* Silencieux si doGet() indisponible */ }
    return false;
  },
  async pushClassSnapshot() {
    if (this._syncing) return;
    const url = this.getUrl();
    if (!url) { App.showToast('Configurez d\'abord l\'URL Apps Script ci-dessus.'); return; }
    this._syncing = true;
    try {
      await this.pushClassConfig({ replaceRoster: false });
      const students = Object.values(App.state.users).filter(x => !x.isProf);
      const rows = students.map(stu => {
        const st = App.computeStats(stu);
        return {
          eleve: stu.prenom,
          rang: st.rank,
          xp: st.xp,
          modulesValides: st.totalModules,
          autonomieTotale: st.totalAutonomy,
          credits: stu.credits || 0,
          vaisseau: ShipSVG.tierInfo(stu.equippedLab).title,
          sprint: stu.sprintBest || 0
        };
      });
      await this.sendRow({
        action: 'class_snapshot_batch',
        timestamp: new Date().toISOString(),
        students: rows
      });
      App.showToast(`☁️ Synthèse + config classe synchronisées pour ${rows.length} élève(s) !`);
    } finally {
      setTimeout(() => { this._syncing = false; }, 1500);
    }
  }
};
window.DEFAULT_SHEETS_URL = DEFAULT_SHEETS_URL;
window.SheetsSync = SheetsSync;
