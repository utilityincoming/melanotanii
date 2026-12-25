# Tan Lines voice

Tan Lines is a science desk. The Record keeps its chronology. The desk writes in the third person, with an archival ear for the wording of a label and a dry sense of what people actually put on paper. Wit comes from specificity and understatement. The reader is never the joke.

Open on something a reporter could point to in the source. A date on a filing, the name on a vial or a room described in a letter gives the reader somewhere to stand. Where the material permits, give one scene in which someone did something somewhere. Describe only what the record shows. A desk reading of a document can carry a piece when nobody witnessed its signing.

## Copy budgets

Apply these ceilings to each article in review. Zero is a good count when the device has no work to do.

| Device | Ceiling |
| --- | --- |
| “Is not a tan” and equivalent cosmetic disclaimers | One. Keep the distinction most likely to matter to the reader. |
| Editorial self-reference | One “this page”. Use *page* throughout. Reserve *file* for an actual file. |
| Aphorism | One per section and two per article. A sentence that could travel intact to an unrelated article is a candidate. |
| Em dashes | Twelve per 1,000 words, proportional to length. |
| “Here is…” and “…is the point” | One combined. |

Read the headline, direct answer, FAQ, figure and body together. Each has an audience, but a reader can encounter all five. Distinguish a necessary statement about approval or harm from a repeated rhetorical refusal. Leave quotations and document titles intact.

Cut “It's worth noting”, “delve”, “landscape”, “in today's world”, “the world of”, “unpack”, “at the end of the day” and “not just X but Y”. Cut a tricolon whose third item exists for rhythm alone. Cut any sentence whose sole job is to announce the next one. Reviewers judge aphorisms, scenes, empty lists and throat-clearing in context.

## Article titles

Use `serpTitle` for a search query that reads differently from the H1. The HTML `<title>`, `og:title` and `twitter:title` use that line when present and otherwise use `title`. Add “ — Tan Lines” only when the result fits 62 characters. The OG card artwork and its alt text, JSON-LD `headline` and RSS item `<title>` keep the H1 from `title` so readers recognise the same story when they open it. JSON-LD also carries the query as `alternativeHeadline`. Run `npm run titles:check` before building to check the 52-character query limit and the rendered title budgets.

## Reporting and service copy

Name the source of every number. Describe harms plainly and keep the limits of the evidence beside the finding. Label opinion where the argument begins. Describe editorial checks as desk practice. Attribute clinical guidance to its issuer. No affiliate arrangements, named or linked vendors, or purchase recommendations. Give no dosing, sourcing or usage guidance; figures and market facts appear only as attributed record. Only new reporting that changes the substance earns a new update date.

[Edits from the published copy](VOICE-EXAMPLES.md)

## Review and CI

Run `npm run voice:check` from the checkout. The report counts published articles, including the display and search headlines, description, direct answer, FAQ, and readable figure text. Markup, link destinations and drawing coordinates are excluded. A held draft enters the check when it goes live.

Mark a retained aphorism beside its sentence with `<!-- aphorism -->` in Markdown. Use a YAML comment `# aphorism` beside one in the headline or FAQ. CI enforces the section and article limits on those editorial decisions. Reviewers also read for unmarked equivalents, concrete openings, documented scenes, gratuitous triples and sentences that merely announce a point. A clean numerical report cannot make those judgments.

Review each item in the copy brief before closing a pass. Mark each one done or explicitly declined in the PR and give the reason for each decline. An item left unaddressed keeps the pass open.
