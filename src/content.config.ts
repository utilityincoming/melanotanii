import { defineCollection, z } from 'astro:content';
import { articleTitleMax, descriptionMax } from './lib/seo-bounds.mjs';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    // Optional query-shaped SERP title. The H1 keeps the magazine line;
    // <title> uses this when present so search and answer engines get the query.
    serpTitle: z.string().max(articleTitleMax).optional(),
    // The audit enforces the 100-character floor on rendered descriptions.
    description: z.string().max(descriptionMax),
    // One-sentence answer shown above the essay on high-intent pages.
    answer: z.string().max(320).optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    cluster: z.enum(['history', 'cautionary-tale', 'science', 'culture', 'next-agonist']),
    // Query pages answer one searcher question. Essays keep the economics
    // and history. Default essay so existing files stay essays.
    kind: z.enum(['query', 'essay']).default('essay'),
    draft: z.boolean().default(false),
    // Direct-answer Q&A for the queries this article captures. Rendered as a
    // visible FAQ block and emitted as FAQPage JSON-LD (AEO / AI Overviews).
    // Report dosing and sourcing by attribution. Tie numbers to a paper, a regulator,
    // or explicitly “the forums say”. Never recommend a dose or vendor. State harms plainly.
    faq: z.array(z.object({ q: z.string(), a: z.string() })).min(2).optional(),
    // Labeled primary sources. When present, they render as the article's source list.
    sources: z.array(z.object({ label: z.string(), url: z.string().url() })).optional(),
  }).refine(
    (data) => data.kind !== 'query' || (data.faq !== undefined && data.faq.length >= 2),
    { message: 'Query pages require an faq with at least two questions.', path: ['faq'] },
  ),
});

// The Record's dated corpus: short wire-service entries — regulator actions,
// court findings, enforcement numbers, company disclosures — each anchored to
// one primary source. Entries are not essays: they carry no argument, only a
// date, an authority, and what the document says. Filed entries record what
// happened; scheduled entries record what is on a calendar, and move to filed
// (with a date) when the event lands.
const records = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/records' }),
  schema: ({ image }) => z.object({
    illustration: z.object({
      src: image(),
      alt: z.string(),
      caption: z.string(),
      limit: z.string().optional(),
    }).optional(),
    title: z.string(),
    // Human date phrasing ("by end of February 2027"); eventDate drives sorting.
    when: z.string(),
    eventDate: z.coerce.date(),
    status: z.enum(['filed', 'scheduled']).default('filed'),
    authority: z.string(),
    jurisdiction: z.enum(['au', 'us', 'uk', 'eu', 'ca', 'global']),
    sourceUrl: z.string().url(),
    sourceLabel: z.string(),
    // Publication date of the cited document, independent of the scheduled event.
    sourceDate: z.string().regex(/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/).optional(),
    // Optional cross-links into the article file (article collection ids).
    related: z.array(z.string()).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles, records };
