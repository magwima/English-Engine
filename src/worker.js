/* Psotek English: the small server behind psotnyjez.com.
   Psotek no longer has accounts and collects no data: progress stays in each learner's own browser.
   Until OLD_DATA_UNTIL the server only lets people who had an account before sign in to download or delete
   their old data (/old-account). After that every /api/* route is gone and the daily cron empties the database. */

const OLD_DATA_UNTIL = Date.UTC(2026, 11, 3);   // 3 December 2026 00:00 UTC
const SESSION_DAYS = 1;
const KEY_WINDOW = 15 * 60e3, KEY_TRIES = 8;
const normKey = k => { const c = String(k || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); return c.length === 13 && c.startsWith("PSO") ? c.slice(3) : c; };
const keyHash = async norm => sha256("psotek-key:" + norm);

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (url.hostname === "www.psotnyjez.com") return Response.redirect("https://psotnyjez.com" + url.pathname + url.search, 301);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(req);
    if (now() >= OLD_DATA_UNTIL) return json({ error: "gone" }, 410);
    try { return await api(req, env, url); }
    catch (e) { console.error(e); return json({ error: "server" }, 500); }
  },
  async scheduled(_ev, env) { await cleanup(env); }
};

/* ---------- helpers ---------- */
const json = (o, status = 200, headers = {}) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers } });
const now = () => Date.now();
const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const fromB64u = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), c => c.charCodeAt(0));
const sha256 = async s => b64u(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
const sha256hex = async s => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, "0")).join("");
const randomId = (n = 16) => b64u(crypto.getRandomValues(new Uint8Array(n)));
function cookie(req, name) { const m = (req.headers.get("cookie") || "").match(new RegExp("(?:^|;\\s*)" + name + "=([^;]+)")); return m ? m[1] : null; }
const sessionCookie = (token, maxAge) => `psotek_s=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;

/* ---------- Google ID token check ---------- */
let jwks = null, jwksAt = 0;
async function googleKeys(force) {
  if (!force && jwks && now() - jwksAt < 3600e3) return jwks;
  const r = await fetch("https://www.googleapis.com/oauth2/v3/certs"); if (!r.ok) throw new Error("certs");
  jwks = (await r.json()).keys; jwksAt = now(); return jwks;
}
async function verifyGoogle(token, env) {
  if (env.DEV_FAKE === "1" && token.startsWith("fake:")) { const [, email, name] = token.split(":"); return { sub: "fake-" + email, email, email_verified: true, name, given_name: (name || "").split(" ")[0] }; }
  const parts = token.split("."); if (parts.length !== 3) return null;
  const head = JSON.parse(new TextDecoder().decode(fromB64u(parts[0])));
  const body = JSON.parse(new TextDecoder().decode(fromB64u(parts[1])));
  if (head.alg !== "RS256") return null;
  let key = (await googleKeys()).find(k => k.kid === head.kid) || (await googleKeys(true)).find(k => k.kid === head.kid);
  if (!key) return null;
  const ck = await crypto.subtle.importKey("jwk", key, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", ck, fromB64u(parts[2]), new TextEncoder().encode(parts[0] + "." + parts[1]));
  if (!ok) return null;
  if (!["accounts.google.com", "https://accounts.google.com"].includes(body.iss)) return null;
  if (body.aud !== env.GOOGLE_CLIENT_ID) return null;
  if (!body.exp || body.exp * 1000 < now() - 60e3) return null;
  if (!body.email || body.email_verified !== true) return null;
  return body;
}

/* ---------- sessions ---------- */
async function currentUser(req, env) {
  const t = cookie(req, "psotek_s"); if (!t) return null;
  const h = await sha256(t);
  const row = await env.DB.prepare("SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires > ?").bind(h, now()).first();
  return row || null;
}
const hasGoogle = u => !!u.sub && !String(u.sub).startsWith("key-");

/* ---------- API: old accounts only ---------- */
const oldUser = u => ({ nick: u.nick || u.name || "", email: u.email || "", viaKey: !!u.key_hash });
async function api(req, env, url) {
  const p = url.pathname, m = req.method;
  if (m !== "GET" && req.headers.get("x-psotek") !== "1") return json({ error: "bad request" }, 400);   // blocks other sites posting here

  if (p === "/api/config") return json({ clientId: env.GOOGLE_CLIENT_ID || "", until: OLD_DATA_UNTIL });

  if (p === "/api/login" && m === "POST") {   // existing accounts only: no new accounts are created
    const { credential } = await req.json().catch(() => ({}));
    if (!credential || typeof credential !== "string" || credential.length > 8000) return json({ error: "no credential" }, 400);
    const g = await verifyGoogle(credential, env); if (!g) return json({ error: "sign-in failed" }, 401);
    const u = await env.DB.prepare("SELECT * FROM users WHERE sub = ?").bind(g.sub).first();
    if (!u) return json({ error: "no account" }, 404);
    return startSession(env, u);
  }
  if (p === "/api/key-login" && m === "POST") {
    const ip = req.headers.get("cf-connecting-ip") || "?", ipH = await sha256("ip:" + ip);
    const fails = await env.DB.prepare("SELECT COUNT(*) n FROM key_fails WHERE ip_hash = ? AND at > ?").bind(ipH, now() - KEY_WINDOW).first();
    if ((fails?.n || 0) >= KEY_TRIES) return json({ error: "too many" }, 429);
    const { key } = await req.json().catch(() => ({}));
    const norm = normKey(key);
    const u = norm.length === 10 ? await env.DB.prepare("SELECT * FROM users WHERE key_hash = ?").bind(await keyHash(norm)).first() : null;
    if (!u) { await env.DB.prepare("INSERT INTO key_fails (ip_hash, at) VALUES (?,?)").bind(ipH, now()).run(); return json({ error: "wrong key" }, 401); }
    return startSession(env, u);
  }

  const u = await currentUser(req, env);
  if (!u) return json({ error: "signed out" }, 401);
  if (p === "/api/me" && m === "GET") return json({ user: oldUser(u) });
  if (p === "/api/logout" && m === "POST") {
    const t = cookie(req, "psotek_s"); if (t) await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(await sha256(t)).run();
    return json({ ok: true }, 200, { "set-cookie": sessionCookie("", 0) });
  }
  if (p === "/api/export" && m === "GET") {
    const rows = (await env.DB.prepare("SELECT k, v FROM progress WHERE user_id = ?").bind(u.id).all()).results;
    const s = await env.DB.prepare("SELECT json FROM summary WHERE user_id = ?").bind(u.id).first();
    const msgs = (await env.DB.prepare("SELECT body, created FROM messages WHERE user_id = ? ORDER BY created").bind(u.id).all()).results;
    return new Response(JSON.stringify({ account: { email: u.email || null, name: u.name, nick: u.nick, created: new Date(u.created).toISOString() }, progress: Object.fromEntries(rows.map(r => [r.k, r.v])), summary: s ? JSON.parse(s.json) : null, messages: msgs }, null, 1),
      { headers: { "content-type": "application/json; charset=utf-8", "content-disposition": `attachment; filename="psotek-my-old-data.json"`, "cache-control": "no-store" } });
  }
  if (p === "/api/account" && m === "DELETE") { await deleteUser(env, u.id); return json({ ok: true }, 200, { "set-cookie": sessionCookie("", 0) }); }
  return json({ error: "gone" }, 410);   // saving progress, the teacher dashboard and messages no longer exist
}

async function startSession(env, u) {
  const token = randomId(32);
  await env.DB.prepare("INSERT INTO sessions (token_hash, user_id, created, expires) VALUES (?,?,?,?)").bind(await sha256(token), u.id, now(), now() + SESSION_DAYS * 864e5).run();
  return json({ user: oldUser(u) }, 200, { "set-cookie": sessionCookie(token, SESSION_DAYS * 86400) });
}
async function deleteUser(env, id) {
  await env.DB.batch(["sessions", "progress", "summary", "messages"].map(t => env.DB.prepare(`DELETE FROM ${t} WHERE user_id = ?`).bind(id))
    .concat(env.DB.prepare("DELETE FROM users WHERE id = ?").bind(id)));
}
async function cleanup(env) {
  if (now() >= OLD_DATA_UNTIL) {   // the end of accounts: empty every table
    await env.DB.batch(["sessions", "progress", "summary", "messages", "key_fails", "users"].map(t => env.DB.prepare(`DELETE FROM ${t}`)));
    return;
  }
  await env.DB.prepare("DELETE FROM sessions WHERE expires < ?").bind(now()).run();
  await env.DB.prepare("DELETE FROM key_fails WHERE at < ?").bind(now() - KEY_WINDOW).run();
}
