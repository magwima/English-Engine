/* Google sign-in check, shared by the old-account pages (worker.js) and Psotek Classroom (classroom.js).
   Checks a Google ID token's signature, issuer, audience, expiry and verified email. */
const now = () => Date.now();
const fromB64u = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), c => c.charCodeAt(0));

let jwks = null, jwksAt = 0;
async function googleKeys(force) {
  if (!force && jwks && now() - jwksAt < 3600e3) return jwks;
  const r = await fetch("https://www.googleapis.com/oauth2/v3/certs"); if (!r.ok) throw new Error("certs");
  jwks = (await r.json()).keys; jwksAt = now(); return jwks;
}
export async function verifyGoogle(token, env) {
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

