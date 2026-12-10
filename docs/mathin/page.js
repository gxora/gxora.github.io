const STRINGS = {
  ru: {
    status: 'в работе',
    intro: 'Mathin — программа для школьников, в которой над учёбой работают вместе с ИИ.',
    featureChat: 'ИИ-чат с графическим вводом.',
    featureVisual: 'Визуализация.',
    featureFormulas: 'Работа с формулами.',
    featureSolutions: 'Решения задач.',
    contactLabel: 'написать',
  },
  en: {
    status: 'active',
    intro: 'Mathin is a program for school students, where you work on your studies together with AI.',
    featureChat: 'AI chat with graphical input.',
    featureVisual: 'Visualization.',
    featureFormulas: 'Working with formulas.',
    featureSolutions: 'Problem solutions.',
    contactLabel: 'reach out',
  },
};

function applyLang(lang) {
  const t = STRINGS[lang] || STRINGS.ru;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });
  document.getElementById('lang-ru').classList.toggle('active', lang === 'ru');
  document.getElementById('lang-en').classList.toggle('active', lang === 'en');
}

function setLang(lang) {
  localStorage.setItem('gxora-lang', lang);
  applyLang(lang);
}

document.getElementById('lang-ru').addEventListener('click', () => setLang('ru'));
document.getElementById('lang-en').addEventListener('click', () => setLang('en'));

applyLang(localStorage.getItem('gxora-lang') || 'ru');
