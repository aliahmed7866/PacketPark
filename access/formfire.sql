-- Apply separately to the production ACCESS database only when the owner
-- authorises this integration. A fresh Packet Park installation grants nothing.
CREATE TABLE IF NOT EXISTS formfire_profile (
  slot INTEGER PRIMARY KEY CHECK (slot = 1),
  id TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  badge INTEGER NOT NULL CHECK (badge BETWEEN 0 AND 5),
  closed INTEGER NOT NULL DEFAULT 0 CHECK (closed IN (0, 1))
);

-- Keep a tombstone even after Packet Park cleans up revoked members.
CREATE TRIGGER IF NOT EXISTS formfire_claim AFTER INSERT ON members
WHEN NEW.role = 'guest'
BEGIN
  UPDATE formfire_profile SET closed = 1 WHERE id = NEW.id;
END;

-- A cancelled live pass must stay cancelled. Normal expiry cleanup in
-- /api/guest must still allow a later attempt from the Learning Hub.
CREATE TRIGGER IF NOT EXISTS formfire_cancel AFTER DELETE ON guest_passes
WHEN OLD.expires > unixepoch('subsec') * 1000 AND OLD.attempts < 5
BEGIN
  UPDATE formfire_profile SET closed = 1 WHERE id = OLD.id;
END;

-- Reapplying this file never replaces a claimed, cancelled or revoked pass.
INSERT OR IGNORE INTO formfire_profile (slot, id, name, badge)
SELECT 1, lower(hex(randomblob(12))), 'Alex', 4
WHERE EXISTS (SELECT 1 FROM members WHERE role = 'owner' AND state = 'active');
