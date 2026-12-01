// Builds URLs for files in /public so they keep working if the site is
// deployed under a sub-path (set `base` in vite.config.js).
const RAW_BASE = import.meta.env.BASE_URL || '/';
export const BASE = RAW_BASE.endsWith('/') ? RAW_BASE : `${RAW_BASE}/`;

export const asset = (path) => `${BASE}${String(path).replace(/^\/+/, '')}`;
