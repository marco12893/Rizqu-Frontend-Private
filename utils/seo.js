export function getCanonicalUrl(path = '/') {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  // Ensure single slash joining
  const full = `${base.replace(/\/$/, '')}/${String(path || '/').replace(/^\//, '')}`;
  return full;
}
