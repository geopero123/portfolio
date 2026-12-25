// Same-origin path: vercel.json forwards /ken/api/* to the Supabase edge function.
const BASE = '/ken/api';
let key = null; try { key = localStorage.getItem('ken-key'); } catch { /* private mode */ }

async function call(path, { method = 'GET', body, auth } = {}) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 15000);
  try {
    const res = await fetch(BASE + path, { method, signal: ctl.signal, cache: 'no-store', headers: { ...(body ? { 'content-type': 'application/json' } : {}), ...(auth && key ? { authorization: `Bearer ${key}` } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const data = await res.json().catch(() => ({})); if (!res.ok) throw Object.assign(new Error(data.error || 'server'), { code: data.error || 'server' }); return data;
  } catch (e) { if (!e.code || typeof e.code !== 'string') e.code = 'offline'; throw e; } finally { clearTimeout(t); }
}
export const api = {
  get owner() { return !!key; },
  setKey(k) { key = k; try { k ? localStorage.setItem('ken-key', k) : localStorage.removeItem('ken-key'); } catch { /* fine */ } },
  tree: () => call('/tree'), letters: () => call('/letters', { auth: true }),
  leave: (g) => call('/gifts', { method: 'POST', body: g }), open: (id) => call(`/gifts/${id}/open`, { method: 'POST', auth: true }), remove: (id) => call(`/gifts/${id}`, { method: 'DELETE', auth: true }),
};
export const WHY = {
  offline: 'You seem to be offline. Check your connection and try again.', slow_down: 'That’s 8 gifts in an hour from you. Come back a bit later to leave more.', tree_busy: 'Lots of gifts are arriving right now. Try again in a few minutes.', tree_full: 'There’s no room left under the tree.',
  no_name: 'Sign your name so Ken knows who it’s from.', no_message: 'Write something in the letter first.', too_long: 'That letter is too long. Shorten it a little.', not_owner: 'That link doesn’t open this tree. Ask Giorgi for the right one.', not_found: 'That gift isn’t here any more.', server: 'Something broke on our side. Try again in a moment.',
};
export const why = (e) => WHY[e?.code] || WHY.server;
