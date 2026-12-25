/** Articles allowed to show no external source. The list held 18 articles when
 *  the check was written and is now empty. Keep it empty: a new article needs a
 *  source before it is published. */
export const unsourcedArticles = [];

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
