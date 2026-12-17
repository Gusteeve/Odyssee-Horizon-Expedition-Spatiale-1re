/**
 * Odyssée Horizon — Connecteur Google Sheets Bidirectionnel (V12)
 * ---------------------------------------------------------------------
 * 1. Ouvrez votre Google Sheet > Extensions > Apps Script.
 * 2. Remplacez tout le code par ce fichier et Enregistrez.
 * 3. Cliquez sur Déployer > Gérer les déploiements > Modifier (icône crayon)
 *    > Nouvelle version > Déployer (votre URL /exec reste identique !).
 */

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    // 1) Sauvegarde de la configuration classe (chapitres ouverts/fermés, PAP/DYS)
    if (data.action === 'save_class_config') {
      var cfg = ss.getSheetByName('Config_Classe');
      if (!cfg) {
        cfg = ss.insertSheet('Config_Classe');
        cfg.appendRow(['Cle', 'JSON', 'Mise_a_jour']);
        cfg.setFrozenRows(1);
      }
      var payload = JSON.stringify({
        openChapters: data.openChapters || {},
        adaptedStudents: data.adaptedStudents || {}
      });
      cfg.getRange(2, 1, 1, 3).setValues([['class_config', payload, data.timestamp || new Date().toISOString()]]);
      return ContentService.createTextOutput(JSON.stringify({ status: 'ok', saved: 'config' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    // 2) Journal des activités élèves
    var sheet = ss.getSheetByName('Journal_Activites');
    if (!sheet) {
      sheet = ss.insertSheet('Journal_Activites');
      sheet.appendRow([
        'Date / Heure', 'Action', 'Élève', 'Rang', 'XP', 'Modules /104',
        'Autonomie', 'Crédits', 'Vaisseau', 'Mode', 'Chapitre', 'Module',
        'Score', 'Pourcentage (%)', 'Validé', 'ModKey'
      ]);
      sheet.setFrozenRows(1);
    }

    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.action || 'log_session',
      data.eleve || '',
      data.rang || '',
      data.xp || 0,
      data.modulesValides || 0,
      data.autonomieTotale || 0,
      data.credits || 0,
      data.vaisseau || '',
      data.mode || '',
      data.chapitre || '',
      data.module || '',
      data.score || '',
      data.pourcentage || '',
      data.valide || '',
      data.modKey || ''
    ]);

    // 3) Synthèse par élève
    var sum = ss.getSheetByName('Synthese_Classe');
    if (!sum) {
      sum = ss.insertSheet('Synthese_Classe');
      sum.appendRow(['Élève', 'Dernière activité', 'Rang', 'XP', 'Modules /104', 'Autonomie', 'Crédits', 'Vaisseau']);
      sum.setFrozenRows(1);
    }
    var vals = sum.getDataRange().getValues();
    var rowIdx = -1;
    for (var i = 1; i < vals.length; i++) {
      if (vals[i][0] === data.eleve) { rowIdx = i + 1; break; }
    }
    var rowData = [
      data.eleve || '', data.timestamp || new Date().toISOString(),
      data.rang || '', data.xp || 0, data.modulesValides || 0,
      data.autonomieTotale || 0, data.credits || 0, data.vaisseau || ''
    ];
    if (rowIdx > 0) sum.getRange(rowIdx, 1, 1, rowData.length).setValues([rowData]);
    else sum.appendRow(rowData);

    return ContentService.createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  try {
    var action = (e && e.parameter && e.parameter.action) || '';
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    // Lecture de la config Prof (chapitres ouverts/fermés + PAP/DYS)
    if (action === 'get_config') {
      var cfg = ss.getSheetByName('Config_Classe');
      if (!cfg || cfg.getLastRow() < 2) {
        return ContentService.createTextOutput(JSON.stringify({ ok: false }))
          .setMimeType(ContentService.MimeType.JSON);
      }
      var raw = cfg.getRange(2, 2).getValue();
      return ContentService.createTextOutput(JSON.stringify({ ok: true, config: JSON.parse(raw) }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    // Restauration de la progression d'un élève (multi-postes)
    if (action === 'get_student' && e.parameter.eleve) {
      var target = String(e.parameter.eleve).trim().toLowerCase();
      var sheet = ss.getSheetByName('Journal_Activites');
      var sessions = [];
      var maxXp = 0;
      if (sheet && sheet.getLastRow() >= 2) {
        var rows = sheet.getDataRange().getValues();
        for (var i = 1; i < rows.length; i++) {
          if (String(rows[i][2]).trim().toLowerCase() === target) {
            var xp = Number(rows[i][4]) || 0;
            if (xp > maxXp) maxXp = xp;
            if (rows[i][15]) {
              sessions.push({
                chapitre: rows[i][10],
                score: rows[i][12],
                valide: rows[i][14],
                modKey: rows[i][15]
              });
            }
          }
        }
      }
      return ContentService.createTextOutput(JSON.stringify({ ok: true, maxXp: maxXp, sessions: sessions }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: true, service: 'Odyssee Horizon V12' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
