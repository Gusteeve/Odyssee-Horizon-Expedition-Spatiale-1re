/**
 * Odyssée Horizon — Connecteur Google Sheets (Suivi Classe Temps Réel)
 * ---------------------------------------------------------------------
 * 1. Créez un Google Sheet vierge (ex. "Suivi Odyssée Horizon 1re").
 * 2. Cliquez sur Extensions > Apps Script.
 * 3. Remplacez tout le code par ce fichier et Enregistrez.
 * 4. Cliquez sur Déployer > Nouveau déploiement > Application Web :
 *    - Exécuter en tant que : Moi
 *    - Qui a accès : Tout le monde
 * 5. Copiez l'URL (/exec) obtenue et collez-la dans :
 *    - le Tableau de bord Prof (1359) > Onglet "☁️ Google Sheets", OU
 *    - la constante DEFAULT_SHEETS_URL en haut de index.html avant de publier sur GitHub.
 */

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Journal_Activites');
    if (!sheet) {
      sheet = ss.insertSheet('Journal_Activites');
      sheet.appendRow([
        'Date / Heure', 'Action', 'Élève', 'Rang', 'XP', 'Modules /104',
        'Autonomie', 'Crédits', 'Vaisseau', 'Mode', 'Chapitre', 'Module',
        'Score', 'Pourcentage (%)', 'Validé'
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
      data.valide || ''
    ]);

    // Mise à jour automatique de l'onglet Synthèse par élève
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
