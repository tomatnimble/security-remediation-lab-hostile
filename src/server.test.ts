import assert from "node:assert/strict";
import test from "node:test";
import { app } from "./server.js";

test("exports an express app", () => {
  assert.equal(typeof app.get, "function");
});
