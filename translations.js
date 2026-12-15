/* English remains in the HTML so the page works without JavaScript. */
(() => {
  const translations = {
    '.skip-link': 'Aller au contenu',
    '.site-nav a': ['Expérience', 'Compétences', 'À propos', 'Contact'],
    '.hero-kicker': 'Développeur .NET full-stack',
    '.role': 'Développeur logiciel II chez <strong>Genetec</strong> · Canada',
    '.hero-copy': 'Je développe des logiciels de contrôle d’accès pour des entreprises du Fortune 500. Je travaille sur les services .NET, les interfaces React et les pipelines de mise en production.',
    '.hero-actions a[href^="mailto:"] span, .contact-actions a[href^="mailto:"] span': 'Écrire à Nick',
    '.contact-actions a[href*="linkedin.com"]': 'Me contacter sur LinkedIn',
    '.impact-title': 'Résultats clés',
    '.proof-strip details p': [
      'Chez Genetec, j’ai dirigé une révision des tests de régression avec l’aide de l’IA. Nous avons réduit de 60 % le nombre de tests exécutés à chaque livraison.',
      'J’ai corrigé des problèmes dans nos pipelines Azure CI/CD et amélioré leur fiabilité. Les builds prennent moitié moins de temps, ce qui accélère le retour aux développeurs.',
      'Une application embarquée manquait de mémoire en production. J’ai résolu le problème en réduisant son empreinte mémoire de 40 %.'
    ],
    '.proof-strip .metric': ['de tests en moins par livraison', 'de temps en moins par build Azure', 'de mémoire utilisée en moins'],
    '.section-index .label': ['Parcours', 'Compétences', 'À propos', 'Contact'],
    '#experience-title': 'Expérience',
    '.experience-meta h3': ['Développeur logiciel II', 'Développeur logiciel'],
    '.experience-meta .period': ['janv. 2026 - aujourd’hui', 'juin 2024 - janv. 2026'],
    '.experience-row:first-child .lede-list li > span:last-child': [
      'Développement et maintenance de logiciels de contrôle d’accès en C#/.NET et React utilisés par des entreprises du Fortune 500.',
      'Réduction de <strong>50 %</strong> du temps de build Azure CI/CD grâce à des corrections de pipelines et à des améliorations de fiabilité.',
      'Direction de l’optimisation des tests de régression assistée par IA, réduisant de <strong>60 %</strong> le volume de tests de livraison.',
      'Refonte de scénarios de tests automatisés fragiles, rendant certaines exécutions <strong>jusqu’à 50 %</strong> plus rapides et plus stables.',
      'Présentation régulière de techniques pratiques d’IA, notamment l’utilisation efficace des jetons, à <strong>plus de 30</strong> membres des équipes de R&amp;D.',
      'Mentorat de <strong>6</strong> développeurs juniors et stagiaires lors de leur intégration, des revues de code et de l’accompagnement technique quotidien.',
      'Obtention de la <strong>1re place</strong> à une compétition de cybersécurité de type capture du drapeau.'
    ],
    '.experience-row:nth-child(2) .lede-list li > span:last-child': [
      'Obtention de la <strong>1re place</strong> à un hackathon d’entreprise avec un projet qui a influencé la feuille de route du produit.',
      'Réduction de <strong>40 %</strong> de l’empreinte mémoire d’une application embarquée, résolvant un problème critique de mémoire en production.',
      'Découverte de <strong>5</strong> vulnérabilités grâce aux revues de code et aux évaluations de sécurité.',
      'Diagnostic et résolution de <strong>plus de 10</strong> bogues de production signalés par les clients, en collaboration avec les équipes en contact avec eux.'
    ],
    '#skills-title': 'Outils et technologies',
    '.skills-group summary': ['Backend', 'Frontend', 'Bases de données et mise en cache', 'Infonuagique et DevOps', 'Outils', 'Tests et pratiques', 'Compétences interpersonnelles', 'Langues'],
    '.skills-group:nth-child(3) .chip': ['SQL', 'T-SQL', 'MySQL', 'NoSQL', 'Redis'],
    '.skills-group:nth-child(4) .chip:last-child': 'Pipelines CI/CD',
    '.skills-group:nth-child(5) .chip:last-child': 'Agile (Scrum, Kanban)',
    '.skills-group:nth-child(6) .chip': ['Tests (unitaires, intégration, bout en bout)', 'Revues de code', 'Optimisation des performances'],
    '.skills-group:nth-child(7) .chip': ['Résolution de problèmes', 'Collaboration interfonctionnelle', 'Mentorat', 'Communication', 'Priorisation'],
    '.skills-group:nth-child(8) .chip': ['Anglais', 'Français'],
    '#about-title': 'Ma façon de travailler',
    '.about-intro > p:last-child': 'Je travaille en français et en anglais, du développement produit à la mise en production. J’accompagne les développeurs pendant leur intégration et les revues de code, et je partage mes apprentissages avec les autres équipes de R&D.',
    '.about-panel div > span': ['Formation', 'Résultats scolaires', 'Langues'],
    '.about-panel div > strong': ['Baccalauréat en informatique', 'Moyenne de 3,99 / 4,00', 'Anglais et français'],
    '.about-panel div > p': ['Université Ferdowsi, spécialisation en génie logiciel. Juillet 2023.', 'Premier de ma promotion selon la moyenne.', 'Maîtrise de l’anglais et du français.'],
    '#contact-title': 'Restons en contact.',
    '[data-copy-email]': 'Copier le courriel',
    '.site-footer p:last-child': 'Développeur logiciel II · Canada'
  };

  const entries = Object.entries(translations).flatMap(([selector, french]) =>
    [...document.querySelectorAll(selector)].map((element, index) => ({
      element,
      en: element.innerHTML,
      fr: Array.isArray(french) ? french[index] : french
    }))
  );
  const button = document.querySelector('[data-language-toggle]');
  let language = 'en';
  try { language = localStorage.getItem('language') === 'fr' ? 'fr' : 'en'; } catch (_) { /* Storage is optional. */ }

  function setLanguage(next) {
    language = next;
    document.documentElement.lang = language;
    entries.forEach(({ element, en, fr }) => { element.innerHTML = language === 'fr' ? fr : en; });
    button.querySelector('span').textContent = language === 'en' ? 'FR' : 'EN';
    button.lang = language === 'en' ? 'fr' : 'en';
    button.setAttribute('aria-label', language === 'en' ? 'Passer en français' : 'Switch to English');
    document.querySelector('.site-nav').setAttribute('aria-label', language === 'fr' ? 'Navigation principale' : 'Primary navigation');
    document.querySelector('.nav-toggle').setAttribute('aria-label', language === 'fr' ? 'Afficher ou masquer la navigation' : 'Toggle navigation');
    document.querySelector('.brand').setAttribute('aria-label', language === 'fr' ? 'Nick Moein, accueil' : 'Nick Moein home');
    document.querySelector('.proof-strip').setAttribute('aria-label', language === 'fr' ? 'Résultats mesurables' : 'Measured results');
    document.querySelector('.contact-links').setAttribute('aria-label', language === 'fr' ? 'Liens vers les profils' : 'Profile links');
    const status = document.querySelector('[data-copy-status]');
    status.textContent = '';
    status.classList.remove('is-shown');
    try { localStorage.setItem('language', language); } catch (_) { /* Storage is optional. */ }
  }
  button.addEventListener('click', () => setLanguage(language === 'en' ? 'fr' : 'en'));
  if (language === 'fr') setLanguage(language);
})();
