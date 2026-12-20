import http from "k6/http";
import { check } from "k6";

import { login, authHeaders } from "../src/api/auth.js";
import { BASE_URL, getTestCredentials } from "../config/env.js";

const { email, password } = getTestCredentials();

export const options = {
  vus: 1,
  iterations: 1,

  thresholds: {
    http_req_failed: ["rate < 0.01"],
    checks: ["rate == 1"],
  },
};

export default function () {
  const loginResponse = login(email, password);

  let auth = null;

  try {
    auth = loginResponse.json("authentication");
  } catch {}

  // Step 2: Validate authentication
  const loginSuccessful = check(loginResponse, {
    "login successful": (r) =>
      r.status === 200 &&
      typeof auth?.token === "string" &&
      auth.token.length > 0 &&
      Number.isInteger(auth?.bid) &&
      auth.bid > 0 &&
      auth.umail === email,
  });

  if (!loginSuccessful) {
    throw new Error("Login failed");
  }
  // Step 3: Extract dynamic values

  const token = auth.token;
  const basketId = auth.bid;

  // Step 4: Send authenticated request
  const basketResponse = http.get(`${BASE_URL}/rest/basket/${basketId}`, {
    headers: authHeaders(token),
  });

  // Step 5: Validate basket response
  let basket = null;

  try {
    basket = basketResponse.json("data");
  } catch {}

  check(basketResponse, {
    "basket status is 200": (r) => r.status === 200,
    "expected basket is returned": () => basket?.id === basketId,
  });
}
