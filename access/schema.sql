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

-- The daily target has its own revision so a stale journal cannot change it.
CREATE TABLE IF NOT EXISTS learning_goals (
 member_id TEXT PRIMARY KEY REFERENCES members(id) ON DELETE CASCADE,
 mode INTEGER NOT NULL CHECK(mode IN (0,1,2)),
 revision INTEGER NOT NULL DEFAULT 1
);

-- Extra browsers share a member ID. Each has its own cookie-bound PIN verifier
-- and session. Existing members keep their original pass without a backfill.
CREATE TABLE IF NOT EXISTS linked_devices (
 id TEXT PRIMARY KEY,
 member_id TEXT NOT NULL REFERENCES members(id) ON DELETE CASCADE,
 label TEXT NOT NULL,
 device TEXT NOT NULL UNIQUE,
 verifier TEXT NOT NULL, salt TEXT NOT NULL,
 tries INTEGER NOT NULL DEFAULT 0, retry INTEGER NOT NULL DEFAULT 0,
 session TEXT UNIQUE, deadline INTEGER NOT NULL DEFAULT 0,
 confirmed_until INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS linked_by_member ON linked_devices(member_id);

CREATE TABLE IF NOT EXISTS device_links (
 member_id TEXT PRIMARY KEY REFERENCES members(id) ON DELETE CASCADE,
 digest TEXT NOT NULL UNIQUE, proof TEXT NOT NULL, salt TEXT NOT NULL,
 issuer TEXT NOT NULL, issuer_session TEXT NOT NULL,
 expires INTEGER NOT NULL, attempts INTEGER NOT NULL DEFAULT 0
);

CREATE VIEW IF NOT EXISTS park_passes AS
 SELECT id,role,name,badge,state,until_ms,device,session,deadline,confirmed_until,
  verifier,salt,id AS browser_id,'Original browser' AS label,created,0 AS extra
 FROM members WHERE device NOT LIKE 'removed:%'
 UNION ALL
 SELECT m.id,m.role,m.name,m.badge,m.state,m.until_ms,d.device,d.session,d.deadline,
  d.confirmed_until,d.verifier,d.salt,d.id,d.label,d.created,1
 FROM linked_devices d JOIN members m ON m.id=d.member_id WHERE m.state='active';

CREATE TRIGGER IF NOT EXISTS consume_device_link AFTER INSERT ON linked_devices
BEGIN
 DELETE FROM device_links WHERE member_id=NEW.member_id;
END;

-- A PIN change rotates the salt and makes the current browser the primary.
-- Existing verifiers on all other devices must stop working immediately.
CREATE TRIGGER IF NOT EXISTS retire_profile_devices AFTER UPDATE OF salt,state ON members
WHEN OLD.state='active' AND (NEW.state<>'active' OR NEW.salt<>OLD.salt)
BEGIN
 DELETE FROM linked_devices WHERE member_id=NEW.id;
 DELETE FROM device_links WHERE member_id=NEW.id;
END;

-- A single versioned study record per member, shared by their linked devices.
CREATE TABLE IF NOT EXISTS learning_progress (
 member_id TEXT PRIMARY KEY REFERENCES members(id) ON DELETE CASCADE,
 revision INTEGER NOT NULL CHECK(revision>0),
 payload TEXT NOT NULL CHECK(json_valid(payload)),
 updated_ms INTEGER NOT NULL
);
