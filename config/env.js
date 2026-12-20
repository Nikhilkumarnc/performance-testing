// Why did we create config/env.js
// To centralize configuration access and validation so that multiple scripts can reuse it.

export const BASE_URL = __ENV.BASE_URL; // _ENV is built-in k6 object containing supplied environment variables

// This approach is known as fail-fast validation.
if (!BASE_URL) {
  throw new Error("BASE_URL environment variable is required");
}
