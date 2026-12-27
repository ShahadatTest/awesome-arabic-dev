export function isHttps(url) {
  try {
    return new URL(String(url).trim()).protocol === 'https:';
  } catch {
    return false;
  }
}

export function insecureLinks(urls) {
  return urls.filter((u) => !isHttps(u));
}
