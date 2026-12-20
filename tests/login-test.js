import { login } from "../src/api/auth.js";
import { getTestCredentials } from "../config/env.js";
import { check, sleep } from "k6";

// Validate and retrieve credentials during initialization
const { email, password } = getTestCredentials();

export const options = {
  vus: 1,
  duration: "15s",

  thresholds: {
    http_req_failed: ["rate < 0.01"],
    checks: ["rate == 1"],
  },
};

export default function () {
  const loginResponse = login(email, password);

  let body = null;

  try {
    body = loginResponse.json();
  } catch {
    // Invalid JSON will be detected by checks
  }

  const auth = body?.authentication;

  check(loginResponse, {
    "login status is 200": (r) => r.status === 200,
    "authentication token is returned": () =>
      typeof auth?.token === "string" && auth.token.length > 0,
    "basket id is returned": () => Number.isInteger(auth?.bid) && auth.bid > 0,
    "correct user is authenticated": () => auth?.umail === email,
  });

  sleep(1);
}
