// Core Game Loop for "أوراقك من فضلك!" (Papers, Please Commercial Law Edition)

(function () {
  const $ = (id) => document.getElementById(id);

  // State
  let currentDayIdx = 0;
  let currentCaseIdx = -1;
  let dayCorrect = 0;
  let dayWrong = 0;
  let totalMoney = 0;
  let dayMistakes = [];
  let state = 'title'; // 'title' | 'briefing' | 'waiting' | 'inspecting' | 'stamped' | 'summary'
  let walkPhase = 0;

  // Ambient extra background citizens behind the day's real cases so the queue always looks LONG!
  const EXTRA_CROWD = [
    { skin: '#E5B88B', skinDark: '#C69364', hairColor: '#222', hairStyle: 'short', headwear: 'none', outfit: 'suit', outfitColor: '#3A4A5A', outfitAccent: '#8F2227' },
    { skin: '#D4A176', skinDark: '#B37E52', hairColor: '#555', hairStyle: 'bald', headwear: 'shemagh', outfit: 'bisht', outfitColor: '#4A3B2C', outfitAccent: '#9E2A2B' },
    { skin: '#F0CCA9', skinDark: '#D2AA85', hairColor: '#2A1F1B', hairStyle: 'short', headwear: 'hijab', outfit: 'coat', outfitColor: '#2D4D4A', outfitAccent: '#5B2333' },
    { skin: '#CE9B70', skinDark: '#AA774D', hairColor: '#1A1816', hairStyle: 'curly', headwear: 'cap', outfit: 'shirt', outfitColor: '#524438', outfitAccent: '#C7A26B' },
    { skin: '#E9C29B', skinDark: '#C99F76', hairColor: '#777', hairStyle: 'parted', headwear: 'sidara', outfit: 'suit', outfitColor: '#2B2F33', outfitAccent: '#D4A537' },
    { skin: '#DCB088', skinDark: '#BC8D64', hairColor: '#2B221C', hairStyle: 'short', headwear: 'none', outfit: 'shirt', outfitColor: '#4D3647', outfitAccent: '#E2D4B7' },
    { skin: '#D19F74', skinDark: '#AE7C52', hairColor: '#1F1B18', hairStyle: 'curly', headwear: 'shemagh', outfit: 'bisht', outfitColor: '#362D24', outfitAccent: '#1A1C1B' },
    { skin: '#F2D0B1', skinDark: '#D4AE8D', hairColor: '#33241B', hairStyle: 'short', headwear: 'hijab', outfit: 'coat', outfitColor: '#2E3B55', outfitAccent: '#B87D14' },
    { skin: '#DCAC82', skinDark: '#B9885F', hairColor: '#231E1A', hairStyle: 'short', headwear: 'none', outfit: 'suit', outfitColor: '#3E4A3D', outfitAccent: '#9E2A2B' },
    { skin: '#E2B68D', skinDark: '#C19268', hairColor: '#888', hairStyle: 'bald', headwear: 'none', outfit: 'coat', outfitColor: '#4B3E34', outfitAccent: '#D9CBB0' },
  ];

  function getDay() {
    return window.GAME_DAYS[currentDayIdx];
  }

  function getCurrentCase() {
    const d = getDay();
    if (currentCaseIdx < 0 || currentCaseIdx >= d.cases.length) return null;
    return d.cases[currentCaseIdx];
  }

  function getQueueAppearances() {
    const d = getDay();
    const start = state === 'waiting' ? Math.max(0, currentCaseIdx + 1) : Math.max(0, currentCaseIdx + 1);
    const remainingCases = d.cases.slice(start).map((c) => c.appearance);
    // Append extra crowd people so the queue always looks long and lively!
    return remainingCases.concat(EXTRA_CROWD);
  }

  function updateHUD() {
    const d = getDay();
    const remaining = Math.max(0, d.cases.length - (state === 'waiting' ? currentCaseIdx + 1 : currentCaseIdx));
    $('hudDay').textContent = `اليوم ${d.day} من ${window.GAME_DAYS.length}`;
    $('hudQueueCount').textContent = `المتبقون اليوم: ${remaining} مراجعين`;
    $('hudMoney').textContent = `الراتب: ${totalMoney.toLocaleString('ar-IQ')} د.ع`;
    $('hudStrikes').textContent = `الإنذارات: ${dayWrong} / ٣`;
  }

  function renderQueueLoop() {
    walkPhase += 0.09;
    if (state === 'title') {
      const titleApps = window.GAME_DAYS[0].cases.map((c) => c.appearance).concat(EXTRA_CROWD);
      window.PixelSprites.drawQueue($('titleQueuePreview'), titleApps, walkPhase);
    } else {
      window.PixelSprites.drawQueue($('queueCanvas'), getQueueAppearances(), walkPhase);
    }
    requestAnimationFrame(renderQueueLoop);
  }

  function showBriefing(dayIdx) {
    currentDayIdx = dayIdx;
    currentCaseIdx = -1;
    dayCorrect = 0;
    dayWrong = 0;
    dayMistakes = [];
    state = 'briefing';

    const d = getDay();
    $('titleScreen').classList.add('hidden');
    $('summaryScreen').classList.add('hidden');
    $('briefingScreen').classList.remove('hidden');

    $('briefDayBadge').textContent = `اليوم ${d.day} من ${window.GAME_DAYS.length}`;
    $('briefTitle').textContent = d.title;
    $('briefSubtitle').textContent = d.subtitle;
    $('briefRulesList').innerHTML = d.rules.map((r) => `<li>${r}</li>`).join('');
  }

  function startDayShift() {
    $('briefingScreen').classList.add('hidden');
    state = 'waiting';
    resetBoothToWaiting();
    updateHUD();
  }

  function resetBoothToWaiting() {
    $('boothShutter').classList.remove('open');
    $('speechBubble').classList.add('hidden');
    $('applicantIdCard').classList.add('hidden');
    $('paperDoc').classList.add('hidden');
    $('decisionBanner').classList.add('hidden');
    $('deskEmptyHint').classList.remove('hidden');
    $('btnStampApprove').disabled = true;
    $('btnStampReject').disabled = true;
    $('btnCallNext').disabled = false;
    $('applicantRoleTag').textContent = 'في انتظار المراجع...';
    $('applicantNumTag').textContent = `#${currentCaseIdx + 1}`;
    window.PixelSprites.drawPortrait($('portraitCanvas'), null);
  }

  function callNextApplicant() {
    const d = getDay();
    if (currentCaseIdx + 1 >= d.cases.length) {
      showSummary();
      return;
    }

    currentCaseIdx++;
    state = 'inspecting';
    const c = getCurrentCase();

    window.RetroAudio.playIntercom();
    setTimeout(() => window.RetroAudio.playPaperSlide(), 220);

    // Open shutter & draw unique pixel portrait
    $('boothShutter').classList.add('open');
    window.PixelSprites.drawPortrait($('portraitCanvas'), c.appearance, 'neutral');

    $('applicantRoleTag').textContent = c.role;
    $('applicantNumTag').textContent = `#${currentCaseIdx + 1} / ${d.cases.length}`;

    // Speech bubble
    $('speechName').textContent = c.name + ':';
    $('speechText').textContent = `«${c.speech}»`;
    $('speechBubble').classList.remove('hidden');
    window.RetroAudio.playVoiceBlip();

    // ID Card
    $('idName').textContent = c.name;
    $('idAge').textContent = c.age;
    $('idNat').textContent = c.nationality;
    $('idPermit').textContent = c.permit;
    $('applicantIdCard').classList.remove('hidden');

    // Populate Commercial Paper on Desk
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
    $('btnCallNext').disabled = true;

    updateHUD();
  }

  function applyStamp(isApprove) {
    if (state !== 'inspecting') return;
    state = 'stamped';

    const c = getCurrentCase();
    window.RetroAudio.playStamp(isApprove);

    // Show physical stamp impression on document
    const imp = $('stampImpression');
    imp.textContent = isApprove ? 'موافق ✓' : 'مرفوض ✖';
    imp.className = `stamp-impression ${isApprove ? 'approved' : 'rejected'}`;

    $('btnStampApprove').disabled = true;
    $('btnStampReject').disabled = true;

    // Applicant reaction & expression
    window.PixelSprites.drawPortrait($('portraitCanvas'), c.appearance, isApprove ? 'happy' : 'angry');
    $('speechText').textContent = `«${isApprove ? c.replyApprove : c.replyReject}»`;

    const isCorrect = isApprove === c.valid;
    const banner = $('decisionBanner');

    if (isCorrect) {
      dayCorrect++;
      totalMoney += 25000;
      setTimeout(() => window.RetroAudio.playCorrect(), 180);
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

      // Print Citation Slip on Booth Printer
      $('citHead').textContent = `إنذار تفتيش #${dayWrong} — مخالفة في التدقيق`;
      $('citBody').textContent = c.legalReason;
      $('citationSlip').classList.remove('hidden');
    }

    const d = getDay();
    $('btnHandBack').textContent =
      currentCaseIdx + 1 >= d.cases.length
        ? 'إنهاء دوام اليوم وعرض التقرير ▶'
        : 'إرجاع الورقة واستدعاء التالي ▶';

    updateHUD();
  }

  function showSummary() {
    state = 'summary';
    const d = getDay();
    $('sumDayBadge').textContent = `تقرير نهاية اليوم ${d.day}`;
    $('sumTitle').textContent =
      dayWrong === 0 ? 'أداء مثالي! موظف قانوني متميز 🏆' : dayWrong <= 1 ? 'أداء جيد جداً! 👍' : 'تحتاج لمراجعة دليل القانون 📘';
    $('sumProcessed').textContent = `${d.cases.length} مراجعين`;
    $('sumCorrect').textContent = `${dayCorrect}`;
    $('sumWrong').textContent = `${dayWrong}`;
    $('sumSalary').textContent = `${totalMoney.toLocaleString('ar-IQ')} د.ع`;

    if (dayMistakes.length > 0) {
      $('sumMistakesList').innerHTML = dayMistakes.map((m) => `<li>${m}</li>`).join('');
      $('sumMistakesBox').classList.remove('hidden');
    } else {
      $('sumMistakesBox').classList.add('hidden');
    }

    const hasNext = currentDayIdx + 1 < window.GAME_DAYS.length;
    $('btnNextDay').textContent = hasNext ? `الانتقال إلى اليوم ${currentDayIdx + 2} ▶` : 'إعادة اللعبة من اليوم ١ ↺';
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
    showBriefing(0);
  });
  $('btnStartDay').addEventListener('click', startDayShift);
  $('btnCallNext').addEventListener('click', callNextApplicant);
  $('btnStampApprove').addEventListener('click', () => applyStamp(true));
  $('btnStampReject').addEventListener('click', () => applyStamp(false));
  $('btnHandBack').addEventListener('click', () => {
    const d = getDay();
    if (currentCaseIdx + 1 >= d.cases.length) {
      showSummary();
    } else {
      callNextApplicant();
    }
  });
  $('btnNextDay').addEventListener('click', () => {
    if (currentDayIdx + 1 < window.GAME_DAYS.length) {
      showBriefing(currentDayIdx + 1);
    } else {
      totalMoney = 0;
      showBriefing(0);
    }
  });
  $('btnReplayDay').addEventListener('click', () => showBriefing(currentDayIdx));
  $('btnOpenRulebook').addEventListener('click', () => $('rulebookModal').classList.remove('hidden'));
  $('btnCloseRulebook').addEventListener('click', () => $('rulebookModal').classList.add('hidden'));
  $('btnToggleSound').addEventListener('click', toggleSoundUI);
  $('btnToggleSoundTitle').addEventListener('click', toggleSoundUI);

  // Keyboard shortcuts (1 = Approve, 2 = Reject, Space/Enter = Next)
  window.addEventListener('keydown', (e) => {
    if (!$('rulebookModal').classList.contains('hidden')) {
      if (e.key === 'Escape') $('rulebookModal').classList.add('hidden');
      return;
    }
    if (state === 'inspecting') {
      if (e.key === '1') applyStamp(true);
      if (e.key === '2') applyStamp(false);
    } else if (state === 'waiting' && (e.key === ' ' || e.key === 'Enter')) {
      e.preventDefault();
      callNextApplicant();
    } else if (state === 'stamped' && (e.key === ' ' || e.key === 'Enter')) {
      e.preventDefault();
      $('btnHandBack').click();
    }
  });

  // Start animated queue loop immediately
  renderQueueLoop();
})();
