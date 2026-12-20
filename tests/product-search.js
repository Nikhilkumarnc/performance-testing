import { check, sleep } from "k6";

import { searchProducts } from "../src/api/products.js"; // This loads the module and makes the function accessible.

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
  const searchTerm = "Apple";

  const productSearchResponse = searchProducts(searchTerm);

  let body = null;

  try {
    body = productSearchResponse.json();
  } catch (error) {
    console.log(
      `Failure while converting productSearchResponse body to JS object: ${error}`,
    ); // Invalid JSON will be detected by the checks
  }

  const products = body?.data;

  check(productSearchResponse, {
    "status is 200": (r) => r.status === 200,

    "search results are not empty": () =>
      Array.isArray(products) && products.length > 0,

    "Apple juice is returned": () =>
      Array.isArray(products) &&
      products.some(
        (product) =>
          product &&
          typeof product.name === "string" &&
          product.name.includes("Apple Juice"),
      ),
  });

  sleep(1);
}
