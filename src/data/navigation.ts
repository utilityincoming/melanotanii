const timeline = { href: '/timeline/', label: 'Timeline' };
const articles = { href: '/articles/', label: 'Articles' };
const record = { href: '/record/', label: 'The Record' };

export const primary = [timeline, articles, record, { href: '/search/', label: 'Search' }];

export const sections = [
  {
    title: record.label,
    links: [
      { ...record, label: 'Entries' },
      timeline,
      { href: '/regulatory/', label: 'Regulatory watch' },
      { href: '/countries/', label: 'By country' },
    ],
  },
  {
    title: 'Coverage',
    links: [
      articles,
      { href: '/history/', label: 'History' },
      { href: '/skin-record/', label: 'Skin record' },
      { href: '/mole-cases/', label: 'Mole cases' },
    ],
  },
];

export const desk = [
  { href: '/sources/', label: 'Sources' },
  { href: '/standards/', label: 'Standards' },
  { href: '/about/', label: 'About' },
];
