/**
 * StudyForge Runtime Configuration
 *
 * IMPORTANT: Never place an OpenRouter API key in this file or anywhere
 * in the browser bundle. All live AI requests must pass through a small
 * server-side proxy (e.g., a Cloudflare Worker) that holds the secret key.
 *
 * When `proxyUrl` is empty (the default in this MVP), StudyForge runs in
 * Demo Mode using the local stub in `stub.js`.
 *
 * To connect a live Cloudflare Worker proxy later, set `proxyUrl` to your
 * deployed Worker endpoint, for example:
 *   proxyUrl: "https://studyforge-proxy.<your-subdomain>.workers.dev/api/study"
 */
window.STUDYFORGE_CONFIG = Object.freeze({
  /**
   * URL of the Cloudflare Worker proxy that forwards requests to OpenRouter.
   * Leave as an empty string "" to run in local Demo Mode.
   */
  proxyUrl: "",

  /**
   * Optional request timeout in milliseconds for live proxy calls.
   */
  requestTimeoutMs: 30000,

  /**
   * Maximum character length accepted in the assignment input box.
   */
  maxInputLength: 6000,

  /**
   * App metadata displayed in the interface.
   */
  appName: "StudyForge",
  studioName: "Aergia Studio"
});
