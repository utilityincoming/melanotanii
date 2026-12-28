import { lookup } from 'node:dns';
import { get } from 'node:https';
import { BlockList, isIP } from 'node:net';
import { setTimeout as wait } from 'node:timers/promises';

const excluded = new BlockList();
for (const cidr of [
  '0.0.0.0/8', '10.0.0.0/8', '100.64.0.0/10', '127.0.0.0/8', '169.254.0.0/16',
  '172.16.0.0/12', '192.0.0.0/24', '192.0.2.0/24', '192.88.99.0/24', '192.168.0.0/16',
  '198.18.0.0/15', '198.51.100.0/24', '203.0.113.0/24', '224.0.0.0/3',
]) {
  const [address, bits] = cidr.split('/');
  excluded.addSubnet(address, Number(bits));
}

export function publicIPv4(address) {
  return isIP(address) === 4 && !excluded.check(address);
}

// Check the actual address passed to the socket on every hop, including redirects.
function publicLookup(host, options, done) {
  lookup(host, { family: 4 }, (error, address) => {
    if (error) return done(error);
    if (!publicIPv4(address)) return done(Object.assign(new Error('Excluded address'), { code: 'EXCLUDED' }));
    done(null, address, 4);
  });
}

// Inspect only the beginning of successful HTML. Never store response bodies.
export async function challengePage(response) {
  if (classify(response.statusCode) !== 'reachable' ||
      !/^text\/html\b/i.test(response.headers['content-type'] ?? '')) return false;
  const prefix = Buffer.alloc(8192);
  let size = 0;
  for await (const chunk of response) {
    size += chunk.copy(prefix, size);
    if (size === prefix.length) break;
  }
  return /RecaptchaChallengePageUi|ncbi-pow-wait|<title[^>]*>\s*(?:Vercel Security Checkpoint|Just a moment\.\.\.|Checking your browser)/i
    .test(prefix.toString('utf8', 0, size));
}

function probe(url) {
  return new Promise((resolve, reject) => {
    // Many publishers reject HEAD. Non-HTML responses stop at headers.
    get(url, {
      agent: false, family: 4, lookup: publicLookup, signal: AbortSignal.timeout(10000),
      headers: { 'User-Agent': 'TanLinesCitationMonitor/1.0 (+https://melanotanii.com/sources/)' },
    }, response => {
      const { statusCode: status, headers } = response;
      challengePage(response).then(challenge => {
        resolve({ status, location: headers.location, retryAfter: headers['retry-after'], challenge });
      }, reject).finally(() => response.destroy());
    }).on('error', reject);
  });
}

export function classify(status) {
  if (status >= 200 && status < 300) return 'reachable';
  if ([404, 410].includes(status)) return 'missing';
  if ([401, 403, 407, 451].includes(status)) return 'restricted';
  if (status === 429) return 'rate-limited';
  if (status === 408 || status >= 500) return 'temporary';
  return 'review';
}

export async function checkLink(raw, request = probe) {
  const hops = [], seen = new Set();
  const result = (state, reason) => ({ state, reason, hops });
  let url = new URL(raw);
  let slashOnly = true;
  for (;;) {
    url.hash = '';
    if (url.protocol !== 'https:' || url.username || url.password || url.port ||
        isIP(url.hostname) || url.hostname.startsWith('[') || !url.hostname.includes('.')) {
      return result('skipped', 'unsupported target');
    }
    if (url.hostname === 'unblock.federalregister.gov') {
      return result('restricted', 'federal access check');
    }
    if (seen.has(url.href)) return result('redirect-error', 'loop');
    if (hops.length >= 6) return result('redirect-error', 'too many redirects');
    seen.add(url.href);
    let response;
    try {
      response = await request(url);
    } catch (error) {
      return result(error.code === 'EXCLUDED' ? 'skipped' : 'network-error', error.code ?? 'request failed');
    }
    const { status, location } = response;
    // Do not persist query strings issued by redirectors.
    hops.push({ url: url.origin + url.pathname, status });
    if (![301, 302, 303, 307, 308].includes(status)) {
      const state = classify(status);
      if (state !== 'reachable') return result(state);
      if (response.challenge) return result('restricted', 'browser challenge');
      if (hops.length === 1) return result('reachable');
      return result(slashOnly ? 'normalized' : 'redirected');
    }
    if (!location || !URL.canParse(location, url)) return result('redirect-error', 'invalid location');
    const next = new URL(location, url);
    slashOnly &&= next.origin === url.origin && next.search === url.search &&
      (next.pathname === url.pathname + '/' || url.pathname === next.pathname + '/');
    url = next;
  }
}

export async function scan(targets, request = probe, pause = wait) {
  const rows = [], limited = new Set();
  let remaining = 12;
  for (const [url, paths] of targets) {
    let retry;
    async function paced(target) {
      if (limited.has(target.hostname)) {
        throw Object.assign(new Error('Host paused'), { code: 'HOST_PAUSED' });
      }
      await pause(600);
      for (;;) {
        let cause;
        try {
          const response = await request(target);
          if (response.status === 429) limited.add(target.hostname);
          if (retry || !remaining || response.retryAfter !== undefined ||
              ![408, 500, 502, 503, 504].includes(response.status)) return response;
          cause = response.status;
        } catch (error) {
          if (retry || !remaining ||
              !['ABORT_ERR', 'ETIMEDOUT', 'ECONNRESET', 'EAI_AGAIN'].includes(error.code)) throw error;
          cause = error.code;
        }
        retry = { host: target.hostname, cause };
        remaining--;
        await pause(2000);
      }
    }
    const row = await checkLink(url, paced);
    if (row.reason === 'HOST_PAUSED') row.state = 'skipped';
    rows.push({ url, paths: [...paths], ...row, retry });
  }
  return rows;
}
