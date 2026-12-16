/**
 * /llms.txt — the machine-readable front door (llmstxt.org proposal).
 * Generated at build time from the same content collection as every page,
 * so it can never drift from the live Record. Full article text is in the
 * RSS feed (/rss.xml), linked below.
 */
import { getCollection } from 'astro:content';
import { publication, tagline, siteUrl, record } from '../data/brand';
import { clusters, clustersByStrand, strandOrder, strands } from '../data/clusters';

const guides = {
  mission: [
    ['History', '/history/', 'Follow the Arizona research from its first question to the two compounds that left the lab.'],
  ],
  market: [
    ['The skin record', '/skin-record/', 'The published photographs behind the claims about pigment, moles and treatment.'],
    ['Mole changes', '/skin-record/mole-changes/', 'Three clinical reports put the photographs beside the biopsy findings.'],
    ['How to read a skin photo', '/skin-record/how-to-read-a-skin-photo/', 'What lighting, scale and an earlier photograph can tell you about a change.'],
    ['Mole cases', '/mole-cases/', 'Read the mole reports in order, with the limits of each case in view.'],
    ['Peptide stewardship', '/peptide-stewardship/', 'How to check a claim, document an exposure and report a suspected harm.'],
    ['Frequently asked questions', '/faqs/', 'Short answers on names, approvals and where to turn after an exposure.'],
    ['The record by country', '/countries/', 'Find the document behind a warning or enforcement action in each jurisdiction.'],
  ],
  approval: [
    ['Melanotan I', '/melanotan-i/', 'Trace afamelanotide to the approved implant and the condition its label covers.'],
  ],
};

export async function GET() {
  const all = (await getCollection('articles', ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  const records = (await getCollection('records', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.eventDate.valueOf() - a.data.eventDate.valueOf()
  );

  const lines = [];
  lines.push(`# ${publication}`);
  lines.push('');
  lines.push(`> ${tagline.charAt(0).toUpperCase()}${tagline.slice(1)}. ${publication} (${siteUrl}) is an independent publication: history and analysis of Melanotan II and the melanocortin drug class. ${record} is the dated file — timeline, regulatory watch, and articles. No commerce, no medical advice.`);
  lines.push('');
  lines.push('## The Record');
  lines.push('');
  lines.push(`- [Timeline](${siteUrl}/timeline/): one origin, three strands — the mission, the gray market, the approved spinoffs, dated 1960s to now.`);
  lines.push(`- [Regulatory watch](${siteUrl}/regulatory/): every regulator action and upcoming catalyst on the melanocortin class, dated and sourced.`);
  lines.push(`- [Record entries](${siteUrl}/record/): the dated file — one entry per regulator action, court finding, enforcement number or disclosure, each with a single primary source.`);
  for (const r of records.slice(0, 15)) {
    const suffix = r.data.status === 'scheduled' ? ' (scheduled)' : '';
    lines.push(`- [${r.data.title}](${siteUrl}/record/${r.id}/): ${r.data.when} — ${r.data.authority}${suffix}.`);
  }
  lines.push(`- [All record entries](${siteUrl}/record/)`);
  lines.push(`- [All articles](${siteUrl}/articles/): every piece in The Record, grouped by strand.`);
  lines.push(`- [Sources](${siteUrl}/sources/): every external citation behind the articles.`);
  lines.push(`- [Editorial standards](${siteUrl}/standards/): how ${publication} reports, and what it never publishes.`);
  lines.push(`- [RSS (full text)](${siteUrl}/rss.xml): complete body of every article, machine-readable.`);
  lines.push('');

  for (const strand of strandOrder) {
    const meta = strands[strand];
    lines.push(`## ${meta.label}`);
    lines.push('');
    lines.push(`> ${meta.caption}`);
    lines.push('');
    for (const [title, path, description] of guides[strand]) {
      lines.push(`- [${title}](${siteUrl}${path}): ${description}`);
    }
    lines.push('');
    for (const clusterKey of clustersByStrand[strand]) {
      const cluster = clusters[clusterKey];
      const items = all.filter((a) => a.data.cluster === clusterKey);
      if (items.length === 0) continue;
      lines.push(`### ${cluster.label}`);
      lines.push('');
      for (const a of items) {
        const kind = a.data.kind === 'query' ? ' (direct answer)' : '';
        lines.push(`- [${a.data.serpTitle ?? a.data.title}](${siteUrl}/articles/${a.id}/)${kind}: ${a.data.description}`);
      }
      lines.push('');
    }
  }

  lines.push('## Optional');
  lines.push('');
  lines.push(`- [About](${siteUrl}/about/): why ${publication} exists and where it is openly opinionated.`);
  lines.push('');

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
