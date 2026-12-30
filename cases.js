// Randomized Iraqi Commercial Law Cases + Forgery (UV Light) + Bribes + Angry Citizens

(function () {
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const GREETINGS_NORMAL = [
    "صباح الخير أستاذ، أرجو تدقيق هذه الورقة التجارية وختمها.",
    "السلام عليكم، عندي معاملة مستعجلة تفضل افحص الورقة.",
    "مرحباً أستاذ، هذه الحوالة جاهزة أريد ختم الموافقة عليها.",
    "يعطيك العافية، تفضل هذه أوراقي القانونية للتدقيق.",
    "أهلاً أستاذ، أتمنى ما أطول عليك، دقّق الورقة من فضلك.",
  ];

  const ANGRY_OUTBURSTS = [
    "شنو ترفضها؟!! تعرف منو أنا؟! راح أشتكي عليك للمدير العام!",
    "هذا ظلم وتعنّت!! أوراقي سليمة وأنت بس تريد تعطّل شغل الناس!",
    "يا أخي ليش الرفض؟! صارلي ساعتين واقف بالطابور وتالي ترفضها؟!",
    "مستحيل!! كل يوم تطلعولنا قانون جديد؟! ما راح أطلع من الشباك!",
    "عيب عليك! تعبتني على الفاضي، والله لأقدّم شكوى بالتفتيش!",
  ];

  const CALM_REJECTS = [
    "آها... فهمت السبب القانوني، سأصحح الورقة وأعود.",
    "شكراً للتوضيح أستاذ، لم أنتبه لهذا الشرط.",
    "معك حق، سأراجع المحامي لتعديل البيان الناقص.",
  ];

  const APPROVE_REPLIES = [
    "شكراً جزيلاً أستاذ، بارك الله بجهودك!",
    "ممنون منك، خدمة سريعة وممتازة!",
    "عاشت إيدك، يومك سعيد!",
    "ألف شكر، ربي يوفقك!",
  ];

  const BRIBE_LINES = [
    "اسكت أستاذ الله يخليك! خذ ١٥٠,٠٠٠ دينار بهدوء وختملي أخضر بدون ما أحد يدري!",
    "بيني وبينك يا طيب... عندي ٢٠٠,٠٠٠ دينار نقداً هسه، بس طفّي الضوء ومرّر الورقة!",
    "لا تستدعي الشرطة! خذ ١٢٥,٠٠٠ دينار إكرامية وخلّينا نحلها وديّاً!",
  ];

  const FORGER_ARREST_LINES = [
    "لااا! وخروا عني! شلون كشفت التزوير بالضوء؟!",
    "اتركوني! هذا سوء تفاهم! ما كنت أقصد التزوير!",
    "يا ويلي! راحت عليّ... الشرطة وصلت بسرعة!",
  ];

  const BASE_DAYS = [
    {
      day: 1,
      title: "اليوم الأول: الشروط الأساسية وكشف التزوير بالضوء الخاص",
      subtitle: "دقّق الشروط الشكلية والموضوعية، ولا تنسَ تشغيل 🔦 الضوء الخاص (UV) لكشف المزوّرين!",
      rules: [
        "يجب ذكر لفظ «حوالة تجارية» أو «سفتجة» في متن الورقة، وأن يكون الأمر غير معلق على شرط، والمحل نقوداً فقط.",
        "التوقيع يكون إمضاءً كتابياً أو بصمة إبهام اليد اليسرى — الختم الشخصي وحده غير جائز.",
        "شغّل 🔦 الضوء الخاص (UV) لفحص العلامة الأمنية: إذا اكتشفت تزويراً اضغط 🚔 الشرطة (حجز المزوّر)!",
        "انتبه: بعض المراجعين يتعصبون بشدة عند الرفض، وبعض المزوّرين يعرضون عليك رشوة تنقص شرفك إذا قبلتها!",
      ],
      cases: [
        {
          id: "d1_valid",
          name: "سيروان أوميد خليل", role: "تاجر جملة — البصرة", age: "٤٢ سنة", nationality: "عراقي", permit: "كامل الأهلية",
          hotHeaded: false, isForged: false, offersBribe: false, valid: true,
          appearance: { skin: "#E5B88B", skinDark: "#C69364", hairColor: "#24201C", hairStyle: "parted", headwear: "none", outfit: "suit", outfitColor: "#2C3E50", outfitAccent: "#9E2A2B", facialHair: "mustache", glasses: "rect" },
          doc: { type: "حوالة تجارية (سفتجة)", placeDate: "البصرة في ٣-١-٢٠٢٠", amtWords: "مائة ألف دينار عراقي", amtNum: "١٠٠,٠٠٠ د.ع", drawee: "السيد أحمد محمد علي — البصرة / الجزائر", body: "ادفعوا بموجب هذه الحوالة التجارية مبلغاً قدره مائة ألف دينار عراقي لا غير إلى السيد عبدالله محمد محمود.", beneficiary: "السيد عبدالله محمد محمود", maturity: "١٥-٧-٢٠٢١", payPlace: "البصرة", extra: "لا يوجد", sigLabel: "توقيع الساحب:", sigVal: "سيروان أوميد خليل", sigMethod: "إمضاء كتابي باليد ✓" },
          legalReason: "الحوالة أصلية ومستوفية لجميع الشروط الموضوعية والشكلية وفق المادة (٤٠).",
        },
        {
          id: "d1_cond",
          name: "مرتضى عبدالكريم", role: "صاحب مكتب مقاولات", age: "٣٦ سنة", nationality: "عراقي", permit: "كامل الأهلية",
          hotHeaded: true, isForged: false, offersBribe: false, valid: false,
          appearance: { skin: "#D9A679", skinDark: "#B88459", hairColor: "#1E1B18", hairStyle: "curly", headwear: "none", outfit: "shirt", outfitColor: "#5C4033", outfitAccent: "#E2D4B7", facialHair: "beard", glasses: "none" },
          doc: { type: "حوالة تجارية", placeDate: "بغداد في ١٠-٣-٢٠٢٤", amtWords: "مليون دينار عراقي", amtNum: "١,٠٠٠,٠٠٠ د.ع", drawee: "السيد قاسم حميد — بغداد / الكرادة", body: "ادفعوا بموجب هذه الحوالة التجارية مبلغاً قدره مليون دينار عراقي إلى السيد حيدر علي إذا قُبلتُ في كلية القانون.", beneficiary: "السيد حيدر علي", maturity: "١-٩-٢٠٢٤", payPlace: "بغداد", extra: "معلقة على شرط القبول في الكلية", sigLabel: "توقيع الساحب:", sigVal: "مرتضى عبدالكريم", sigMethod: "إمضاء كتابي باليد" },
          legalReason: "مخالفة البيان الثاني (م ٤٠): الأمر بالأداء يجب أن يكون مطلقاً غير معلق على أي شرط.",
        },
        {
          id: "d1_wheat",
          name: "الحاج جبار الشمري", role: "تاجر حبوب — بابل", age: "٥٩ سنة", nationality: "عراقي", permit: "كامل الأهلية",
          hotHeaded: true, isForged: false, offersBribe: false, valid: false,
          appearance: { skin: "#CFA075", skinDark: "#AA7B53", hairColor: "#D4D2CD", hairStyle: "short", headwear: "shemagh", outfit: "bisht", outfitColor: "#3D3124", outfitAccent: "#A62639", facialHair: "beard", glasses: "round" },
          doc: { type: "حوالة تجارية", placeDate: "بابل في ٤-٤-٢٠٢٤", amtWords: "٢٠ طن حنطة أسترالية", amtNum: "٢٠ طن", drawee: "شركة الرافدين للمطاحن — بابل", body: "ادفعوا بموجب هذه الحوالة التجارية ٢٠ طن من الحنطة الأسترالية إلى السيد سلمان كاظم.", beneficiary: "السيد سلمان كاظم", maturity: "١٠-١٠-٢٠٢٤", payPlace: "بابل", extra: "لا يوجد", sigLabel: "توقيع الساحب:", sigVal: "الحاج جبار الشمري", sigMethod: "بصمة إبهام اليد اليسرى ✓" },
          legalReason: "مخالفة شرط المحل (م ٣٩ و ٤٠): محل الورقة التجارية يجب أن يكون مبلغاً من النقود حصراً وليس بضاعة.",
        },
        {
          id: "d1_forger1",
          name: "نزار هادي (مشتبه به)", role: "وسيط تجاري — بغداد", age: "٣٩ سنة", nationality: "عراقي", permit: "كامل الأهلية",
          hotHeaded: true, isForged: true, offersBribe: true, bribeAmount: 150000, valid: false,
          uvClue: "⚠ أثر كشط كيميائي! المبلغ الأصلي كان ١٠٠,٠٠٠ وتم تزويره إلى ٩,٠٠٠,٠٠٠ دينار!",
          appearance: { skin: "#D8A980", skinDark: "#B5865E", hairColor: "#1B1917", hairStyle: "parted", headwear: "none", outfit: "coat", outfitColor: "#3B2F2F", outfitAccent: "#7F1D1D", facialHair: "goatee", glasses: "rect" },
          doc: { type: "حوالة تجارية (سفتجة)", placeDate: "بغداد في ١٨-٥-٢٠٢٤", amtWords: "تسعة ملايين دينار عراقي", amtNum: "٩,٠٠٠,٠٠٠ د.ع", drawee: "شركة الفرات للتجارة — بغداد", body: "ادفعوا بموجب هذه الحوالة التجارية مبلغاً قدره تسعة ملايين دينار عراقي إلى السيد نزار هادي.", beneficiary: "السيد نزار هادي", maturity: "١٨-٩-٢٠٢٤", payPlace: "بغداد", extra: "لا يوجد", sigLabel: "توقيع الساحب:", sigVal: "السيد طارق منصور", sigMethod: "إمضاء كتابي باليد" },
          legalReason: "تزوير وتحريف في المبلغ! كشف الضوء الخاص (UV) وجود كشط كيميائي في الورقة — يجب استدعاء الشرطة فوراً لحجز المزوّر.",
        },
        {
          id: "d1_noword",
          name: "زينب فاضل الموسوي", role: "محامية تجارية", age: "٣١ سنة", nationality: "عراقية", permit: "كاملة الأهلية",
          hotHeaded: false, isForged: false, offersBribe: false, valid: false,
          appearance: { skin: "#ECC7A4", skinDark: "#CFA47D", hairColor: "#1F1B18", hairStyle: "short", headwear: "hijab", outfit: "coat", outfitColor: "#263849", outfitAccent: "#5B2333", facialHair: "none", glasses: "rect" },
          doc: { type: "سند تجاري", placeDate: "بغداد في ١٢-٢-٢٠٢٤", amtWords: "خمسمائة ألف دينار عراقي", amtNum: "٥٠٠,٠٠٠ د.ع", drawee: "السيد طارق عادل — بغداد / المنصور", body: "ادفعوا بموجب هذه الورقة التجارية مبلغاً قدره خمسمائة ألف دينار عراقي إلى السيدة نادية كريم.", beneficiary: "السيدة نادية كريم", maturity: "١-٦-٢٠٢٤", payPlace: "بغداد", extra: "لا يوجد", sigLabel: "توقيع الساحب:", sigVal: "زينب فاضل الموسوي", sigMethod: "إمضاء كتابي باليد" },
          legalReason: "مخالفة البيان الأول (م ٤٠ ف١): يجب ذكر لفظ «حوالة تجارية» أو «سفتجة» في متن الورقة وليس عبارة «الورقة التجارية» فقط.",
        },
        {
          id: "d1_seal",
          name: "أبو حسام العزاوي", role: "تاجر أقمشة — الشورجة", age: "٥٣ سنة", nationality: "عراقي", permit: "كامل الأهلية",
          hotHeaded: true, isForged: false, offersBribe: false, valid: false,
          appearance: { skin: "#D9A87E", skinDark: "#B7855C", hairColor: "#635E5A", hairStyle: "bald", headwear: "sidara", outfit: "suit", outfitColor: "#4A433B", outfitAccent: "#C7A26B", facialHair: "mustache", glasses: "none" },
          doc: { type: "حوالة تجارية", placeDate: "بغداد في ٢٠-٥-٢٠٢٤", amtWords: "مليونا دينار عراقي", amtNum: "٢,٠٠٠,٠٠٠ د.ع", drawee: "السيد لؤي ناصر — بغداد / الشورجة", body: "ادفعوا بموجب هذه الحوالة التجارية مبلغاً قدره مليونا دينار عراقي إلى السيد علاء محمود.", beneficiary: "السيد علاء محمود", maturity: "٢٠-٨-٢٠٢٤", payPlace: "بغداد", extra: "لا يوجد", sigLabel: "توقيع الساحب:", sigVal: "أبو حسام العزاوي", sigMethod: "⚠ ختم شخصي فقط (بدون إمضاء أو بصمة)" },
          legalReason: "مخالفة أساليب التوقيع (قانون الإثبات رقم ١٠٧ لسنة ١٩٧٩): الختم الشخصي وحده غير جائز، يجب الإمضاء الكتابي أو بصمة إبهام اليد اليسرى.",
        },
        {
          id: "d1_kimb",
          name: "سارة سعدون الربيعي", role: "صاحبة صيدلية — أربيل", age: "٢٩ سنة", nationality: "عراقية", permit: "كاملة الأهلية",
          hotHeaded: false, isForged: false, offersBribe: false, valid: true,
          appearance: { skin: "#F1CFB1", skinDark: "#D5AF8D", hairColor: "#3D2B1F", hairStyle: "short", headwear: "hijab", outfit: "coat", outfitColor: "#2E5A4C", outfitAccent: "#C8A96B", facialHair: "none", glasses: "none" },
          doc: { type: "كمبيالة (سند للأمر)", placeDate: "أربيل في ١-٦-٢٠٢٤", amtWords: "سبعمائة ألف دينار عراقي", amtNum: "٧٠٠,٠٠٠ د.ع", drawee: "(لا يوجد — الكمبيالة بين شخصين: المتعهد والمستفيد)", body: "أتعهد أنا سارة سعدون الربيعي بموجب هذه الكمبيالة (السند للأمر) بدفع مبلغ قدره سبعمائة ألف دينار عراقي لأمر السيد سامي جلال.", beneficiary: "السيد سامي جلال", maturity: "١-١٢-٢٠٢٤", payPlace: "أربيل", extra: "لا يوجد", sigLabel: "توقيع المتعهد:", sigVal: "سارة سعدون الربيعي", sigMethod: "إمضاء كتابي باليد ✓" },
          legalReason: "الكمبيالة (السند للأمر) أصلية وصحيحة تماماً: بين شخصين وبصيغة تعهد بمبلغ معين من النقود.",
        },
      ],
    },
    {
      day: 2,
      title: "اليوم الثاني: الأهلية، وتعدد الأشخاص، والتزوير المتقدم",
      subtitle: "انتبه للعمر والجنسية في بطاقة المراجع، وصيغ (و / أو)، وافحص كل ورقة بالضوء الخاص!",
      rules: [
        "العراقي كامل الأهلية بإتمام ١٨ سنة (أو ١٥ سنة بإذن ولي وترخيص محكمة)، والأجنبي البالغ ١٨ يُعد كامل الأهلية في العراق.",
        "تعدد المسحوب عليه بـ (أو) يبطل السفتجة، أما تعدد المستفيدين بـ (أو) فجائز!",
        "التاريخ الوهمي (٣٠ شباط) وتعدد تواريخ الاستحقاق يُبطلان الحوالة.",
        "يوجد مزوّرون اليوم يحملون تواقيع مقلّدة لا تظهر إلا بالضوء الخاص (UV)!",
      ],
      cases: [
        {
          id: "d2_minor",
          name: "مصطفى علي (شاب)", role: "طالب إعدادية", age: "١٦ سنة", nationality: "عراقي", permit: "⚠ بدون إذن ولي وبدون ترخيص محكمة",
          hotHeaded: true, isForged: false, offersBribe: false, valid: false,
          appearance: { skin: "#E8BF98", skinDark: "#CA9B72", hairColor: "#1D1916", hairStyle: "curly", headwear: "cap", outfit: "shirt", outfitColor: "#355C7D", outfitAccent: "#C06C84", facialHair: "none", glasses: "none" },
          doc: { type: "حوالة تجارية", placeDate: "بغداد في ١٥-٢-٢٠٢٤", amtWords: "ثلاثمائة ألف دينار عراقي", amtNum: "٣٠٠,٠٠٠ د.ع", drawee: "السيد عادل مجيد — بغداد", body: "ادفعوا بموجب هذه الحوالة التجارية مبلغاً قدره ثلاثمائة ألف دينار عراقي إلى السيد مهند فؤاد.", beneficiary: "السيد مهند فؤاد", maturity: "١٥-٥-٢٠٢٤", payPlace: "بغداد", extra: "لا يوجد", sigLabel: "توقيع الساحب:", sigVal: "مصطفى علي", sigMethod: "إمضاء كتابي باليد" },
          legalReason: "انعدام الأهلية التجارية: القاصر البالغ ١٦ سنة لا يملك أهلية إنشاء السفتجة بدون إذن وليه وترخيص المحكمة.",
        },
        {
          id: "d2_foreign",
          name: "لوكا مارتن (أجنبي)", role: "تاجر مستورد", age: "١٩ سنة", nationality: "أجنبي (قانون بلده ٢١ سنة)", permit: "بلغ ١٨ سنة حسب القانون العراقي",
          hotHeaded: false, isForged: false, offersBribe: false, valid: true,
          appearance: { skin: "#F4D5B8", skinDark: "#D6B08E", hairColor: "#B37A3A", hairStyle: "parted", headwear: "none", outfit: "suit", outfitColor: "#3B4A59", outfitAccent: "#2E8B57", facialHair: "none", glasses: "round" },
          doc: { type: "حوالة تجارية", placeDate: "بغداد في ٢٠-٣-٢٠٢٤", amtWords: "خمسة آلاف دولار أمريكي", amtNum: "٥,٠٠٠ دولار", drawee: "شركة النهرين التجارية — بغداد", body: "ادفعوا بموجب هذه الحوالة التجارية مبلغاً قدره خمسة آلاف دولار أمريكي إلى السيد رعد الخفاجي.", beneficiary: "السيد رعد الخفاجي", maturity: "٢٠-٩-٢٠٢٤", payPlace: "بغداد", extra: "عملة أجنبية معينة", sigLabel: "توقيع الساحب:", sigVal: "لوكا مارتن", sigMethod: "إمضاء كتابي باليد ✓" },
          legalReason: "صحيحة وأصلية! إذا بلغ الأجنبي ١٨ سنة تطبق عليه المحكمة القانون العراقي حمايةً لحقوق العراقي.",
        },
        {
          id: "d2_forger2",
          name: "عمران شاكر", role: "سمسار عقارات — بغداد", age: "٤٣ سنة", nationality: "عراقي", permit: "كامل الأهلية",
          hotHeaded: true, isForged: true, offersBribe: true, bribeAmount: 200000, valid: false,
          uvClue: "⚠ توقيع الساحب مزوّر ومقلّد فوق خط ممحو — والورقة تفتقر للعلامة المائية الأمنية!",
          appearance: { skin: "#D4A378", skinDark: "#B28056", hairColor: "#26221F", hairStyle: "bald", headwear: "none", outfit: "suit", outfitColor: "#2F2A3A", outfitAccent: "#CA8A04", facialHair: "mustache", glasses: "rect" },
          doc: { type: "حوالة تجارية (سفتجة)", placeDate: "بغداد في ٢-٥-٢٠٢٤", amtWords: "ستة ملايين دينار عراقي", amtNum: "٦,٠٠٠,٠٠٠ د.ع", drawee: "شركة الرشيد للاستثمار — بغداد", body: "ادفعوا بموجب هذه الحوالة التجارية مبلغاً قدره ستة ملايين دينار عراقي إلى السيد عمران شاكر.", beneficiary: "السيد عمران شاكر", maturity: "٢-١١-٢٠٢٤", payPlace: "بغداد", extra: "لا يوجد", sigLabel: "توقيع الساحب:", sigVal: "السيد فؤاد العاني", sigMethod: "إمضاء كتابي باليد" },
          legalReason: "تزوير توقيع! كشف الضوء الخاص (UV) أن التوقيع مقلّد والورقة مزورة — يجب استدعاء الشرطة لحجز المزوّر.",
        },
        {
          id: "d2_or_drawee",
          name: "عقيل حازم الدليمي", role: "مقاول بناء — الأنبار", age: "٤٥ سنة", nationality: "عراقي", permit: "كامل الأهلية",
          hotHeaded: true, isForged: false, offersBribe: false, valid: false,
          appearance: { skin: "#D5A173", skinDark: "#B27E51", hairColor: "#231E1A", hairStyle: "short", headwear: "shemagh", outfit: "suit", outfitColor: "#3D423E", outfitAccent: "#1B1E1C", facialHair: "mustache", glasses: "none" },
          doc: { type: "حوالة تجارية", placeDate: "الرمادي في ٨-٤-٢٠٢٤", amtWords: "مليون ونصف دينار عراقي", amtNum: "١,٥٠٠,٠٠٠ د.ع", drawee: "إلى السيد كريم عباس أو السيد جاسم محمد", body: "ادفعوا بموجب هذه الحوالة التجارية مبلغاً قدره مليون ونصف دينار عراقي إلى السيد مهند سالم.", beneficiary: "السيد مهند سالم", maturity: "٨-٨-٢٠٢٤", payPlace: "الرمادي", extra: "لا يوجد", sigLabel: "توقيع الساحب:", sigVal: "عقيل حازم الدليمي", sigMethod: "إمضاء كتابي باليد" },
          legalReason: "مخالفة البيان الثالث: استخدام (أو) التخييرية بين المسحوب عليهم يُبطل السفتجة (يجب استخدام واو العطف فقط).",
        },
        {
          id: "d2_or_benef",
          name: "ندى عبدالرحمن", role: "مديرة شركة استيراد", age: "٣٨ سنة", nationality: "عراقية", permit: "كاملة الأهلية",
          hotHeaded: false, isForged: false, offersBribe: false, valid: true,
          appearance: { skin: "#EFCBB0", skinDark: "#D1A687", hairColor: "#2A1F1B", hairStyle: "short", headwear: "hijab", outfit: "coat", outfitColor: "#4A2C40", outfitAccent: "#D8B37C", facialHair: "none", glasses: "rect" },
          doc: { type: "حوالة تجارية", placeDate: "بغداد في ١٩-٥-٢٠٢٤", amtWords: "ثمانمائة ألف دينار عراقي", amtNum: "٨٠٠,٠٠٠ د.ع", drawee: "السيد وليد خالد — بغداد / الكرخ", body: "ادفعوا بموجب هذه الحوالة التجارية مبلغاً قدره ثمانمائة ألف دينار عراقي إلى السيد علي حسن أو السيد عمر حسن.", beneficiary: "السيد علي حسن أو السيد عمر حسن", maturity: "١٩-١٠-٢٠٢٤", payPlace: "بغداد", extra: "لا يوجد", sigLabel: "توقيع الساحب:", sigVal: "ندى عبدالرحمن", sigMethod: "إمضاء كتابي باليد ✓" },
          legalReason: "صحيحة وأصلية! في البيان السادس (المستفيد) يجوز التخيير بـ (أو) بين المستفيدين.",
        },
        {
          id: "d2_feb30",
          name: "باسم شاكر التميمي", role: "صاحب معرض سيارات", age: "٤٨ سنة", nationality: "عراقي", permit: "كامل الأهلية",
          hotHeaded: true, isForged: false, offersBribe: false, valid: false,
          appearance: { skin: "#DCAC82", skinDark: "#B9885F", hairColor: "#4E4A47", hairStyle: "bald", headwear: "none", outfit: "suit", outfitColor: "#2B3A42", outfitAccent: "#D4A537", facialHair: "goatee", glasses: "round" },
          doc: { type: "حوالة تجارية", placeDate: "بغداد في ٣٠ شباط ٢٠١٥", amtWords: "ثلاثة ملايين دينار عراقي", amtNum: "٣,٠٠٠,٠٠٠ د.ع", drawee: "السيد نجم عبود — بغداد", body: "ادفعوا بموجب هذه الحوالة التجارية مبلغاً قدره ثلاثة ملايين دينار عراقي إلى السيد فارس كريم.", beneficiary: "السيد فارس كريم", maturity: "١-٥-٢٠١٥", payPlace: "بغداد", extra: "لا يوجد", sigLabel: "توقيع الساحب:", sigVal: "باسم شاكر التميمي", sigMethod: "إمضاء كتابي باليد" },
          legalReason: "مخالفة البيان السابع: تاريخ الإنشاء «٣٠ شباط ٢٠١٥» تاريخ وهمي (شباط ٢٨ يوماً) فلا تعتبر ورقة تجارية.",
        },
        {
          id: "d2_multidate",
          name: "كاظم جواد الفتلاوي", role: "تاجر كهربائيات — النجف", age: "٥٠ سنة", nationality: "عراقي", permit: "كامل الأهلية",
          hotHeaded: true, isForged: false, offersBribe: false, valid: false,
          appearance: { skin: "#CE9B70", skinDark: "#AB794F", hairColor: "#2D2926", hairStyle: "short", headwear: "sidara", outfit: "shirt", outfitColor: "#3A4F41", outfitAccent: "#DFD3B8", facialHair: "beard", glasses: "none" },
          doc: { type: "حوالة تجارية", placeDate: "النجف في ١-٢-٢٠٢٤", amtWords: "أربعمائة ألف دينار عراقي", amtNum: "٤٠٠,٠٠٠ د.ع", drawee: "السيد رحيم صالح — النجف", body: "ادفعوا بموجب هذه الحوالة التجارية مبلغاً قدره أربعمائة ألف دينار عراقي إلى السيد ميثم حسين في ٢٠٢٤/٥/١، ولدى الاطلاع، وبعد شهر من الاطلاع.", beneficiary: "السيد ميثم حسين", maturity: "٢٠٢٤/٥/١ ، لدى الاطلاع ، بعد شهر من الاطلاع", payPlace: "النجف", extra: "لا يوجد", sigLabel: "توقيع الساحب:", sigVal: "كاظم جواد الفتلاوي", sigMethod: "إمضاء كتابي باليد" },
          legalReason: "مخالفة البيان الرابع: يجب أن يكون تاريخ الاستحقاق واحداً فقط وتعدد التواريخ يُبطل الحوالة.",
        },
      ],
    },
    {
      day: 3,
      title: "اليوم الثالث: الاستثناءات القانونية والتظهير وعصابة التزوير",
      subtitle: "اليوم الأصعب! اختبر مهارتك في المادة ٤١ و٤٢ والتظهير واكشف المزوّرين المحترفين!",
      rules: [
        "المادة ٤١: خلو ميعاد الاستحقاق لا يُبطل الحوالة بل يجعلها مستحقة لدى الاطلاع.",
        "المادة ٤٢ ف٢: يجوز سحب الحوالة على الساحب نفسه (أو أحد فروعه)، ويجوز كتابتها بلغة أجنبية مع Bill of Exchange.",
        "التظهير الجزئي باطل، أما التظهير الشرطي فيصح التظهير ويُلغى الشرط وحده!",
        "تحذير أمني: هناك أكثر من مزوّر اليوم وقد يعرضون عليك رشاوى مغرية — حافظ على شرفك!",
      ],
      cases: [
        {
          id: "d3_art41",
          name: "د. سلمى رشيد", role: "مديرة مختبر طبي — بغداد", age: "٤١ سنة", nationality: "عراقية", permit: "كاملة الأهلية",
          hotHeaded: false, isForged: false, offersBribe: false, valid: true,
          appearance: { skin: "#F2D2B6", skinDark: "#D3AE8E", hairColor: "#241D1A", hairStyle: "short", headwear: "hijab", outfit: "coat", outfitColor: "#1E4E68", outfitAccent: "#E6C77A", facialHair: "none", glasses: "round" },
          doc: { type: "حوالة تجارية", placeDate: "بغداد في ١١-٦-٢٠٢٤", amtWords: "تسعمائة ألف دينار عراقي", amtNum: "٩٠٠,٠٠٠ د.ع", drawee: "السيد فؤاد سلمان — بغداد", body: "ادفعوا بموجب هذه الحوالة التجارية مبلغاً قدره تسعمائة ألف دينار عراقي إلى شركة الأمل للأدوية.", beneficiary: "شركة الأمل للأدوية", maturity: "(غير مذكور)", payPlace: "بغداد", extra: "لا يوجد", sigLabel: "توقيع الساحب:", sigVal: "د. سلمى رشيد", sigMethod: "إمضاء كتابي باليد ✓" },
          legalReason: "صحيحة وأصلية وفق المادة (٤١): عدم ذكر ميعاد الاستحقاق يجعلها مستحقة لدى الاطلاع.",
        },
        {
          id: "d3_forger3",
          name: "سعدون فرحان", role: "تاجر مجهول المصدر", age: "٤٩ سنة", nationality: "عراقي", permit: "كامل الأهلية",
          hotHeaded: true, isForged: true, offersBribe: true, bribeAmount: 175000, valid: false,
          uvClue: "⚠ ورقة مستنسخة بآلة تصوير ومطبوعة بحبر مقلّد — لا توجد أي علامة مائية أمنية!",
          appearance: { skin: "#CFA076", skinDark: "#AB7C53", hairColor: "#3D3A37", hairStyle: "short", headwear: "shemagh", outfit: "bisht", outfitColor: "#262320", outfitAccent: "#7F1D1D", facialHair: "beard", glasses: "none" },
          doc: { type: "حوالة تجارية (سفتجة)", placeDate: "البصرة في ١٢-٧-٢٠٢٤", amtWords: "ثمانية ملايين دينار عراقي", amtNum: "٨,٠٠٠,٠٠٠ د.ع", drawee: "شركة الموانئ التجارية — البصرة", body: "ادفعوا بموجب هذه الحوالة التجارية مبلغاً قدره ثمانية ملايين دينار عراقي إلى السيد سعدون فرحان.", beneficiary: "السيد سعدون فرحان", maturity: "١٢-١٢-٢٠٢٤", payPlace: "البصرة", extra: "لا يوجد", sigLabel: "توقيع الساحب:", sigVal: "السيد عبدالجبار ناصر", sigMethod: "إمضاء كتابي باليد" },
          legalReason: "ورقة مزوّرة ومستنسخة بآلة تصوير بدون توقيع حي! كشفها الضوء الخاص (UV) — يجب استدعاء الشرطة لحجز المزوّر.",
        },
        {
          id: "d3_selfdraw",
          name: "غسان نوري السامرائي", role: "مدير شركة دجلة للتجارة", age: "٤٧ سنة", nationality: "عراقي", permit: "كامل الأهلية",
          hotHeaded: false, isForged: false, offersBribe: false, valid: true,
          appearance: { skin: "#DFB086", skinDark: "#BE8C62", hairColor: "#3D3A37", hairStyle: "parted", headwear: "none", outfit: "suit", outfitColor: "#1F2937", outfitAccent: "#C82349", facialHair: "mustache", glasses: "rect" },
          doc: { type: "حوالة تجارية (سفتجة)", placeDate: "بغداد في ٢٢-٦-٢٠٢٤", amtWords: "خمسة ملايين دينار عراقي", amtNum: "٥,٠٠٠,٠٠٠ د.ع", drawee: "شركة دجلة للتجارة — فرع البصرة", body: "ادفعوا بموجب هذه السفتجة مبلغاً قدره خمسة ملايين دينار عراقي إلى السيد حسام الدين طه.", beneficiary: "السيد حسام الدين طه", maturity: "٢٢-١١-٢٠٢٤", payPlace: "البصرة", extra: "السحب من المؤسسة على أحد فروعها", sigLabel: "توقيع الساحب:", sigVal: "شركة دجلة للتجارة (غسان نوري)", sigMethod: "إمضاء كتابي باليد ✓" },
          legalReason: "صحيحة وأصلية وفق المادة (٤٢ ف٢): يجوز سحب السفتجة على الساحب نفسه أو أحد فروعه.",
        },
        {
          id: "d3_bearer",
          name: "إياد قحطان الجبوري", role: "تاجر إلكترونيات — الموصل", age: "٣٤ سنة", nationality: "عراقي", permit: "كامل الأهلية",
          hotHeaded: true, isForged: false, offersBribe: false, valid: false,
          appearance: { skin: "#D7A579", skinDark: "#B58156", hairColor: "#1C1A18", hairStyle: "short", headwear: "none", outfit: "shirt", outfitColor: "#6B2D3E", outfitAccent: "#F0E4CC", facialHair: "goatee", glasses: "none" },
          doc: { type: "حوالة تجارية", placeDate: "الموصل في ٣-٧-٢٠٢٤", amtWords: "ستمائة ألف دينار عراقي", amtNum: "٦٠٠,٠٠٠ د.ع", drawee: "السيد يونس عبدالله — الموصل", body: "ادفعوا بموجب هذه الحوالة التجارية مبلغاً قدره ستمائة ألف دينار عراقي لحاملها أو لمن يتقدم بها.", beneficiary: "لحاملها (بدون ذكر اسم المستفيد)", maturity: "٣-١٠-٢٠٢٤", payPlace: "الموصل", extra: "لا يوجد", sigLabel: "توقيع الساحب:", sigVal: "إياد قحطان الجبوري", sigMethod: "إمضاء كتابي باليد" },
          legalReason: "مخالفة البيان السادس: الحوالة ورقة اسمية عند الإنشاء ولا يجوز سحبها «لحاملها» ابتداءً.",
        },
        {
          id: "d3_partial",
          name: "راسم فوزي (مُظهِّر)", role: "تاجر مواد غذائية", age: "٤٠ سنة", nationality: "عراقي", permit: "كامل الأهلية",
          hotHeaded: true, isForged: false, offersBribe: false, valid: false,
          appearance: { skin: "#CFA076", skinDark: "#AD7E55", hairColor: "#24211E", hairStyle: "curly", headwear: "cap", outfit: "coat", outfitColor: "#48523A", outfitAccent: "#C8A96B", facialHair: "beard", glasses: "none" },
          doc: { type: "حوالة تجارية مُظهّرة", placeDate: "بغداد في ٥-٧-٢٠٢٤", amtWords: "مليون دينار عراقي", amtNum: "١,٠٠٠,٠٠٠ د.ع", drawee: "السيد نزار علي — بغداد", body: "ادفعوا بموجب هذه الحوالة التجارية مبلغاً قدره مليون دينار عراقي إلى السيد راسم فوزي.", beneficiary: "السيد راسم فوزي", maturity: "٥-١٢-٢٠٢٤", payPlace: "بغداد", extra: "انظر ظهر الورقة (التظهير)", endorsement: "ظهرتُ مبلغ ٥٠٠,٠٠٠ دينار فقط من قيمة هذه الحوالة إلى السيد عماد كريم دون المتبقي. (التوقيع: راسم فوزي)", sigLabel: "توقيع الساحب:", sigVal: "السيد رائد جميل", sigMethod: "إمضاء كتابي باليد ✓" },
          legalReason: "بطلان التظهير الجزئي: يُلزم القانون أن يكون التظهير كلياً والتظهير الجزئي باطل بحكم القانون.",
        },
        {
          id: "d3_cond_end",
          name: "هنادي كريم", role: "سيدة أعمال — البصرة", age: "٣٥ سنة", nationality: "عراقية", permit: "كاملة الأهلية",
          hotHeaded: false, isForged: false, offersBribe: false, valid: true,
          appearance: { skin: "#EFCBB0", skinDark: "#D2A788", hairColor: "#1E1917", hairStyle: "short", headwear: "hijab", outfit: "coat", outfitColor: "#334155", outfitAccent: "#0F766E", facialHair: "none", glasses: "rect" },
          doc: { type: "حوالة تجارية مُظهّرة", placeDate: "البصرة في ١٠-٧-٢٠٢٤", amtWords: "مليون ومائتا ألف دينار عراقي", amtNum: "١,٢٠٠,٠٠٠ د.ع", drawee: "السيد جمال طارق — البصرة", body: "ادفعوا بموجب هذه الحوالة التجارية مبلغاً قدره مليون ومائتا ألف دينار عراقي إلى السيدة هنادي كريم.", beneficiary: "السيدة هنادي كريم", maturity: "١٠-١١-٢٠٢٤", payPlace: "البصرة", extra: "انظر ظهر الورقة (التظهير)", endorsement: "ظهرتُ كامل هذه الحوالة إلى السيد مهند عباس بشرط وصول الشحنة من الميناء. (التوقيع: هنادي كريم)", sigLabel: "توقيع الساحب:", sigVal: "السيد سعدون كامل", sigMethod: "إمضاء كتابي باليد ✓" },
          legalReason: "صحيحة وأصلية! في التظهير الشرطي يُلغى الشرط وحده ويبقى التظهير صحيحاً.",
        },
        {
          id: "d3_forger4",
          name: "وليد كمال", role: "مندوب مبيعات", age: "٣٣ سنة", nationality: "عراقي", permit: "كامل الأهلية",
          hotHeaded: true, isForged: true, offersBribe: false, valid: false,
          uvClue: "⚠ تزوير واضح في اسم المستفيد! كُشط الاسم الأصلي وكُتب «وليد كمال» بحبر مختلف!",
          appearance: { skin: "#E2B58A", skinDark: "#C09066", hairColor: "#1E1B18", hairStyle: "curly", headwear: "none", outfit: "suit", outfitColor: "#2C3545", outfitAccent: "#DC2626", facialHair: "none", glasses: "round" },
          doc: { type: "حوالة تجارية (سفتجة)", placeDate: "بغداد في ١٦-٧-٢٠٢٤", amtWords: "أربعة ملايين دينار عراقي", amtNum: "٤,٠٠٠,٠٠٠ د.ع", drawee: "شركة الرافدين للتجهيزات — بغداد", body: "ادفعوا بموجب هذه الحوالة التجارية مبلغاً قدره أربعة ملايين دينار عراقي إلى السيد وليد كمال.", beneficiary: "السيد وليد كمال", maturity: "١٦-١١-٢٠٢٤", payPlace: "بغداد", extra: "لا يوجد", sigLabel: "توقيع الساحب:", sigVal: "السيد حميد جبار", sigMethod: "إمضاء كتابي باليد" },
          legalReason: "تزوير في اسم المستفيد! كشف الضوء الخاص (UV) تعديلاً غير مشروع في الورقة — يجب استدعاء الشرطة لحجز المزوّر.",
        },
        {
          id: "d3_english",
          name: "ديفيد كلارك", role: "مستشار تجاري دولي", age: "٤٤ سنة", nationality: "بريطاني", permit: "كامل الأهلية",
          hotHeaded: false, isForged: false, offersBribe: false, valid: true,
          appearance: { skin: "#F5D7BC", skinDark: "#D6B292", hairColor: "#7A5B3E", hairStyle: "parted", headwear: "none", outfit: "suit", outfitColor: "#293241", outfitAccent: "#3D5A80", facialHair: "none", glasses: "round" },
          doc: { type: "Bill of Exchange (حوالة تجارية)", placeDate: "Baghdad, 15-07-2024", amtWords: "Ten Thousand USD", amtNum: "$10,000", drawee: "Al-Mansour Trading Co. — Baghdad", body: "Pay by this Bill of Exchange the sum of Ten Thousand US Dollars to Mr. Zaid Al-Khatib.", beneficiary: "Mr. Zaid Al-Khatib", maturity: "15-12-2024", payPlace: "Baghdad", extra: "مكتوبة باللغة الإنجليزية مع مصطلح Bill of Exchange", sigLabel: "Drawer Signature:", sigVal: "David Clark", sigMethod: "Handwritten Signature ✓" },
          legalReason: "صحيحة وأصلية! يجوز كتابة الحوالة بلغة أجنبية بشرط ذكر مصطلح الحوالة بنفس اللغة (Bill of Exchange).",
        },
      ],
    },
  ];

  // Builds a freshly randomized copy of a day (shuffled order + varied greetings/reactions/bribes every replay!)
  function buildRandomizedDay(dayIdx) {
    const template = BASE_DAYS[dayIdx];
    const randomizedCases = shuffle(template.cases).map((c) => {
      const copy = JSON.parse(JSON.stringify(c));
      copy.speech = pick(GREETINGS_NORMAL);
      copy.replyApprove = pick(APPROVE_REPLIES);
      copy.replyReject = copy.hotHeaded ? pick(ANGRY_OUTBURSTS) : pick(CALM_REJECTS);
      copy.arrestLine = pick(FORGER_ARREST_LINES);
      if (copy.offersBribe) {
        copy.bribeLine = pick(BRIBE_LINES);
      }
      return copy;
    });
    return {
      day: template.day,
      title: template.title,
      subtitle: template.subtitle,
      rules: template.rules,
      cases: randomizedCases,
    };
  }

  window.GAME_CONFIG = {
    totalDays: BASE_DAYS.length,
    buildRandomizedDay,
    getTitlePreviewApps: () => shuffle(BASE_DAYS[0].cases.map((c) => c.appearance)),
  };
})();
