import http from "k6/http";
import { check, sleep } from "k6";

import { BASE_URL } from "../config/env.js";

export const options = {
  vus: 5,
  duration: "15s",

  thresholds: {
    http_req_duration: ["p(95) < 200"],
    http_req_failed: ["rate < 0.01"],
    checks: ["rate === 1"],
  },
};

export default function () {
  const searchItem = "Apple";
  const url = `${BASE_URL}/rest/products/search?q=${encodeURIComponent(searchItem)}`; // encodeURIComponent: Search terms may contain spaces or special characters. -> Apple%20Juice
  const response = http.get(url);

  let body = null;

  try {
    body = response.json();
  } catch (error) {
    console.log(
      `Failure while converting response body to JS object: ${error}`,
    ); // Invalid JSON will be detected by the checks
  }

  const products = body?.data;

  check(response, {
    "status is 200": (r) => r.status === 200,
    "search results are not empty": () =>
      Array.isArray(products) && products.length > 0,
    "Apple juice is returned": () =>
      Array.isArray(products) &&
      products.some(
        (product) =>
          typeof product.name === "string" &&
          product.name.includes("Apple Juice"),
      ),
  });

  sleep(1);
}
