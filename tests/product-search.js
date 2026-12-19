import { sleep } from "k6";

import { BASE_URL } from "../config/env.js";
import http from "k6/http";

export const options = {
  vus: 4,
  duration: "15s",
};

export default function () {
  const searchItem = "Apple";
  const url = `${BASE_URL}/rest/products/search?q=${encodeURIComponent(searchItem)}`; // encodeURIComponent: Search terms may contain spaces or special characters. -> Apple%20Juice
  http.get(url);
  sleep(1);
}
