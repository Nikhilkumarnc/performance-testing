// The API module accepts inputs, executes the HTTP request and returns the response.

import http from "k6/http";
import { BASE_URL } from "../../config/env.js";

export function searchProducts(searchTerm) {
  const productSearchURL = `${BASE_URL}/rest/products/search?q=${encodeURIComponent(searchTerm)}`;

  return http.get(productSearchURL);
}
