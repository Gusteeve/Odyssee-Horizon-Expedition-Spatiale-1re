/* ============================================================================
   CORE / SHEETS-SYNC.JS — Synchronisation bidirectionnelle Google Sheets (V12)
   - Envoi temps réel des sessions élèves (doPost)
   - Diffusion de la configuration Prof (chapitres ouverts/fermés, PAP/DYS)
   - Restauration de la progression élève multi-postes (doGet)
   ============================================================================ */
const DEFAULT_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbyNUA80gmWLt8bmOwWf4MLGuoXhS5bHaWR5dLvr9a3PqLsBcNxoKRcxQUXWa25MsMFRuw/exec';

const SheetsSync = {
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
    return await this.sendRow({
      action: 'save_class_config',
      timestamp: new Date().toISOString(),
      openChapters: App.state.classSettings.openChapters || {},
      adaptedStudents: App.state.classSettings.adaptedStudents || {}
    });
  },
  async pullClassConfig() {
    const url = this.getUrl();
    if (!url || !/^https:\/\/script\.google\.com\//.test(url) || !window.App) return false;
    try {
      const res = await fetch(`${url}?action=get_config`, { method: 'GET' });
      if (!res.ok) return false;
      const data = await res.json();
      if (data && data.ok && data.config) {
        if (data.config.openChapters) App.state.classSettings.openChapters = { ...App.state.classSettings.openChapters, ...data.config.openChapters };
        if (data.config.adaptedStudents) App.state.classSettings.adaptedStudents = { ...App.state.classSettings.adaptedStudents, ...data.config.adaptedStudents };
        App.saveState();
        return true;
      }
    } catch (e) { /* Silencieux si doGet() pas encore redéployé */ }
    return false;
  },
  async pullStudentProgress(u) {
    const url = this.getUrl();
    if (!u || u.isProf || !url || !/^https:\/\/script\.google\.com\//.test(url)) return false;
    try {
      const res = await fetch(`${url}?action=get_student&eleve=${encodeURIComponent(u.prenom)}`, { method: 'GET' });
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
    } catch (e) { /* Silencieux si doGet() pas encore redéployé */ }
    return false;
  },
  async pushClassSnapshot() {
    const url = this.getUrl();
    if (!url) { App.showToast('Configurez d\'abord l\'URL Apps Script ci-dessus.'); return; }
    await this.pushClassConfig();
    const students = Object.values(App.state.users).filter(x => !x.isProf);
    let sent = 0;
    for (const stu of students) {
      const st = App.computeStats(stu);
      const ok = await this.sendRow({
        action: 'class_snapshot',
        timestamp: new Date().toISOString(),
        eleve: stu.prenom,
        rang: st.rank,
        xp: st.xp,
        modulesValides: st.totalModules,
        autonomieTotale: st.totalAutonomy,
        credits: stu.credits || 0,
        vaisseau: ShipSVG.tierInfo(stu.equippedLab).title,
        sprint: stu.sprintBest || 0
      });
      if (ok) sent++;
    }
    App.showToast(`☁️ Synchronisation + config classe envoyées pour ${sent} élève(s) !`);
  }
};
window.DEFAULT_SHEETS_URL = DEFAULT_SHEETS_URL;
window.SheetsSync = SheetsSync;
