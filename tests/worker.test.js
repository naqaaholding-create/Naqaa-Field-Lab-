import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

test("health endpoint reports running", async () => {
  const response = await worker.fetch(new Request("https://example.test/health"), {});
  assert.equal(response.status, 200);
  assert.equal((await response.json()).ok, true);
});

test("status endpoint keeps payments disabled", async () => {
  const response = await worker.fetch(new Request("https://example.test/api/v1/status"), {});
  const body = await response.json();
  assert.equal(response.status, 200);
  assert.equal(body.paymentEnabled, false);
});

test("unknown API path returns JSON 404", async () => {
  const response = await worker.fetch(new Request("https://example.test/api/missing"), {});
  assert.equal(response.status, 404);
});
