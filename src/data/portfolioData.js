export const profile = {
  name: 'Nahom Ketsela',
  firstName: 'Nahom',
  lastName: 'Ketsela',
  city: 'Addis Ababa',
  coordinates: '09°01′N 38°44′E',
  email: 'itisnahom@gmail.com',
  phone: '+251961292961',
  churchSmsUrl:
    "sms:+251961292961?&body=Church%20this%20Sunday%3F%20I'm%20in!",
  churchTelegramUrl:
    "https://t.me/nahomkdk?text=Church%20this%20Sunday%3F%20I'm%20in!",
  churchEmailUrl:
    "mailto:itisnahom@gmail.com?subject=Church%20this%20Sunday%3F&body=Church%20this%20Sunday%3F%20I'm%20in!",
  telegramHandle: '@nahomkdk',
  telegramHandleUrl: 'https://t.me/nahomkdk',
  telegramChannel: 'https://t.me/itisnahom',
  telegramChannelName: 'ናሆም drafts',
  chessFriendUrl: 'https://link.chess.com/friend/UEnOST',
  portrait: '/images/nahom-portrait.jpg',
  chessStatsImage: '/images/chess-stats.jpg',
  churchImages: {
    exterior: '/images/church/church-exterior.jpg',
    sanctuary: '/images/church/church-sanctuary.jpg',
  },
  lead: "Medical student at St. Paul's who builds websites, plays chess and consumes copious amounts of coffee.",
  dossier: [
    {
      label: 'Vocation',
      value: "Medicine · St. Paul's (SPHMMC)",
    },
    {
      label: 'Craft',
      value: 'React, JavaScript & Web Systems',
    },
    {
      label: 'Habits',
      value: 'Philosophy, Theology & Chess',
    },
  ],
};

export const initialTelegramFeed = {
  channelTitle: 'ናሆም drafts',
  subscribers: '302',
  posts: [
    {
      id: '702',
      date: '2026-12-28T04:26:24+00:00',
      views: '138',
      text: "One year ago today, this channel opened. Opening it was a whim and making it public was whimmer. But here we are! It became a place to put my authentic thoughts. I would point to this channel if anybody asked me what kind of person I am.",
      url: 'https://t.me/itisnahom/702',
    },
    {
      id: '700',
      date: '2026-12-26T12:57:08+00:00',
      views: '137',
      text: "Explore Research with ScholarXIV. Join us from online and bring one question you want to explore. You'll learn easy ways to find, read, and cite papers fast. Hosted by Mintesnot Leliso and Nahom Ketsela, ScholarXIV ambassadors.",
      url: 'https://t.me/itisnahom/700',
    },
    {
      id: '699',
      date: '2026-12-26T11:44:56+00:00',
      views: '178',
      text: "Oh Christian, How you'd beg to give to the poor had you seen His kingdom!",
      url: 'https://t.me/itisnahom/699',
    },
  ],
};

export const projects = [
  {
    id: 'rx-results',
    index: '01',
    kind: 'Academic Infrastructure',
    year: 'Active Batch System',
    title: 'Results Website for My Batch',
    url: 'https://rx-results-sphmmc.netlify.app',
    urlLabel: 'rx-results-sphmmc.netlify.app',
    summary:
      "A private assessment portal now used across every examination by my medical batch at St. Paul's.",
    friction:
      'Previously, students had to message class representatives individually or wait for assessment scores to be posted publicly.',
    mechanism:
      'Instructors publish assessment sheets online; each student retrieves only their own grades privately behind a personal PIN.',
    stack: ['React', 'JavaScript', 'Netlify'],
    screenshots: [
      {
        label: 'Score Dashboard',
        src: '/images/projects/rx-results.jpg',
        alt: 'Rx Results personal assessment dashboard showing anonymized randomized scores',
      },
      {
        label: 'PIN Gate',
        src: '/images/projects/rx-login.jpg',
        alt: 'Rx Results MMR ID and PIN entry screen',
      },
    ],
  },
  {
    id: 'ecclesia',
    index: '02',
    kind: 'Personal Project · Historical Archive',
    year: 'Twenty Centuries',
    title: 'Ecclesia',
    url: 'https://ecclesia.ethiodeploy.com',
    urlLabel: 'ecclesia.ethiodeploy.com',
    summary:
      'An interactive study of twenty centuries of Christian history: church fathers, ecumenical councils, creeds, and primary writings.',
    friction:
      'Patristic history and conciliar theology often sit scattered across dense volumes without clear chronological continuity.',
    mechanism:
      'Organizes figures, councils, and credal developments into a navigable web archive built for disciplined reading.',
    stack: ['React', 'Historical Synthesis', 'Editorial UI'],
    screenshots: [
      {
        label: 'Overview',
        src: '/images/projects/ecclesia-hero.jpg',
        alt: 'Ecclesia landing page: The Living Tradition of the Church',
      },
      {
        label: 'Library Index',
        src: '/images/projects/ecclesia-grid.jpg',
        alt: 'Ecclesia module index including The Fathers, Councils, Schisms, Heretics, and Writings',
      },
    ],
  },
  {
    id: 'correlatio',
    index: '03',
    kind: 'Personal Project · Empirical Self-Study',
    year: 'Quantified Habits',
    title: 'Correlatio',
    url: 'https://correlatio.pro.et',
    urlLabel: 'correlatio.pro.et',
    summary:
      'A disciplined habit-tracking environment built not merely to log daily routines, but to uncover the correlations between them.',
    friction:
      'Standard trackers stop at streaks and miss how sleep, study, caffeine, and training quietly influence one another.',
    mechanism:
      'Pairs daily habit logging with statistical correlation analysis so patterns emerge from lived data.',
    stack: ['React', 'JavaScript', 'Correlation Analysis'],
    screenshots: [
      {
        label: 'Correlation Plot',
        src: '/images/projects/correlatio-chart.jpg',
        alt: 'Correlatio scatter and trend graph comparing Deep Work hours against Caffeine cups',
      },
      {
        label: 'Entry View',
        src: '/images/projects/correlatio-login.jpg',
        alt: 'Correlatio entry screen',
      },
    ],
  },
];

export const education = [
  {
    period: '2024 to Present',
    degree: 'Doctor of Medicine (MD)',
    institution: "St. Paul's Hospital Millennium Medical College",
    note: 'Addis Ababa · Pre-clinical 2.',
  },
  {
    period: '2021 to 2024',
    degree: 'High School Diploma',
    institution: 'Kotebe University of Education, Science Shared Campus',
    note: 'Natural sciences track · Founded and presided over the school Chess Club.',
  },
];

export const tools = ['React', 'JavaScript', 'Netlify', 'Antigravity', 'ScholarXIV'];

export const rolesAndWork = [
  {
    period: 'Sept 2026 to Now',
    category: 'Leadership',
    title: 'Director of Partnerships & Founding Member',
    organization: 'Wendiminet',
    description:
      'Working with our team to prevent gender-based violence (GBV). I build partnerships with high schools so we can bring our prevention curriculum directly to students.',
  },
  {
    period: 'Sept 2026 to Now',
    category: 'Research Advocacy',
    title: 'Ambassador',
    organization: 'ScholarXIV',
    description:
      'Actively promoting the research platform for health research: presenting at meetings, onboarding peers, and suggesting product features.',
  },
  {
    period: '2025',
    category: 'Standing Committee',
    title: 'Vice President & Public Relations',
    organization: 'SCOIC',
    description:
      'Helped prepare digital skills workshops, including Adobe Photoshop training for beginners, while expanding committee visibility and membership.',
  },
  {
    period: '2024',
    category: 'Chess & Community',
    title: 'President',
    organization: 'High School Chess Club',
    description:
      'Pioneered one of the first organized chess tournaments at Kotebe Science Shared Campus, building a culture of patient calculation.',
  },
  {
    period: '2023 to 2024',
    category: 'Engineering Work',
    title: 'Front-End Developer',
    organization: 'Developers Ethiopia (and independent)',
    description:
      'Built clean, responsive front-end interfaces and web applications in JavaScript and React.',
  },
  {
    period: 'Contract',
    category: 'Teaching',
    title: 'SAT Tutor',
    organization: 'ECP Ethiopia',
    description:
      'Coached students through structured quantitative reasoning, close reading, and disciplined exam strategy.',
  },
];

export const commonplaceEntries = [
  {
    id: 'augustine',
    tab: 'Confessions',
    tradition: 'Patristic Theology & Memoir',
    bookTitle: 'Confessions',
    author: 'Augustine of Hippo',
    quote:
      'You have made us for Yourself, O Lord, and our heart is restless until it rests in You.',
    citation: 'Confessions, Book I.1 (c. 397 AD)',
    gloss:
      'Both philosophy and medicine begin in honest interiority. Augustine’s interrogation of memory, time, and disordered desire remains one of the sharpest portraits of the human mind ever written.',
    threads: ['Patristics', 'Memory & Time', 'Interiority'],
  },
  {
    id: 'pieper',
    tab: 'Christian Dogmatics',
    tradition: 'Systematic & Confessional Theology',
    bookTitle: 'Christian Dogmatics',
    author: 'Francis Pieper',
    externalUrl: 'https://christiandogmatics.netlify.app',
    externalLabel: 'christiandogmatics.netlify.app',
    quote:
      'Christian theology is not speculation spun from human premises, but faithful listening to what Scripture actually delivers.',
    citation: 'Francis Pieper · Christian Dogmatics (Vol. I–III)',
    gloss:
      'A masterwork of doctrinal precision and historical clarity. Reading Pieper alongside primary patristic sources directly shapes how I organize theological archives like Ecclesia.',
    threads: ['Dogmatics', 'Reformation Heritage', 'Ecclesia'],
  },
  {
    id: 'descartes',
    tab: 'Meditations',
    tradition: 'Early Modern Philosophy',
    bookTitle: 'Meditations on First Philosophy',
    author: 'René Descartes',
    quote:
      'I will suppose that everything I see is false until I find something certain enough to serve as an Archimedean point.',
    citation: 'René Descartes · Meditationes de Prima Philosophia (1641)',
    gloss:
      'Methodical doubt is the discipline of refusing lazy assumptions. In clinical reasoning, software debugging, or chess calculation, clarity comes from stripping away what merely seems true.',
    threads: ['Epistemology', 'First Principles', 'Method'],
  },
];

