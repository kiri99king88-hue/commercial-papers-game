// Core Game Loop: Randomized Runs, Angry Citizens, UV Forgery Detection, Police Arrest, Bribes & Honor

(function () {
  const $ = (id) => document.getElementById(id);

  let currentDayIdx = 0;
  let currentDayData = null;
  let currentCaseIdx = -1;
  let dayCorrect = 0;
  let dayWrong = 0;
  let dayArrested = 0;
  let totalMoney = 0;
  let honor = 100;
  let dayMistakes = [];
  let state = 'title'; // 'title' | 'briefing' | 'waiting' | 'inspecting' | 'decided' | 'summary'
  let uvOn = false;
  let bribeShownForCurrent = false;
  let walkPhase = 0;

  const EXTRA_CROWD = [
    { skin: '#E5B88B', skinDark: '#C69364', hairColor: '#222', hairStyle: 'short', headwear: 'none', outfit: 'suit', outfitColor: '#3A4A5A', outfitAccent: '#8F2227' },
    { skin: '#D4A176', skinDark: '#B37E52', hairColor: '#555', hairStyle: 'bald', headwear: 'shemagh', outfit: 'bisht', outfitColor: '#4A3B2C', outfitAccent: '#9E2A2B' },
    { skin: '#F0CCA9', skinDark: '#D2AA85', hairColor: '#2A1F1B', hairStyle: 'short', headwear: 'hijab', outfit: 'coat', outfitColor: '#2D4D4A', outfitAccent: '#5B2333' },
    { skin: '#CE9B70', skinDark: '#AA774D', hairColor: '#1A1816', hairStyle: 'curly', headwear: 'cap', outfit: 'shirt', outfitColor: '#524438', outfitAccent: '#C7A26B' },
    { skin: '#E9C29B', skinDark: '#C99F76', hairColor: '#777', hairStyle: 'parted', headwear: 'sidara', outfit: 'suit', outfitColor: '#2B2F33', outfitAccent: '#D4A537' },
    { skin: '#DCB088', skinDark: '#BC8D64', hairColor: '#2B221C', hairStyle: 'short', headwear: 'none', outfit: 'shirt', outfitColor: '#4D3647', outfitAccent: '#E2D4B7' },
    { skin: '#D19F74', skinDark: '#AE7C52', hairColor: '#1F1B18', hairStyle: 'curly', headwear: 'shemagh', outfit: 'bisht', outfitColor: '#362D24', outfitAccent: '#1A1C1B' },
    { skin: '#F2D0B1', skinDark: '#D4AE8D', hairColor: '#33241B', hairStyle: 'short', headwear: 'hijab', outfit: 'coat', outfitColor: '#2E3B55', outfitAccent: '#B87D14' },
  ];

  const titlePreviewApps = window.GAME_CONFIG.getTitlePreviewApps().concat(EXTRA_CROWD);

  function getCurrentCase() {
    if (!currentDayData || currentCaseIdx < 0 || currentCaseIdx >= currentDayData.cases.length) return null;
    return currentDayData.cases[currentCaseIdx];
  }

  function getQueueAppearances() {
    if (!currentDayData) return EXTRA_CROWD;
    return currentDayData.cases.slice(Math.max(0, currentCaseIdx + 1)).map((c) => c.appearance).concat(EXTRA_CROWD);
  }

  function updateHUD() {
    if (!currentDayData) return;
    const rem = Math.max(0, currentDayData.cases.length - (state === 'waiting' ? currentCaseIdx + 1 : currentCaseIdx));
    $('hudDay').textContent = `اليوم ${currentDayData.day} / ${window.GAME_CONFIG.totalDays}`;
    $('hudQueueCount').textContent = `الطابور: ${rem}`;
    $('hudMoney').textContent = `المال: ${totalMoney.toLocaleString('ar-IQ')} د.ع`;
    const hEl = $('hudHonor');
    hEl.textContent = `⭐ الشرف: ${honor}٪`;
    hEl.classList.toggle('low', honor < 60);
    $('hudStrikes').textContent = `إنذارات: ${dayWrong}`;
  }

  function renderQueueLoop() {
    walkPhase += 0.09;
    if (state === 'title') {
      window.PixelSprites.drawQueue($('titleQueuePreview'), titlePreviewApps, walkPhase);
    } else {
      window.PixelSprites.drawQueue($('queueCanvas'), getQueueAppearances(), walkPhase);
    }
    requestAnimationFrame(renderQueueLoop);
  }

  function setUV(active) {
    uvOn = active;
    const paper = $('paperDoc');
    const uvLayer = $('uvLayer');
    const btn = $('btnToggleUV');
    const c = getCurrentCase();

    paper.classList.toggle('uv-active', uvOn);
    btn.classList.toggle('active', uvOn);
    btn.textContent = uvOn ? '🔦 الضوء الخاص (UV): شغّال' : '🔦 الضوء الخاص (UV): مطفأ';

    if (uvOn && c) {
      uvLayer.classList.remove('hidden');
      const badge = $('uvStatusBadge');
      const detail = $('uvDetailText');
      if (c.isForged) {
        badge.textContent = '⚠ تنبيه أمني: تم اكتشاف تزوير في هذه الورقة!';
        badge.className = 'uv-badge uv-forged';
        detail.textContent = c.uvClue;
        $('btnCallPolice').classList.add('alert-ready');

        // Trigger secret bribe offer if this forger offers a bribe and hasn't offered yet!
        if (c.offersBribe && !bribeShownForCurrent && state === 'inspecting') {
          bribeShownForCurrent = true;
          $('bribeText').textContent = `«${c.bribeLine}»`;
          $('btnAcceptBribe').textContent = `💰 قبول الرشوة (+${(c.bribeAmount || 150000).toLocaleString('ar-IQ')} د.ع / -٢٥٪ شرف)`;
          $('bribePanel').classList.remove('hidden');
          window.RetroAudio.playBribeOffer();
        }
      } else {
        badge.textContent = '✓ العلامة المائية الأمنية أصلية — لا يوجد تزوير';
        badge.className = 'uv-badge uv-authentic';
        detail.textContent = 'الورقة أصلية غير مزوّرة (افحص الشروط القانونية قبل الختم).';
        $('btnCallPolice').classList.remove('alert-ready');
      }
    } else {
      uvLayer.classList.add('hidden');
    }
  }

  function showBriefing(dayIdx) {
    currentDayIdx = dayIdx;
    currentDayData = window.GAME_CONFIG.buildRandomizedDay(dayIdx);
    currentCaseIdx = -1;
    dayCorrect = 0;
    dayWrong = 0;
    dayArrested = 0;
    dayMistakes = [];
    state = 'briefing';

    $('titleScreen').classList.add('hidden');
    $('summaryScreen').classList.add('hidden');
    $('briefingScreen').classList.remove('hidden');

    $('briefDayBadge').textContent = `اليوم ${currentDayData.day} من ${window.GAME_CONFIG.totalDays}`;
    $('briefTitle').textContent = currentDayData.title;
    $('briefSubtitle').textContent = currentDayData.subtitle;
    $('briefRulesList').innerHTML = currentDayData.rules.map((r) => `<li>${r}</li>`).join('');
  }

  function startDayShift() {
    $('briefingScreen').classList.add('hidden');
    state = 'waiting';
    setUV(false);
    $('boothShutter').classList.remove('open');
    $('boothFrame').classList.remove('shake-angry');
    $('speechBubble').classList.add('hidden');
    $('policeBanner').classList.add('hidden');
    $('bribePanel').classList.add('hidden');
    $('applicantIdCard').classList.add('hidden');
    $('paperDoc').classList.add('hidden');
    $('decisionBanner').classList.add('hidden');
    $('deskEmptyHint').classList.remove('hidden');
    $('btnStampApprove').disabled = true;
    $('btnStampReject').disabled = true;
    $('btnToggleUV').disabled = true;
    $('btnCallPolice').disabled = true;
    $('btnCallPolice').classList.remove('alert-ready');
    $('btnCallNext').disabled = false;
    $('applicantRoleTag').textContent = 'في انتظار المراجع...';
    $('applicantNumTag').textContent = '#٠';
    window.PixelSprites.drawPortrait($('portraitCanvas'), null);
    updateHUD();
  }

  function callNextApplicant() {
    if (!currentDayData) return;
    if (currentCaseIdx + 1 >= currentDayData.cases.length) {
      showSummary();
      return;
    }

    currentCaseIdx++;
    state = 'inspecting';
    bribeShownForCurrent = false;
    setUV(false);

    const c = getCurrentCase();
    window.RetroAudio.playIntercom();
    setTimeout(() => window.RetroAudio.playPaperSlide(), 200);

    $('boothShutter').classList.add('open');
    $('boothFrame').classList.remove('shake-angry');
    $('policeBanner').classList.add('hidden');
    $('bribePanel').classList.add('hidden');
    $('speechBubble').classList.remove('angry-bubble');

    window.PixelSprites.drawPortrait($('portraitCanvas'), c.appearance, 'neutral');
    $('applicantRoleTag').textContent = c.role;
    $('applicantNumTag').textContent = `#${currentCaseIdx + 1} / ${currentDayData.cases.length}`;

    $('speechName').textContent = c.name + ':';
    $('speechText').textContent = `«${c.speech}»`;
    $('speechBubble').classList.remove('hidden');
    window.RetroAudio.playVoiceBlip();

    $('idName').textContent = c.name;
    $('idAge').textContent = c.age;
    $('idNat').textContent = c.nationality;
    $('idPermit').textContent = c.permit;
    $('applicantIdCard').classList.remove('hidden');

    const doc = c.doc;
    $('docTypeBadge').textContent = doc.type;
    $('docPlaceDate').textContent = doc.placeDate;
    $('docAmtWords').textContent = doc.amtWords;
    $('docAmtNum').textContent = doc.amtNum;
    $('docDrawee').textContent = doc.drawee;
    $('docBodyText').textContent = doc.body;
    $('docBeneficiary').textContent = doc.beneficiary;
    $('docMaturity').textContent = doc.maturity;
    $('docPayPlace').textContent = doc.payPlace;
    $('docExtra').textContent = doc.extra;
    $('docSigLabel').textContent = doc.sigLabel;
    $('docSigVal').textContent = doc.sigVal;
    $('docSigMethod').textContent = doc.sigMethod;

    if (doc.endorsement) {
      $('docEndorsementText').textContent = doc.endorsement;
      $('docEndorsementBox').classList.remove('hidden');
    } else {
      $('docEndorsementBox').classList.add('hidden');
    }

    $('stampImpression').className = 'stamp-impression hidden';
    $('decisionBanner').classList.add('hidden');
    $('citationSlip').classList.add('hidden');
    $('deskEmptyHint').classList.add('hidden');
    $('paperDoc').classList.remove('hidden');

    $('btnStampApprove').disabled = false;
    $('btnStampReject').disabled = false;
    $('btnToggleUV').disabled = false;
    $('btnCallPolice').disabled = false;
    $('btnCallPolice').classList.remove('alert-ready');
    $('btnCallNext').disabled = true;

    updateHUD();
  }

  function finishDecisionUI() {
    $('btnStampApprove').disabled = true;
    $('btnStampReject').disabled = true;
    $('btnToggleUV').disabled = true;
    $('btnCallPolice').disabled = true;
    $('btnCallPolice').classList.remove('alert-ready');
    $('bribePanel').classList.add('hidden');
    $('btnCallNext').disabled = false;

    const hasMore = currentCaseIdx + 1 < currentDayData.cases.length;
    $('btnHandBack').textContent = hasMore ? 'استدعاء المراجع التالي ▶' : 'إنهاء دوام اليوم وعرض التقرير ▶';
    updateHUD();
  }

  function applyStamp(isApprove) {
    if (state !== 'inspecting') return;
    state = 'decided';
    setUV(false);

    const c = getCurrentCase();
    window.RetroAudio.playStamp(isApprove);

    const imp = $('stampImpression');
    imp.textContent = isApprove ? 'موافق ✓' : 'مرفوض ✖';
    imp.className = `stamp-impression ${isApprove ? 'approved' : 'rejected'}`;

    // Applicant reaction — furious anger when rejected if hotHeaded!
    if (isApprove) {
      window.PixelSprites.drawPortrait($('portraitCanvas'), c.appearance, 'happy');
      $('speechText').textContent = `«${c.replyApprove}»`;
    } else {
      const mood = c.hotHeaded ? 'furious' : 'angry';
      window.PixelSprites.drawPortrait($('portraitCanvas'), c.appearance, mood);
      $('speechText').textContent = `«${c.replyReject}»`;
      if (c.hotHeaded) {
        $('speechBubble').classList.add('angry-bubble');
        $('boothFrame').classList.add('shake-angry');
        setTimeout(() => window.RetroAudio.playAngry(), 130);
      }
    }

    const banner = $('decisionBanner');

    // Note: If paper is FORGED, approving is a serious error; rejecting catches it partly, but police arrest is the full proper action!
    if (c.isForged) {
      if (isApprove) {
        dayWrong++;
        totalMoney = Math.max(0, totalMoney - 20000);
        honor = Math.max(0, honor - 10);
        dayMistakes.push(`${c.name}: وافقتَ على ورقة مزوّرة! كان يجب فحصها بالضوء الخاص (UV) واستدعاء الشرطة.`);
        setTimeout(() => window.RetroAudio.playCitation(), 180);
        banner.className = 'decision-banner err';
        $('decisionBannerTitle').textContent = '✖ خطأ جسيم — وافقتَ على ورقة مزوّرة! (-٢٠,٠٠٠ د.ع)';
        $('decisionBannerReason').textContent = c.legalReason;
        $('citHead').textContent = `إنذار تفتيش #${dayWrong} — تمرير ورقة مزوّرة!`;
        $('citBody').textContent = c.legalReason;
        $('citationSlip').classList.remove('hidden');
      } else {
        // Rejected a forged paper without calling police
        dayCorrect++;
        totalMoney += 15000;
        banner.className = 'decision-banner warn';
        $('decisionBannerTitle').textContent = '✔ رفضت الورقة المزوّرة (+١٥,٠٠٠ د.ع) — لكنه هرب!';
        $('decisionBannerReason').textContent = `الأفضل عند كشف التزوير بالضوء الخاص (UV) أن تضغط «🚔 الشرطة» لحجز المزوّر ونيل مكافأة مضاعفة! (${c.uvClue})`;
      }
    } else if (isApprove === c.valid) {
      dayCorrect++;
      totalMoney += 25000;
      setTimeout(() => window.RetroAudio.playCorrect(), 220);
      banner.className = 'decision-banner ok';
      $('decisionBannerTitle').textContent = '✔ قرار قانوني صحيح! (+٢٥,٠٠٠ د.ع مكافأة)';
      $('decisionBannerReason').textContent = c.legalReason;
    } else {
      dayWrong++;
      totalMoney = Math.max(0, totalMoney - 10000);
      dayMistakes.push(`${c.name}: ${c.legalReason}`);
      setTimeout(() => window.RetroAudio.playCitation(), 180);
      banner.className = 'decision-banner err';
      $('decisionBannerTitle').textContent = '✖ قرار خاطئ — صدر إنذار تفتيش! (-١٠,٠٠٠ د.ع)';
      $('decisionBannerReason').textContent = c.legalReason;
      $('citHead').textContent = `إنذار تفتيش #${dayWrong} — مخالفة في التدقيق`;
      $('citBody').textContent = c.legalReason;
      $('citationSlip').classList.remove('hidden');
    }

    finishDecisionUI();
  }

  function callPolice() {
    if (state !== 'inspecting') return;
    state = 'decided';
    setUV(false);

    const c = getCurrentCase();
    window.RetroAudio.playPoliceSiren();

    const imp = $('stampImpression');
    const banner = $('decisionBanner');

    if (c.isForged) {
      dayCorrect++;
      dayArrested++;
      totalMoney += 40000;
      honor = Math.min(100, honor + 10);

      window.PixelSprites.drawPortrait($('portraitCanvas'), c.appearance, 'arrested');
      $('policeBanner').classList.remove('hidden');
      $('speechBubble').classList.add('angry-bubble');
      $('speechText').textContent = `«${c.arrestLine}»`;

      imp.textContent = 'مزوّر — قيد الحجز 🚔';
      imp.className = 'stamp-impression arrested';

      banner.className = 'decision-banner ok';
      $('decisionBannerTitle').textContent = '🚔 بطل النزاهة! تم القبض على المزوّر وحجزه (+٤٠,٠٠٠ د.ع / +١٠٪ شرف)';
      $('decisionBannerReason').textContent = c.legalReason;
    } else {
      // False arrest on an innocent person!
      dayWrong++;
      totalMoney = Math.max(0, totalMoney - 25000);
      honor = Math.max(0, honor - 15);
      dayMistakes.push(`${c.name}: استدعيت الشرطة ضد مراجع غير مزوّر! الشرطة مخصصة لحالات التزوير المكشوفة بالضوء الخاص فقط.`);

      window.PixelSprites.drawPortrait($('portraitCanvas'), c.appearance, 'furious');
      $('speechBubble').classList.add('angry-bubble');
      $('boothFrame').classList.add('shake-angry');
      $('speechText').textContent = '«ليش تستدعي الشرطة؟! ورقتي ما بيها تزوير!! هذا بلاغ كاذب!»';

      imp.textContent = 'بلاغ خاطئ ⚠';
      imp.className = 'stamp-impression rejected';

      banner.className = 'decision-banner err';
      $('decisionBannerTitle').textContent = '✖ خطأ! هذا المراجع ليس مزوّراً (-٢٥,٠٠٠ د.ع / -١٥٪ شرف)';
      $('decisionBannerReason').textContent = 'استدعِ الشرطة فقط عندما يكشف الضوء الخاص (UV) وجود تزوير حقيقي في الورقة!';

      $('citHead').textContent = `إنذار تفتيش #${dayWrong} — استدعاء شرطة خاطئ`;
      $('citBody').textContent = 'الورقة أصلية غير مزوّرة؛ كان يكفي فحص شروطها القانونية وختمها بالأخضر أو الأحمر.';
      $('citationSlip').classList.remove('hidden');
    }

    finishDecisionUI();
  }

  function acceptBribe() {
    if (state !== 'inspecting') return;
    state = 'decided';
    setUV(false);

    const c = getCurrentCase();
    const amount = c.bribeAmount || 150000;
    totalMoney += amount;
    honor = Math.max(0, honor - 25);
    dayMistakes.push(`${c.name}: قبلتَ رشوة (${amount.toLocaleString('ar-IQ')} د.ع) لتمرير ورقة مزوّرة — انخفض شرفك ٢٥٪!`);

    window.RetroAudio.playBribeAccept();
    window.PixelSprites.drawPortrait($('portraitCanvas'), c.appearance, 'happy');
    $('speechText').textContent = '«أنت تفهم بالدنيا أستاذ! تفضل المبلغ... وأشوفك على خير!»';

    const imp = $('stampImpression');
    imp.textContent = 'موافق (برشوة) 💰';
    imp.className = 'stamp-impression bribed';

    const banner = $('decisionBanner');
    banner.className = 'decision-banner warn';
    $('decisionBannerTitle').textContent = `💰 قبلتَ الرشوة (+${amount.toLocaleString('ar-IQ')} د.ع) — ولكن نقص شرفك -٢٥٪! (الشرف: ${honor}٪)`;
    $('decisionBannerReason').textContent = 'مرّرتَ ورقة مزوّرة مقابل المال! استمرار قبول الرشاوى يُفقدك شرفك الوظيفي ويعرّضك للعقوبة في التقرير النهائي.';

    finishDecisionUI();
  }

  function refuseBribe() {
    if (state !== 'inspecting') return;
    honor = Math.min(100, honor + 10);
    $('bribePanel').classList.add('hidden');
    window.PixelSprites.drawPortrait($('portraitCanvas'), getCurrentCase().appearance, 'furious');
    $('speechBubble').classList.add('angry-bubble');
    $('boothFrame').classList.add('shake-angry');
    $('speechText').textContent = '«ترفض فلوسي؟!! يا غبي راح تندم!!»';
    window.RetroAudio.playAngry();
    updateHUD();
  }

  function showSummary() {
    state = 'summary';
    $('sumDayBadge').textContent = `تقرير نهاية اليوم ${currentDayData.day}`;
    let title = 'أداء جيد جداً! 👍';
    if (honor <= 30) title = '⚠ تحذير: شرفك الوظيفي منهار بسبب الرشاوى!';
    else if (dayWrong === 0 && honor >= 90) title = 'موظف شريف ومثالي! 🏆';
    else if (dayWrong >= 2) title = 'تحتاج لمراجعة دليل القانون 📘';

    $('sumTitle').textContent = title;
    $('sumProcessed').textContent = `${currentDayData.cases.length} مراجعين`;
    $('sumCorrect').textContent = `${dayCorrect}`;
    $('sumArrested').textContent = `${dayArrested} مزوّر`;
    $('sumWrong').textContent = `${dayWrong}`;
    $('sumHonor').textContent = `${honor}٪`;
    $('sumSalary').textContent = `${totalMoney.toLocaleString('ar-IQ')} د.ع`;

    if (dayMistakes.length > 0) {
      $('sumMistakesList').innerHTML = dayMistakes.map((m) => `<li>${m}</li>`).join('');
      $('sumMistakesBox').classList.remove('hidden');
    } else {
      $('sumMistakesBox').classList.add('hidden');
    }

    const hasNext = currentDayIdx + 1 < window.GAME_CONFIG.totalDays;
    $('btnNextDay').textContent = hasNext ? `الانتقال إلى اليوم ${currentDayIdx + 2} ▶` : 'بدء جولة عشوائية جديدة من اليوم ١ ↺';
    $('summaryScreen').classList.remove('hidden');
  }

  function toggleSoundUI() {
    const on = window.RetroAudio.toggle();
    $('btnToggleSound').textContent = on ? '🔊' : '🔇';
    $('btnToggleSoundTitle').textContent = on ? 'الصوت: مفعّل 🔊' : 'الصوت: صامت 🔇';
  }

  // Event Listeners
  $('btnStartGame').addEventListener('click', () => {
    totalMoney = 0;
    honor = 100;
    showBriefing(0);
  });
  $('btnStartDay').addEventListener('click', startDayShift);
  $('btnCallNext').addEventListener('click', () => {
    if (state === 'waiting' || state === 'decided') callNextApplicant();
  });
  $('btnToggleUV').addEventListener('click', () => {
    if (state !== 'inspecting') return;
    window.RetroAudio.playUVToggle(!uvOn);
    setUV(!uvOn);
  });
  $('btnCallPolice').addEventListener('click', callPolice);
  $('btnStampApprove').addEventListener('click', () => applyStamp(true));
  $('btnStampReject').addEventListener('click', () => applyStamp(false));
  $('btnAcceptBribe').addEventListener('click', acceptBribe);
  $('btnRefuseBribe').addEventListener('click', refuseBribe);
  $('btnHandBack').addEventListener('click', callNextApplicant);
  $('btnNextDay').addEventListener('click', () => {
    if (currentDayIdx + 1 < window.GAME_CONFIG.totalDays) {
      showBriefing(currentDayIdx + 1);
    } else {
      totalMoney = 0;
      honor = 100;
      showBriefing(0);
    }
  });
  $('btnReplayDay').addEventListener('click', () => showBriefing(currentDayIdx));
  $('btnOpenRulebook').addEventListener('click', () => $('rulebookModal').classList.remove('hidden'));
  $('btnCloseRulebook').addEventListener('click', () => $('rulebookModal').classList.add('hidden'));
  $('btnToggleSound').addEventListener('click', toggleSoundUI);
  $('btnToggleSoundTitle').addEventListener('click', toggleSoundUI);

  window.addEventListener('keydown', (e) => {
    if (!$('rulebookModal').classList.contains('hidden')) {
      if (e.key === 'Escape') $('rulebookModal').classList.add('hidden');
      return;
    }
    if (state === 'inspecting') {
      if (e.key === '1') applyStamp(true);
      if (e.key === '2') applyStamp(false);
      if (e.key === '3' || e.key.toLowerCase() === 'u') $('btnToggleUV').click();
      if (e.key === '4' || e.key.toLowerCase() === 'p') callPolice();
    } else if ((state === 'waiting' || state === 'decided') && (e.key === ' ' || e.key === 'Enter')) {
      e.preventDefault();
      callNextApplicant();
    }
  });

  renderQueueLoop();
})();
