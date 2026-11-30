const copy = {
  en: {
    pageTitle: 'lapotype — a little cat for your desktop',
    pageDescription: 'Meet lapotype: a tiny desktop cat that follows your cursor and keeps up with every key press.',
    brandLabel: 'lapotype home',
    navLabel: 'Main navigation',
    languageLabel: 'Language',
    artLabel: 'Lapotype desktop companion illustration',
    navFeatures: 'Features',
    navPrivacy: 'Privacy',
    navFaq: 'FAQ',
    heroEyebrow: 'A small companion for your desktop',
    heroTitle: 'A tiny cat that keeps up with you.',
    heroDescription: 'Lapotype watches your cursor, follows your typing and taps its little keyboard along with you. A bit of company for the everyday desktop.',
    downloadButton: 'Download',
    buyButton: 'Buy',
    heroNote: 'Portable Windows build · No installer needed',
    artKey: 'key pressed',
    artMouse: 'mouse click',
    artCaption: 'Always nearby. Never in a hurry.',
    featuresEyebrow: 'Little reactions, lots of charm',
    featuresTitle: 'Your desktop gets a little more alive.',
    featureKeysTitle: 'Types along',
    featureKeysText: 'Press a key and watch the matching key light up while the cat moves its paw.',
    featureMouseTitle: 'Follows your mouse',
    featureMouseText: 'Its eyes follow your cursor, and left and right clicks get their own little reaction.',
    featureStyleTitle: 'Make it yours',
    featureStyleText: 'Pick from 16 coats, eye colours, keyboard shades and glow colours in the tray menu.',
    featureRestTitle: 'Knows when to rest',
    featureRestText: 'After a quiet stretch, the cat settles down and takes a little nap.',
    privacyEyebrow: 'Your keys stay yours',
    privacyTitle: 'Input is used locally for the animation.',
    privacyText: 'Lapotype reacts to keyboard and mouse events on your computer. The app uses them to animate the cat and does not send your typed content to a server.',
    faqEyebrow: 'A few quick answers',
    faqTitle: 'Good to know.',
    faqDownloadQuestion: 'Where do I download lapotype?',
    faqDownloadAnswer: 'Use the Download button to open the latest GitHub release. The Windows portable build is available there.',
    faqSettingsQuestion: 'How do I change the cat or colours?',
    faqSettingsAnswer: 'Open the lapotype tray menu near the clock. Choose a coat, eye colour, keyboard colour, key glow or screen corner.',
    faqHiddenQuestion: 'Can I hide key labels?',
    faqHiddenAnswer: 'Yes. Turn on Hidden mode in the tray menu to hide pop-up letters and keyboard labels.',
    closingEyebrow: 'Ready for a tiny desk buddy?',
    closingTitle: 'Give your keyboard a cat.',
    footerNote: 'A small desktop cat. Made for curious hands and busy keyboards.'
  },
  ru: {
    pageTitle: 'lapotype — маленький кот для рабочего стола',
    pageDescription: 'Познакомьтесь с lapotype: маленьким настольным котом, который следит за курсором и повторяет нажатия клавиш.',
    brandLabel: 'На главную lapotype',
    navLabel: 'Основная навигация',
    languageLabel: 'Язык',
    artLabel: 'Иллюстрация настольного компаньона lapotype',
    navFeatures: 'Возможности',
    navPrivacy: 'Приватность',
    navFaq: 'Вопросы',
    heroEyebrow: 'Маленький компаньон для рабочего стола',
    heroTitle: 'Крошечный кот, который не отстаёт.',
    heroDescription: 'Lapotype следит за курсором, повторяет движения лапами за вашей печатью и нажимает клавиши на своей мини-клавиатуре. Немного компании за компьютером.',
    downloadButton: 'Скачать',
    buyButton: 'Купить',
    heroNote: 'Portable-версия для Windows · Установка не нужна',
    artKey: 'нажатие клавиши',
    artMouse: 'клик мышью',
    artCaption: 'Всегда рядом и никуда не спешит.',
    featuresEyebrow: 'Маленькие реакции с характером',
    featuresTitle: 'Рабочий стол становится живее.',
    featureKeysTitle: 'Печатает вместе с вами',
    featureKeysText: 'Нажмите клавишу — кот пошевелит лапой, а соответствующая клавиша подсветится.',
    featureMouseTitle: 'Следит за мышью',
    featureMouseText: 'Кот провожает курсор взглядом и реагирует на нажатия левой и правой кнопок.',
    featureStyleTitle: 'Настройте под себя',
    featureStyleText: 'Выберите один из 16 окрасов, цвет глаз, клавиатуры и подсветки в меню трея.',
    featureRestTitle: 'Умеет отдыхать',
    featureRestText: 'Когда вокруг тихо, кот устраивается поудобнее и немного дремлет.',
    privacyEyebrow: 'Ваши нажатия остаются вашими',
    privacyTitle: 'Ввод используется локально для анимации.',
    privacyText: 'Lapotype реагирует на события клавиатуры и мыши на вашем компьютере. Приложение использует их для анимации и не отправляет введённый текст на сервер.',
    faqEyebrow: 'Коротко о главном',
    faqTitle: 'Полезно знать.',
    faqDownloadQuestion: 'Где скачать lapotype?',
    faqDownloadAnswer: 'Кнопка «Скачать» ведёт на страницу последнего релиза GitHub. Там доступна portable-сборка для Windows.',
    faqSettingsQuestion: 'Как изменить кота или цвета?',
    faqSettingsAnswer: 'Откройте меню lapotype рядом с часами и выберите окрас, цвет глаз, клавиатуры, подсветки или угол экрана.',
    faqHiddenQuestion: 'Можно скрыть подписи клавиш?',
    faqHiddenAnswer: 'Да. Включите Hidden mode в меню трея, чтобы скрыть всплывающие буквы и подписи клавиш.',
    closingEyebrow: 'Готовы поселить кота на рабочем столе?',
    closingTitle: 'Подарите клавиатуре кота.',
    footerNote: 'Маленький кот для рабочего стола и занятых клавиатур.'
  }
};

function setLanguage(language) {
  const selectedCopy = copy[language] || copy.en;
  document.documentElement.lang = language;
  document.title = selectedCopy.pageTitle;
  document.querySelector('meta[name="description"]').content = selectedCopy.pageDescription;

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    if (selectedCopy[key]) element.textContent = selectedCopy[key];
  });

  document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    if (selectedCopy[key]) element.setAttribute('aria-label', selectedCopy[key]);
  });

  document.querySelectorAll('[data-language]').forEach((button) => {
    const isActive = button.dataset.language === language;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
}

document.querySelectorAll('[data-language]').forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.language));
});
