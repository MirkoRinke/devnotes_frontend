import { ContentUI } from '../interface/translation.interface';

export const CONTENT_UI_EN: ContentUI = {
  HomeButton: {
    AppName: 'DevNotes',
    ariaLabel: {
      goToHome: 'Go to Home',
    },
  },
  SearchButton: {
    ariaLabel: {
      openSearch: 'Open search input',
      closeSearch: 'Close search input',
      clearSearch: 'Clear search input',
    },
  },
  ControlUserBadge: {
    ariaLabel: {
      openMenu: 'Open user menu',
      closeMenu: 'Close user menu',
    },
  },
  PageNavigation: {
    myArea: 'My Area',
    favorites: 'Favorites',
    network: 'Network',
    community: 'Community',
    ariaLabel: {},
  },
  ControlUserMenu: {
    userProfile: 'My Profile',
    accountSettings: 'Account',
    avatarSettings: 'Avatar',
    appSettings: 'Settings',
    logout: 'Logout',
    login: 'Login',
    register: 'Register',
    legal: 'Legal',
    ariaLabel: {},
  },
  Search: {
    search: 'Search by text or #tags...',
    filter: 'Search...',
    escapeHint: 'Press Escape to close the search',
    ariaLabel: {
      startSearch: 'Start search',
      closeSearch: 'Close search',
    },
  },
  LegalMobile: {
    imprint: 'Imprint',
    privacy: 'Privacy',
    terms: 'Terms of Use',
    ariaLabel: {
      legalNav: 'Navigation Legal',
    },
  },
  CreatorLinks: {
    portfolio: 'Portfolio',
    github: 'GitHub',
    contact: 'Contact',
    ariaLabel: {
      creatorNav: 'Navigation Creator',
    },
  },
  Copyright: {
    creator: 'Mirko Rinke',
    ariaLabel: {
      copyright: 'Copyright',
    },
  },
  LegalLinks: {
    terms: 'Terms of Use',
    privacy: 'Privacy',
    imprint: 'Imprint',
    ariaLabel: {
      legalNav: 'Navigation Legal',
    },
  },
  Loading: {
    loadingParams: '{element} are loading...',
    loading: 'Loading...',
    ariaLabel: {},
  },
  NoResults: {
    noResultsParams: 'No {element} found.',
    noResults: 'No results found.',
    ariaLabel: {},
  },
  TechTile: {
    ariaLabel: {
      addToFavorites: 'Add to Favorites',
      removeFromFavorites: 'Remove from Favorites',
    },
  },
  SectionStepper: {
    ariaLabel: {
      stepperForwardParams: 'Show more {context}',
      stepperForward: 'Show more',
      stepperBackwardParams: 'Show previous {context}',
      stepperBackward: 'Show previous',
    },
  },
  FavoritesRefreshButton: {
    ariaLabel: {
      refreshFavorites: 'Refresh Favorites',
    },
  },
  PostTypes: {
    heading: 'Post Type',
    loading: 'Post Types',
    tile: {
      all_types: {
        title: 'All Types',
        description: 'All available post types at a glance.',
      },
      feedback: {
        title: 'Feedback',
        description: 'Give & receive feedback. Showcase your projects and grow through valuable community insights.',
      },
      questions: {
        title: 'Questions',
        description: 'Questions & Answers. Leverage community knowledge for specific queries and share your expertise.',
      },
      resources: {
        title: 'Resources',
        description: 'Knowledge Base & Resources. Discover and share materials that move us forward together.',
      },
      showcase: {
        title: 'Showcase',
        description: 'Projects & Successes. Show what you are working on and get inspired by others’ achievements.',
      },
      snippets: {
        title: 'Snippets',
        description: 'Code Snippets. Share helpful code blocks and discover new solutions.',
      },
      tutorials: {
        title: 'Tutorials',
        description: 'Guides & Tutorials. Find or create easy-to-understand instructions for new skills.',
      },
    },
    ariaLabel: {
      totalCounts: 'Available posts',
    },
  },
  PostList: {
    posts: 'Posts',
    ariaLabel: {},
  },
  PostListQueryBar: {
    moreOptions: 'More Options',
    ariaLabel: {
      moreOptions: 'Show More Options',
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
      postTypes: 'Post Types',
      all_types: 'All Types',
      feedback: 'Feedback',
      questions: 'Questions',
      resources: 'Resources',
      showcase: 'Showcase',
      snippets: 'Snippets',
      tutorials: 'Tutorials',
      ariaLabel: {},
    },
    category: {
      category: 'Category',
      ariaLabel: {},
    },
    status: {
      status: 'Status',

      published: 'Published',
      draft: 'Draft',
      private: 'Private',
      archived: 'Archived',

      ariaLabel: {},
    },
    dateFrom: 'Date From',
    dateTo: 'Date To',
    sort: {
      sort: 'Sort',
      '-updated_at': 'Newest',
      updated_at: 'Oldest',
      '-likes_count': 'Likes',
      ariaLabel: {},
    },
  },
  DropdownComponent: {
    all: 'All',
    search: 'Search over {count} entries',
    ariaLabel: {
      results: 'Results',
      search: 'Search over {count} entries',
    },
  },
  Datepicker: {
    dateFrom: 'From:',
    dateTo: 'To:',
    ariaLabel: {
      resetDatepicker: 'Reset datepicker',
    },
  },
  PostListElement: {
    ariaLabel: {
      count: {
        comment: '{count} Comments',
        like: '{count} Likes',
      },
      status: {
        draft: 'Post Status: Draft',
        published: 'Post Status: Published',
        private: 'Post Status: Private',
        archived: 'Post Status: Archived',
      },
    },
  },
  SectionPagination: {
    ariaLabel: {
      firstPage: 'To the first page',
      previousPage: 'To the previous page',
      nextPage: 'To the next page',
      lastPage: 'To the last page',
      page: 'Page {page}',
    },
  },
  UserAvatarCustomizer: {
    heading: 'Avatar Customization',
    subheading: 'Choose an avatar that fits you.',
    reset: 'Reset',
    save: 'Save',
    ariaLabel: {
      prev: 'Previous',
      next: 'Next',
      randomize: 'Random',
      reset: 'Reset',
      save: 'Save',
    },
  },
  UserAvatarAlt: {
    mvp_1: 'Yellow pixel art duck wearing headphones in front of a laptop, with a server room in the background.',
    mvp_2: 'Steampunk rubber ducky in pixel art style, wearing a large aviator goggles and tool belt with wrenches and vials.',
    mvp_3: 'Yellow pixel art duck wearing a black baseball cap, headphones, and thick black nerd glasses.',
    mvp_4: 'Elegant pixel art duck wearing a red hat, a large pearl necklace, and red lipstick, set against an office background.',
    mvp_5: 'Yellow pixel art duck with a grim expression, wearing a blue beanie, headphones, and a thick blue chain.',
    mvp_6: 'Colorful pixel art duck with a vibrant flower crown on its head, patterned colorful glasses, and matching earrings.',
    mvp_7: 'Dark purple pixel art duck in goth style, wearing a small top hat with a veil, a collar with a ring, and an earring against a dark graveyard silhouette.',
    mvp_8: 'Steampunk duck in pixel art style with a top hat, gear goggles, vest, and mechanical cogs against a smoky background.',
    mvp_9: 'Turquoise pixel art duck in wizard outfit, wearing a pointy purple star hat and matching cape, holding a wand with a glowing star.',
    mvp_10: 'Yellow pixel art duck in a patterned pink kimono, wearing a large flower crown in her hair and holding a matching fan, against a background of pink cherry blossoms.',
    mvp_11: 'Light pixel art duck as a sushi chef wearing a white headband, blue chefs jacket with a red trim, and holding a piece of sushi in its wing against a traditional wood background.',
    mvp_12: 'Yellow pixel art duck as a pirate wearing a skull tricorn hat, an eyepatch, an earring, and holding a dagger in its wing against a beach backdrop with palm trees.',
    mvp_13: 'Angry-looking yellow pixel art duck as a head chef wearing a tall chefs hat, red apron, and holding a wooden spoon in its wing inside a kitchen.',
    mvp_14: 'Yellow pixel art duck as a rock musician wearing a red bandana, sunglasses, and playing an electric guitar under stage spotlights.',
    mvp_15: 'White pixel art duck as a doctor wearing a medical cap with a red cross, glasses, and a stethoscope around her neck in a hospital corridor.',
    mvp_16: 'Pink pixel art duck as medical staff wearing a nurses cap with a red cross, glasses, holding a syringe and a first aid kit in a hospital room.',
    mvp_17: 'Sternly looking yellow pixel art duck wearing a dark cloak, holding a book against a nocturnal, reddish cloudy sky.',
    mvp_18: 'Determined yellow pixel art duck as a boxer wearing a red headband and red boxing gloves against a fiery, exploding background.',
    mvp_19: 'Cool yellow pixel art duck wearing a black cap, sunglasses, shirt collar, and tie against a greenish, blocky background.',
    mvp_20: 'Determined yellow pixel art duck as a samurai wearing traditional armor, a helmet, and holding a drawn katana in its wing against a bamboo forest background.',
    mvp_1000: 'Pixel art duck in a green cyberpunk style, wearing VR goggles and holding a single-board computer.',
    mvp_1001: 'Pixel art duck in dark pink and blue, wearing a baseball cap, glowing cyber glasses, and a neon collar.',
    mvp_1002: 'Pixel art duck in gold with glowing circuit board patterns, wearing futuristic VR goggles and holding a tablet in its wing.',
    mvp_guest: 'Pixel art duck with round glasses, cautiously peeking out from behind an open room door.',
  },
  Login: {
    heading: 'Login',
    subheading: 'Login to get started.',
    identifierPlaceholder: 'Enter email or username',
    passwordPlaceholder: 'Enter password',
    submitButton: 'Login',
    accountDeletion: 'Delete account',
    noAccount: 'No account yet?',
    createAccount: 'Create account',
    ariaLabel: {
      identifier: 'Enter email or username here',
      password: 'Enter password here',
    },
  },
  AccountUpdate: {
    heading: 'Update Account',
    subheading: 'Update your account information.',
    username: 'Username',
    email: 'Email',
    emailConfirmation: 'Confirm Email',
    password: 'Password',
    passwordConfirmation: 'Confirm Password',
    currentPassword: 'Current Password',
    accountDeletion: 'Delete Account',
    save: 'Save',
    ariaLabel: {
      username: 'Enter username here',
      email: 'Enter email here',
      emailConfirmation: 'Confirm email here',
      password: 'Enter password here',
      passwordConfirmation: 'Confirm password here',
      currentPassword: 'Enter current password here',
      save: 'Save changes',
    },
  },
  DeleteAccount: {
    heading: 'Delete Account',
    subheading: 'Enter your login details to delete your account.',
    identifierPlaceholder: 'Enter email or username',
    passwordPlaceholder: 'Enter password',
    confirmDeleteButton: 'Confirm Delete',
    deleteButton: 'Delete Account',
    cancelButton: 'Cancel',
    contactLink: 'Contact',
    loginLink: 'Login',
    ariaLabel: {
      identifier: 'Enter email or username here',
      password: 'Enter password here',
    },
  },
  Register: {
    heading: 'Register',
    subheading: 'Create a new account.',
    username: 'Username',
    displayName: 'Display Name',
    email: 'Email',
    password: 'Password',
    passwordConfirmation: 'Confirm Password',
    register: 'Register',
    contactLink: 'Contact',
    alreadyHaveAccount: 'Already have an account?',
    loginLink: 'Login',
    ariaLabel: {
      username: 'Enter username here',
      displayName: 'Enter display name here',
      email: 'Enter email here',
      password: 'Enter password here',
      passwordConfirmation: 'Confirm password here',
    },
  },
  LegalAcceptance: {
    introduction: 'I accept the',
    terms: 'Terms of Service',
    privacy: 'Privacy Policy',
    ariaLabel: {
      checkbox: 'Accept terms and privacy policy',
    },
  },
  PasswordStrengthFeedback: {
    hasUpperCase: 'A-Z',
    hasLowerCase: 'a-z',
    hasNumber: '0-9',
    hasSpecialChar: '!?$',
    srOnly: {
      hasUpperCaseMet: 'Uppercase letter present',
      hasUpperCaseNotMet: 'No uppercase letter present',
      hasLowerCaseMet: 'Lowercase letter present',
      hasLowerCaseNotMet: 'No lowercase letter present',
      hasNumberMet: 'Number present',
      hasNumberNotMet: 'No number present',
      hasSpecialCharMet: 'Special character present',
      hasSpecialCharNotMet: 'No special character present',
    },
    ariaLabel: {},
  },
  PasswordToggleButton: {
    ariaLabel: {
      visible: 'Make password visible',
      hidden: 'Hide password',
    },
  },
  ReportModal: {
    heading: '{{ context }} Report',
    alreadyReported: 'You have already reported this {{ context }}.',
    thankYouMessage: 'Thank you for your report.',
    responseMessage: 'We will review your report as soon as possible.',
    reasonPlaceholder: 'Enter reason for the report...',
    report: 'Report',
    close: 'Close',
    errorMessage: 'An error occurred while sending the report.',
    retryMessage: 'Please try again later.',
    invalidDataError: 'Invalid data.',
    context: {
      post: 'Post',
      comment: 'Comment',
      userProfile: 'User Profile',
      user: 'User',
    },
    ariaLabel: {
      reason: 'Enter reason for the report',
      close: 'Close',
    },
  },
  ReportButton: {
    label: 'Report',
    ariaLabel: {
      label: 'Report',
    },
  },
  MvpPill: {
    label: 'MVP',
    tooltip: 'This is part of the MVP and will be updated in future versions.',
    ariaLabel: {},
  },
  ContentUserBadge: {
    ariaLabel: {
      userBadge: 'Author Options for {name}',
    },
  },
  ContentUserMenu: {
    myProfile: 'My Profile',
    viewProfile: 'View Profile',
    follow: 'Follow',
    unfollow: 'Unfollow',
    report: 'Report',
    ariaLabel: {},
  },
  PostForm: {
    status: 'Status',
    postTypes: 'Type',
    category: 'Category',
    syntax: 'Syntax',
    ariaLabel: {},
  },
  PostVersionDropdown: {
    ariaLabel: {
      versionDisplay: 'Show version history',
    },
  },
  PostSettingsDropdown: {
    label: 'Settings',
    edit: 'Edit',
    delete: 'Delete',
    ariaLabel: {},
  },
  PostResourceModal: {
    loadExternalContent: 'Load links to external content?',
    oneHour: '1 Hour',
    twelveHours: '12 Hours',
    twentyFourHours: '24 Hours',
    no: 'No',
    ariaLabel: {
      close: 'Close window',
      externalLink: 'Open external link: {url} (opens in a new tab)',
      removeLink: 'Remove link to external content',
    },
  },
  CodeContainer: {
    placeholder: 'Enter code here',
    ariaLabel: {
      copy: 'Copy to clipboard',
      expand: 'Expand code block',
      collapse: 'Collapse code block',
      copySuccess: 'Code copied to clipboard',
      copyError: 'Failed to copy to clipboard',
      editCode: 'Edit code',
      editTrigger: 'Edit code (press Enter)',
    },
  },
  PostDescription: {
    placeholder: 'Enter post description here',
    ariaLabel: {
      copy: 'Copy to clipboard',
      expand: 'Expand description',
      collapse: 'Collapse description',
      copySuccess: 'Description copied to clipboard',
      copyError: 'Failed to copy to clipboard',
      editDescription: 'Edit description',
    },
  },
  PostDelete: {
    title: 'Delete Post',
    message: 'Are you sure you want to delete this post?',
    confirmationMessage: 'Please enter the title to confirm.',
    confirmationMessageWithLength: 'Please enter the first {length} characters of the title to confirm.',
    confirmationPlaceholder: 'Enter confirmation text',
    confirmationMatched: 'Confirmation text matches',
    confirmationMismatch: 'Confirmation text does not match yet',
    deleteButton: 'Delete',
    cancelButton: 'Cancel',
    errorMessage: 'Error: Post could not be found.',
    ariaLabel: {
      close: 'Close window',
      confirmationInput: 'Enter confirmation text to confirm deletion',
    },
  },

  /* Page section */
  Network: {
    actionPlaceholder: {
      loggedIn: {
        heading: 'Network',
        message: 'Discover exciting profiles, follow them, and build your personal developer network.',
        buttonText: 'To the Community',
        ariaLabel: {},
      },
      notLoggedIn: {
        heading: 'Hey, are you coming in?',
        message: 'Log in to discover exciting profiles, follow them, and build your personal developer network.',
        buttonText: 'Login',
        ariaLabel: {},
      },
    },
    ariaLabel: {},
  },
  Community: {
    searchResults: 'Search Results',
    favorites: 'Favorites',
    languagesAndTechnologies: 'Languages / Frameworks',
    tools: 'Tools',
    actionPlaceholder: {
      favorite: {
        heading: 'Favorites',
        message: 'Please log in to see your favorites.',
        buttonText: 'Login',
        ariaLabel: {},
      },
      loggedIn: {
        heading: 'Welcome to the Community!',
        message: 'There are no posts available in the community yet. Be the first to create a post!',
        buttonText: 'Create Post',
        ariaLabel: {},
      },
      notLoggedIn: {
        heading: 'Welcome to the Community!',
        message: 'Log in to discover exciting profiles, follow them, and build your personal developer network.',
        buttonText: 'Login',
        ariaLabel: {},
      },
      ariaLabel: {},
    },
    ariaLabel: {},
  },
  Farewell: {
    actionPlaceholder: {
      heading: 'Goodbye!',
      message: 'Sorry to see you go. Feel free to come back if you change your mind.',
      buttonText: 'Register Again',
      ariaLabel: {},
    },
    ariaLabel: {},
  },
  Favorites: {
    searchResults: 'Search Results',
    favorites: 'Favorites',
    languagesAndTechnologies: 'Languages / Frameworks',
    tools: 'Tools',
    actionPlaceholder: {
      loggedIn: {
        heading: 'No favorites yet?',
        message: 'Mark interesting posts with a star so you can quickly find them here anytime.',
        buttonText: 'To the Community',
        ariaLabel: {},
      },
      notLoggedIn: {
        heading: 'Hey, are you coming in?',
        message: 'Log in to see your favorites and continue right where you left off.',
        buttonText: 'Login',
        ariaLabel: {},
      },
    },
    ariaLabel: {},
  },
  Goodbye: {
    actionPlaceholder: {
      heading: 'Have a nice evening!',
      message: 'Feel free to come back anytime, see you next time!',
      buttonText: 'To the Login',
      ariaLabel: {},
    },
    ariaLabel: {},
  },
  MyArea: {
    searchResults: 'Search Results',
    favorites: 'Favorites',
    languagesAndTechnologies: 'Languages / Frameworks',
    tools: 'Tools',
    actionPlaceholder: {
      loggedIn: {
        heading: 'Ready for your first post?',
        message: 'Your area is currently empty. Create your first post and become part of the community!',
        buttonText: 'Create Post',
        ariaLabel: {},
      },
      notLoggedIn: {
        heading: 'Hey, are you coming in?',
        message: 'Log in, get comfortable, and discover your personal corner in our community.',
        buttonText: 'Login',
        ariaLabel: {},
      },
    },
    ariaLabel: {},
  },
  PostContainer: {
    loading: 'Loading post...',
    ariaLabel: {},
  },
};
