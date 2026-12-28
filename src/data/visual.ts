export const palette = {
  paper: '#FBFAF7',
  ink: '#201d29',
  soft: '#57525d',
  mission: '#414077',
  market: '#8e472f',
  approval: '#2f6256',
} as const;

export const tones = {
  caution: '#a03e28',
  darkCaution: '#ffad98',
  surface: '#fff',
  raised: '#efeae2',
  line: '#d1c9be',
  figureRule: '#dcd5cc',
  darkPaper: '#191823',
  darkSurface: '#232230',
  darkRaised: '#2d2b3b',
  darkInk: '#f6f1e8',
  darkSoft: '#c4bcc8',
  darkLine: '#474352',
  darkMission: '#c4bafa',
  darkMarket: '#f2a98c',
  darkApproval: '#9bd4c1',
} as const;

export const pigments = ['#F3DCC8', '#E4B98F', '#C08A5A', '#8A5A34', '#55351D', '#241A12'] as const;

// Raised floor for the closing scale only. Plates always sit on light paper.
export const darkPigments = ['#F3DCC8', '#EAC39E', '#DAAA7E', '#C79263', '#B47C50', '#99673F'] as const;

export const families = { display: 'Spectral', body: 'Archivo', alpha: 'SerifAlpha' } as const;
export const typefaces = {
  display: `'${families.display}', Georgia, serif`,
  body: `'${families.body}', system-ui, sans-serif`,
} as const;

export const visualProperties = [
  '--glyph-width:3.5rem',
  ...Object.entries(tones).map(([name, value]) => `--tone-${name}:${value}`),
  ...Object.entries(typefaces).map(([name, value]) => `--font-${name}:${value}`),
  ...Object.entries(palette).map(([name, value]) => `--brand-${name}:${value}`),
  ...pigments.map((value, index) => `--pigment-${index + 1}:${value}`),
].join(';');
