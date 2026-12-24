import { defineCollection, z } from 'astro:content';
import { serpTitleMax, descriptionMax } from './lib/seo-bounds.mjs';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    // Cap the query line at 52. “ — Tan Lines” adds 12 characters, so only
    // lines up to 50 get the suffix within the 62-character article budget.
    serpTitle: z.string().max(serpTitleMax).optional(),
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
    // Dosing figures appear only as attributed record (a paper, a regulator, or
    // explicitly “the forums say”), never as guidance. Never recommend a dose or
    // vendor. State harms plainly. Set noSchema on any Q&A that quotes dosing
    // figures: it stays on the page, with its context, but is left out of the
    // FAQPage markup that answer engines lift without that context.
    faq: z.array(z.object({ q: z.string(), a: z.string(), noSchema: z.boolean().optional() })).min(2).optional(),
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
    // When Tan Lines published the entry. Drives datePublished, RSS and the
    // sitemap. Never the event date: that can be decades old or still ahead.
    filedDate: z.coerce.date(),
    // Set only when the entry's text changes in substance.
    updatedDate: z.coerce.date().optional(),
    status: z.enum(['filed', 'scheduled']).default('filed'),
    // First day the event could plausibly land. Results and decisions can come
    // before eventDate, so `npm run records:check` starts asking from here.
    checkFrom: z.coerce.date().optional(),
    authority: z.string(),
    jurisdiction: z.enum(['au', 'us', 'uk', 'eu', 'ca', 'global']),
    sourceUrl: z.string().url(),
    sourceLabel: z.string(),
    // Publication date of the cited document, independent of the scheduled event.
    sourceDate: z.string().regex(/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/).optional(),
    // Card colour and share-card strand. Needed only when no published related
    // article settles it (for example, the only related piece is a draft).
    strand: z.enum(['mission', 'market', 'approval']).optional(),
    // Optional cross-links into the article file (article collection ids).
    related: z.array(z.string()).optional(),
    draft: z.boolean().default(false),
  }).refine(
    (data) => data.status !== 'scheduled' || data.checkFrom !== undefined,
    { message: 'Scheduled entries require checkFrom.', path: ['checkFrom'] },
  ),
});

export const collections = { articles, records };
