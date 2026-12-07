export const palette = {
  paper: '#FBFAF7',
  ink: '#201d29',
  soft: '#57525d',
  mission: '#414077',
  market: '#8e472f',
  approval: '#2f6256',
} as const;

export const pigments = ['#F3DCC8', '#E4B98F', '#C08A5A', '#8A5A34', '#55351D', '#241A12'] as const;

export const typefaces = { display: "'Spectral', Georgia, serif", body: "'Archivo', system-ui, sans-serif" } as const;

export const visualProperties = [
  ...Object.entries(typefaces).map(([name, value]) => `--font-${name}:${value}`),
  ...Object.entries(palette).map(([name, value]) => `--brand-${name}:${value}`),
  ...pigments.map((value, index) => `--pigment-${index + 1}:${value}`),
].join(';');
