// One preapproved guest, chosen in D1. Neither the caller nor the browser can
// select a member, change the badge, set a private PIN or grant owner access.
export async function learningStatus(db) {
  const row = await db.prepare(`
    SELECT f.closed, m.state, m.role, p.expires, p.attempts
    FROM formfire_profile f
    LEFT JOIN members m ON m.id = f.id
    LEFT JOIN guest_passes p ON p.id = f.id
    WHERE f.slot = 1`).first()
  if (!row) return { state: 'unavailable' }
  if (row.role === 'guest' && row.state === 'active') return { state: 'linked' }
  if (row.closed || row.state) return { state: 'closed' }
  const remainingMs = row.expires - Date.now()
  if (remainingMs > 0 && row.attempts < 5) return { state: 'pending', remainingMs }
  return { state: 'ready' }
}

const hex = bytes => Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('')
const digest = async text => hex(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))))

function setupPin() {
  // Six random digits with no repeats or counting patterns.
  let value
  do {
    const n = crypto.getRandomValues(new Uint32Array(1))[0] >>> 12
    value = String(n).padStart(6, '0')
  } while (value.length !== 6 || new Set(value).size !== 6 ||
    '01234567890123456789'.includes(value) || '98765432109876543210'.includes(value))
  return value
}

export async function learningPass(db) {
  const token = hex(crypto.getRandomValues(new Uint8Array(32)))
  const code = setupPin()
  const proof = await digest('guest-link:' + token)
  const verifier = await digest('guest-code:' + token + ':' + code)
  const now = Date.now()
  // A single conditional write arbitrates concurrent taps, owner cancellation
  // and activation through the existing /api/claim endpoint.
  const pass = await db.prepare(`
    INSERT INTO guest_passes(id, digest, code_digest, name, badge, expires)
    SELECT id, ?, ?, name, badge, ? FROM formfire_profile f
    WHERE slot = 1 AND closed = 0
      AND NOT EXISTS (SELECT 1 FROM members WHERE id = f.id)
    ON CONFLICT(id) DO UPDATE SET digest = excluded.digest, code_digest = excluded.code_digest,
      expires = excluded.expires, attempts = 0
    WHERE guest_passes.expires <= ? OR guest_passes.attempts >= 5
    RETURNING expires`).bind(proof, verifier, now + 180000, now).first()
  if (!pass) return learningStatus(db)
  return { state: 'issued', token, code, remainingMs: pass.expires - Date.now() }
}
