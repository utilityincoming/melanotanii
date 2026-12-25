/** Articles published before the sourcing check existed that still show no
 *  external source. Remove a slug when its article gains one. Never add to it:
 *  a new article needs a source before it is published. */
export const unsourcedArticles = [
  'a-drug-with-no-address',
  'before-the-receptor',
  'how-the-science-escaped-the-lab',
  'mc1r-variants-not-universal',
  'middle-ground-agonist-already-exists',
  'one-hormone-five-receptors',
  'tanorexia-the-opioid-your-skin-makes',
  'the-accident-inside-melanotan',
  'the-beachhead-indications',
  'the-influencer-era',
  'the-pipeline-right-now',
  'the-three-doors',
  'too-much-too-little',
  'where-melanotan-came-from',
  'who-owned-melanotan',
  'who-would-pay-for-the-trial',
  'why-a-cosmetic-went-underground',
  'why-redheads-burn-mc1r',
];

/** Compare the articles that show no external source with the allowlist.
 *  @param {Map<string, boolean>} published Article slug to whether its built page links to an external source.
 *  @param {readonly string[]} allowlist
 *  @returns {string[]} One message per problem. */
export function articleSourceErrors(published, allowlist = unsourcedArticles) {
  const allowed = new Set(allowlist);
  const errors = [];
  if (allowed.size !== allowlist.length) errors.push('unsourcedArticles: duplicate slug');
  for (const [slug, sourced] of published) {
    if (!sourced && !allowed.has(slug)) {
      errors.push(`/articles/${slug}/: no external source in the article body or source list`);
    }
  }
  for (const slug of allowed) {
    if (!published.has(slug)) {
      errors.push(`unsourcedArticles: ${slug} is not a published article; remove it`);
    } else if (published.get(slug)) {
      errors.push(`unsourcedArticles: ${slug} now links to an external source; remove it`);
    }
  }
  return errors;
}
