const STRINGS = {
  ru: {
    status: 'в работе',
    stage: 'концепт · ранняя реализация',
    intro: 'Mathin — программа для школьников, в которой над учёбой работают вместе с ИИ.',
    howCanvas: 'Перед школьником большой холст и строка чата. На холсте можно рисовать, писать и решать задачи.',
    howTogether: 'Вместе с ИИ можно работать с формулами, решениями и визуализацией.',
    aiCan: 'ИИ помогает с задачами в разных режимах:',
    aiTeach: 'режим учителя: занимается с ребёнком как учитель;',
    aiSolve: 'режим работы: может решить задачу за пользователя.',
    aiPlan: 'Что доступно, зависит от подписки. Школьная подписка ученика не позволяет ИИ решать за него, подписка учителя позволяет.',
    authorNote: 'Для меня это масштабный проект, и он займёт много времени и сил.',
    contactLabel: 'написать',
  },
  en: {
    status: 'active',
    stage: 'concept · early implementation',
    intro: 'Mathin is a program for school students, where you work on your studies together with AI.',
    howCanvas: 'The student has a large canvas and a chat line. On the canvas you can draw, write and solve problems.',
    howTogether: 'Together with the AI you can work with formulas, solutions and visualization.',
    aiCan: 'The AI helps with problems in different modes:',
    aiTeach: 'teacher mode: it works with the child as a teacher;',
    aiSolve: 'work mode: it can solve a problem for the user.',
    aiPlan: 'What is available depends on the subscription. A student\'s school subscription does not let the AI solve for them; a teacher subscription does.',
    authorNote: 'For me this is a large-scale project, and it will take a lot of time and effort.',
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
