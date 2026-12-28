import { ContentUI } from '../interface/translation.interface';

export const CONTENT_UI_DE: ContentUI = {
  HomeButton: {
    AppName: 'DevNotes',
    ariaLabel: {
      goToHome: 'Zur Startseite',
    },
  },
  SearchButton: {
    ariaLabel: {
      openSearch: 'Suchfeld öffnen',
      closeSearch: 'Suchfeld schließen',
      clearSearch: 'Suchfeld leeren',
    },
  },
  ControlUserBadge: {
    ariaLabel: {
      openMenu: 'Benutzermenü öffnen',
      closeMenu: 'Benutzermenü schließen',
    },
  },
  PageNavigation: {
    myArea: 'Mein Bereich',
    favorites: 'Favoriten',
    network: 'Netzwerk',
    community: 'Community',
    ariaLabel: {},
  },
  ControlUserMenu: {
    userProfile: 'Mein Profil',
    accountSettings: 'Konto',
    avatarSettings: 'Avatar',
    appSettings: 'Einstellungen',
    logout: 'Abmelden',
    login: 'Anmelden',
    register: 'Registrieren',
    legal: 'Rechtliches',
    ariaLabel: {},
  },
  Search: {
    search: 'Suche nach Text oder #Tags...',
    filter: 'Suche...',
    escapeHint: 'Drücke Escape, um die Suche zu schließen',
    ariaLabel: {
      startSearch: 'Suche starten',
      closeSearch: 'Suche schließen',
    },
  },
  LegalMobile: {
    imprint: 'Impressum',
    privacy: 'Datenschutz',
    terms: 'Nutzungsbedingungen',
    ariaLabel: {
      legalNav: 'Navigation Rechtliches',
    },
  },
  CreatorLinks: {
    portfolio: 'Portfolio',
    github: 'GitHub',
    contact: 'Kontakt',
    ariaLabel: {
      creatorNav: 'Navigation Ersteller',
    },
  },
  Copyright: {
    creator: 'Mirko Rinke',
    ariaLabel: {
      copyright: 'Copyright',
    },
  },
  LegalLinks: {
    terms: 'Nutzungsbedingungen',
    privacy: 'Datenschutz',
    imprint: 'Impressum',
    ariaLabel: {
      legalNav: 'Navigation Rechtliches',
    },
  },
  Loading: {
    loadingParams: '{element} werden geladen...',
    loading: 'Wird geladen...',
    ariaLabel: {},
  },
  NoResults: {
    noResultsParams: 'Keine {element} gefunden.',
    noResults: 'Keine Ergebnisse gefunden.',
    ariaLabel: {},
  },
  TechTile: {
    ariaLabel: {
      addToFavorites: 'Zu Favoriten hinzufügen',
      removeFromFavorites: 'Aus Favoriten entfernen',
    },
  },
  SectionStepper: {
    ariaLabel: {
      stepperForwardParams: 'Weitere {context} anzeigen',
      stepperForward: 'Weitere anzeigen',
      stepperBackwardParams: 'Vorherige {context} anzeigen',
      stepperBackward: 'Vorherige anzeigen',
    },
  },
  FavoritesRefreshButton: {
    ariaLabel: {
      refreshFavorites: 'Favoriten aktualisieren',
    },
  },
  PostTypes: {
    heading: 'Beitragstyp',
    loading: 'Beitragstypen',
    tile: {
      all_types: {
        title: 'Alle Typen',
        description: 'Alle verfügbaren Beitragstypen auf einen Blick.',
      },
      feedback: {
        title: 'Feedback',
        description: 'Feedback geben & erhalten. Präsentiere deine Projekte und wachse durch wertvolle Rückmeldungen der Community.',
      },
      questions: {
        title: 'Fragen',
        description: 'Fragen & Antworten. Nutze das Wissen der Community für gezielte Fragen und teile deine Expertise.',
      },
      resources: {
        title: 'Ressourcen',
        description: 'Wissensbasis & Ressourcen. Entdecke und teile Materialien, die uns gemeinsam voranbringen.',
      },
      showcase: {
        title: 'Showcase',
        description: 'Projekte & Erfolge. Zeig, woran du arbeitest, und lass dich von den Erfolgen anderer inspirieren.',
      },
      snippets: {
        title: 'Snippets',
        description: 'Code Snippets. Teile hilfreiche Code-Bausteine und entdecke neue Lösungswege.',
      },
      tutorials: {
        title: 'Tutorials',
        description: 'Anleitungen & Tutorials. Finde oder erstelle leicht verständliche Anleitungen für neue Skills.',
      },
    },
    ariaLabel: {
      totalCounts: 'Beiträge verfügbar',
    },
  },
  PostList: {
    posts: 'Beiträge',
    ariaLabel: {},
  },
  PostListQueryBar: {
    moreOptions: 'Weitere Optionen',
    ariaLabel: {
      moreOptions: 'Weitere Optionen Anzeigen',
    },
    languages: {
      languages: 'Tech Stack',
      ariaLabel: {},
    },
    technologies: {
      technologies: 'Tools',
      ariaLabel: {},
    },
    postTypes: {
      postTypes: 'Beitragstypen',
      all_types: 'Alle Typen',
      feedback: 'Feedback',
      questions: 'Fragen',
      resources: 'Ressourcen',
      showcase: 'Showcase',
      snippets: 'Snippets',
      tutorials: 'Tutorials',
      ariaLabel: {},
    },
    category: {
      category: 'Kategorie',
      ariaLabel: {},
    },
    status: {
      status: 'Status',

      published: 'Veröffentlicht',
      draft: 'Entwurf',
      private: 'Privat',
      archived: 'Archiviert',

      ariaLabel: {},
    },
    dateFrom: 'Datum von',
    dateTo: 'Datum bis',
    sort: {
      sort: 'Sortieren',
      '-updated_at': 'Neuste',
      updated_at: 'Älteste',
      '-likes_count': 'Likes',
      ariaLabel: {},
    },
  },
  DropdownComponent: {
    all: 'Alle',
    search: 'Suche über {count} Einträge',
    ariaLabel: {
      results: 'Ergebnisse',
      search: 'Suche über {count} Einträge',
    },
  },
  Datepicker: {
    dateFrom: 'Von:',
    dateTo: 'Bis:',
    ariaLabel: {
      resetDatepicker: 'Datum zurücksetzen',
    },
  },
  PostListElement: {
    ariaLabel: {
      count: {
        comment: '{count} Kommentare',
        like: '{count} Gefällt mir',
      },
      status: {
        draft: 'Beitragsstatus: Entwurf',
        published: 'Beitragsstatus: Veröffentlicht',
        private: 'Beitragsstatus: Privat',
        archived: 'Beitragsstatus: Archiviert',
      },
    },
  },
  SectionPagination: {
    ariaLabel: {
      firstPage: 'Zur ersten Seite',
      previousPage: 'Zur vorherigen Seite',
      nextPage: 'Zur nächsten Seite',
      lastPage: 'Zur letzten Seite',
      page: 'Seite {page}',
    },
  },
  UserAvatarCustomizer: {
    heading: 'Avatar Anpassung',
    subheading: 'Suche dir einen Avatar aus, der zu dir passt.',
    reset: 'Zurücksetzen',
    save: 'Speichern',
    ariaLabel: {
      prev: 'Vorheriger',
      next: 'Nächster',
      randomize: 'Zufällig',
      reset: 'Zurücksetzen',
      save: 'Speichern',
    },
  },
  UserAvatarAlt: {
    mvp_1: 'Gelbe Pixel-Art-Ente mit Kopfhörern vor einem Laptop, im Hintergrund ein Serverraum.',
    mvp_2: 'Steampunk-Quietscheentchen im Pixel-Art-Stil, trägt eine große Fliegerbrille und Werkzeuggürtel mit Schraubenschlüsseln und Fläschchen.',
    mvp_3: 'Gelbe Pixel-Art-Ente mit schwarzem Baseball-Cap, Kopfhörern und dicker schwarzer Nerd-Brille.',
    mvp_4: 'Elegante Pixel-Art-Ente mit rotem Hut, großer Perlenkette und rotem Lippenstift vor einem Büro-Hintergrund.',
    mvp_5: 'Gelbe Pixel-Art-Ente mit finsterem Blick, trägt eine blaue Beanie, Kopfhörer und eine dicke blaue Kette.',
    mvp_6: 'Bunte Pixel-Art-Ente mit farbenfrohem Blumenkranz auf dem Kopf, gemusterten bunten Brillen und passenden Ohrringen.',
    mvp_7: 'Dunkle, violette Pixel-Art-Ente im Goth-Stil, trägt einen kleinen Zylinder mit Schleier, einen Halsring mit Ring und Ohrring vor dunkler Friedhofs-Silhouette.',
    mvp_8: 'Steampunk-Ente im Pixel-Art-Stil mit Zylinder, Zahnrad-Brille, Weste und mechanischen Zahnrädern vor rauchigem Hintergrund.',
    mvp_9: 'Türkisfarbene Pixel-Art-Ente im Zauberer-Outfit, trägt einen spitzen lila Sternen-Hut und einen passenden Umhang, hält einen Zauberstab mit einem leuchtenden Stern.',
    mvp_10: 'Gelbe Pixel-Art-Ente im gemusterten rosa Kimono, trägt einen großen Blumenkranz im Haar und hält einen passenden Fächer, vor einem Hintergrund aus rosafarbenen Kirschblüten.',
    mvp_11: 'Helle Pixel-Art-Ente als Sushi-Koch mit weißem Stirnband, blauer Kochjacke mit rotem Saum und einem Stück Sushi in der Flosse vor traditionellem Holzhintergrund.',
    mvp_12: 'Gelbe Pixel-Art-Ente als Pirat mit Totenkopf-Dreispitz, Augenklappe, Ohrring und einem Dolch in der Flosse vor einer Strandkulisse mit Palmen.',
    mvp_13: 'Wütend dreinblickende gelbe Pixel-Art-Ente als Chefkoch mit hoher Kochmütze, roter Schürze und einem Kochlöffel in der Flosse in einer Küche.',
    mvp_14: 'Gelbe Pixel-Art-Ente als Rockmusiker mit rotem Bandana, Sonnenbrille und E-Gitarre unter Bühnenscheinwerfern.',
    mvp_15: 'Weiße Pixel-Art-Ente als Ärztin mit medizinischer Haube mit rotem Kreuz, Brille und einem Stethoskop um den Hals in einem Krankenhausflur.',
    mvp_16: 'Rosa Pixel-Art-Ente als medizinisches Personal mit Schwesternhaube mit rotem Kreuz, Brille, hält eine Spritze und einen Erste-Hilfe-Kasten in einem Krankenhauszimmer.',
    mvp_17: 'Düster dreinblickende gelbe Pixel-Art-Ente in einem dunklen Umhang, hält ein Buch vor einem nächtlichen, rötlich bewölkten Himmel.',
    mvp_18: 'Sternly looking yellow pixel art duck wearing a dark cloak, holding a book against a nocturnal, reddish cloudy sky.',
    mvp_19: 'Coole gelbe Pixel-Art-Ente mit einer schwarzen Kappe, Sonnenbrille, Hemdkragen und Krawatte vor einem grünlichen, blockigen Hintergrund.',
    mvp_20: 'Entschlossene gelbe Pixel-Art-Ente als Samurai mit traditioneller Rüstung, Helm und einem gezogenen Katana in der Flosse vor einem Bambuswald.',
    mvp_1000: 'Pixel-Art-Ente im grünen Cyberpunk-Stil, trägt VR-Brille und hält einen Einplatinencomputer.',
    mvp_1001: 'Pixel-Art-Ente in dunklem Pink und Blau, trägt eine Kappe, leuchtende Cyber-Brille und einen neofarbeden Kragen.',
    mvp_1002: 'Pixel-Art-Ente in Gold mit leuchtenden Leiterbahn-Mustern, trägt eine futuristische VR-Brille und hält ein Tablet in der Flosse.',
    mvp_guest: 'Pixel-Art-Ente mit runder Brille, die vorsichtig hinter einer geöffneten Zimmertür hervorschaut.',
  },
  Login: {
    heading: 'Anmelden',
    subheading: 'Anmelden, um loszulegen.',
    identifierPlaceholder: 'E-Mail oder Benutzername',
    passwordPlaceholder: 'Passwort',
    submitButton: 'Anmelden',
    accountDeletion: 'Konto löschen',
    noAccount: 'Noch kein Konto?',
    createAccount: 'Konto erstellen',
    ariaLabel: {
      identifier: 'E-Mail oder Benutzername eingeben',
      password: 'Passwort eingeben',
    },
  },
  AccountUpdate: {
    heading: 'Konto aktualisieren',
    subheading: 'Aktualisieren Sie Ihre Kontoinformationen.',
    username: 'Benutzername',
    email: 'E-Mail',
    emailConfirmation: 'E-Mail bestätigen',
    password: 'Passwort',
    passwordConfirmation: 'Passwort bestätigen',
    currentPassword: 'Aktuelles Passwort',
    accountDeletion: 'Konto löschen',
    save: 'Speichern',
    ariaLabel: {
      username: 'Benutzername eingeben',
      email: 'E-Mail eingeben',
      emailConfirmation: 'E-Mail bestätigen',
      password: 'Passwort eingeben',
      passwordConfirmation: 'Passwort bestätigen',
      currentPassword: 'Aktuelles Passwort eingeben',
      save: 'Änderungen speichern',
    },
  },
  DeleteAccount: {
    heading: 'Konto löschen',
    subheading: 'Geben Sie Ihre Anmeldedaten ein, um Ihr Konto zu löschen.',
    identifierPlaceholder: 'E-Mail oder Benutzername',
    passwordPlaceholder: 'Passwort',
    confirmDeleteButton: 'Löschen bestätigen',
    deleteButton: 'Konto löschen',
    cancelButton: 'Abbrechen',
    contactLink: 'Kontakt',
    loginLink: 'Anmelden',
    ariaLabel: {
      identifier: 'E-Mail oder Benutzername eingeben',
      password: 'Passwort eingeben',
    },
  },
  Register: {
    heading: 'Registrieren',
    subheading: 'Erstellen Sie ein neues Konto.',
    username: 'Benutzername',
    displayName: 'Anzeigename',
    email: 'E-Mail',
    password: 'Passwort',
    passwordConfirmation: 'Passwort bestätigen',
    register: 'Registrieren',
    contactLink: 'Kontakt',
    alreadyHaveAccount: 'Bereits ein Konto?',
    loginLink: 'Anmelden',
    ariaLabel: {
      username: 'Benutzername eingeben',
      displayName: 'Anzeigename eingeben',
      email: 'E-Mail eingeben',
      password: 'Passwort eingeben',
      passwordConfirmation: 'Passwort bestätigen',
    },
  },
  LegalAcceptance: {
    introduction: 'Ich akzeptiere die',
    terms: 'Nutzungsbedingungen',
    privacy: 'Datenschutzerklärung',
    ariaLabel: {
      checkbox: 'Nutzungsbedingungen und Datenschutzerklärung akzeptieren',
    },
  },
  PasswordStrengthFeedback: {
    hasUpperCase: 'A-Z',
    hasLowerCase: 'a-z',
    hasNumber: '0-9',
    hasSpecialChar: '!?$',
    srOnly: {
      hasUpperCaseMet: 'Großbuchstabe vorhanden',
      hasUpperCaseNotMet: 'Kein Großbuchstabe vorhanden',
      hasLowerCaseMet: 'Kleinbuchstabe vorhanden',
      hasLowerCaseNotMet: 'Kein Kleinbuchstabe vorhanden',
      hasNumberMet: 'Zahl vorhanden',
      hasNumberNotMet: 'Keine Zahl vorhanden',
      hasSpecialCharMet: 'Sonderzeichen vorhanden',
      hasSpecialCharNotMet: 'Kein Sonderzeichen vorhanden',
    },
    ariaLabel: {},
  },
  PasswordToggleButton: {
    ariaLabel: {
      visible: 'Passwort sichtbar machen',
      hidden: 'Passwort verbergen',
    },
  },
  ReportModal: {
    heading: '{context} Melden',
    alreadyReported: 'Du hast dieses {context} bereits gemeldet.',
    thankYouMessage: 'Vielen Dank für deine Meldung.',
    responseMessage: 'Wir werden deine Meldung so schnell wie möglich überprüfen.',
    reasonPlaceholder: 'Grund für die Meldung eingeben...',
    report: 'Melden',
    close: 'Schließen',
    errorMessage: 'Beim Senden der Meldung ist ein Fehler aufgetreten.',
    retryMessage: 'Bitte versuche es später noch einmal.',
    invalidDataError: 'Ungültige Daten.',
    context: {
      post: 'Beitrag',
      comment: 'Kommentar',
      userProfile: 'Benutzerprofil',
      user: 'Benutzer',
    },
    ariaLabel: {
      reason: 'Grund für die Meldung eingeben',
      close: 'Schließen',
    },
  },
  ReportButton: {
    label: 'Melden',
    ariaLabel: {
      label: 'Melden',
    },
  },
  MvpPill: {
    label: 'MVP',
    tooltip: 'Teil des MVP und wird in zukünftigen Versionen aktualisiert.',
    ariaLabel: {},
  },
  ContentUserBadge: {
    ariaLabel: {
      userBadge: 'Autor Optionen für {name}',
    },
  },
  ContentUserMenu: {
    myProfile: 'Mein Profil',
    viewProfile: 'Profil anzeigen',
    follow: 'Folgen',
    unfollow: 'Entfolgen',
    report: 'Melden',
    ariaLabel: {},
  },
  PostForm: {
    status: 'Status',
    postTypes: 'Typen',
    category: 'Kategorie',
    syntax: 'Syntax',
    ariaLabel: {},
  },
  PostVersionDropdown: {
    ariaLabel: {
      versionDisplay: 'Versionsverlauf anzeigen',
    },
  },
  PostSettingsDropdown: {
    label: 'Optionen',
    edit: 'Bearbeiten',
    delete: 'Löschen',
    ariaLabel: {},
  },
  PostResourceModal: {
    loadExternalContent: 'Links zu externen Inhalten einblenden ?',
    oneHour: '1 Stunde',
    twelveHours: '12 Stunden',
    twentyFourHours: '24 Stunden',
    no: 'Nein',
    ariaLabel: {
      close: 'Fenster schließen',
      externalLink: 'Externen Link öffnen: {url} (öffnet in neuem Tab)',
      removeLink: 'Verlinkung zu externen Inhalten entfernen',
    },
  },
  CodeContainer: {
    placeholder: 'Code hier eingeben',
    ariaLabel: {
      copy: 'In Zwischenablage kopieren',
      expand: 'Code-Block erweitern',
      collapse: 'Code-Block einklappen',
      copySuccess: 'Code wurde in die Zwischenablage kopiert',
      copyError: 'Kopieren in die Zwischenablage fehlgeschlagen',
      editCode: 'Code bearbeiten',
      editTrigger: 'Code bearbeiten (Eingabetaste drücken)',
    },
  },
  PostDescription: {
    placeholder: 'Beitragsbeschreibung hier eingeben',
    ariaLabel: {
      copy: 'In Zwischenablage kopieren',
      expand: 'Beschreibung erweitern',
      collapse: 'Beschreibung einklappen',
      copySuccess: 'Beschreibung wurde in die Zwischenablage kopiert',
      copyError: 'Kopieren in die Zwischenablage fehlgeschlagen',
      editDescription: 'Beschreibung bearbeiten',
    },
  },
  PostDelete: {
    title: 'Beitrag löschen',
    message: 'Möchten Sie diesen Beitrag wirklich löschen?',
    confirmationMessage: 'Bitte den Titel zur Bestätigung eingeben.',
    confirmationMessageWithLength: 'Bitte die ersten {length} Zeichen vom Titel zur Bestätigung eingeben.',
    confirmationPlaceholder: 'Bestätigungstext eingeben',
    confirmationMatched: 'Bestätigungstext stimmt überein',
    confirmationMismatch: 'Bestätigungstext stimmt noch nicht überein',
    deleteButton: 'Löschen',
    cancelButton: 'Abbrechen',
    errorMessage: 'Fehler: Beitrag konnte nicht gefunden werden.',
    ariaLabel: {
      close: 'Fenster schließen',
      confirmationInput: 'Bestätigungstext eingeben, um den Löschvorgang zu bestätigen',
    },
  },

  /* Page section */

  Network: {
    actionPlaceholder: {
      loggedIn: {
        heading: 'Netzwerk',
        message: 'Entdecke spannende Profile, folge ihnen und bau dir dein persönliches Entwickler-Netzwerk auf.',
        buttonText: 'Zur Community',
        ariaLabel: {},
      },
      notLoggedIn: {
        heading: 'Hey, kommst du rein?',
        message: 'Melde dich an, um spannende Profile zu entdecken, ihnen zu folgen und dein persönliches Entwickler-Netzwerk aufzubauen.',
        buttonText: 'Anmelden',
        ariaLabel: {},
      },
    },
    ariaLabel: {},
  },
  Community: {
    searchResults: 'Suchergebnisse',
    favorites: 'Favoriten',
    languagesAndTechnologies: 'Sprachen / Frameworks',
    tools: 'Tools',
    actionPlaceholder: {
      favorite: {
        heading: 'Favoriten',
        message: 'Bitte melde dich an, um deine Favoriten zu sehen.',
        buttonText: 'Anmelden',
        ariaLabel: {},
      },
      loggedIn: {
        heading: 'Willkommen in der Community!',
        message: 'Es sind noch keine Beiträge in der Community verfügbar. Sei der Erste, der einen Beitrag erstellt!',
        buttonText: 'Beitrag erstellen',
        ariaLabel: {},
      },
      notLoggedIn: {
        heading: 'Willkommen in der Community!',
        message: 'Melde dich an, um spannende Profile zu entdecken, ihnen zu folgen und dein persönliches Entwickler-Netzwerk aufzubauen.',
        buttonText: 'Anmelden',
        ariaLabel: {},
      },
      ariaLabel: {},
    },
    ariaLabel: {},
  },
  Farewell: {
    actionPlaceholder: {
      heading: 'Tschüss!',
      message: 'Schade, dass du gehst. Komme gerne wieder, wenn du es dir anders überlegt hast.',
      buttonText: 'Erneut registrieren',
      ariaLabel: {},
    },
    ariaLabel: {},
  },
  Favorites: {
    searchResults: 'Suchergebnisse',
    favorites: 'Favoriten',
    languagesAndTechnologies: 'Sprachen / Frameworks',
    tools: 'Tools',
    actionPlaceholder: {
      loggedIn: {
        heading: 'Noch keine Favoriten?',
        message: 'Markiere interessante Beiträge mit einem Stern, damit du sie hier jederzeit schnell wiederfindest.',
        buttonText: 'Zur Community',
        ariaLabel: {},
      },
      notLoggedIn: {
        heading: 'Hey, kommst du rein?',
        message: 'Melde dich an, um deine Favoriten zu sehen und genau da weiterzumachen, wo du aufgehört hast.',
        buttonText: 'Anmelden',
        ariaLabel: {},
      },
    },
    ariaLabel: {},
  },
  Goodbye: {
    actionPlaceholder: {
      heading: 'Schönen Feierabend!',
      message: 'Komm doch gerne wieder vorbei, bis zum nächsten Mal!',
      buttonText: 'Zum Login',
      ariaLabel: {},
    },
    ariaLabel: {},
  },
  MyArea: {
    searchResults: 'Suchergebnisse',
    favorites: 'Favoriten',
    languagesAndTechnologies: 'Sprachen / Frameworks',
    tools: 'Tools',
    actionPlaceholder: {
      loggedIn: {
        heading: 'Bereit für den ersten Post?',
        message: 'Dein Bereich ist aktuell noch leer. Erstelle deinen ersten Beitrag und werde Teil der Community!',
        buttonText: 'Beitrag erstellen',
        ariaLabel: {},
      },
      notLoggedIn: {
        heading: 'Hey, kommst du rein?',
        message: 'Melde dich an, mach es dir gemütlich und entdecke deine persönliche Ecke in unserer Community.',
        buttonText: 'Anmelden',
        ariaLabel: {},
      },
    },
    ariaLabel: {},
  },
  PostContainer: {
    loading: 'Beitrag wird geladen...',
    ariaLabel: {},
  },
};
