/**
 * Install the `gtag()` queue shim that Google's snippet defines.
 *
 * gtag.js only understands the legacy `arguments` object that the official
 * snippet pushes (`dataLayer.push(arguments)`). Pushing a rest-parameter Array
 * instead is silently ignored: the script loads, the queue looks populated, but
 * no hit is ever sent. That exact mistake left production with zero GA4 and
 * zero Google Ads hits while the network tab showed gtag.js loading fine.
 */
export type GtagQueueWindow = {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

export function installGtagShim(w: GtagQueueWindow): (...args: unknown[]) => void {
  w.dataLayer = w.dataLayer || [];
  if (typeof w.gtag !== "function") {
    w.gtag = function gtag() {
      // Must be the Arguments object, not an Array. See the note above.
      // eslint-disable-next-line prefer-rest-params -- gtag.js ignores rest-parameter Arrays
      (w.dataLayer as unknown[]).push(arguments);
    };
  }
  return w.gtag;
}
