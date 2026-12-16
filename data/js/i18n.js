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

      'title.index': 'RS2 Index - RuneScape fan projects',
      'title.cache': 'Cache editor - RS2 Index',
      'title.interface': 'Interface editor - RS2 Index',
      'title.model': 'Model viewer - RS2 Index',
      'title.plugin': 'Support panel - RS2 Index',

      'meta.index': 'An independent RuneScape fan site dedicated to personal RS2 projects, game reimplementations, development tools and community resources.',
      'meta.cache': 'A Kotlin-based cache management suite for higher-revision RS2 caches. Browse, edit, and manage game definitions.',
      'meta.interface': 'A RuneScape interface editor originally created by Shnek, rewritten in Kotlin and adapted for revision 578. Create, edit and preview game interfaces.',
      'meta.model': 'Oculus is a community-built model viewer for RS2 private servers. Preview 3D models and export them to DAT format.',
      'meta.plugin': 'The Support panel brings an updated legacy client tool to 2009Scape. Administrators and modders can spawn items and NPCs or teleport in-game while testing and debugging.',

      'hero.eyebrow': 'Independent fan projects',
      'hero.title': 'Exploring the world of<br><span>RuneScape.</span>',
      'hero.copy': 'An unofficial fan site dedicated to personal projects inspired by RuneScape, with a focus on RS2 reimplementations, game development tools and preserving the classic game experience.',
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
      'cache.hero': 'A Kotlin-based cache editor for higher-revision RS2 caches, including revision 578. Browse and edit item definitions, parameters, models, recolours and inventory options, and export data to TXT or DAT.',
      'cache.preview': 'Editor preview',
      'cache.image.alt': 'Cache editor showing the Cooking cape item definition, inventory options and recolour editor in revision 578.',
      'cache.image.caption': 'Click the screenshot to view it at full resolution.',
      'interface.name': 'Interface editor',
      'interface.card': 'Create, edit and preview game interfaces and their components. Supports revision 578.',
      'interface.hero': 'Originally created by Shnek, rewritten in Kotlin and adapted for RuneScape revision 578. Create, edit, preview and manage game interfaces and their components directly in the cache.',
      'interface.version': 'Version 1.0.34 · Revision 578',
      'interface.download': 'Download v1.0.34',
      'interface.preview': 'Editor preview',
      'interface.image.alt': 'Interface Editor 1.0.34 showing the component tree, interface preview and property editor.',
      'interface.image.caption': 'Click the screenshot to view it at full resolution.',
      'interface.features': 'Features',
      'interface.feature.1': 'Create and edit interfaces and component properties with a live preview, tree and list navigation.',
      'interface.feature.2': 'Tab, Fixed and Full Screen preview modes, zoom, grid and component positioning.',
      'interface.feature.3': 'Sprite, model and color pickers, font preview, and component copying between interfaces with Ctrl+C / Ctrl+V.',
      'interface.feature.4': 'Undo/Redo, activity logs, cache backups and configurable export paths.',
      'interface.feature.5': 'Human-readable definition dumps for items, models, sprites, interfaces, CS2 scripts and font metrics.',
      'interface.feature.6': 'Cache management powered by rs-cache-library 6.8.1.',
      'interface.requirements': 'Requirements',
      'interface.java': 'Java 8 or later.',
      'interface.cache': 'A compatible RuneScape revision 578 cache (not included).',
      'interface.archive': 'Historical caches are available from the',
      'interface.changelog': 'Changelog',
      'interface.change.1': 'Migrated to revision 578, replaced the legacy com.alex cache backend with rs-cache-library 6.8.1, and updated IF3 decoding and encoding.',
      'interface.change.2': 'Refactored the editor UI into smaller classes, reorganized the toolbar and menus, and separated screen modes from the window layout.',
      'interface.change.3': 'Added Ctrl+C / Ctrl+V component copying, expanded Undo/Redo to component properties and pickers, and added save/discard options on exit.',
      'interface.change.4': 'Added decoded TXT definition dumps and configurable output paths for dumps, exports and backups.',
      'interface.change.5': 'Added live activity logs with selection tracking, selectable history, TXT saving, clipboard copying and clearing; improved the font preview dialog.',
      'interface.more.releases': 'View all release notes',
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

      'title.index': 'RS2 Index - Fanowskie projekty RuneScape',
      'title.cache': 'Edytor cache - RS2 Index',
      'title.interface': 'Edytor interfejsów - RS2 Index',
      'title.model': 'Przeglądarka modeli - RS2 Index',
      'title.plugin': 'Panel wsparcia - RS2 Index',

      'meta.index': 'Niezależna strona fanowska poświęcona prywatnym projektom RS2, reimplementacji gry, narzędziom deweloperskim i zasobom społeczności.',
      'meta.cache': 'Pakiet do zarządzania cache napisany w Kotlinie, dla cache nowszych rewizji RS2. Przeglądaj, edytuj i zarządzaj definicjami gry.',
      'meta.interface': 'Edytor interfejsów RuneScape, pierwotnie stworzony przez Shneka, przepisany na Kotlin i dostosowany do rewizji 578. Twórz, edytuj i podglądaj interfejsy gry.',
      'meta.model': 'Oculus to przeglądarka modeli dla prywatnych serwerów RS2, tworzona przez społeczność. Podglądaj modele 3D i eksportuj je do formatu DAT.',
      'meta.plugin': 'Panel wsparcia przenosi zaktualizowane narzędzie ze starszego klienta do 2009Scape. Administratorzy i modderzy mogą podczas testów tworzyć przedmioty i NPC-e lub teleportować się w grze.',

      'hero.eyebrow': 'Niezależne projekty fanowskie',
      'hero.title': 'Odkrywamy świat<br><span>RuneScape.</span>',
      'hero.copy': 'Nieoficjalna strona fanowska poświęcona prywatnym projektom inspirowanym RuneScape, ze szczególnym naciskiem na reimplementację RS2, narzędzia deweloperskie i zachowanie klasycznego charakteru gry.',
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
      'cache.hero': 'Edytor cache napisany w Kotlinie, przeznaczony dla nowszych rewizji RS2, w tym 578. Przeglądaj i edytuj definicje przedmiotów, parametry, modele, kolory oraz opcje ekwipunku i eksportuj dane do TXT lub DAT.',
      'cache.preview': 'Podgląd edytora',
      'cache.image.alt': 'Edytor cache z definicją przedmiotu Cooking cape, opcjami ekwipunku i edytorem kolorów w rewizji 578.',
      'cache.image.caption': 'Kliknij zrzut ekranu, aby wyświetlić go w pełnej rozdzielczości.',
      'interface.name': 'Edytor interfejsów',
      'interface.card': 'Twórz, edytuj i podglądaj interfejsy gry oraz ich komponenty. Obsługuje rewizję 578.',
      'interface.hero': 'Pierwotnie stworzony przez Shneka, przepisany na Kotlin i dostosowany do rewizji 578 RuneScape. Twórz, edytuj, podglądaj i zarządzaj interfejsami gry oraz ich komponentami bezpośrednio w cache.',
      'interface.version': 'Wersja 1.0.34 · Rewizja 578',
      'interface.download': 'Pobierz v1.0.34',
      'interface.preview': 'Podgląd edytora',
      'interface.image.alt': 'Edytor interfejsów 1.0.34 z drzewem komponentów, podglądem interfejsu i edytorem właściwości.',
      'interface.image.caption': 'Kliknij zrzut ekranu, aby wyświetlić go w pełnej rozdzielczości.',
      'interface.features': 'Funkcje',
      'interface.feature.1': 'Tworzenie i edycja interfejsów oraz właściwości komponentów z podglądem na żywo, drzewem i listą komponentów.',
      'interface.feature.2': 'Tryby podglądu Tab, Fixed i Full Screen, powiększanie, siatka i pozycjonowanie komponentów.',
      'interface.feature.3': 'Selektory sprite’ów, modeli i kolorów, podgląd czcionek oraz kopiowanie komponentów między interfejsami za pomocą Ctrl+C / Ctrl+V.',
      'interface.feature.4': 'Cofanie i ponawianie zmian, logi aktywności, kopie zapasowe cache oraz konfigurowalne ścieżki eksportu.',
      'interface.feature.5': 'Eksport czytelnych definicji przedmiotów, modeli, sprite’ów, interfejsów, skryptów CS2 i metryk czcionek do TXT.',
      'interface.feature.6': 'Obsługa cache za pomocą biblioteki rs-cache-library 6.8.1.',
      'interface.requirements': 'Wymagania',
      'interface.java': 'Java 8 lub nowsza.',
      'interface.cache': 'Zgodny cache RuneScape w rewizji 578 (nie jest dołączony).',
      'interface.archive': 'Historyczne wersje cache są dostępne w archiwum',
      'interface.changelog': 'Lista zmian',
      'interface.change.1': 'Migracja do rewizji 578, zastąpienie starego pakietu com.alex biblioteką rs-cache-library 6.8.1 oraz aktualizacja dekodowania i kodowania IF3.',
      'interface.change.2': 'Podział GUI na mniejsze klasy, reorganizacja paska narzędzi i menu oraz oddzielenie trybów podglądu od układu okna.',
      'interface.change.3': 'Kopiowanie komponentów za pomocą Ctrl+C / Ctrl+V, rozszerzenie Undo/Redo na właściwości i selektory oraz dodanie opcji zapisu lub odrzucenia zmian przy zamykaniu programu.',
      'interface.change.4': 'Eksport zdekodowanych definicji do TXT oraz konfiguracja ścieżek dumpów, eksportu i kopii zapasowych.',
      'interface.change.5': 'Logi aktywności na żywo z rejestrowaniem zaznaczeń, zaznaczalną historią, zapisem TXT, kopiowaniem do schowka i czyszczeniem oraz poprawki okna podglądu czcionek.',
      'interface.more.releases': 'Zobacz wszystkie informacje o wydaniach',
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
