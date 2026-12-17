/* ============================================================================
   CORE / SHEETS-SYNC.JS — Synchronisation bidirectionnelle Google Sheets (V12.2)
   - Envoi temps réel des sessions élèves (doPost -> Journal_Activites + Synthese_Classe)
   - Pilotage bidirectionnel via l'onglet Config_Classe (cases à cocher natives)
   - Restauration de la progression élève multi-postes (doGet)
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
  async pushClassConfig() {
    const url = this.getUrl();
    if (!url || !window.App) return false;
    const cs = App.state.classSettings || {};
    const students = Object.values(App.state.users || {})
      .filter(x => !x.isProf)
      .map(s => ({ id: s.id, prenom: s.prenom, pap: Boolean((cs.adaptedStudents || {})[s.id]) }));
    return await this.sendRow({
      action: 'save_class_config',
      timestamp: new Date().toISOString(),
      weeklyCap: cs.weeklyCap || '',
      openChapters: cs.openChapters || {},
      adaptedStudents: cs.adaptedStudents || {},
      students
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
        if (data.config.adaptedStudents) {
          // Accepte les clés par ID ou par prénom (quand le prof coche directement dans Google Sheets)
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
      await this.pushClassConfig();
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
      App.showToast(`☁️ Synthèse + tableau Config_Classe synchronisés pour ${rows.length} élève(s) !`);
    } finally {
      setTimeout(() => { this._syncing = false; }, 1500);
    }
  }
};
window.DEFAULT_SHEETS_URL = DEFAULT_SHEETS_URL;
window.SheetsSync = SheetsSync;
