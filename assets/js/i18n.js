/* Simple I18N with RTL support */

const I18N = (function() {
  const DICT = {
    en: {
      siteTitle: 'Weblen • Web Development',
      brandShort: 'WL',
      brandLong: 'Weblen',
      navHome: 'Home',
      navCourse: 'Course',
      navPractice: 'Practice',
      navSandbox: 'Sandbox',
      homeHeroTitle: 'Learn Web Development by Building',
      homeHeroTag: 'Interactive lessons, practice levels, and a live sandbox',
      homeCourseTitle: 'Course',
      homeCourseDesc: 'Step-by-step lessons with interactive slides: Learn, Quiz, Try-it.',
      homeCourseCta: 'Start Learning',
      homePracticeTitle: 'Practice',
      homePracticeDesc: 'Game-like levels with auto-checks for requirements.',
      homePracticeCta: 'Play Levels',
      homeSandboxTitle: 'Sandbox',
      homeSandboxDesc: 'Open playground to test HTML/CSS/JS instantly.',
      homeSandboxCta: 'Open Sandbox',
      howToUse: 'How to use',
      howCourse: 'Course: Learn, quiz, then try it.',
      howPractice: 'Practice: Pick a level, run and check your code.',
      howSandbox: 'Sandbox: Experiment freely.',
      practiceTitle: 'Practice',
      practiceLevelsBadge: 'Game-like levels',
      btnRun: 'Run',
      btnReset: 'Reset',
      btnCheck: 'Check',
      courseTitle: 'Course',
      lessonsTitle: 'Lessons',
      slidesLearn: 'Learn',
      slidesQuiz: 'Quiz',
      slidesTry: 'Try it',
      quizSubmit: 'Submit',
      quizChoose: 'Please choose an answer',
      quizCorrect: 'Correct!',
      quizTryAgain: 'Try again',
      checksAllPass: 'All checks passed! Great job.',
      checksSomeFail: 'Some checks are failing. Review the list below.',
      sandboxTitle: 'Sandbox',
      sandboxBadge: 'Live editor',
      sandboxTip: 'Type HTML, CSS, and JS in one document. Click Run to refresh.',
      footer: 'Built for anyone starting their journey in HTML, CSS, and JavaScript.'
    },
    ar: {
      siteTitle: 'ويبلِن • تطوير الويب',
      brandShort: 'WL',
      brandLong: 'ويبلِن',
      navHome: 'الرئيسية',
      navCourse: 'الدروس',
      navPractice: 'التدريب',
      navSandbox: 'المختبر',
      homeHeroTitle: 'تعلّم تطوير الويب بالممارسة',
      homeHeroTag: 'دروس تفاعلية، مستويات تدريب، ومختبر حي',
      homeCourseTitle: 'الدروس',
      homeCourseDesc: 'دروس خطوة بخطوة مع شرائح تفاعلية: تعلّم، اختبار، جرّب.',
      homeCourseCta: 'ابدأ التعلم',
      homePracticeTitle: 'التدريب',
      homePracticeDesc: 'مستويات مثل اللعبة مع فحص تلقائي للمتطلبات.',
      homePracticeCta: 'ابدأ اللعب',
      homeSandboxTitle: 'المختبر',
      homeSandboxDesc: 'ساحة لعب مفتوحة لاختبار HTML/CSS/JS فوراً.',
      homeSandboxCta: 'افتح المختبر',
      howToUse: 'كيفية الاستخدام',
      howCourse: 'الدروس: تعلّم ثم اختبار ثم جرّب.',
      howPractice: 'التدريب: اختر مستوى وشغّل الكود ثم افحصه.',
      howSandbox: 'المختبر: جرّب بحريّة.',
      practiceTitle: 'التدريب',
      practiceLevelsBadge: 'مستويات لعب',
      btnRun: 'تشغيل',
      btnReset: 'إعادة ضبط',
      btnCheck: 'فحص',
      courseTitle: 'الدروس',
      lessonsTitle: 'الدروس',
      slidesLearn: 'تعلّم',
      slidesQuiz: 'اختبار',
      slidesTry: 'جرّب',
      quizSubmit: 'إرسال',
      quizChoose: 'يرجى اختيار إجابة',
      quizCorrect: 'إجابة صحيحة',
      quizTryAgain: 'حاول مرة أخرى',
      checksAllPass: 'تم اجتياز جميع الفحوصات! عمل رائع.',
      checksSomeFail: 'بعض الفحوصات فشلت. راجع القائمة أدناه.',
      sandboxTitle: 'المختبر',
      sandboxBadge: 'محرر حي',
      sandboxTip: 'اكتب HTML وCSS وJS في مستند واحد. انقر تشغيل للتحديث.',
      footer: 'مصمم لأي شخص يبدأ رحلته في HTML وCSS وJavaScript.'
    },
    it: {
      siteTitle: 'Weblen • Sviluppo Web',
      brandShort: 'WL',
      brandLong: 'Weblen',
      navHome: 'Home',
      navCourse: 'Corso',
      navPractice: 'Pratica',
      navSandbox: 'Sandbox',
      homeHeroTitle: 'Impara lo Sviluppo Web costruendo',
      homeHeroTag: 'Lezioni interattive, livelli di pratica e sandbox dal vivo',
      homeCourseTitle: 'Corso',
      homeCourseDesc: 'Lezioni passo-passo con 3 slide: Teoria, Quiz, Prova.',
      homeCourseCta: 'Inizia a imparare',
      homePracticeTitle: 'Pratica',
      homePracticeDesc: 'Livelli come un gioco con controlli automatici.',
      homePracticeCta: 'Gioca i livelli',
      homeSandboxTitle: 'Sandbox',
      homeSandboxDesc: 'Area di prova per HTML/CSS/JS immediata.',
      homeSandboxCta: 'Apri Sandbox',
      howToUse: 'Come si usa',
      howCourse: 'Corso: teoria, quiz, poi prova.',
      howPractice: 'Pratica: scegli un livello, esegui e verifica il codice.',
      howSandbox: 'Sandbox: sperimenta liberamente.',
      practiceTitle: 'Pratica',
      practiceLevelsBadge: 'Livelli di gioco',
      btnRun: 'Esegui',
      btnReset: 'Reset',
      btnCheck: 'Verifica',
      courseTitle: 'Corso',
      lessonsTitle: 'Lezioni',
      slidesLearn: 'Teoria',
      slidesQuiz: 'Quiz',
      slidesTry: 'Prova',
      quizSubmit: 'Invia',
      quizChoose: 'Seleziona una risposta',
      quizCorrect: 'Corretto!',
      quizTryAgain: 'Riprova',
      checksAllPass: 'Tutti i controlli superati! Ottimo lavoro.',
      checksSomeFail: 'Alcuni controlli non sono passati. Vedi sotto.',
      sandboxTitle: 'Sandbox',
      sandboxBadge: 'Editor live',
      sandboxTip: 'Scrivi HTML, CSS e JS in un documento. Clicca Esegui per aggiornare.',
      footer: 'Creato per chiunque inizi a imparare HTML, CSS e JavaScript.'
    }
  };

  let lang = localStorage.getItem('lang') || 'en';

  function setLang(next) {
    lang = ['en','ar','it'].includes(next) ? next : 'en';
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
    const selector = document.getElementById('lang');
    if (selector) selector.value = lang;
    document.dispatchEvent(new CustomEvent('i18n:change', { detail: { lang } }));
  }

  function t(key) {
    const dict = DICT[lang] || DICT.en;
    return dict[key] || key;
  }

  function currentLang() { return lang; }

  function init() {
    setLang(lang);
  }

  return { t, setLang, init, currentLang, DICT };
})();
