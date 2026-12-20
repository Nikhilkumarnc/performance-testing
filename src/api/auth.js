// The API module accepts inputs, executes the HTTP request and returns the response.

import http from "k6/http";

import { BASE_URL } from "../../config/env.js";

export function login(email, password) {
  const loginURL = `${BASE_URL}/rest/user/login`;

  const loginPayload = JSON.stringify({
    email: email,
    password: password,
  });

  const params = {
    headers: {
      "Content-Type": "application/json",
    },
  };

  return http.post(loginURL, loginPayload, params);
}

export function authHeaders(token) {
  return {
    Authorization: `Bearer ${token}`,
  };
}
