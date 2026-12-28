import test from 'node:test';
import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import { challengePage, checkLink, classify, publicIPv4, scan } from '../scripts/citation-http.mjs';
import { auditEvidence } from '../scripts/evidence.mjs';

const url = 'https://example.org/paper';
const redirect = location => ({ status: 301, location });

test('collect canonical citations with provenance, excluding drafts and unused overrides', () => {
  const targets = new Map();
  const article = { collection: 'articles', path: 'a.md', data: { sources: [{ url, label: 'Paper' }] }, body: url + '/#results' };
  auditEvidence({
    today: '2026-12-28', targets,
    entries: [article, { ...article, path: 'draft.md', data: { draft: true } },
      { collection: 'records', path: 'r.md', data: { sourceUrl: url }, body: url + '?v=2' }],
    overrides: { 'https://example.org/unused': {} },
    ledger: [['[1]', 'Ledger', url + '/ledger', '2026-01-01', '2025']],
  });
  assert.deepEqual([...targets.keys()], [url, url + '?v=2', url + '/ledger']);
  assert.deepEqual([...targets.get(url)], ['a.md', 'r.md']);
});

test('separate missing, restricted, temporary and uncertain HTTP results', () => {
  assert.deepEqual([200, 404, 410, 403, 429, 503, 400].map(classify),
    ['reachable', 'missing', 'missing', 'restricted', 'rate-limited', 'temporary', 'review']);
});

test('follow relative redirects without retaining signed queries and preserve terminal failures', async () => {
  for (const [status, state] of [[200, 'redirected'], [410, 'missing']]) {
    const row = await checkLink(url, u => u.href === url ? redirect('/new?token=private') : { status });
    assert.equal(row.state, state);
    assert.deepEqual(row.hops.map(h => h.status), [301, status]);
    assert.ok(!JSON.stringify(row).includes('private'));
  }
});

test('bound redirects and reject invalid or unsafe destinations before transport', async () => {
  for (const location of ['http://example.org', 'https://127.0.0.1', 'https://[::1]', 'https://a:b@example.org', 'https://example.org:9000']) {
    const result = await checkLink(url, () => redirect(location));
    assert.equal(result.state, 'skipped');
    assert.equal(result.hops.length, 1);
  }
  assert.equal((await checkLink(url, () => redirect('#same'))).reason, 'loop');
  assert.equal((await checkLink(url, () => redirect('https://['))).reason, 'invalid location');
  assert.equal((await checkLink(url, u => redirect(u.pathname + 'a'))).hops.length, 6);
  assert.ok(publicIPv4('8.8.8.8'));
  for (const ip of ['127.0.0.1', '10.0.0.1', '169.254.169.254', '192.168.0.1', '::1']) assert.ok(!publicIPv4(ip));
});

test('host backoff and network failures leave unrelated sources checkable', async () => {
  const targets = new Map([url, url + '/next', 'https://example.net/', 'https://example.com/'].map(u => [u, new Set(['a.md'])]));
  let calls = 0;
  const rows = await scan(targets, u => {
    calls++;
    if (u.hostname === 'example.net') throw Object.assign(new Error(), { code: 'ABORT_ERR' });
    return { status: u.href === url ? 429 : 200 };
  }, () => {});
  assert.equal(calls, 4);
  assert.deepEqual(rows.map(r => r.state), ['rate-limited', 'skipped', 'network-error', 'reachable']);
});

test('only same-origin slash changes with intact query normalize', async () => {
  for (const [location, state] of [
    ['/paper/?id=1', 'normalized'], ['/paper/?id=2', 'redirected'], ['/paper/', 'redirected'],
    ['https://other.org/paper/?id=1', 'redirected'], ['/new?id=1', 'redirected'],
  ]) {
    let calls = 0;
    const row = await checkLink(url + '?id=1', () => calls++ ? { status: 200 } : redirect(location));
    assert.equal(row.state, state);
  }
  const pubmed = 'https://pubmed.ncbi.nlm.nih.gov/20775173';
  assert.equal((await checkLink(pubmed, u => u.href === pubmed ? redirect(pubmed + '/') : { status: 200 })).state, 'normalized');
});

test('access checks take priority over redirects and successful HTTP codes', async () => {
  let calls = 0;
  const federal = await checkLink(url, () => {
    calls++;
    return redirect('https://unblock.federalregister.gov/?secret=value');
  });
  assert.equal(calls, 1);
  assert.equal(federal.state, 'restricted');
  assert.ok(!JSON.stringify(federal).includes('secret'));
  const row = await checkLink(url, u => u.href === url ? redirect('/paper/') : { status: 200, challenge: true });
  assert.equal(row.state, 'restricted');
});

test('challenge detection reads a bounded HTML prefix across chunks', async () => {
  const page = (chunks, type = 'text/html; charset=UTF-8') => Object.assign(
    Readable.from(chunks.map(s => Buffer.from(s))), { statusCode: 200, headers: { 'content-type': type } });
  assert.ok(await challengePage(page(['<title>Vercel Security ', 'Checkpoint</title>'])));
  assert.ok(await challengePage(page(['RecaptchaChallengePageUi'])));
  assert.ok(await challengePage(page(['#ncbi-pow-wait'])));
  assert.equal(await challengePage(page(['x'.repeat(8192) + 'ncbi-pow-wait'])), false);
  assert.equal(await challengePage(page(['<title>Research on CAPTCHA</title>'])), false);
  const pdf = page(['ncbi-pow-wait'], 'application/pdf');
  assert.equal(await challengePage(pdf), false);
  assert.equal(pdf.readableDidRead, false);
});

test('retry the failing hop only, keeping redirect queries private', async () => {
  const delays = [];
  let calls = 0;
  const [row] = await scan(new Map([[url, []]]), u => {
    calls++;
    if (u.href === url) return redirect('/new?secret=value');
    if (calls === 2) throw Object.assign(new Error(), { code: 'ECONNRESET' });
    return { status: 200 };
  }, ms => delays.push(ms));
  assert.equal(row.state, 'redirected');
  assert.equal(row.retry.cause, 'ECONNRESET');
  assert.deepEqual(delays, [600, 600, 2000]);
  assert.ok(!JSON.stringify(row).includes('secret'));
});

test('respect explicit backoff, permanent failures and the scan retry budget', async () => {
  for (const response of [{ status: 503, retryAfter: '60' }, { status: 403 }, { status: 410 },
    { status: 429 }, { code: 'CERT_HAS_EXPIRED' }]) {
    let calls = 0;
    await scan(new Map([[url, []]]), () => {
      calls++;
      if (response.code) throw response;
      return response;
    }, () => {});
    assert.equal(calls, 1);
  }
  let calls = 0;
  const rows = await scan(new Map(Array.from({ length: 15 }, (_, i) => [url + i, []])), () => {
    calls++;
    return { status: 503 };
  }, () => {});
  assert.equal(calls, 27);
  assert.equal(rows.filter(r => r.retry).length, 12);
  assert.ok(rows.every(r => r.state === 'temporary'));
});
