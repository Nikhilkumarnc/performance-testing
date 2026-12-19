export const BASE_URL = __ENV.BASE_URL;

// This approach is known as fail-fast validation.
if (!BASE_URL) {
  throw new Error("BASE_URL environment variable is required");
}
