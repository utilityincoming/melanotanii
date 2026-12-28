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

function headers(url) {
  return new Promise((resolve, reject) => {
    // Many publishers reject HEAD. Stop GET at headers, even for large PDFs.
    get(url, {
      agent: false, family: 4, lookup: publicLookup, signal: AbortSignal.timeout(10000),
      headers: { 'User-Agent': 'TanLinesCitationMonitor/1.0 (+https://melanotanii.com/sources/)' },
    }, response => {
      resolve({ status: response.statusCode, location: response.headers.location });
      response.destroy();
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

export async function checkLink(raw, request = headers) {
  const hops = [], seen = new Set();
  const result = (state, reason) => ({ state, reason, hops });
  let url = new URL(raw);
  for (;;) {
    url.hash = '';
    if (url.protocol !== 'https:' || url.username || url.password || url.port ||
        isIP(url.hostname) || url.hostname.startsWith('[') || !url.hostname.includes('.')) {
      return result('skipped', 'unsupported target');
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
      return result(hops.length > 1 && classify(status) === 'reachable' ? 'redirected' : classify(status));
    }
    if (!location || !URL.canParse(location, url)) return result('redirect-error', 'invalid location');
    url = new URL(location, url);
  }
}

export async function scan(targets, request = headers, pause = wait) {
  const rows = [], limited = new Set();
  async function paced(url) {
    if (limited.has(url.hostname)) throw Object.assign(new Error('Host paused'), { code: 'HOST_PAUSED' });
    await pause(600);
    const response = await request(url);
    if (response.status === 429) limited.add(url.hostname);
    return response;
  }
  for (const [url, paths] of targets) {
    const row = await checkLink(url, paced);
    if (row.reason === 'HOST_PAUSED') row.state = 'skipped';
    rows.push({ url, paths: [...paths], ...row });
  }
  return rows;
}
