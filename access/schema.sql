CREATE TABLE IF NOT EXISTS pairing (
  code TEXT PRIMARY KEY, expires INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS invites (
  id TEXT PRIMARY KEY, digest TEXT UNIQUE NOT NULL, expires INTEGER NOT NULL,
  cancelled INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS members (
  id TEXT PRIMARY KEY, device TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL, badge INTEGER NOT NULL CHECK(badge BETWEEN 0 AND 5),
  role TEXT NOT NULL CHECK(role IN ('owner','guest')),
  state TEXT NOT NULL CHECK(state IN ('pending','active','revoked')),
  until_ms INTEGER NOT NULL DEFAULT 0, verifier TEXT NOT NULL, salt TEXT NOT NULL,
  tries INTEGER NOT NULL DEFAULT 0, retry INTEGER NOT NULL DEFAULT 0,
  session TEXT, deadline INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL,
  confirmed_until INTEGER NOT NULL DEFAULT 0
);
CREATE UNIQUE INDEX IF NOT EXISTS one_owner ON members(role) WHERE role='owner';
CREATE UNIQUE INDEX IF NOT EXISTS one_session ON members(session) WHERE session IS NOT NULL;
CREATE TABLE IF NOT EXISTS guest_passes (
 id TEXT PRIMARY KEY, digest TEXT UNIQUE NOT NULL, code_digest TEXT NOT NULL,
 name TEXT NOT NULL, badge INTEGER NOT NULL CHECK(badge BETWEEN 0 AND 5),
 expires INTEGER NOT NULL, attempts INTEGER NOT NULL DEFAULT 0
);
CREATE TRIGGER IF NOT EXISTS consume_guest_pass AFTER INSERT ON members
WHEN NEW.role = 'guest'
BEGIN
 DELETE FROM guest_passes WHERE id=NEW.id;
END;
CREATE TABLE IF NOT EXISTS owner_alerts (
 owner_id TEXT PRIMARY KEY, public_key TEXT NOT NULL, signing_key TEXT NOT NULL,
 endpoint TEXT, last_test INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS invite_checks (invite_id TEXT PRIMARY KEY, checked INTEGER NOT NULL);

-- Only the daily target is shared by a member's signed-in browser contexts.
CREATE TABLE IF NOT EXISTS learning_goals (
 member_id TEXT PRIMARY KEY REFERENCES members(id) ON DELETE CASCADE,
 mode INTEGER NOT NULL CHECK(mode IN (0,1,2)),
 revision INTEGER NOT NULL DEFAULT 1
);
