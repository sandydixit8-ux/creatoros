import { DatabaseSync } from "node:sqlite";
import { readFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { randomUUID, randomBytes } from "node:crypto";

let _db: DatabaseSync | null = null;

export function getDb(): DatabaseSync {
  if (_db) return _db;
  const path = process.env.CREATOROS_DB_PATH || process.env.DATABASE_PATH || "data/creatoros.db";
  mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec("PRAGMA journal_mode = WAL");
  db.exec("PRAGMA foreign_keys = ON");
  migrate(db);
  _db = db;
  return db;
}

export function migrate(db: DatabaseSync) {
  const schema = readFileSync(join(process.cwd(), "src", "lib", "db", "schema.sql"), "utf8");
  db.exec(schema);
  runMigrations(db);
}

/** Ordered, idempotent migrations for database files created before a schema change. */
const MIGRATIONS: Array<{ id: number; up: (db: DatabaseSync) => void }> = [
  {
    id: 1,
    up: (db) => addColumn(db, "email_campaigns", "template_id", "TEXT REFERENCES email_templates(id) ON DELETE SET NULL"),
  },
  {
    id: 2,
    up: (db) => addColumn(db, "email_campaigns", "from_name", "TEXT NOT NULL DEFAULT ''"),
  },
  {
    id: 3,
    up: (db) => addColumn(db, "email_campaigns", "sent_at", "TEXT"),
  },
  {
    id: 4,
    up: (db) => addColumn(db, "email_campaigns", "stats", "TEXT NOT NULL DEFAULT '{}'"),
  },
  {
    id: 5,
    up: (db) => addColumn(db, "payments", "order_id", "TEXT DEFAULT ''"),
  },
  {
    id: 6,
    up: (db) => addColumn(db, "orders", "course_id", "TEXT DEFAULT ''"),
  },
  {
    id: 7,
    up: (db) => addColumn(db, "subscriptions", "customer_id", "TEXT"),
  },
  {
    // Lets admins do repeated partial refunds without over-refunding the order.
    id: 8,
    up: (db) => addColumn(db, "orders", "refunded_cents", "INTEGER NOT NULL DEFAULT 0"),
  },
  {
    // Password reset links are single-use and stored hashed.
    id: 9,
    up: (db) => {
      db.exec(`CREATE TABLE IF NOT EXISTS password_reset_tokens (
        id          TEXT PRIMARY KEY,
        user_id     TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        token_hash  TEXT NOT NULL UNIQUE,
        expires_at  TEXT NOT NULL,
        used_at     TEXT,
        created_at  TEXT NOT NULL
      )`);
      db.exec("CREATE INDEX IF NOT EXISTS idx_password_reset_user ON password_reset_tokens(user_id)");
    },
  },
  {
    // Consent provenance: a controller must be able to prove when and where a
    // contact opted in. Absent these, `consent` alone is unverifiable.
    id: 10,
    up: (db) => addColumn(db, "contacts", "consent_at", "TEXT"),
  },
  {
    id: 11,
    up: (db) => addColumn(db, "contacts", "consent_source", "TEXT NOT NULL DEFAULT ''"),
  },
  {
    // Remediation for the consent defect: purchases and free enrolments used to
    // write consent = 1, silently subscribing every buyer to the creator's
    // marketing campaigns. Transactional contacts are identifiable by source and
    // carry no consent_at, because no opt-in was ever captured for them. Genuine
    // opt-ins are left alone: they either have consent_at set or a non-
    // transactional source.
    id: 12,
    up: (db) => {
      db.exec(
        `UPDATE contacts
            SET consent = 0, consent_source = 'revoked_transactional'
          WHERE consent = 1
            AND consent_at IS NULL
            AND source IN ('store', 'course')`
      );
    },
  },
{
    // Remediation for D-10: refund intents.
    //
    // A refund moves money at the gateway first and updates our ledger second.
    // If the process died in between, `refunded_cents` would still read as
    // unpaid-out while the customer had actually been made whole - and because
    // the route only refuses amounts above `amount_cents - refunded_cents`, the
    // order would look refundable again and a second admin click would refund
    // them twice.
    //
    // Recording the intent before calling the provider makes that state
    // visible: a row in `pending` means "we asked the gateway, we do not yet
    // know the answer", and it blocks a concurrent second refund instead of
    // racing it. `succeeded` rows are the durable audit trail of what was
    // actually returned to the customer.
    id: 13,
    up: (db) => {
      db.exec(`
        CREATE TABLE IF NOT EXISTS refunds (
          id            TEXT PRIMARY KEY,
          tenant_id     TEXT NOT NULL,
          order_id      TEXT NOT NULL,
          amount_cents  INTEGER NOT NULL,
          currency      TEXT NOT NULL DEFAULT 'usd',
          provider      TEXT NOT NULL DEFAULT 'mock',
          provider_refund_id TEXT NOT NULL DEFAULT '',
          status        TEXT NOT NULL DEFAULT 'pending',  -- pending | succeeded | failed
          reason        TEXT NOT NULL DEFAULT '',
          admin_email   TEXT NOT NULL DEFAULT '',
          created_at    TEXT NOT NULL,
          updated_at    TEXT NOT NULL
        )
      `);
      db.exec("CREATE INDEX IF NOT EXISTS idx_refunds_order ON refunds(order_id)");
      // At most one in-flight refund per order. Enforced in the database so a
      // race between two admin requests cannot both get an intent written.
      db.exec("CREATE UNIQUE INDEX IF NOT EXISTS idx_refunds_one_pending ON refunds(order_id) WHERE status = 'pending'");
    },
  },
  {
    // D-11. webhook_events recorded `processed_at` at INSERT time, so an event
    // was on file as finished before the work had run. Combined with the route
    // returning 200 on failure, a delivery that failed once was dropped as a
    // duplicate on the gateway's retry and never attempted again - a paid order
    // stuck pending for good, with no error anywhere.
    //
    // processed_at has to become nullable to mean "not done yet", and SQLite
    // cannot relax a NOT NULL column, so the table is rebuilt. Every existing row
    // was acknowledged to the gateway with a 200 and so was, as far as the
    // gateways were concerned, handled: they map to status 'processed'.
    id: 14,
    up: (db) => {
      // A fresh install already has the new shape from schema.sql, so only an
      // older table needs rebuilding.
      const cols = db.prepare("PRAGMA table_info(webhook_events)").all() as unknown as { name: string }[];
      if (!cols.some((c) => c.name === "status")) {
        db.exec(`
          CREATE TABLE webhook_events_new (
            id           TEXT PRIMARY KEY,
            provider     TEXT NOT NULL DEFAULT 'stripe',
            type         TEXT NOT NULL,
            payload      TEXT NOT NULL DEFAULT '{}',
            received_at  TEXT NOT NULL DEFAULT '',
            processed_at TEXT,
            status       TEXT NOT NULL DEFAULT 'received',
            attempts     INTEGER NOT NULL DEFAULT 0,
            last_error   TEXT,
            updated_at   TEXT NOT NULL DEFAULT ''
          )
        `);
        db.exec(`
          INSERT INTO webhook_events_new
            (id, provider, type, payload, received_at, processed_at, status, attempts, last_error, updated_at)
          SELECT id, provider, type, payload, processed_at, processed_at, 'processed', 1, NULL, processed_at
          FROM webhook_events
        `);
        db.exec("DROP TABLE webhook_events");
        db.exec("ALTER TABLE webhook_events_new RENAME TO webhook_events");
      }
      db.exec("CREATE INDEX IF NOT EXISTS idx_webhook_events_status ON webhook_events(status, updated_at)");
    },
  },
  {
    // Platform-side acquisition funnel. schema.sql already creates this for a new
    // database, but migrate() runs the schema *before* this list, so a database
    // that existed before this change picks the table up there too. Kept here as
    // well so the table and its indexes are guaranteed by the migration itself
    // rather than depending on schema.sql having been re-run.
    id: 15,
    up: (db) => {
      db.exec(`
        CREATE TABLE IF NOT EXISTS funnel_events (
          id           TEXT PRIMARY KEY,
          step         TEXT NOT NULL,
          tenant_id    TEXT NOT NULL DEFAULT '',
          user_id      TEXT NOT NULL DEFAULT '',
          plan         TEXT NOT NULL DEFAULT '',
          currency     TEXT NOT NULL DEFAULT '',
          amount_cents INTEGER NOT NULL DEFAULT 0,
          source       TEXT NOT NULL DEFAULT '',
          meta         TEXT NOT NULL DEFAULT '{}',
          created_at   TEXT NOT NULL
        )
      `);
      db.exec("CREATE INDEX IF NOT EXISTS idx_funnel_step_time ON funnel_events(step, created_at)");
      db.exec("CREATE INDEX IF NOT EXISTS idx_funnel_tenant ON funnel_events(tenant_id, created_at)");
    },
  },
  {
    // MRR was computed from PLAN_PRICES[plan].usd for every active
    // subscription, because the subscriptions table never recorded which
    // currency a mandate was created in. `payments` and `orders` both carry
    // `currency`; `subscriptions` was the odd one out, so an INR subscription
    // contributed rupee-backed cents to a figure labelled in dollars.
    //
    // The default is '' rather than 'usd' on purpose: an existing row has no
    // known currency, and defaulting it to 'usd' would assert a currency we do
    // not have evidence for. Readers treat '' as the deployment's
    // BILLING_CURRENCY, and applySubscription writes the real value from now on.
    id: 16,
    up: (db) => {
      addColumn(db, "subscriptions", "currency", "TEXT NOT NULL DEFAULT ''");
    },
  },
  {
    // D-6: a signed cookie used to be revocable only by deleting a row in the
    // unused `sessions` table, so a password reset left live cookies working.
    // auth_version is bumped on reset; the cookie carries the version it was
    // signed with, and getSession refuses an old one.
    //
    // D-15: platform admin is an email allow-list, so an allow-listed address
    // could be claimed with no proof of ownership. Email verification tokens
    // provide that proof before admin access is granted.
    id: 17,
    up: (db) => {
      addColumn(db, "users", "auth_version", "INTEGER NOT NULL DEFAULT 0");
      db.exec(`CREATE TABLE IF NOT EXISTS email_verify_tokens (
        id          TEXT PRIMARY KEY,
        user_id     TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        token_hash  TEXT NOT NULL UNIQUE,
        expires_at  TEXT NOT NULL,
        used_at     TEXT,
        created_at  TEXT NOT NULL
      )`);
      db.exec("CREATE INDEX IF NOT EXISTS idx_email_verify_user ON email_verify_tokens(user_id)");
    },
  },
  {
    // Analytics dashboard (traffic, clicks, countries). The tenant-analytics
    // table already carried the dimensions we need (ref/utm/device/country);
    // this adds the pieces the richer reports require without a second event
    // table: a privacy-safe session id, active engagement time, a finer
    // `event_name` label, and an allow-listed `properties` JSON blob. New
    // read-pattern indexes back the country/click/session/realtime views.
    //
    // schema.sql declares the new shape for a fresh database; migrate() runs the
    // schema first, so an existing database only needs the ALTERs below. Defaults
    // are '' / 0 so existing rows read as "unknown" rather than asserting a value.
    id: 18,
    up: (db) => {
      addColumn(db, "analytics_events", "event_name", "TEXT NOT NULL DEFAULT ''");
      addColumn(db, "analytics_events", "session_id", "TEXT NOT NULL DEFAULT ''");
      addColumn(db, "analytics_events", "engagement_ms", "INTEGER NOT NULL DEFAULT 0");
      addColumn(db, "analytics_events", "properties", "TEXT NOT NULL DEFAULT '{}'");
      db.exec("CREATE INDEX IF NOT EXISTS idx_events_type_time ON analytics_events(event_type, created_at)");
      db.exec("CREATE INDEX IF NOT EXISTS idx_events_tenant_country ON analytics_events(tenant_id, country, created_at)");
      db.exec("CREATE INDEX IF NOT EXISTS idx_events_tenant_session ON analytics_events(tenant_id, session_id)");
      db.exec("CREATE INDEX IF NOT EXISTS idx_events_visitor_time ON analytics_events(tenant_id, visitor_id, created_at)");
    },
  },
  {
    // Campaign + short-link registry (tracked links). schema.sql creates these
    // for a fresh database; migrate() runs the schema first, so an existing
    // database picks them up here. Kept in the migration as well so the tables
    // are guaranteed even if schema.sql were not re-run. `slug` is globally
    // unique because the public `/l/<slug>` redirect resolves from the slug
    // alone and cannot disambiguate between tenants.
    id: 19,
    up: (db) => {
      db.exec(`
        CREATE TABLE IF NOT EXISTS campaigns (
          id           TEXT PRIMARY KEY,
          tenant_id    TEXT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
          name         TEXT NOT NULL,
          utm_source   TEXT NOT NULL DEFAULT '',
          utm_medium   TEXT NOT NULL DEFAULT '',
          utm_campaign TEXT NOT NULL DEFAULT '',
          active       INTEGER NOT NULL DEFAULT 1,
          created_at   TEXT NOT NULL,
          updated_at   TEXT NOT NULL,
          UNIQUE (tenant_id, name)
        )
      `);
      db.exec(`
        CREATE TABLE IF NOT EXISTS tracked_links (
          id           TEXT PRIMARY KEY,
          tenant_id    TEXT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
          campaign_id  TEXT REFERENCES campaigns(id) ON DELETE SET NULL,
          label        TEXT NOT NULL DEFAULT '',
          slug         TEXT NOT NULL,
          destination  TEXT NOT NULL,
          active       INTEGER NOT NULL DEFAULT 1,
          created_at   TEXT NOT NULL,
          updated_at   TEXT NOT NULL
        )
      `);
      db.exec("CREATE INDEX IF NOT EXISTS idx_campaigns_tenant ON campaigns(tenant_id)");
      db.exec("CREATE INDEX IF NOT EXISTS idx_tracked_links_tenant ON tracked_links(tenant_id)");
      db.exec("CREATE UNIQUE INDEX IF NOT EXISTS idx_tracked_links_slug ON tracked_links(slug)");
    },
  },
  {
    // Analytics alert rules + their fired-event feed. schema.sql creates these
    // for a fresh database; migrate() runs the schema first, so an existing
    // database picks them up here as well, guaranteeing the tables either way.
    id: 20,
    up: (db) => {
      db.exec(`
        CREATE TABLE IF NOT EXISTS alert_rules (
          id               TEXT PRIMARY KEY,
          tenant_id        TEXT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
          name             TEXT NOT NULL,
          metric           TEXT NOT NULL,
          comparator       TEXT NOT NULL,
          threshold        REAL NOT NULL DEFAULT 0,
          window_days      INTEGER NOT NULL DEFAULT 1,
          channel          TEXT NOT NULL DEFAULT 'email',
          cooldown_minutes INTEGER NOT NULL DEFAULT 360,
          active           INTEGER NOT NULL DEFAULT 1,
          last_fired_at    TEXT,
          created_at       TEXT NOT NULL,
          updated_at       TEXT NOT NULL
        )
      `);
      db.exec(`
        CREATE TABLE IF NOT EXISTS alert_events (
          id             TEXT PRIMARY KEY,
          tenant_id      TEXT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
          rule_id        TEXT REFERENCES alert_rules(id) ON DELETE SET NULL,
          rule_name      TEXT NOT NULL DEFAULT '',
          metric         TEXT NOT NULL DEFAULT '',
          value          REAL NOT NULL DEFAULT 0,
          baseline       REAL NOT NULL DEFAULT 0,
          threshold      REAL NOT NULL DEFAULT 0,
          message        TEXT NOT NULL DEFAULT '',
          channel        TEXT NOT NULL DEFAULT 'inapp',
          delivery       TEXT NOT NULL DEFAULT 'inapp',
          delivery_error TEXT NOT NULL DEFAULT '',
          read_at        TEXT,
          created_at     TEXT NOT NULL
        )
      `);
      db.exec("CREATE INDEX IF NOT EXISTS idx_alert_rules_tenant ON alert_rules(tenant_id)");
      db.exec("CREATE INDEX IF NOT EXISTS idx_alert_events_tenant ON alert_events(tenant_id, created_at)");
    },
  },
  {
    // Account security (settings page): TOTP two-factor, one-time backup codes,
    // and dual-confirmed login-email changes.
    //
    // schema.sql declares the same shape for a fresh database; this migration
    // brings an existing one up to it. users gains the TOTP columns, and the two
    // supporting tables are created. `totp_secret` defaults to NULL and
    // `totp_enabled` to 0 so every existing account stays "2FA off" until the
    // owner proves a code. Neither backup codes nor email changes can be stored
    // in plaintext, so both live in their own tables as SHA-256 hashes.
    id: 21,
    up: (db) => {
      addColumn(db, "users", "totp_secret", "TEXT");
      addColumn(db, "users", "totp_enabled", "INTEGER NOT NULL DEFAULT 0");
      addColumn(db, "users", "totp_confirmed_at", "TEXT");
      db.exec(`
        CREATE TABLE IF NOT EXISTS mfa_backup_codes (
          id         TEXT PRIMARY KEY,
          user_id    TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          code_hash  TEXT NOT NULL,
          used_at    TEXT,
          created_at TEXT NOT NULL
        )
      `);
      db.exec("CREATE INDEX IF NOT EXISTS idx_mfa_backup_user ON mfa_backup_codes(user_id)");
      db.exec(`
        CREATE TABLE IF NOT EXISTS email_change_requests (
          id                    TEXT PRIMARY KEY,
          user_id               TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          current_email         TEXT NOT NULL,
          new_email             TEXT NOT NULL,
          current_token_hash    TEXT NOT NULL UNIQUE,
          new_token_hash        TEXT NOT NULL UNIQUE,
          current_confirmed_at  TEXT,
          new_confirmed_at      TEXT,
          expires_at            TEXT NOT NULL,
          used_at               TEXT,
          created_at            TEXT NOT NULL
        )
      `);
      db.exec("CREATE INDEX IF NOT EXISTS idx_email_change_user ON email_change_requests(user_id)");
    },
  },
  {
    // First-party traffic for the product's own marketing site, surfaced on the
    // platform admin dashboard. Deliberately its own table: `analytics_events`
    // is tenant-scoped and cascades on org delete, so the platform's own pages
    // have nowhere to live there (the same reasoning as funnel_events).
    //
    // No foreign key and no consent gate: the row is an aggregate page view with
    // a daily-rotating, salted visitor hash, so there is no identifier to attach
    // to a person. schema.sql declares the same shape for a fresh database.
    id: 22,
    up: (db) => {
      db.exec(`
        CREATE TABLE IF NOT EXISTS site_visits (
          id         TEXT PRIMARY KEY,
          path       TEXT NOT NULL,
          country    TEXT NOT NULL DEFAULT '',
          device     TEXT NOT NULL DEFAULT '',
          ref        TEXT NOT NULL DEFAULT '',
          visitor_id TEXT NOT NULL DEFAULT '',
          created_at TEXT NOT NULL
        )
      `);
      db.exec("CREATE INDEX IF NOT EXISTS idx_site_visits_time ON site_visits(created_at)");
      db.exec("CREATE INDEX IF NOT EXISTS idx_site_visits_country ON site_visits(country, created_at)");
      db.exec("CREATE INDEX IF NOT EXISTS idx_site_visits_path ON site_visits(path, created_at)");
      db.exec("CREATE INDEX IF NOT EXISTS idx_site_visits_visitor ON site_visits(visitor_id, created_at)");
    },
  },
  {
    // Durable lifecycle-email outbox (Gap 4). A payment webhook must acknowledge
    // quickly and must never lose a dunning reminder because the mail provider
    // was briefly down, so sends are queued here and drained by a cron job with
    // bounded exponential retries. `idempotency_key` is UNIQUE: a re-delivered
    // webhook enqueues the reminder once, not once per delivery.
    id: 23,
    up: (db) => {
      db.exec(`
        CREATE TABLE IF NOT EXISTS email_jobs (
          id              TEXT PRIMARY KEY,
          tenant_id       TEXT NOT NULL DEFAULT '',
          to_email        TEXT NOT NULL,
          to_name         TEXT NOT NULL DEFAULT '',
          template        TEXT NOT NULL DEFAULT '',
          subject         TEXT NOT NULL,
          html            TEXT NOT NULL,
          idempotency_key TEXT NOT NULL UNIQUE,
          status          TEXT NOT NULL DEFAULT 'queued',
          attempts        INTEGER NOT NULL DEFAULT 0,
          max_attempts    INTEGER NOT NULL DEFAULT 5,
          next_attempt_at TEXT NOT NULL,
          last_error      TEXT NOT NULL DEFAULT '',
          sent_at         TEXT,
          created_at      TEXT NOT NULL,
          updated_at      TEXT NOT NULL
        )
      `);
      db.exec("CREATE INDEX IF NOT EXISTS idx_email_jobs_due ON email_jobs(status, next_attempt_at)");
    },
  },
  {
    // Subscription state history (Gap 3). `subscriptions` stores only the current
    // state, so new/expansion/contraction/churned MRR could not be computed after
    // the fact. applySubscription writes one row per real transition. Indexed by
    // (tenant_id, created_at) because every movement query filters on the window.
    id: 24,
    up: (db) => {
      db.exec(`
        CREATE TABLE IF NOT EXISTS subscription_events (
          id              TEXT PRIMARY KEY,
          tenant_id       TEXT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
          subscription_id TEXT NOT NULL DEFAULT '',
          provider        TEXT NOT NULL DEFAULT '',
          from_plan       TEXT NOT NULL DEFAULT '',
          to_plan         TEXT NOT NULL DEFAULT '',
          from_status     TEXT NOT NULL DEFAULT '',
          to_status       TEXT NOT NULL DEFAULT '',
          currency        TEXT NOT NULL DEFAULT 'usd',
          created_at      TEXT NOT NULL
        )
      `);
      db.exec("CREATE INDEX IF NOT EXISTS idx_sub_events_tenant_time ON subscription_events(tenant_id, created_at)");
    },
  },
  {
    // Page-level campaign attribution (Gap 3 follow-up). Signup attribution
    // already worked through the first-party cookie; without these columns the
    // marketing-site traffic panel could not show which post or ad produced the
    // visits. Additive and defaulted, so old rows read as untagged.
    id: 25,
    up: (db) => {
      addColumn(db, "site_visits", "utm_source", "TEXT NOT NULL DEFAULT ''");
      addColumn(db, "site_visits", "utm_campaign", "TEXT NOT NULL DEFAULT ''");
      db.exec("CREATE INDEX IF NOT EXISTS idx_site_visits_utm ON site_visits(utm_source, created_at)");
    },
  },
  {
    id: 26,
    up: (db) => addColumn(db, "analytics_events", "locale", "TEXT NOT NULL DEFAULT 'en'"),
  },
  {
    // Consent-based capture for the free Creator Bio Launch Checklist.
    // Marketing-site leads are not tied to a creator tenant, so they live in
    // their own table rather than being folded into tenant-scoped `contacts`.
    id: 27,
    up: (db) => {
      db.exec(`
        CREATE TABLE IF NOT EXISTS lead_magnet_leads (
          id            TEXT PRIMARY KEY,
          email         TEXT NOT NULL UNIQUE,
          name          TEXT NOT NULL DEFAULT '',
          consent       INTEGER NOT NULL,
          consent_at    TEXT NOT NULL,
          utm_source    TEXT NOT NULL DEFAULT '',
          utm_campaign  TEXT NOT NULL DEFAULT '',
          created_at    TEXT NOT NULL
        )
      `);
      db.exec("CREATE INDEX IF NOT EXISTS idx_lead_magnet_created ON lead_magnet_leads(created_at)");
    },
  },
];

function addColumn(db: DatabaseSync, table: string, column: string, ddl: string) {
  const cols = db.prepare(`PRAGMA table_info(${table})`).all() as unknown as { name: string }[];
  if (cols.some((c) => c.name === column)) return;
  db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${ddl}`);
}

function runMigrations(db: DatabaseSync) {
  db.exec("CREATE TABLE IF NOT EXISTS _migrations (id INTEGER PRIMARY KEY, applied_at TEXT NOT NULL)");
  const applied = new Set(
    (db.prepare("SELECT id FROM _migrations").all() as unknown as { id: number }[]).map((r) => r.id)
  );
  for (const m of MIGRATIONS) {
    if (applied.has(m.id)) continue;
    db.exec("BEGIN");
    try {
      m.up(db);
      db.prepare("INSERT INTO _migrations (id, applied_at) VALUES (?, ?)").run(m.id, new Date().toISOString());
      db.exec("COMMIT");
    } catch (e) {
      db.exec("ROLLBACK");
      throw e;
    }
  }
}

export type Row = Record<string, unknown>;

export type SQLParam = string | number | bigint | null | Uint8Array;

export function all<T = Row>(sql: string, ...params: SQLParam[]): T[] {
  return getDb()
    .prepare(sql)
    .all(...params)
    .map((r) => toPlain(r)) as unknown as T[];
}

export function row<T = Row>(sql: string, ...params: SQLParam[]): T | undefined {
  const r = getDb().prepare(sql).get(...params);
  return (r === undefined ? r : toPlain(r)) as unknown as T | undefined;
}

/** node:sqlite returns null-prototype objects; convert to plain objects so they can cross the RSC boundary. */
function toPlain<T>(v: T): T {
  if (Array.isArray(v)) return v.map((x) => toPlain(x)) as unknown as T;
  if (v && typeof v === "object" && !(v instanceof Uint8Array)) {
    return { ...(v as Record<string, unknown>) } as T;
  }
  return v;
}

export function run(sql: string, ...params: SQLParam[]): { changes: number; lastInsertRowid: number | bigint } {
  const stmt = getDb().prepare(sql);
  const info = stmt.run(...params);
  return { changes: Number(info.changes), lastInsertRowid: Number(info.lastInsertRowid) };
}

/**
 * Run `fn` inside a transaction.
 *
 * Two things this has to get right, because money writes depend on it:
 *
 * 1. `BEGIN IMMEDIATE`, not a plain `BEGIN`. A deferred transaction only takes
 *    the write lock at its first write, so two callers can both read, then both
 *    try to upgrade, and one gets SQLITE_BUSY. Taking the lock up front means the
 *    loser waits and then sees the committed state, which is what a read-then-
 *    write on a money row needs.
 *
 * 2. Nesting. Without this, an inner `tx()` would issue BEGIN inside BEGIN and
 *    SQLite would refuse. Inner calls simply join the outer transaction - the
 *    outermost `tx` owns commit and rollback, so an inner failure still aborts
 *    everything, which is the behaviour a caller wrapping several helpers
 *    expects.
 */
let txDepth = 0;

export function tx<T>(fn: () => T): T {
  if (txDepth > 0) {
    txDepth++;
    try {
      return fn();
    } finally {
      txDepth--;
    }
  }

  const db = getDb();
  db.exec("BEGIN IMMEDIATE");
  txDepth = 1;
  try {
    const out = fn();
    db.exec("COMMIT");
    return out;
  } catch (e) {
    try {
      db.exec("ROLLBACK");
    } catch {
      // Already rolled back by SQLite (e.g. a fatal error); keep the original.
    }
    throw e;
  } finally {
    txDepth = 0;
  }
}

/** True when a transaction is currently open. Used by tests and guards. */
export function inTransaction(): boolean {
  return txDepth > 0;
}

export function newId(prefix: string): string {
  return `${prefix}_${randomUUID().replace(/-/g, "").slice(0, 20)}`;
}

export function nowIso(): string {
  return new Date().toISOString();
}

export function nanoid(size = 12): string {
  return randomBytes(size).toString("base64url").slice(0, size);
}

export function closeDb() {
  _db?.close();
  _db = null;
}