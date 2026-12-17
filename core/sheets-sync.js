/* ============================================================================
   CORE / SHEETS-SYNC.JS — Synchronisation automatique Google Sheets
   ============================================================================ */
const DEFAULT_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbyNUA80gmWLt8bmOwWf4MLGuoXhS5bHaWR5dLvr9a3PqLsBcNxoKRcxQUXWa25MsMFRuw/exec'; // Collez ici votre URL Google Apps Script (/exec) pour activer le suivi classe sur GitHub Pages

    const SheetsSync = {
      getUrl() {
        return (App.state && App.state.classSettings && App.state.classSettings.sheetsUrl) || DEFAULT_SHEETS_URL || '';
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
          score: `${score}/${total}`,
          pourcentage: pct,
          valide: passed ? 'OUI' : 'NON'
        });
      },
      async pushClassSnapshot() {
        const url = this.getUrl();
        if (!url) { App.showToast('Configurez d\'abord l\'URL Apps Script ci-dessus.'); return; }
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
        App.showToast(`☁️ Synchronisation envoyée pour ${sent} élève(s) vers Google Sheets !`);
      }
    };
window.DEFAULT_SHEETS_URL = DEFAULT_SHEETS_URL;
window.SheetsSync = SheetsSync;
