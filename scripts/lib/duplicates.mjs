// Canonical form for duplicate detection. Host case, a trailing slash,
// the fragment and tracking parameters do not make a different resource;
// path and query case do (paths are case-sensitive), so they are kept.
const TRACKING_PARAMS = /^(utm_|fbclid$|gclid$|mc_cid$|mc_eid$|ref_src$)/;

export function normalizeUrl(url) {
  try {
    const u = new URL(String(url).trim());
    u.hash = '';
    if (u.pathname.length > 1) u.pathname = u.pathname.replace(/\/+$/, '');
    const params = [...u.searchParams.entries()]
      .filter(([key]) => !TRACKING_PARAMS.test(key))
      .sort(([a], [b]) => a.localeCompare(b));
    u.search = params.length ? `?${new URLSearchParams(params)}` : '';
    return u.href.replace(/\/$/, '');
  } catch {
    return String(url).trim();
  }
}

export function findDuplicates(urls) {
  const seen = new Set();
  const dupes = [];
  for (const url of urls) {
    const key = normalizeUrl(url);
    if (seen.has(key)) dupes.push(url);
    else seen.add(key);
  }
  return dupes;
}
