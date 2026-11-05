import { execFileSync, spawn } from "node:child_process";
import { rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Starts a fresh Next dev server against a dedicated E2E database.
// Resets + reseeds the DB first so every run is deterministic.
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dbPath = join(root, "data", "e2e.db");
process.env.CREATOROS_DB_PATH = dbPath;
process.env.AUTH_SECRET = process.env.AUTH_SECRET || "e2e-secret-with-enough-entropy-1234";

// Never touch a real payment provider or send real email from the test suite.
// These are set explicitly so a developer's local .env cannot leak live keys
// or credentials into an E2E run.
process.env.NEXT_PUBLIC_SITE_URL = `http://localhost:${process.env.PORT ?? "3000"}`;
process.env.PAYMENT_PROVIDER = "mock";
process.env.EMAIL_PROVIDER = "log";
// The demo account is email-verified, so allow-listing it makes the platform
// admin page render in E2E. That page is the densest table layout in the app;
// without this the responsive suite could never exercise it.
process.env.ADMIN_EMAILS = process.env.ADMIN_EMAILS || "demo@creatoros.dev";
process.env.BREVO_API_KEY = "";
process.env.CASHFREE_CLIENT_ID = "";
process.env.CASHFREE_SECRET_KEY = "";
process.env.STRIPE_SECRET_KEY = "";
// The product registers its offline-only service worker in production. E2E runs
// the dev server, so opt in here to cover registration and the offline fallback.
process.env.NEXT_PUBLIC_SW = "1";
// Keep third-party tags off by default so the suite never depends on the
// network. Set E2E_GTM_ID to exercise the GTM container (consent spec stubs
// googletagmanager.com requests).
process.env.NEXT_PUBLIC_GTM_ID = process.env.E2E_GTM_ID || "";

for (const suffix of ["", "-wal", "-shm"]) {
  rmSync(dbPath + suffix, { force: true });
}

const win = process.platform === "win32";
const comspec = process.env.ComSpec || "cmd.exe";
const run = (args) =>
  execFileSync(win ? comspec : "npx", win ? ["/c", `npx ${args.join(" ")}`] : args, {
    cwd: root,
    stdio: "inherit",
    env: process.env,
  });

run(["tsx", "scripts/init-db.ts"]);
run(["tsx", "scripts/seed.ts"]);
run(["tsx", "scripts/seed-e2e.ts"]);

const devPort = process.env.PORT ?? "3000";
const child = spawn(win ? comspec : "npx", win ? ["/c", `npx next dev -p ${devPort}`] : ["next", "dev", "-p", devPort], {
  cwd: root,
  stdio: "inherit",
  env: process.env,
});
child.on("exit", (code) => process.exit(code ?? 1));