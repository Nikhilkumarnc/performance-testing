// Why did we create config/env.js
// To centralize configuration access and validation so that multiple scripts can reuse it.

export const BASE_URL = __ENV.BASE_URL; // _ENV is built-in k6 object containing supplied environment variables

// This approach is known as fail-fast validation.
if (!BASE_URL) {
  throw new Error("BASE_URL environment variable is required");
}

export function getTestCredentials() {
  const email = __ENV.TEST_EMAIL;
  const password = __ENV.TEST_PASSWORD;

  if (!email || !password) {
    throw new Error("TEST_EMAIL and TEST_PASSWORD are required");
  }

  return { email, password };
}
