// Which paths count as public marketing traffic.
//
// The first-party page-view beacon is mounted in the root layout, so it also
// fires on product and auth surfaces. Counting those mixes bot probes against
// /auth/login and signed-in app usage into acquisition numbers, which is exactly
// the noise that made 40% of a month's "traffic" look like demand.
//
// Dependency-free on purpose: client components import this too, and pulling
// `traffic.ts` (which imports the database) into the browser bundle would break
// the build.

export const NON_MARKETING_PREFIXES = [
  "/app",
  "/auth",
  "/account",
  "/api",
  "/l",
  "/store",
  "/u",
] as const;

/** True for a public marketing path; false for app, auth, tenant and API surfaces. */
export function isMarketingPath(pathname: string): boolean {
  const path = (pathname || "").trim() || "/";
  return !NON_MARKETING_PREFIXES.some(
    (prefix) => path === prefix || path.startsWith(`${prefix}/`)
  );
}
