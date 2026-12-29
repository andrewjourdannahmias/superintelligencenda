-- Additive. Apply this once before deploying the new Worker. No existing row changes.
CREATE TABLE IF NOT EXISTS licensed_devices (
 order_id TEXT PRIMARY KEY REFERENCES orders(id) ON DELETE CASCADE,
 public_key TEXT NOT NULL,
 terms_version TEXT NOT NULL,
 accepted_at INTEGER NOT NULL,
 revision INTEGER NOT NULL DEFAULT 0,
 transferred_at INTEGER,
 approval_hash TEXT UNIQUE,
 expires_at INTEGER
);
CREATE TABLE IF NOT EXISTS device_proofs (
 nonce TEXT PRIMARY KEY,
 expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS proof_expiry ON device_proofs(expires_at);
CREATE TABLE IF NOT EXISTS license_transfers (
 order_id TEXT NOT NULL,
 revision INTEGER NOT NULL,
 transferred_at INTEGER NOT NULL,
 PRIMARY KEY(order_id,revision)
);
CREATE TRIGGER IF NOT EXISTS record_transfer AFTER UPDATE OF revision ON licensed_devices
WHEN NEW.revision > OLD.revision
BEGIN
 INSERT INTO license_transfers VALUES (NEW.order_id, NEW.revision, NEW.transferred_at);
END;
