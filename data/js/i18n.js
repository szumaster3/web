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
      'meta.interface': 'RuneScape revision 578 interface editor with integrated CS2 decompiler, compiler and event argument editing. Create, edit and preview IF3 interfaces directly in the cache.',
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
      'interface.card': 'Create, edit and preview revision 578 interfaces with integrated CS2 script and event editing.',
      'interface.hero': 'Originally created by Shnek, rewritten in Kotlin and adapted for RuneScape revision 578. Edit IF3 interfaces, their components and CS2 scripts directly in the cache.',
      'interface.version': 'Version 1.0.36 · Revision 578',
      'interface.download': 'Download v1.0.36',
      'interface.preview': 'Editor preview',
      'interface.image.alt': 'Interface Editor preview showing the component tree, interface preview and property editor.',
      'interface.image.caption': 'Click the screenshot to view it at full resolution.',
      'interface.features': 'Features',
      'interface.feature.1': 'Native revision 578 IF3 decoding and encoding with rs-cache-library 6.8.1.',
      'interface.feature.2': 'Real-time interface preview, drag-and-drop positioning, resizing, zoom, alignment and grid controls.',
      'interface.feature.3': 'Component management, tree and list navigation, custom component names and compatible name hashes.',
      'interface.feature.4': 'Integrated CS2 decompiler, source editor and compiler with script creation and duplication.',
      'interface.feature.5': 'CS2 event hooks and typed argument editing, including sprite and model selectors, color pickers and widget references.',
      'interface.feature.6': 'Advanced search across interfaces, resource IDs, script arguments and saved CS2 references.',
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
      'interface.config': 'Extract the ZIP, set the cache path in config.toml and launch the JAR. Back up your cache manually before editing.',
      'interface.validation': 'Binary round-trip audits confirmed byte-for-byte equivalence for all 31,390 IF3 components and 2,833 CS2 scripts in the tested revision 578 cache. This validates binary decoding and encoding, not byte-identical recompilation of every decompiled script.',
      'interface.cs2.limit': 'CS2 source editing uses signature validation; event arguments with unresolved types are displayed as raw values. The visual preview does not execute arbitrary client scripts or server logic.',
      'interface.feature.7': 'Sprite and 3D model libraries with previews, import, export and asset selection; cache font preview.',
      'interface.feature.8': 'Fixed, resizable, full-screen, sidebar and overlay preview modes, including inventory previews.',
      'interface.feature.9': 'Undo/Redo, activity logs, manual cache backups and centralized TOML path configuration.',
      'interface.feature.10': 'Interface import/export, component copying, cross-cache transfers, definition dumps and transparent PNG screenshots.',
      'interface.change.136.1': 'Fixed newly assigned CS2 scripts being lost when saving interface components.',
      'interface.change.136.2': 'Scripts without arguments are assigned immediately. Scripts with arguments are assigned after the arguments are validated.',
      'interface.change.135.1': 'Added an integrated CS2 decompiler, source editor and compiler, with syntax highlighting, validation, script creation, duplication and saving to cache index 12.',
      'interface.change.135.2': 'Added script selection by name or ID, event hook editing, typed argument values and transmit filter management.',
      'interface.change.135.3': 'Added automatic argument type inference from CS2 usage, with sprite thumbnails, color previews, named widget references and existing sprite/model pickers.',
      'interface.change.135.4': 'Added script usage lookup for saved interface hooks and direct CS2 calls; unresolved dynamic references remain separate.',
      'interface.change.135.5': 'Added component name resolution from index 3 hash names, custom names and compatible hash generation.',
      'interface.change.135.6': 'Unified the CS2 listener grid with the property editor, restored compact 21 px rows and improved scrolling, asset selection and preview sizing.',
      'interface.change.135.7': 'Improved responsiveness with asynchronous signature and asset lookups, bounded LRU caches, generation-based refresh and reuse of unchanged UI rows.',
      'interface.change.135.8': 'Replaced config.properties with config.toml, centralized import, export and dump paths, and switched to manual cache backups.',
      'interface.change.135.9': 'Binary round-trip audits confirmed byte-for-byte matches for 31,390 IF3 components and 2,833 CS2 scripts in the tested revision 578 cache.',
      'interface.change.135.10': 'Updated the About dialog, credits and editor documentation.',
      'interface.more.releases': 'View all release notes',
      'interface.version': 'Version {version} · (Revision 578)',
	  'interface.download': 'Download v{version}',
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
      'meta.interface': 'Edytor interfejsów RuneScape w rewizji 578 ze zintegrowanym dekompilatorem, kompilatorem CS2 i edycją argumentów zdarzeń. Twórz, edytuj i podglądaj interfejsy IF3 bezpośrednio w cache.',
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
      'interface.card': 'Twórz, edytuj i podglądaj interfejsy rewizji 578 ze zintegrowaną edycją skryptów i zdarzeń CS2.',
      'interface.hero': 'Pierwotnie stworzony przez Shneka, przepisany na Kotlin i dostosowany do rewizji 578 RuneScape. Edytuj interfejsy IF3, ich komponenty oraz skrypty CS2 bezpośrednio w cache.',
      'interface.version': 'Wersja 1.0.36 · Rewizja 578',
      'interface.download': 'Pobierz v1.0.36',
      'interface.preview': 'Podgląd edytora',
      'interface.image.alt': 'Edytor interfejsów z drzewem komponentów, podglądem interfejsu i edytorem właściwości.',
      'interface.image.caption': 'Kliknij zrzut ekranu, aby wyświetlić go w pełnej rozdzielczości.',
      'interface.features': 'Funkcje',
      'interface.feature.1': 'Natywne dekodowanie i kodowanie IF3 rewizji 578 z biblioteką rs-cache-library 6.8.1.',
      'interface.feature.2': 'Podgląd interfejsów na żywo, przeciąganie, zmiana rozmiaru, powiększanie, wyrównywanie i ustawienia siatki.',
      'interface.feature.3': 'Zarządzanie komponentami, nawigacja w drzewie i na liście, własne nazwy komponentów oraz zgodne hashe nazw.',
      'interface.feature.4': 'Zintegrowany dekompilator, edytor kodu i kompilator CS2 oraz tworzenie i duplikowanie skryptów.',
      'interface.feature.5': 'Obsługa zdarzeń CS2 i edycja typowanych argumentów, w tym selektory sprite’ów i modeli, wybór kolorów oraz odwołania do komponentów.',
      'interface.feature.6': 'Zaawansowane wyszukiwanie w interfejsach, identyfikatorach zasobów, argumentach skryptów i zapisanych odwołaniach CS2.',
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
      'interface.config': 'Rozpakuj ZIP, ustaw ścieżkę do cache w config.toml i uruchom plik JAR. Przed edycją wykonaj ręczną kopię zapasową cache.',
      'interface.validation': 'Testy binarnego round-trip potwierdziły zgodność bajt po bajcie wszystkich 31 390 komponentów IF3 oraz 2 833 skryptów CS2 w badanym cache rewizji 578. Dotyczy to dekodowania i kodowania binarnego, a nie identyczności bajtowej po ponownej kompilacji każdego zdekompilowanego skryptu.',
      'interface.cs2.limit': 'Edycja kodu CS2 korzysta z walidacji sygnatur; argumenty zdarzeń o nierozpoznanym typie są wyświetlane jako surowe wartości. Podgląd nie wykonuje dowolnych skryptów klienta ani logiki serwera.',
      'interface.feature.7': 'Biblioteki sprite’ów i modeli 3D z podglądem, importem, eksportem i wyborem zasobów oraz podgląd czcionek cache.',
      'interface.feature.8': 'Tryby podglądu Fixed, Resizable, pełnoekranowy, boczny i Overlay, w tym podgląd ekwipunku.',
      'interface.feature.9': 'Cofanie i ponawianie zmian, logi aktywności, ręczne kopie zapasowe cache oraz wspólna konfiguracja ścieżek w TOML.',
      'interface.feature.10': 'Import i eksport interfejsów, kopiowanie komponentów, przenoszenie między cache, eksport definicji i zrzuty PNG z przezroczystością.',
      'interface.change.136.1': 'Naprawiono utratę nowo przypisanych skryptów CS2 podczas zapisywania komponentów interfejsu.',
      'interface.change.136.2': 'Skrypty bez argumentów są przypisywane natychmiast, a skrypty z argumentami po ich zatwierdzeniu.',
      'interface.change.135.1': 'Dodano zintegrowany dekompilator, edytor kodu i kompilator CS2 z kolorowaniem składni, walidacją, tworzeniem, duplikowaniem i zapisem skryptów do indeksu 12.',
      'interface.change.135.2': 'Dodano wybór skryptów według nazwy lub ID, edycję zdarzeń, typowanych wartości argumentów i filtrów zmian.',
      'interface.change.135.3': 'Dodano automatyczne rozpoznawanie typów argumentów na podstawie użycia w CS2, miniatury sprite’ów, podgląd kolorów, nazwy komponentów oraz istniejące selektory sprite’ów i modeli.',
      'interface.change.135.4': 'Dodano wyszukiwanie użyć skryptów w zapisanych zdarzeniach interfejsów i bezpośrednich wywołaniach CS2; nierozwiązane odwołania dynamiczne są prezentowane osobno.',
      'interface.change.135.5': 'Dodano rozpoznawanie nazw komponentów na podstawie hashy indeksu 3, własne nazwy i generowanie zgodnych hashy.',
      'interface.change.135.6': 'Ujednolicono wygląd panelu zdarzeń CS2 z edytorem właściwości, przywrócono wiersze 21 px oraz poprawiono przewijanie, wybór zasobów i rozmiar podglądu.',
      'interface.change.135.7': 'Poprawiono responsywność przez asynchroniczne wyszukiwanie sygnatur i zasobów, ograniczone cache LRU, odświeżanie według generacji danych i ponowne używanie niezmienionych wierszy GUI.',
      'interface.change.135.8': 'Zastąpiono config.properties plikiem config.toml, uporządkowano ścieżki importu, eksportu i dumpów oraz pozostawiono ręczne kopie zapasowe cache.',
      'interface.change.135.9': 'Testy binarnego round-trip potwierdziły zgodność bajt po bajcie 31 390 komponentów IF3 i 2 833 skryptów CS2 w badanym cache rewizji 578.',
      'interface.change.135.10': 'Zaktualizowano okno About, informacje o autorach i źródłach oraz dokumentację edytora.',
      'interface.more.releases': 'Zobacz wszystkie informacje o wydaniach',
      
	  'interface.version': 'Wersja {version} · (Rewizja 578)',
	  'interface.download': 'Pobierz v{version}',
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
