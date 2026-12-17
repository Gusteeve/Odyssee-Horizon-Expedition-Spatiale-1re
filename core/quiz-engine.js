/* ============================================================================
   CORE / QUIZ-ENGINE.JS — Moteur centralisé des questionnaires & QCM (V10)
   Gère : Classe Inversée (tirage unique), Activité Découverte (corpus + synthèse),
          Approfondissement ciblé par notion, Tâche Finale, Défi Labo,
          Sprint Chrono, Esprit Critique, Remédiation, Indices & Diagnostics.
   ============================================================================ */
window.QuizEngine = {
      buildApprofondissementPool(ch, notion) {
        const allFns = [...(ch.m2 || []), ...(ch.m3 || []), ...(ch.m1 || [])];
        const targets = new Set(notion.app_skills || []);
        const matched = [];
        const fallback = [];
        allFns.forEach(fn => {
          const q = fn();
          if (targets.has(q.skillId)) matched.push(q);
          else fallback.push(q);
        });
        const picked = SciFmt.shuffle(matched);
        const extras = SciFmt.shuffle(fallback);
        while (picked.length < 4 && extras.length > 0) {
          picked.push(extras.shift());
        }
        return picked.slice(0, Math.max(3, Math.min(5, picked.length)));
      },

      startModule(chId, modKey) {
        const ch = CHAPTERS_DATA[chId];
        const key = String(modKey);
        let questions = [];
        let title = '';
        let actType = 'approfondissement';
        let actLabel = key;
        let notionNum = 0;
        let discoveryDoc = null;
        let retenirText = '';
        let modNumForHints = 2;

        if (/^n([1-3])_(dec|app)$/.test(key)) {
          const m = key.match(/^n([1-3])_(dec|app)$/);
          notionNum = Number(m[1]);
          const kind = m[2];
          const notion = (ch.notions || [])[notionNum - 1];
          if (!notion) { this.showToast('Notion introuvable.'); return; }
          if (kind === 'dec') {
            actType = 'decouverte';
            actLabel = `N${notionNum} · Découverte`;
            title = `Ch.${chId} · Notion ${notionNum} — Découverte : ${notion.title}`;
            questions = notion.decouverte.map(q => ({ ...q }));
            discoveryDoc = {
              badge: notion.docBadge || `DOC. COURS · CH.${chId} — NOTION ${notionNum}`,
              problematique: notion.problematique,
              content: notion.docContent
            };
            retenirText = notion.retenir || '';
            modNumForHints = 1;
          } else {
            actType = 'approfondissement';
            actLabel = `N${notionNum} · Approfondissement`;
            title = `Ch.${chId} · Notion ${notionNum} — Approfondissement : ${notion.title}`;
            questions = this.buildApprofondissementPool(ch, notion);
            modNumForHints = 2;
          }
        } else if (key === 'video') {
          const vid = ch.classeInversee;
          if (!vid || !Array.isArray(vid.pool) || !vid.pool.length) {
            this.showToast('Aucune capsule vidéo configurée pour ce chapitre.');
            return;
          }
          const u = this.getUser();
          u.videoAttempts = (u.videoAttempts || 0) + 1;
          const attemptNum = u.videoAttempts;
          const prevDrawIds = new Set((u.chapters[chId]?.modules?.video?.lastDrawIds) || []);
          // Prioriser les questions non vues au passage précédent, puis compléter aléatoirement
          const fresh = SciFmt.shuffle(vid.pool.filter(q => !prevDrawIds.has(q.skillId)));
          const seen = SciFmt.shuffle(vid.pool.filter(q => prevDrawIds.has(q.skillId)));
          const picked = [...fresh, ...seen].slice(0, 4).map(q => ({ ...q }));
          const randTag = Math.random().toString(36).substring(2, 6).toUpperCase();
          const drawCode = `TIRAGE #${randTag} · ${u.prenom} · Passage #${attemptNum}`;
          actType = 'video';
          actLabel = `Classe Inversée · Vidéo (${randTag})`;
          title = `Ch.${chId} — Classe Inversée : ${vid.title}`;
          questions = picked;
          modNumForHints = 1;
          this.currentStationId = chId;
          this.session = {
            mode: 'module', chId, modKey: 'video', modNum: 1,
            actType, actLabel, notionNum: 0, discoveryDoc: null, retenirText: '',
            flippedVideo: vid, flippedPhase: 'watch', drawCode,
            drawIds: picked.map(q => q.skillId),
            title, questions, index: 0, score: 0, autonomy: 0, streak: 0,
            hintsUsed: 0, answered: false, timeLimitSec: 0, elapsedSec: 0
          };
          this.startSessionUI();
          return;
        } else if (key === 'final' || key === '4') {
          actType = 'final';
          actLabel = 'Tâche Finale';
          title = `Ch.${chId} — Tâche Finale : ${ch.missionTitle}`;
          questions = (ch.tacheFinale || ch.m4)();
          modNumForHints = 4;
        } else if (key === 'lab' || key === '5') {
          actType = 'lab';
          actLabel = 'Défi Labo';
          title = `Ch.${chId} — Défi du Labo`;
          questions = ch.m5();
          modNumForHints = 5;
        } else {
          // Legacy numeric 1..3 fallback
          const n = Number(key);
          questions = n === 1 ? SciFmt.shuffle(ch.m1).map(fn => fn())
                    : n === 2 ? SciFmt.shuffle(ch.m2).map(fn => fn())
                    : SciFmt.shuffle(ch.m3).map(fn => fn());
          title = `Ch.${chId} — Module ${n}`;
          modNumForHints = n;
        }

        this.currentStationId = chId;
        this.session = {
          mode: 'module', chId, modKey: key, modNum: modNumForHints,
          actType, actLabel, notionNum, discoveryDoc, retenirText,
          title, questions, index: 0, score: 0, autonomy: 0, streak: 0,
          hintsUsed: 0, answered: false, timeLimitSec: 0, elapsedSec: 0
        };
        this.startSessionUI();
      },

      startRemediation() {
        const u = this.getUser();
        const failedMap = u.failedSkills || {};
        const failedIds = Object.keys(failedMap).filter(k => failedMap[k] > 0);
        const failedSet = new Set(failedIds);
        const bySkill = new Map();

        STATIONS_META.forEach(st => {
          const ch = CHAPTERS_DATA[st.id];
          if (!ch) return;
          const addQ = (raw, extra) => {
            if (!raw || !raw.skillId || !failedSet.has(raw.skillId) || bySkill.has(raw.skillId)) return;
            const q = { ...raw, ...(extra || {}), _chId: st.id };
            bySkill.set(q.skillId, q);
          };
          // 1) Banques d'Approfondissement (m1, m2, m3)
          [...(ch.m1 || []), ...(ch.m2 || []), ...(ch.m3 || [])].forEach(fn => {
            try { addQ(fn()); } catch (e) {}
          });
          // 2) Tâche Finale (m4) & Défi Labo (m5)
          if (typeof ch.m4 === 'function') {
            try { (ch.m4() || []).forEach(q => addQ(q)); } catch (e) {}
          }
          if (typeof ch.m5 === 'function') {
            try { (ch.m5() || []).forEach(q => addQ(q)); } catch (e) {}
          }
          // 3) Activités Découverte (ch.notions[*].decouverte)
          (ch.notions || []).forEach(n => {
            (n.decouverte || []).forEach(q => addQ(q, { _notionNum: n.num, _actType: 'decouverte' }));
          });
          // 4) QCM Vidéo — Classe Inversée (ch.classeInversee.pool)
          if (ch.classeInversee && Array.isArray(ch.classeInversee.pool)) {
            ch.classeInversee.pool.forEach(q => addQ(q, { _actType: 'video' }));
          }
        });

        // Nettoie d'éventuelles anciennes clés orphelines introuvables
        let cleaned = false;
        failedIds.forEach(id => {
          if (!bySkill.has(id)) {
            delete failedMap[id];
            cleaned = true;
          }
        });
        if (cleaned) {
          this.saveState();
          const remCount = Object.values(failedMap).filter(v => v > 0).length;
          const remBtn = document.getElementById('btnRemediationMap');
          if (remBtn) {
            remBtn.style.display = remCount > 0 ? 'inline-block' : 'none';
            remBtn.textContent = `🎯 Mes erreurs (${remCount})`;
          }
        }

        const picked = SciFmt.shuffle(Array.from(bySkill.values())).slice(0, 8);
        if (!picked.length) { this.showToast('Aucune erreur en attente ! Bravo.'); return; }
        this.session = {
          mode: 'remediation', chId: picked[0]._chId || 1, modNum: 0,
          actType: 'remediation', actLabel: 'Remédiation',
          title: '🎯 Remédiation ciblée — Mes erreurs',
          questions: picked, index: 0, score: 0, autonomy: 0,
          hintsUsed: 0, answered: false, timeLimitSec: 0, elapsedSec: 0
        };
        this.startSessionUI();
      },

      startSprint() {
        const pool = [];
        STATIONS_META.forEach(st => {
          if (!this.isChapterOpen(st.id)) return;
          CHAPTERS_DATA[st.id].m1.forEach(fn => { const q = fn(); q._chId = st.id; pool.push(q); });
        });
        const picked = SciFmt.shuffle(pool).slice(0, 10);
        if (!picked.length) { this.showToast('Ouvrez au moins un chapitre pour lancer le Sprint.'); return; }
        this.session = {
          mode: 'sprint', chId: picked[0]._chId || 1, modNum: 0,
          title: '⚡ Sprint Chrono (2 min)',
          questions: picked, index: 0, score: 0, autonomy: 0,
          hintsUsed: 0, answered: false, timeLimitSec: 120, elapsedSec: 0
        };
        this.startSessionUI();
      },

      startSessionUI() {
        AudioFX.play('click');
        Scratchpad.toggle(false);
        SciCalc.toggle(false);
        document.getElementById('quizStageTitle').textContent = this.session.title;
        document.getElementById('timeUpBanner').style.display = 'none';
        this.startTimer();
        this.showView('viewQuiz');
        this.renderQuestion();
      },

      stopTimer() {
        if (this.timerHandle) { clearInterval(this.timerHandle); this.timerHandle = null; }
      },

      startTimer() {
        this.stopTimer();
        const badge = document.getElementById('quizTimerBadge');
        if (!this.session.timeLimitSec) { badge.style.display = 'none'; return; }
        badge.style.display = 'inline-block';
        const renderClock = () => {
          const rem = Math.max(0, this.session.timeLimitSec - this.session.elapsedSec);
          const mm = String(Math.floor(rem / 60)).padStart(2, '0');
          const ss = String(rem % 60).padStart(2, '0');
          badge.textContent = `⏱ ${mm}:${ss}`;
          badge.style.background = rem <= 30 ? '#FEE2E2' : '#E0F2FE';
          badge.style.color = rem <= 30 ? '#991B1B' : '#0C4A6E';
        };
        renderClock();
        this.timerHandle = setInterval(() => {
          this.session.elapsedSec++;
          renderClock();
          if (this.session.elapsedSec >= this.session.timeLimitSec) {
            if (this.session.mode === 'sprint') {
              this.stopTimer();
              this.showToast('⏱️ Temps écoulé pour le Sprint Chrono !');
              this.finishSession();
            } else {
              document.getElementById('timeUpBanner').style.display = 'block';
            }
          }
        }, 1000);
      },

      renderQuestion() {
        const s = this.session;
        const q = s.questions[s.index];
        s.answered = false;
        s.hintsUsed = 0;
        this._selectedMcq = null;
        this._questionStartMs = Date.now();

        const pct = Math.round((s.index / s.questions.length) * 100);
        document.getElementById('quizProgressFill').style.width = pct + '%';
        document.getElementById('quizHorizonProbe').style.left = pct + '%';
        document.getElementById('quizCounter').textContent = `Question ${s.index + 1} / ${s.questions.length}`;
        document.getElementById('skillTagDisplay').textContent = `Compétence : ${q.skillLabel}`;

        const qChId = q._chId || s.chId || 1;
        const qBanner = document.getElementById('questionVisualBanner');
        const qModeBadge = document.getElementById('questionVisualModeBadge');
        const qTag = document.getElementById('questionVisualChTag');
        const qSub = document.getElementById('questionVisualSubtitle');
        const qArt = document.getElementById('questionVisualArtwork');
        const qCap = document.getElementById('questionVisualCaption');
        const accent = ProblemVisuals.zoneAccent(qChId, s.mode);
        if (qBanner) {
          qBanner.style.borderColor = accent.border;
          qBanner.classList.toggle('compact-mode', !!q.svgHtml);
        }
        if (qModeBadge) {
          qModeBadge.textContent = ProblemVisuals.modeLabel(s);
          qModeBadge.style.color = accent.color;
          qModeBadge.style.background = accent.bg;
          qModeBadge.style.borderColor = accent.border;
        }
        if (qTag) {
          const stMeta = STATIONS_META.find(x => x.id === qChId);
          qTag.style.color = accent.color;
          qTag.textContent = s.mode === 'esprit'
            ? 'ATELIER ESPRIT CRITIQUE · VAISSEAU HORIZON-1'
            : `STATION ${qChId} · ${stMeta ? stMeta.title.toUpperCase() : ''}`;
        }
        if (qSub) qSub.textContent = q.skillLabel || s.title;
        if (qArt && qCap) {
          if (q.svgHtml) {
            qArt.innerHTML = '';
            qCap.innerHTML = '';
          } else {
            const vis = ProblemVisuals.pickVisual(q, qChId, s.mode, s);
            qArt.innerHTML = vis.svg;
            qCap.innerHTML = `<span>${vis.caption}</span><span class="pve-fig-code">${vis.code}</span>`;
          }
        }

        const fvPanel = document.getElementById('flippedVideoPanel');
        const fvBar = document.getElementById('flippedDrawBar');
        const qPromptEl = document.getElementById('questionPrompt');
        const ansAreaEl = document.getElementById('answerArea');
        const actionsRow = document.querySelector('.quiz-actions-row');
        if (fvPanel && fvBar) {
          if (s.flippedVideo) {
            const vid = s.flippedVideo;
            document.getElementById('flippedVideoTitle').textContent = vid.title;
            document.getElementById('flippedVideoMeta').textContent = `${vid.channel} · ⏱ ${vid.duration}`;
            document.getElementById('flippedVideoExtLink').href = vid.url;
            document.getElementById('flippedVideoObj').innerHTML = `<strong>🎯 Objectif :</strong> ${vid.objectif}`;
            const wrap = document.getElementById('flippedIframeWrap');
            if (wrap.getAttribute('data-vid') !== vid.youtubeId) {
              wrap.setAttribute('data-vid', vid.youtubeId);
              wrap.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${vid.youtubeId}?rel=0" title="${vid.title.replace(/"/g, '&quot;')}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
            }
            if (s.flippedPhase === 'watch') {
              fvPanel.style.display = 'block';
              fvBar.style.display = 'none';
              if (qPromptEl) qPromptEl.style.display = 'none';
              if (ansAreaEl) ansAreaEl.style.display = 'none';
              if (actionsRow) actionsRow.style.display = 'none';
              document.getElementById('questionSvgBox').style.display = 'none';
              document.getElementById('dossierBanner').style.display = 'none';
              document.getElementById('discoveryDocPanel').style.display = 'none';
              document.getElementById('hintBox').style.display = 'none';
              document.getElementById('logbookFeedback').style.display = 'none';
              return;
            } else {
              fvPanel.style.display = 'none';
              fvBar.style.display = 'flex';
              document.getElementById('flippedDrawBadge').textContent = `🎲 ${s.drawCode}`;
              if (qPromptEl) qPromptEl.style.display = 'block';
              if (ansAreaEl) ansAreaEl.style.display = 'block';
              if (actionsRow) actionsRow.style.display = 'flex';
            }
          } else {
            fvPanel.style.display = 'none';
            fvBar.style.display = 'none';
            const wrap = document.getElementById('flippedIframeWrap');
            if (wrap && wrap.innerHTML) { wrap.innerHTML = ''; wrap.removeAttribute('data-vid'); }
            if (qPromptEl) qPromptEl.style.display = 'block';
            if (ansAreaEl) ansAreaEl.style.display = 'block';
            if (actionsRow) actionsRow.style.display = 'flex';
          }
        }

        const discPanel = document.getElementById('discoveryDocPanel');
        if (discPanel) {
          if (s.discoveryDoc) {
            discPanel.style.display = 'block';
            document.getElementById('discoveryDocBadge').textContent = `📄 ${s.discoveryDoc.badge}`;
            document.getElementById('discoveryDocBody').innerHTML = `
              <div style="font-weight:800; color:#7DD3FC; margin-bottom:8px;">❓ Problématique : ${s.discoveryDoc.problematique}</div>
              <div>${s.discoveryDoc.content}</div>`;
            document.getElementById('discoveryDocBody').style.display = 'block';
            document.getElementById('discoveryDocToggleTxt').textContent = 'Replier ▲';
          } else {
            discPanel.style.display = 'none';
          }
        }

        const dBox = document.getElementById('dossierBanner');
        let finalMissionPanel = '';
        if (s.actType === 'final' && CHAPTERS_DATA[qChId]) {
          const chObj = CHAPTERS_DATA[qChId];
          const keyPoints = (chObj.notions || []).map(n => `<li><strong>N${n.num} · ${n.title} :</strong> ${n.retenir}</li>`).join('');
          finalMissionPanel = `<details class="mission-dossier-panel">
            <summary>📁 Dossier Mission Ch.${qChId} — Rappels &amp; notions clés (cliquer pour consulter)</summary>
            <div class="mission-dossier-body">
              <div style="font-weight:700;margin-bottom:6px;">🎯 ${chObj.missionTitle}</div>
              <ul style="margin:0 0 8px 18px;padding:0;line-height:1.45;">${keyPoints}</ul>
              <button type="button" class="btn-outline" style="padding:4px 10px;font-size:0.78rem;" onclick="window.App && window.App.openMethodModal()">📖 Ouvrir la Fiche Cours complète</button>
            </div>
          </details>`;
        }
        if (q.dossier || finalMissionPanel) {
          dBox.innerHTML = finalMissionPanel + (q.dossier ? `<div style="margin-top:${finalMissionPanel ? '8px' : '0'};">${q.dossier}</div>` : '');
          dBox.style.display = 'block';
        } else { dBox.style.display = 'none'; }

        document.getElementById('questionPrompt').innerHTML = q.prompt;

        const svgBox = document.getElementById('questionSvgBox');
        if (q.svgHtml) { svgBox.innerHTML = q.svgHtml; svgBox.style.display = 'block'; }
        else { svgBox.style.display = 'none'; }

        // Zone réponse
        const area = document.getElementById('answerArea');
        if (q.type === 'mcq') {
          const indexed = q.choices.map((txt, idx) => ({ txt, origIdx: idx }));
          q._shuffled = SciFmt.shuffle(indexed);
          area.innerHTML = `<div class="mcq-grid">${q._shuffled.map((c, i) =>
            `<button type="button" class="mcq-btn" data-mcq-idx="${i}">${String.fromCharCode(65 + i)}. ${c.txt}</button>`
          ).join('')}</div>`;
        } else if (q.type === 'justify') {
          const minG = q.minGroups || 2;
          area.innerHTML = `<div class="justify-wrap">
            <textarea id="justifyAnswerInput" class="justify-input" rows="3" placeholder="Rédigez votre justification scientifique en 1 à 2 phrases précises..."></textarea>
            <div class="justify-meta">✍️ Réponse courte attendue (${minG} notion(s) scientifique(s) clé(s) vérifiée(s) automatiquement).</div>
          </div>`;
          setTimeout(() => { const inp = document.getElementById('justifyAnswerInput'); if (inp) inp.focus(); }, 50);
        } else {
          area.innerHTML = `<div class="num-input-wrap">
            <input type="text" id="numAnswerInput" class="num-input" placeholder="Votre réponse..." autocomplete="off" inputmode="decimal" />
            ${q.unit ? `<span class="unit-tag">${q.unit}</span>` : ''}
          </div>`;
          setTimeout(() => { const inp = document.getElementById('numAnswerInput'); if (inp) inp.focus(); }, 50);
        }

        // Boutons & indices
        const btnMain = document.getElementById('btnPrimaryAction');
        btnMain.textContent = 'Valider ma réponse ✓';
        btnMain.disabled = false;

        const hasHints = Array.isArray(q.hints) && q.hints.length > 0 && s.modNum !== 1 && s.mode !== 'sprint';
        const hintBtn = document.getElementById('btnShowHint');
        hintBtn.style.display = hasHints ? 'inline-block' : 'none';
        hintBtn.disabled = false;
        hintBtn.textContent = `💡 Indice (1/${q.hints ? q.hints.length : 0})`;

        const autoBadge = document.getElementById('autonomyPreviewBadge');
        if (s.modNum === 2 || s.modNum === 4) {
          autoBadge.style.display = 'inline-block';
          autoBadge.textContent = '★★★ (3/3)';
        } else {
          autoBadge.style.display = 'none';
        }

        document.getElementById('hintBox').style.display = 'none';
        document.getElementById('hintBox').innerHTML = '';
        document.getElementById('logbookFeedback').style.display = 'none';
      },

      revealHint() {
        const s = this.session;
        const q = s.questions[s.index];
        if (!q.hints || s.hintsUsed >= q.hints.length || s.answered) return;
        s.hintsUsed++;
        AudioFX.play('click');
        const box = document.getElementById('hintBox');
        box.style.display = 'block';
        box.innerHTML = q.hints.slice(0, s.hintsUsed).map((h, i) => `<div><strong>💡 Indice ${i + 1} :</strong> ${h}</div>`).join('');
        const btn = document.getElementById('btnShowHint');
        if (s.hintsUsed >= q.hints.length) {
          btn.disabled = true; btn.textContent = '💡 Tous les indices affichés';
        } else {
          btn.textContent = `💡 Indice (${s.hintsUsed + 1}/${q.hints.length})`;
        }
        const remStars = Math.max(1, 3 - s.hintsUsed);
        document.getElementById('autonomyPreviewBadge').textContent = `${'★'.repeat(remStars)}${'☆'.repeat(3 - remStars)} (${remStars}/3)`;
      },

      handlePrimaryAction() {
        const s = this.session;
        if (!s) return;
        if (s.answered) {
          s.index++;
          if (s.index >= s.questions.length) this.finishSession();
          else this.renderQuestion();
          return;
        }
        const q = s.questions[s.index];
        let isCorrect = false;
        let rawInput = '';

        if (q.type === 'mcq') {
          if (this._selectedMcq === null) { this.showToast('Sélectionnez une réponse avant de valider.'); return; }
          const chosen = q._shuffled[this._selectedMcq];
          isCorrect = chosen.origIdx === q.answer;
          document.querySelectorAll('.mcq-btn').forEach((b, idx) => {
            b.disabled = true;
            if (q._shuffled[idx].origIdx === q.answer) b.classList.add('correct');
            else if (idx === this._selectedMcq && !isCorrect) b.classList.add('wrong');
          });
        } else if (q.type === 'justify') {
          const inp = document.getElementById('justifyAnswerInput');
          rawInput = inp ? inp.value.trim() : '';
          if (rawInput.length < 15 || rawInput.split(/\s+/).filter(Boolean).length < 4) { this.showToast('Rédigez une phrase complète (au moins 4 mots) avec le vocabulaire scientifique.'); return; }
          if (inp) inp.disabled = true;
          const norm = rawInput.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
          const groups = q.keywordGroups || [];
          let hitCount = 0;
          const chips = groups.map(grp => {
            const label = grp.label || grp[0];
            const terms = Array.isArray(grp) ? grp : (grp.terms || []);
            const ok = terms.some(t => norm.includes(t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()));
            if (ok) hitCount++;
            return `<span class="kw-chip ${ok ? 'hit' : 'miss'}">${ok ? '✓' : '•'} ${label}</span>`;
          });
          const minG = q.minGroups || Math.min(2, groups.length || 1);
          isCorrect = hitCount >= minG;
          q._justifyChips = chips.join('');
        } else {
          const inp = document.getElementById('numAnswerInput');
          rawInput = inp ? inp.value.trim() : '';
          if (!rawInput) { this.showToast('Saisissez une valeur numérique avant de valider.'); return; }
          if (inp) inp.disabled = true;
          isCorrect = SciFmt.matchNum(rawInput, q.answer);
        }

        s.answered = true;
        const u = this.getUser();
        if (!u.failedSkills) u.failedSkills = {};

        let diagMsg = null;
        if (!isCorrect && typeof q.diagnose === 'function') diagMsg = q.diagnose(rawInput);
        if (!isCorrect && !diagMsg && q.type === 'number' && typeof SciFmt.autoDiagnoseNum === 'function') {
          diagMsg = SciFmt.autoDiagnoseNum(rawInput, q.answer);
        }

        if (isCorrect) {
          s.score++;
          s.streak = (s.streak || 0) + 1;
          u.xp = (u.xp || 0) + 25 * Math.min(4, s.streak);
          const cb = document.getElementById('quizComboBadge');
          if (cb) {
            if (s.streak >= 2) { cb.style.display = 'inline-flex'; cb.textContent = `🔥 Série ×${s.streak} (+${25 * Math.min(4, s.streak)} XP)`; }
            else { cb.style.display = 'none'; }
          }
          if (s.streak >= 3) this.burstSparks('🌟');
          const earnedAuto = (s.modNum === 2 || s.modNum === 4) ? Math.max(1, 3 - s.hintsUsed) : 0;
          s.autonomy += earnedAuto;
          if (u.failedSkills[q.skillId]) u.failedSkills[q.skillId] = Math.max(0, u.failedSkills[q.skillId] - 1);
          AudioFX.play('ok');
        } else {
          s.streak = 0;
          const cb = document.getElementById('quizComboBadge');
          if (cb) cb.style.display = 'none';
          u.failedSkills[q.skillId] = (u.failedSkills[q.skillId] || 0) + 1;
          AudioFX.play('ko');
        }

        const fb = document.getElementById('logbookFeedback');
        fb.className = 'logbook-feedback ' + (isCorrect ? 'ok' : 'ko');
        fb.style.display = 'block';
        document.getElementById('logbookTitle').textContent = isCorrect ? '✅ Exact ! Protocole validé.' : '❌ Réponse inexacte — Analyse dans le Carnet de Labo';
        const expectedDisp = q.type === 'mcq' ? q.choices[q.answer] : (q.type === 'justify' ? (q.modelAnswer || q.displayAnswer || 'Justification scientifique') + (q._justifyChips ? `<div style="margin-top:6px;">${q._justifyChips}</div>` : '') : (q.displayAnswer || String(q.answer)));
        document.getElementById('logbookAnswerLine').innerHTML = isCorrect
          ? `Réponse confirmée : <strong>${expectedDisp}</strong>`
          : `Réponse attendue : <strong>${expectedDisp}</strong>${diagMsg ? `<div style="margin-top:6px;padding:8px 10px;background:#FEF3C7;color:#78350F;border-radius:8px;font-weight:600;">🔎 Diagnostic : ${diagMsg}</div>` : ''}`;
        document.getElementById('logbookExplanation').innerHTML = `<strong>📖 Explication :</strong> ${q.explanation}`;

        document.getElementById('btnShowHint').disabled = true;
        document.getElementById('btnPrimaryAction').textContent = (s.index + 1 >= s.questions.length) ? 'Voir mon bilan →' : 'Question suivante →';
      },

      finishSession() {
        this.stopTimer();
        const s = this.session;
        const u = this.getUser();
        const total = s.questions.length;
        const pct = Math.round((s.score / total) * 100);
        const passed = pct >= 70;

        let msg = '';
        if (s.mode === 'module') {
          if (!u.chapters[s.chId]) u.chapters[s.chId] = { modules: {} };
          const storeKey = s.modKey || String(s.modNum);
          const prev = u.chapters[s.chId].modules[storeKey] || { done: false, bestScore: 0, bestTotal: total, bestAutonomy: 0, fastBadge: false, bonusClaimed: false };
          prev.bestScore = Math.max(prev.bestScore, s.score);
          prev.bestTotal = total;
          prev.bestAutonomy = Math.max(prev.bestAutonomy || 0, s.autonomy);
          if (passed) {
            const firstTime = !prev.done;
            prev.done = true;
            if (firstTime) {
              const gain = (s.actType === 'final' || s.actType === 'lab') ? 4 : 2;
              u.credits = (u.credits || 0) + gain;
              msg += `<strong>+${gain} 🔬 Crédits Recherche</strong> gagnés ! `;
            }
          }
          if (s.drawIds) { prev.lastDrawIds = s.drawIds; prev.lastDrawCode = s.drawCode; }
          u.chapters[s.chId].modules[storeKey] = prev;
          const wrapStop = document.getElementById('flippedIframeWrap');
          if (wrapStop) { wrapStop.innerHTML = ''; wrapStop.removeAttribute('data-vid'); }
          // Bonus chapitre complet (7/7)
          const mods = u.chapters[s.chId].modules;
          if (['video','n1_dec','n1_app','n2_dec','n2_app','n3_dec','n3_app','final'].every(k => mods[k]?.done) && !u.chapters[s.chId].fullBonus) {
            u.chapters[s.chId].fullBonus = true;
            u.credits = (u.credits || 0) + 5;
            msg += `🌟 <strong>Chapitre ${s.chId} maîtrisé à 8/8 (+5 🔬 bonus) !</strong> `;
          }
          msg += passed
            ? `Excellent travail scientifique ! Activité <strong>${s.actLabel || ''}</strong> validée.${s.autonomy ? ` Autonomie : <strong>${s.autonomy} ★</strong>.` : ''}`
            : `Il faut au moins 70 % pour valider cette activité. Relisez le document ou la Fiche Cours puis réessayez !`;
        } else if (s.mode === 'sprint') {
          u.sprintBest = Math.max(u.sprintBest || 0, s.score);
          if (s.score >= 6) { u.credits = (u.credits || 0) + 2; msg += '+2 🔬 Crédits Recherche ! '; }
          msg += `Record personnel Sprint Chrono : <strong>${u.sprintBest}/10</strong>.`;
        } else if (s.mode === 'esprit') {
          if (passed) { u.credits = (u.credits || 0) + 2; u.xp = (u.xp || 0) + 100; msg = '🧠 <strong>Esprit Critique affûté !</strong> +2 🔬 Crédits Recherche & +100 XP.'; }
          else { msg = 'Relisez les explications sur les biais cognitifs et la corrélation puis réessayez !'; }
        } else if (s.mode === 'remediation') {
          u.remediationDone = (u.remediationDone || 0) + 1;
          u.credits = (u.credits || 0) + 2;
          msg = `Séance de remédiation terminée ! Vos erreurs corrigées ont été retirées de la file (+2 🔬).`;
        }

        this.evaluateTrophies(u);
        this.saveState();
        SheetsSync.pushEvent(u, s, s.score, total, pct, passed);
        this.updateTopbar();
        AudioFX.play(passed ? 'win' : 'ko');
        if (passed) this.burstSparks('🚀');

        document.getElementById('summaryEmoji').textContent = passed ? '🏆' : '🔬';
        document.getElementById('summaryHeading').textContent = passed ? 'Protocole validé !' : 'À consolider';
        document.getElementById('summaryScoreCircle').className = 'score-circle' + (passed ? '' : ' fail');
        document.getElementById('summaryScoreText').textContent = `${s.score}/${total}`;
        document.getElementById('summaryPercentText').textContent = `${pct} %`;
        document.getElementById('summaryMessage').innerHTML = msg;
        document.getElementById('btnBackToStation').textContent = s.mode === 'module' ? 'Retour à la station →' : 'Retour à la carte →';
        const retBox = document.getElementById('summaryRetenirBox');
        if (retBox) {
          if (s.retenirText) {
            document.getElementById('summaryRetenirText').innerHTML = s.retenirText;
            retBox.style.display = 'block';
          } else {
            retBox.style.display = 'none';
          }
        }
        this.showView('viewSummary');
      },
};
