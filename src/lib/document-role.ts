import { canonicalSourceUrl } from './citations.ts';

// A label describes a specific document, never a whole host or a study's quality.
// New or replaced URLs stay neutral until the document has been classified.
const roles = new Map<string, string>();
function register(role: string, urls: string[]) {
  for (const url of urls) roles.set(canonicalSourceUrl(url), role);
}

register('Primary document', [
  'https://www.ema.europa.eu/en/medicines/human/EPAR/scenesse',
  'https://www.legislation.gov.au/F2018L00625',
  'https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks',
  'https://www.tga.gov.au/news/media-releases/individual-issued-27-infringement-notices-allegedly-supplying-melanotan-ii',
  'https://www.tga.gov.au/foi-disclosure-log/foi-26-3029-adverse-event-reports-associated-peptides',
  'https://www.tga.gov.au/safety/safety-monitoring-and-information/safety-alerts/melanotan-ii-tanning-peptide-products-found-be-inconsistently-dosed',
  'https://www.federalregister.gov/documents/2026/10/30/2026-22192/enforcement-discretion-policy-regarding-503a-compounding-using-certain-peptide-bulk-drug-substances',
  'https://www.federalregister.gov/documents/2026/12/28/2026-26316/pharmacy-compounding-advisory-committee-notice-of-meeting-establishment-of-a-public-docket-request',
]);

register('Company disclosure', [
  'https://www.clinuvel.com/wp-content/uploads/2026/12/20261216-scenesse-in-vitiligo-cuv105-topline-results.pdf',
  'https://www.clinuvel.com/wp-content/uploads/2019/10/FDA-GRANTS-MARKETING-APPROVAL-FOR-SCENESSE.pdf',
  'https://www.clinuvel.com/2025/09/ema-approves-year-round-scenesse-treatment-20250923/',
  'https://www.legitscript.com/about/press/problematic-peptides-legitscript-data-findings/',
  'https://us.tanabe-pharma.com/news-and-media/press-releases/2026/tanabe-pharma-america-announces-positive-topline-results-for-dersimelagon-in-erythropoietic-protoporphyria-epp-and-x-linked-protoporphyria-xlp',
  'https://www.clinuvel.com/2026/04/clinuvel-receives-final-ema-scientific-advice-for-pivotal-phase-iii-vitiligo-study-20260424/',
  'https://www.clinuvel.com/wp-content/uploads/2026/07/20260713-scenesse-approved-for-epp-in-canada.pdf',
  'https://www.clinuvel.com/wp-content/uploads/2026/11/20261106-agm2026-managing-director-address.pdf',
  'https://leo-pharma.com/media-center/news/leo-pharma-announces-fda-acceptance-of-dersimelagon-nda-with-priority-review-and-closes-acquisition-from-tanabe-pharma/',
]);

register('News coverage', [
  'https://www.bbc.com/news/uk-england-lancashire-22284433',
]);

register('Parliamentary answer (reproduced)', [
  'https://www.theyworkforyou.com/wrans/?id=2025-12-03.97025.h',
]);

export function documentRole(url: string) {
  return roles.get(canonicalSourceUrl(url)) ?? 'Record source';
}
