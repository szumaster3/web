(function () {
  'use strict';

  const STORAGE_KEY = 'rs2index.lang';
  const DEFAULT_LANG = 'en';

  const dictionary = {
    en: {
      'skip': 'Skip to content',
      'nav.aria': 'Main navigation',
      'nav.tools': 'Tools',
      'nav.updates': 'Updates',
      'nav.community': 'Community',
      'lang.group': 'Language',

      'title.index': 'RS2 Index - Tools for RS2 modding',
      'title.cache': 'Cache editor - RS2 Index',
      'title.interface': 'Interface editor - RS2 Index',
      'title.model': 'Model viewer - RS2 Index',
      'title.plugin': 'Support panel - RS2 Index',

      'meta.index': 'Open-source tools and plugins for RS2 modding: cache editor, interface editor, model viewer, and release notes.',
      'meta.cache': 'A Kotlin-based cache management suite for higher-revision RS2 caches. Browse, edit, and manage game definitions.',
      'meta.interface': 'An interface editing tool originally created by Shnek and refactored for revision 530. Create and edit game interfaces and their components.',
      'meta.model': 'Oculus is a community-built model viewer for RS2 private servers. Preview 3D models and export them to DAT format.',
      'meta.plugin': 'The Support panel brings an updated legacy client tool to 2009Scape. Administrators and modders can spawn items and NPCs or teleport in-game while testing and debugging.',

      'hero.eyebrow': 'RS2 modding resources',
      'hero.title': 'Tools for<br><span>RS2 modding.</span>',
      'hero.copy': 'Edit caches and interfaces, preview 3D models, and follow the latest releases, all in one place.',
      'hero.explore': 'Explore tools',
      'hero.notes': 'View release notes',

      'tools.title': 'Tools & plugins',
      'tools.sub': 'Browse the available tools and download the latest version of each.',
      'tool.view': 'View tool',
      'map.name': 'RSPSi - Map editor',
      'map.card': 'Edit RS2 maps, terrain and objects.',
      'tool.github': 'View on GitHub',
      'plugin.view': 'View plugin',

      'cache.name': 'Cache editor',
      'cache.card': 'Browse and edit game definitions in higher-revision RS2 caches.',
      'cache.hero': 'A Kotlin-based cache management suite for higher-revision RS2 caches. Browse, edit, and manage game definitions.',
      'interface.name': 'Interface editor',
      'interface.card': 'Create and edit game interfaces and their components. Currently supports revision 530.',
      'interface.hero': 'An interface editing tool originally created by Shnek and refactored for revision 530. Create and edit game interfaces and their components.',
      'model.name': 'Model viewer',
      'model.card': 'Preview models in 3D and export them to DAT format.',
      'model.hero': 'Oculus is a community-built model viewer for RS2 private servers. Preview 3D models and export them to DAT format.',
      'plugin.name': 'Support panel',
      'plugin.card': 'Spawn items and NPCs, or teleport, directly from the 2009Scape client.',
      'plugin.hero': 'The Support panel brings an updated legacy client tool to 2009Scape. Administrators and modders can spawn items and NPCs or teleport in-game while testing and debugging.',

      'updates.title': 'Release notes',
      'updates.sub': 'Changelogs and updates for all projects.',
      'updates.noscript': 'Enable JavaScript to browse the release notes.',
      'updates.aria': 'Release notes pages',
      'updates.picker': 'Release notes page',
      'updates.prev': 'Previous',
      'updates.next': 'Next',
      'updates.page': 'Page {page} of {total}',
      'updates.loading': 'Loading release notes…',
      'updates.empty': 'No release notes yet.',
      'updates.error': 'Release notes could not be loaded. Refresh the page to try again.',

      'community.title': 'Community',
      'private.title': 'Private projects',
      'community.related': 'Related projects',
      'rs2.name': 'RS2 - Revision 578',
      'rs2.description': 'Single-player 2009Scape fork migrated to revision 578 (2009-12-21).',
      'game.name': 'RS2 - Ready to play',
      'game.description': 'Ready-to-play revision 578 with a compiled server, client, cache and bundled Java.',

      'detail.breadcrumb': 'Breadcrumb',
      'detail.tools': 'Tools & plugins',
      'detail.tool': 'Tool',
      'detail.plugin': 'Plugin',
      'detail.downloads': 'Downloads',
      'detail.related': 'More tools & plugins',
      'dl.editor': 'Download Editor.zip',
      'dl.oculus': 'Download oculus.zip',
      'dl.plugin': 'Download plugin',
      'dl.releases': 'View releases',
      'dl.source': 'Source code',

      'footer.copy': '&copy; 2026 <a href="https://github.com/szumaster3">szumaster</a> · Template based on a design by <a href="https://vikpe.org/">vikpe</a>',
      'footer.top': 'Back to top',
      'footer.disclaimer': 'This site is not affiliated with or endorsed by Jagex Ltd.'
    },

    pl: {
      'skip': 'Przejdź do treści',
      'nav.aria': 'Nawigacja główna',
      'nav.tools': 'Narzędzia',
      'nav.updates': 'Aktualizacje',
      'nav.community': 'Społeczność',
      'lang.group': 'Język',

      'title.index': 'RS2 Index - Narzędzia do moddingu RS2',
      'title.cache': 'Edytor cache - RS2 Index',
      'title.interface': 'Edytor interfejsów - RS2 Index',
      'title.model': 'Przeglądarka modeli - RS2 Index',
      'title.plugin': 'Panel wsparcia - RS2 Index',

      'meta.index': 'Otwartoźródłowe narzędzia i wtyczki do moddingu RS2: edytor cache, edytor interfejsów, przeglądarka modeli i informacje o wydaniach.',
      'meta.cache': 'Pakiet do zarządzania cache napisany w Kotlinie, dla cache nowszych rewizji RS2. Przeglądaj, edytuj i zarządzaj definicjami gry.',
      'meta.interface': 'Narzędzie do edycji interfejsów, pierwotnie stworzone przez Shneka i przebudowane pod rewizję 530. Twórz i edytuj interfejsy gry oraz ich komponenty.',
      'meta.model': 'Oculus to przeglądarka modeli dla prywatnych serwerów RS2, tworzona przez społeczność. Podglądaj modele 3D i eksportuj je do formatu DAT.',
      'meta.plugin': 'Panel wsparcia przenosi zaktualizowane narzędzie ze starszego klienta do 2009Scape. Administratorzy i modderzy mogą podczas testów tworzyć przedmioty i NPC-e lub teleportować się w grze.',

      'hero.eyebrow': 'Zasoby do moddingu RS2',
      'hero.title': 'Narzędzia do<br><span>moddingu RS2.</span>',
      'hero.copy': 'Edytuj cache i interfejsy, podglądaj modele 3D i śledź najnowsze wydania, wszystko w jednym miejscu.',
      'hero.explore': 'Zobacz narzędzia',
      'hero.notes': 'Zobacz informacje o wydaniach',

      'tools.title': 'Narzędzia i wtyczki',
      'tools.sub': 'Przeglądaj dostępne narzędzia i pobierz najnowszą wersję każdego z nich.',
      'tool.view': 'Zobacz narzędzie',
      'map.name': 'RSPSi - Edytor map',
      'map.card': 'Edytuj mapy, teren i obiekty RS2.',
      'tool.github': 'Zobacz na GitHubie',
      'plugin.view': 'Zobacz wtyczkę',

      'cache.name': 'Edytor cache',
      'cache.card': 'Przeglądaj i edytuj definicje gry w cache nowszych rewizji RS2.',
      'cache.hero': 'Pakiet do zarządzania cache napisany w Kotlinie, dla cache nowszych rewizji RS2. Przeglądaj, edytuj i zarządzaj definicjami gry.',
      'interface.name': 'Edytor interfejsów',
      'interface.card': 'Twórz i edytuj interfejsy gry oraz ich komponenty. Obecnie obsługuje rewizję 530.',
      'interface.hero': 'Narzędzie do edycji interfejsów, pierwotnie stworzone przez Shneka i przebudowane pod rewizję 530. Twórz i edytuj interfejsy gry oraz ich komponenty.',
      'model.name': 'Przeglądarka modeli',
      'model.card': 'Podglądaj modele w 3D i eksportuj je do formatu DAT.',
      'model.hero': 'Oculus to przeglądarka modeli dla prywatnych serwerów RS2, tworzona przez społeczność. Podglądaj modele 3D i eksportuj je do formatu DAT.',
      'plugin.name': 'Panel wsparcia',
      'plugin.card': 'Twórz przedmioty i NPC-e lub teleportuj się bezpośrednio z klienta 2009Scape.',
      'plugin.hero': 'Panel wsparcia przenosi zaktualizowane narzędzie ze starszego klienta do 2009Scape. Administratorzy i modderzy mogą podczas testów tworzyć przedmioty i NPC-e lub teleportować się w grze.',

      'updates.title': 'Informacje o wydaniach',
      'updates.sub': 'Lista zmian i aktualizacje wszystkich projektów.',
      'updates.noscript': 'Włącz JavaScript, aby przeglądać informacje o wydaniach.',
      'updates.aria': 'Strony informacji o wydaniach',
      'updates.picker': 'Strona informacji o wydaniach',
      'updates.prev': 'Poprzednia',
      'updates.next': 'Następna',
      'updates.page': 'Strona {page} z {total}',
      'updates.loading': 'Ładowanie informacji o wydaniach…',
      'updates.empty': 'Brak informacji o wydaniach.',
      'updates.error': 'Nie udało się wczytać informacji o wydaniach. Odśwież stronę i spróbuj ponownie.',

      'community.title': 'Społeczność',
      'private.title': 'Projekty prywatne',
      'community.related': 'Powiązane projekty',
      'rs2.name': 'RS2 - Kod źródłowy',
      'rs2.description': 'Jednoosobowy fork 2009Scape przeniesiony do rewizji 578 (2009-12-21).',
      'game.name': 'RS2 - Gotowa paczka single-player',
      'game.description': 'Gotowa do gry rewizja 578 ze skompilowanym serwerem, klientem, cache i dołączoną Javą.',

      'detail.breadcrumb': 'Ścieżka nawigacji',
      'detail.tools': 'Narzędzia i wtyczki',
      'detail.tool': 'Narzędzie',
      'detail.plugin': 'Wtyczka',
      'detail.downloads': 'Pobieranie',
      'detail.related': 'Więcej narzędzi i wtyczek',
      'dl.editor': 'Pobierz Editor.zip',
      'dl.oculus': 'Pobierz oculus.zip',
      'dl.plugin': 'Pobierz wtyczkę',
      'dl.releases': 'Zobacz wydania',
      'dl.source': 'Kod źródłowy',

      'footer.copy': '&copy; 2026 <a href="https://github.com/szumaster3">szumaster</a> · Szablon oparty na projekcie autorstwa <a href="https://vikpe.org/">vikpe</a>',
      'footer.top': 'Wróć na górę',
      'footer.disclaimer': 'Ta strona nie jest powiązana z firmą Jagex Ltd ani przez nią popierana.'
    }
  };

  function readStored() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value && dictionary[value] ? value : null;
    } catch {
      return null;
    }
  }

  function writeStored(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage can be unavailable (private mode, file://); the choice then lasts for this page view only */
    }
  }

  let current = readStored() || DEFAULT_LANG;

  function t(key, params) {
    let text = (dictionary[current] && dictionary[current][key]) ?? dictionary[DEFAULT_LANG][key] ?? key;
    if (params) {
      text = text.replace(/\{(\w+)\}/g, (match, name) => (name in params ? params[name] : match));
    }
    return text;
  }

  function apply() {
    document.documentElement.lang = current;

    for (const element of document.querySelectorAll('[data-i18n]')) {
      element.textContent = t(element.dataset.i18n);
    }
    for (const element of document.querySelectorAll('[data-i18n-html]')) {
      element.innerHTML = t(element.dataset.i18nHtml); // trusted strings from the dictionary above
    }
    for (const element of document.querySelectorAll('[data-i18n-attr]')) {
      for (const pair of element.dataset.i18nAttr.split(';')) {
        const [attribute, key] = pair.split(':').map(part => part.trim());
        if (attribute && key) element.setAttribute(attribute, t(key));
      }
    }
    for (const button of document.querySelectorAll('.lang-btn')) {
      button.setAttribute('aria-pressed', String(button.dataset.lang === current));
    }
  }

  function setLang(lang) {
    if (!dictionary[lang] || lang === current) return;
    current = lang;
    writeStored(lang);
    apply();
    document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang } }));
  }

  window.i18n = {
    t,
    setLang,
    get lang() { return current; }
  };

  function init() {
    for (const button of document.querySelectorAll('.lang-btn')) {
      button.addEventListener('click', () => setLang(button.dataset.lang));
    }
    apply();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
